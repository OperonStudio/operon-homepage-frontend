import { CONSOLE_URLS } from "./products";

const OURS = [
  "frame-ancestors 'self'",
  ...Object.values(CONSOLE_URLS).filter(Boolean),
].join(" ");

/**
 * Who may show a page of this site in a frame: Operon's own consoles, one of
 * which is the visual editor, and nobody else.
 *
 * It covers the public pages too. Going from one of them to /login inside a
 * frame loads no new document, so a header on /login alone would not be read.
 * Nobody may frame the page that lets an agent in.
 */
export const frameAncestors = (path: string) =>
  /^\/connect(\/|$)/i.test(path) ? "frame-ancestors 'none'" : OURS;
