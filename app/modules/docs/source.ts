import { absolute, fillAddresses } from "#/common/site";
import { DOCS, docPath, findDoc } from "./list";

const sources = import.meta.glob<string>("./pages/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const markdownPath = (slug: string) => `${docPath(slug)}.md`;

/** A page as Markdown. Links lead to the Markdown of the next page. */
export function markdownOf(slug: string): string | undefined {
  const doc = findDoc(slug);
  const source = sources[`./pages/${slug}.md`];
  if (!doc || source === undefined) return;

  const body = fillAddresses(source).replace(
    /\]\((\/[^)#\s]*)(#[^)\s]*)?\)/g,
    (_, path: string, hash = "") => {
      const isDoc = DOCS.some(({ slug }) => docPath(slug) === path);
      return `](${absolute(path)}${isDoc ? ".md" : ""}${hash})`;
    },
  );
  return `# ${doc.title}\n\n> ${doc.description}\n\n${body.trim()}\n`;
}
