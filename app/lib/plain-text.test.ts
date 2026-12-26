import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PAGES } from "#/common/pages";
import { MCP_URL, SITE_URL } from "#/common/site";
import { DOCS } from "#/modules/docs/list";
import { compile } from "#/modules/docs/markdown";
import { markdownOf } from "#/modules/docs/source";
import {
  isDoc,
  llms,
  plainText,
  prefersMarkdown,
  robots,
  SECURITY_EXPIRES,
  security,
  sitemap,
} from "./plain-text";

const get = (path: string, accept?: string, method = "GET") =>
  plainText(
    new Request(`http://localhost${path}`, {
      method,
      headers: accept ? { Accept: accept } : {},
    }),
  );

describe("prefersMarkdown", () => {
  it.each([
    [null, false],
    ["*/*", false],
    ["text/html,application/xhtml+xml,*/*;q=0.8", false],
    ["text/markdown", true],
    ["text/markdown, text/html, */*", true],
    ["text/html, text/markdown;q=0.5", false],
    ["text/html;q=0.5, text/markdown;q=0.9", true],
    ["text/markdown;q=0", false],
  ])("%s", (accept, expected) => {
    expect(prefersMarkdown(accept)).toBe(expected);
  });
});

describe("plainText", () => {
  it("leaves a page to the site", () => {
    expect(get("/docs/sdk")).toBeUndefined();
    expect(get("/", "text/markdown")).toBeUndefined();
    expect(get("/docs/nothing.md")).toBeUndefined();
    expect(get("/docs/sdk.md", undefined, "POST")).toBeUndefined();
  });

  it("tells caches that the address has two forms", () => {
    const answer = get("/docs/sdk", "text/markdown");
    expect(answer?.headers.get("Vary")).toBe("Accept");
    expect(answer?.headers.get("Content-Location")).toBe("/docs/sdk.md");
  });

  // The standard ignores a file past its date, and asks for less than a year.
  it("says where to report a security problem, and is not out of date", () => {
    expect(security()).toContain("Contact: mailto:");
    const left = new Date(SECURITY_EXPIRES).getTime() - Date.now();
    expect(left).toBeGreaterThan(30 * 86_400_000);
    expect(left).toBeLessThan(365 * 86_400_000);
  });

  it("sends no body for HEAD", () => {
    expect(get("/docs.md", undefined, "HEAD")?.body).toBeNull();
  });
});

describe("docs", () => {
  it("lists every file once", () => {
    const files = readdirSync("app/modules/docs/pages").map((name) =>
      name.replace(/\.md$/, ""),
    );
    expect(DOCS.map(({ slug }) => slug).sort()).toEqual(files.sort());
  });

  it.each(DOCS.map(({ slug }) => slug))("%s reads well as Markdown", (slug) => {
    const text = markdownOf(slug) ?? "";
    expect(text).toMatch(/^# \S/);
    expect(text).not.toContain("%MCP_URL%");
    expect(text).not.toMatch(/\]\(\//);
    // Every block says what it is, because its copy button is named after it.
    for (const block of compile(text).blocks) {
      if ("code" in block) expect(block.label).not.toBe("Code");
    }
  });

  it("never says that trackers are promoted", () => {
    const text = DOCS.map(({ slug }) => markdownOf(slug)).join("\n");
    expect(text).not.toMatch(/promot\w* (the |your )?trackers/i);
  });
});

describe("for crawlers", () => {
  it("uses the address with www everywhere", () => {
    expect(SITE_URL).toBe("https://www.operonstudio.tech");
    for (const text of [robots(), sitemap(), llms()]) {
      expect(text).not.toMatch(/https:\/\/operonstudio\.tech/);
    }
  });

  it("does not block a page that says noindex", () => {
    expect(robots()).not.toMatch(
      /Disallow: \/(studio|login|connect|forgot|reset)/,
    );
  });

  it("gives every page its own title and description", () => {
    for (const key of ["path", "title", "description"] as const) {
      expect(new Set(PAGES.map((page) => page[key])).size).toBe(PAGES.length);
    }
  });

  it("dates pages with a real day that is not in the future", () => {
    const tomorrow = Date.now() + 86_400_000;
    for (const { updated } of PAGES) {
      expect(updated).toMatch(/^\d{4}-\d\d-\d\d$/);
      expect(Date.parse(updated)).toBeLessThan(tomorrow);
    }
  });

  it("knows a docs address from another", () => {
    expect(isDoc("/docs")).toBe(true);
    expect(isDoc("/docs/index")).toBe(false);
    expect(llms()).toContain(MCP_URL);
  });
});
