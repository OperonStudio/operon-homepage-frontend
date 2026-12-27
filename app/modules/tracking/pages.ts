const MARKETING_PAGES = [
  "/",
  "/compose",
  "/analytics",
  "/agents",
  "/docs",
  "/privacy",
];

/**
 * Where the SDK may run: pages without a form. Never sign-in, sign-up, the
 * page that lets an agent in, or Studio.
 */
export function isMarketingPage(pathname: string) {
  const page = pathname.replace(/\/+$/, "") || "/";
  return MARKETING_PAGES.includes(page) || page.startsWith("/docs/");
}

/**
 * Said to the SDK as well, which hears of a new address before this site has
 * stopped it.
 */
export const UNCOUNTED_PAGES = [
  "/login",
  "/register",
  "/signup",
  "/forgot",
  "/reset",
  "/connect/**",
  "/studio/**",
];
