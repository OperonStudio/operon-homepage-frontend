import { DOCS, docPath } from "#/modules/docs/list";

export interface PublicPage {
  path: string;
  title: string;
  description: string;
  /** The day the words last changed. The sitemap repeats it, so keep it true. */
  updated: string;
  /** The link preview, in `public/`. */
  image: string;
}

/**
 * Every page search engines and assistants may list. The page head, the
 * sitemap and the tests all read this. A page that is not here is noindex.
 */
export const PAGES: PublicPage[] = [
  {
    path: "/",
    title: "Operon: change your product while it’s running",
    description:
      "Edit copy and who sees it, count what people do, and go back to any version without a release.",
    updated: "2026-12-27",
    image: "/og.png",
  },
  {
    path: "/compose",
    title: "Compose by Operon: one page, written for each reader",
    description:
      "A content store with the targeting built in. Write the versions, say who gets which, and change either without a deploy.",
    updated: "2026-12-26",
    image: "/og-compose.png",
  },
  {
    path: "/analytics",
    title: "Analytics by Operon: count anything you can point at",
    description:
      "Open your live page, pick a button, and it is an event. No tracking ticket, and no release to wait for.",
    updated: "2026-12-26",
    image: "/og-analytics.png",
  },
  {
    path: "/agents",
    title: "Operon for coding agents: two commands, then a plan",
    description:
      "Connect Claude Code, Cursor, VS Code or Codex over MCP. The agent builds in Development, and only a person can publish.",
    updated: "2026-12-26",
    image: "/og-agents.png",
  },
  {
    path: "/register",
    title: "Create your Operon account",
    description: "Create an Operon account and make your first change.",
    updated: "2026-12-26",
    image: "/og.png",
  },
  {
    path: "/privacy",
    title: "Privacy at Operon",
    description:
      "What Operon stores about you, for how long, and how to have it deleted.",
    updated: "2026-12-27",
    image: "/og.png",
  },
  ...DOCS.map(({ slug, title, description, updated }) => ({
    path: docPath(slug),
    title: slug === "index" ? title : `${title} · Operon docs`,
    description,
    updated,
    image: "/og-docs.png",
  })),
];
