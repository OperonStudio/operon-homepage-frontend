import { PAGES } from "#/common/pages";
import { absolute, MCP_URL } from "#/common/site";
import { DOCS, docPath } from "#/modules/docs/list";
import { markdownOf, markdownPath } from "#/modules/docs/source";

/**
 * Names checked in each vendor's own documentation on 26 December 2026:
 * developers.google.com, bing.com/webmasters, developers.openai.com,
 * support.claude.com and docs.perplexity.ai. `*` would let them in as well.
 * They are named so that nobody has to wonder.
 */
export const WELCOME = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
];

export const robots =
  () => `# Search engines and assistants are welcome on every public page.
# Sign-in and Studio say noindex themselves. They are not blocked here, because
# a crawler that may not read a page cannot see that.
${[...WELCOME, "*"].map((name) => `User-agent: ${name}`).join("\n")}
Allow: /
Disallow: /api/

Sitemap: ${absolute("/sitemap.xml")}
`;

export const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map(
  ({ path, updated }) =>
    `  <url><loc>${absolute(path)}</loc><lastmod>${updated}</lastmod></url>`,
).join("\n")}
</urlset>
`;

export const llms = () => `# Operon

> ${PAGES[0]?.description}

Compose holds content and the rules that choose who sees which version. Analytics counts page views, visitors and what people do on a page. Agents connect over MCP at ${MCP_URL} and work in Development only, where they can read the page view numbers with the tool get_page_views.

## Docs

${DOCS.map(
  ({ slug, title, description }) =>
    `- [${title}](${absolute(markdownPath(slug))}): ${description}`,
).join("\n")}
`;

/** Where to report a security problem, in the form RFC 9116 asks for. */
export const security = () => `Contact: mailto:devanshkg19@gmail.com
Expires: ${SECURITY_EXPIRES}
Preferred-Languages: en
Canonical: ${absolute("/.well-known/security.txt")}
`;

/** Read the file again and move this on before the date, or it stops counting. */
export const SECURITY_EXPIRES = "2027-12-01T00:00:00Z";

/** True when the caller names Markdown and does not like HTML better. */
export function prefersMarkdown(accept: string | null): boolean {
  const quality = (type: string) => {
    for (const part of (accept ?? "").toLowerCase().split(",")) {
      const [name, ...parameters] = part.split(";").map((s) => s.trim());
      if (name !== type) continue;
      const q = parameters.find((p) => p.startsWith("q="));
      return q ? Number.parseFloat(q.slice(2)) || 0 : 1;
    }
    return 0;
  };
  const markdown = quality("text/markdown");
  return markdown > 0 && markdown >= quality("text/html");
}

const slugAt = (path: string) =>
  DOCS.find(({ slug }) => docPath(slug) === path)?.slug;

export const isDoc = (path: string) => slugAt(path) !== undefined;

const FILES: Record<string, [type: string, body: () => string]> = {
  "/robots.txt": ["text/plain", robots],
  "/sitemap.xml": ["application/xml", sitemap],
  "/llms.txt": ["text/plain", llms],
  "/.well-known/security.txt": ["text/plain", security],
};

/** The answer for an address that is text, and nothing for one that is a page. */
export function plainText(request: Request): Response | undefined {
  if (request.method !== "GET" && request.method !== "HEAD") return;
  const path = new URL(request.url).pathname.replace(/(.)\/$/, "$1");

  const answer = (type: string, body: string, headers = {}) =>
    new Response(request.method === "HEAD" ? null : body, {
      headers: { "Content-Type": `${type}; charset=utf-8`, ...headers },
    });

  const file = FILES[path];
  if (file) return answer(file[0], file[1]());

  const asked = slugAt(path);
  const slug = asked ?? slugAt(path.replace(/\.md$/, ""));
  if (!slug || (asked && !prefersMarkdown(request.headers.get("Accept")))) {
    return;
  }
  const markdown = markdownOf(slug);
  if (markdown === undefined) return;
  return answer("text/markdown", markdown, {
    // The page is the original. This is the same text for programs.
    Link: `<${absolute(docPath(slug))}>; rel="canonical"`,
    ...(asked && { Vary: "Accept", "Content-Location": markdownPath(slug) }),
  });
}
