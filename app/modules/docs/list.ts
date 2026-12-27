export interface DocEntry {
  /** The file in `pages/`, and the last part of the address. */
  slug: string;
  title: string;
  description: string;
  /** The day the words last changed. The sitemap repeats it, so keep it true. */
  updated: string;
}

/** Every page under /docs, in reading order. `index` is /docs itself. */
export const DOCS: DocEntry[] = [
  {
    slug: "index",
    title: "Operon docs",
    description:
      "How to change a site’s content, choose who sees it and count what people do, by hand or with a coding agent.",
    updated: "2026-12-26",
  },
  {
    slug: "quickstart",
    title: "Quickstart",
    description:
      "Put one piece of content and one tracked button from Operon on your site, by hand.",
    updated: "2026-12-27",
  },
  {
    slug: "agent-quickstart",
    title: "Quickstart with an agent",
    description:
      "Connect Claude Code, Cursor, VS Code or Codex to Operon and let it do the setup in Development.",
    updated: "2026-12-26",
  },
  {
    slug: "concepts",
    title: "Concepts",
    description:
      "What Operon means by project, environment, collection, variant, rule, context, tracker and promote.",
    updated: "2026-12-27",
  },
  {
    slug: "sdk",
    title: "SDK reference",
    description:
      "Every function and option of @operon-studio/sdk 1.3.0, page views, what it sends, how visitors opt out, and how to send events from your server.",
    updated: "2026-12-27",
  },
  {
    slug: "own-domain",
    title: "Use your own domain",
    description:
      "Send Operon’s events and content through a path on your own site, with examples for Next.js, Vercel and Cloudflare.",
    updated: "2026-12-27",
  },
  {
    slug: "mcp",
    title: "MCP reference",
    description:
      "The 17 tools of the Operon MCP server, what an agent can and cannot do, and how access works.",
    updated: "2026-12-27",
  },
  {
    slug: "visual-editor",
    title: "Visual editor setup",
    description:
      "Let Operon Analytics open your site so you can click an element and count it. One response header is needed.",
    updated: "2026-12-26",
  },
  {
    slug: "security",
    title: "Security and API keys",
    description:
      "What a key can do, what Operon stores about your visitors, and who can change what in a workspace.",
    updated: "2026-12-27",
  },
  {
    slug: "troubleshooting",
    title: "Troubleshooting",
    description:
      "No events, a 401, an empty visual editor or the wrong content: what to check, in order.",
    updated: "2026-12-27",
  },
];

export const docPath = (slug: string) =>
  slug === "index" ? "/docs" : `/docs/${slug}`;

export const findDoc = (slug: string) => DOCS.find((doc) => doc.slug === slug);
