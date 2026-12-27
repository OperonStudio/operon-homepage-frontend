import { pickWords, SHIPPED_WORDS, type SiteWords } from "./words";

/** The longest a page waits for Operon. */
const WAIT_MS = 500;
/** How long an answer is used before the next page asks again. */
const FRESH_MS = 60_000;
/** Long enough for a sleeping server to wake up. No page waits for this. */
const GIVE_UP_MS = 20_000;

interface Options {
  /** Where the content API is, and the project in it. */
  url: string;
  apiKey: string;
  waitMs?: number;
}

const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Reads the site's words on the server, so they are in the page from the start.
 *
 * At most one page a minute asks Operon, and it waits half a second at most.
 * A late answer is used by the next page. After a failure the last good words
 * stay, or the ones the site ships with.
 */
export function createReader({ url, apiKey, waitMs = WAIT_MS }: Options) {
  let words: SiteWords = SHIPPED_WORDS;
  let askAgainAt = 0;

  async function readCollection(name: keyof SiteWords) {
    try {
      const response = await fetch(`${url}/${name}`, {
        headers: { "x-Operon-key": apiKey },
        signal: AbortSignal.timeout(GIVE_UP_MS),
      });
      if (!response.ok) throw new Error(`it answered ${response.status}`);
      const answer: unknown = await response.json();
      words = { ...words, [name]: pickWords(words[name], answer) };
    } catch (error) {
      const reason = error instanceof Error ? error.message : "no answer";
      console.warn(`[site] Kept the words of ${name}: ${reason}`);
    }
  }

  return async function readWords(): Promise<SiteWords> {
    if (apiKey && Date.now() >= askAgainAt) {
      askAgainAt = Date.now() + FRESH_MS;
      const names = Object.keys(SHIPPED_WORDS) as (keyof SiteWords)[];
      await Promise.race([
        Promise.all(names.map(readCollection)),
        wait(waitMs),
      ]);
    }
    return words;
  };
}
