import { useLoaderData } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { OPERON_KEY, OPERON_PROJECT } from "#/common/operon";
import { createReader } from "./reader";
import { SHIPPED_WORDS, type SiteWords } from "./words";

const readWords = createReader({
  url: `${import.meta.env.OPERON_CONTENT_ORIGIN}/api/content/${OPERON_PROJECT}`,
  apiKey: OPERON_KEY,
});

/** Only the server asks. The browser gets the words with the page. */
export const loadWords = createIsomorphicFn()
  .server(readWords)
  .client(async (): Promise<SiteWords> => SHIPPED_WORDS);

export const useWords = (): SiteWords =>
  useLoaderData({ from: "__root__" }) ?? SHIPPED_WORDS;
