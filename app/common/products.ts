import { consoleUrls, PRODUCTS } from "@operonstudio/ui";

/**
 * Cross-product URLs. The consoles' navigation and the post-auth redirect
 * guard need the same list, and they must not drift apart.
 */
const isProdDomain =
  typeof window !== "undefined" &&
  window.location.hostname.endsWith("operonstudio.tech");

const useProdUrls = isProdDomain || import.meta.env.PROD;

/** Studio is served by this app, so its own links are relative. */
export const CONSOLE_URLS = consoleUrls("studio", useProdUrls, import.meta.env);

/** Every console that sends people here to sign in and wants them back. */
export const PRODUCT_URLS = [
  ...PRODUCTS.map(({ value }) => CONSOLE_URLS[value]),
  useProdUrls
    ? "https://codeblocks.operonstudio.tech"
    : (import.meta.env.VITE_CODEBLOCKS_URL ?? "http://localhost:4002"),
];
