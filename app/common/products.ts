import type { ConsoleUrls } from "@operonstudio/ui";

/**
 * Cross-product URLs. The consoles' navigation and the post-auth redirect
 * guard need the same list, and they must not drift apart.
 */
const isProdDomain =
  typeof window !== "undefined" &&
  window.location.hostname.endsWith("operonstudio.tech");

const useProdUrls = isProdDomain || import.meta.env.PROD;

/** Studio is served by this app, so its own links are relative. */
export const CONSOLE_URLS: ConsoleUrls = {
  studio: "",
  compose: useProdUrls
    ? "https://compose.operonstudio.tech"
    : (import.meta.env.VITE_COMPOSE_URL ?? "http://localhost:4000"),
  analytics: useProdUrls
    ? "https://analytics.operonstudio.tech"
    : (import.meta.env.VITE_ANALYTICS_URL ?? "http://localhost:4003"),
};

/** Every console that sends people here to sign in and wants them back. */
export const PRODUCT_URLS = [
  CONSOLE_URLS.compose,
  CONSOLE_URLS.analytics,
  useProdUrls
    ? "https://codeblocks.operonstudio.tech"
    : (import.meta.env.VITE_CODEBLOCKS_URL ?? "http://localhost:4002"),
];
