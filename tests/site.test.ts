import { type ChildProcess, spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:net";
import { JSDOM } from "jsdom";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { PAGES } from "#/common/pages";
import { SITE_URL } from "#/common/site";
import { WELCOME } from "#/lib/plain-text";
import { DOCS, docPath } from "#/modules/docs/list";

/**
 * Reads the built site the way a crawler does: over HTTP, without running its
 * scripts. `npm run test:site` builds it first. SITE_TEST_URL checks another
 * copy, such as a preview.
 */

const PRIVATE = [
  "/login",
  "/forgot",
  "/reset",
  "/connect",
  "/studio",
  "/studio/settings",
];
const SERVER = ".output/server/index.mjs";

let base = process.env.SITE_TEST_URL?.replace(/\/$/, "") ?? "";
let server: ChildProcess | undefined;

const freePort = () =>
  new Promise<number>((resolve) => {
    const probe = createServer().listen(0, () => {
      const address = probe.address();
      const port = typeof address === "object" && address ? address.port : 0;
      probe.close(() => resolve(port));
    });
  });

beforeAll(async () => {
  if (base) return;
  if (!existsSync(SERVER)) throw new Error("Build the site first: vite build");
  const port = await freePort();
  base = `http://localhost:${port}`;
  server = spawn(process.execPath, [SERVER], {
    env: { ...process.env, PORT: String(port) },
    stdio: "ignore",
  });
  for (let tries = 0; tries < 100; tries++) {
    if (
      await fetch(base).then(
        (r) => r.ok,
        () => false,
      )
    )
      return;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("The built site did not start");
}, 20_000);

afterAll(() => {
  server?.kill();
});

const read = async (path: string) => {
  const response = await fetch(base + path);
  const { document } = new JSDOM(await response.text()).window;
  return { response, document };
};

const contentOf = (document: Document, selector: string) =>
  document.querySelector(selector)?.getAttribute("content") ?? "";

describe.each(PAGES)("$path", ({ path }) => {
  it("has what a public page needs", async () => {
    const { response, document } = await read(path);
    const canonical = SITE_URL + path;
    expect(response.status).toBe(200);
    expect(document.querySelectorAll("head title")).toHaveLength(1);
    expect(document.title).not.toBe("");
    expect(contentOf(document, "meta[name=description]")).not.toBe("");
    expect(
      [...document.querySelectorAll("link[rel=canonical]")].map((link) =>
        link.getAttribute("href"),
      ),
    ).toEqual([canonical]);
    expect(contentOf(document, "meta[property='og:url']")).toBe(canonical);
    expect(document.querySelectorAll("h1")).toHaveLength(1);
    expect(document.querySelector("h1")?.textContent?.trim()).not.toBe("");
    expect(document.querySelectorAll("meta[name=viewport]")).toHaveLength(1);
    expect(document.querySelectorAll("main")).toHaveLength(1);
    expect(document.querySelector("meta[name=robots]")).toBeNull();
    for (const image of document.querySelectorAll("img")) {
      expect(image.hasAttribute("alt")).toBe(true);
    }
    const image = contentOf(document, "meta[property='og:image']");
    expect((await fetch(image.replace(SITE_URL, base))).status).toBe(200);
  });

  it("has structured data that says what the page says", async () => {
    const { document } = await read(path);
    for (const script of document.querySelectorAll(
      "script[type='application/ld+json']",
    )) {
      const data = JSON.parse(script.textContent ?? "");
      expect(data["@context"]).toBe("https://schema.org");
      for (const crumb of data.itemListElement ?? []) {
        expect(document.querySelector("article")?.textContent).toContain(
          crumb.name,
        );
      }
    }
  });
});

it("gives every page the styles its elements ask for", async () => {
  const sheets = new Map<string, Promise<string>>();
  for (const { path } of PAGES) {
    const { document } = await read(path);
    let css = "";
    for (const link of document.querySelectorAll("link[rel=stylesheet]")) {
      const href = link.getAttribute("href") ?? "";
      if (!sheets.has(href)) {
        sheets.set(
          href,
          fetch(base + href).then((sheet) => sheet.text()),
        );
      }
      css += await sheets.get(href);
    }
    const used = new Set(document.body.innerHTML.match(/\bm_[0-9a-f]{8}\b/g));
    expect(used.size, path).toBeGreaterThan(0);
    expect(
      [...used].filter((name) => !css.includes(name)),
      path,
    ).toEqual([]);
  }
});

it("links only to pages and headings that exist", async () => {
  const pages = await Promise.all(
    PAGES.map(async ({ path }) => ({ path, ...(await read(path)) })),
  );
  const targets = new Map<string, string>();
  for (const { path, document } of pages) {
    for (const link of document.querySelectorAll("a[href]")) {
      const url = new URL(link.getAttribute("href") ?? "", base + path);
      if (url.origin === base) {
        targets.set(url.pathname + url.hash, path);
      }
    }
  }
  expect(targets.size).toBeGreaterThan(PAGES.length);

  const broken: string[] = [];
  await Promise.all(
    [...targets].map(async ([target, from]) => {
      const [path = "/", hash] = target.split("#");
      const { response, document } = await read(path);
      if (response.status !== 200 || (hash && !document.getElementById(hash))) {
        broken.push(`${target} on ${from}`);
      }
    }),
  );
  expect(broken).toEqual([]);
});

it("ships its words, and marks the links it counts", async () => {
  const { document } = await read("/");
  expect(document.querySelector("h1")?.textContent).toBeTruthy();
  const text = document.body.textContent ?? "";
  expect(text).toContain("teams and solo builders");
  expect(text).toContain("small SDK or your coding agent");
  expect(text).toContain("Example shop");
  for (const [id, path] of [
    ["start-for-free", "/register"],
    ["sign-in", "/login"],
    ["docs", "/docs"],
    ["agents", "/agents"],
    ["compose", "/compose"],
    ["analytics", "/analytics"],
  ]) {
    const links = [...document.querySelectorAll(`[data-operon-id="${id}"]`)];
    expect(links.length, id).toBeGreaterThan(0);
    for (const link of links) expect(link.getAttribute("href")).toBe(path);
  }
});

it("lists every public route in the sitemap, and each answers 200", async () => {
  const xml = await (await fetch(`${base}/sitemap.xml`)).text();
  const listed = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    ([, address = ""]) => address,
  );
  expect(listed.every((address) => address.startsWith(SITE_URL))).toBe(true);
  const paths = listed.map((address) => address.slice(SITE_URL.length));
  for (const path of paths) {
    expect((await fetch(base + path)).status, path).toBe(200);
  }

  const routes = Object.keys(
    import.meta.glob("../src/routes/**/index.tsx"),
  ).map(
    (file) =>
      file.replace("../src/routes", "").replace(/\/index\.tsx$/, "") || "/",
  );
  const unknown = routes.filter(
    (route) =>
      !route.includes("$") &&
      !paths.includes(route) &&
      !PRIVATE.some((hidden) => `${route}/`.startsWith(`${hidden}/`)),
  );
  expect(unknown).toEqual([]);
});

it.each([
  "/login",
  "/register",
])("%s keeps a password out of the address", async (path) => {
  const { document } = await read(path);
  // A form without a method sends its fields in the address when somebody
  // submits it before the script has loaded.
  const form = document.querySelector("input[type=password]")?.closest("form");
  expect(form?.getAttribute("method")).toBe("post");
});

it.each(PRIVATE)("%s says noindex and is not blocked", async (path) => {
  const { response, document } = await read(path);
  expect(response.status).toBe(200);
  expect(contentOf(document, "meta[name=robots]")).toBe("noindex");
});

// The whole site, not only the private pages: moving from a public page to
// /login inside a frame loads no new document, so no new header is read.
it.each([
  "/",
  "/docs",
  "/login",
  "/register",
  "/studio",
  "/studio/keys",
  "/nothing",
])("%s can be framed by our consoles only", async (path) => {
  const { headers } = await fetch(base + path);
  expect(headers.get("Content-Security-Policy")).toBe(
    "frame-ancestors 'self' https://compose.operonstudio.tech https://analytics.operonstudio.tech",
  );
});

it("lets nobody frame the page that lets an agent in", async () => {
  const { headers } = await fetch(`${base}/connect`);
  expect(headers.get("Content-Security-Policy")).toBe("frame-ancestors 'none'");
});

it.each([
  "/nothing",
  "/docs/nothing",
  "/docs/index",
  "/docs/nothing.md",
])("%s is a real 404", async (path) => {
  const { response, document } = await read(path);
  expect(response.status).toBe(404);
  expect(document.querySelectorAll("h1")).toHaveLength(1);
});

describe.each(
  DOCS.map(({ slug }) => docPath(slug)),
)("%s as Markdown", (path) => {
  it("answers at .md and to Accept", async () => {
    const page = await fetch(base + path, { headers: { Accept: "text/html" } });
    const file = await fetch(`${base}${path}.md`);
    const asked = await fetch(base + path, {
      headers: { Accept: "text/markdown" },
    });
    expect(page.headers.get("Content-Type")).toMatch(/^text\/html/);
    expect(page.headers.get("Vary")).toMatch(/Accept/);
    expect(asked.headers.get("Vary")).toMatch(/Accept/);
    expect(file.headers.get("Content-Type")).toMatch(/^text\/markdown/);
    expect(asked.headers.get("Content-Type")).toMatch(/^text\/markdown/);
    const text = await file.text();
    expect(await asked.text()).toBe(text);
    for (const [, address = ""] of text.matchAll(
      /\]\((https:\/\/www\.operonstudio\.tech[^)#]*)/g,
    )) {
      const status = (await fetch(address.replace(SITE_URL, base))).status;
      expect(status, address).toBe(200);
    }
  });
});

it("welcomes the crawlers by name", async () => {
  const text = await (await fetch(`${base}/robots.txt`)).text();
  for (const name of WELCOME) expect(text).toContain(`User-agent: ${name}\n`);
  expect(text).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
});

it.each([
  "/favicon.ico",
  "/apple-touch-icon.png",
  "/llms.txt",
  "/.well-known/security.txt",
])("%s exists", async (path) => {
  expect((await fetch(base + path)).status).toBe(200);
});
