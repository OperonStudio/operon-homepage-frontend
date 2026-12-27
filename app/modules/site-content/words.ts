/**
 * The words the site ships with. A page shows these until Operon answers, and
 * whenever it does not. Each key is a collection in the project `operon`.
 */
export const SHIPPED_WORDS = {
  "homepage-hero": {
    headline: "Change your product while it’s running.",
    intro:
      "Edit copy and who sees it without a release. Your agents can build in Development. You promote what you like, and can always go back.",
  },
  "homepage-buttons": {
    main: "Start for free",
    second: "Sign in",
  },
  "homepage-closing": {
    headline: "Make your next change without a release.",
    button: "Start for free",
  },
};

export type SiteWords = typeof SHIPPED_WORDS;

/** Takes each field that has words in it, and keeps the current one otherwise. */
export function pickWords<T extends Record<string, string>>(
  current: T,
  answer: unknown,
): T {
  const next: Record<string, string> = { ...current };
  const fields = (answer ?? {}) as Record<string, unknown>;
  for (const name of Object.keys(current)) {
    const value = fields[name];
    if (typeof value === "string" && value.trim()) next[name] = value;
  }
  return next as T;
}
