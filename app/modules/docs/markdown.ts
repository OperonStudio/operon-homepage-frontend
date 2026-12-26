import { Marked } from "marked";
import { fillAddresses } from "../../common/site.ts";

export type Block = { html: string } | { code: string; label: string };

export interface Heading {
  id: string;
  text: string;
}

export interface CompiledDoc {
  blocks: Block[];
  headings: Heading[];
}

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");

const plain = (markdown: string) => markdown.replace(/[`*]/g, "");

const marked = new Marked({
  renderer: {
    heading({ tokens, depth, text }) {
      const id = slugify(plain(text));
      return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>`;
    },
  },
});

/**
 * Turns one page into HTML, at build time. Code stays apart, so that the page
 * can give each block its own copy button. The word after the language in a
 * fence is the block's name: ```ts main.ts
 */
export function compile(source: string): CompiledDoc {
  const tokens = marked.lexer(fillAddresses(source));
  const blocks: Block[] = [];
  const headings: Heading[] = [];

  for (const token of tokens) {
    if (token.type === "code") {
      const [, ...name] = (token.lang ?? "").split(" ");
      blocks.push({ code: token.text, label: name.join(" ") || "Code" });
      continue;
    }
    if (token.type === "heading" && token.depth === 2) {
      const text = plain(token.text);
      headings.push({ id: slugify(text), text });
    }
    let html = marked.parser([token]);
    if (token.type === "table") {
      // Wide tables scroll on a phone, and the keyboard has to reach them.
      html = `<div class="doc-table" role="region" aria-label="Table" tabindex="0">${html}</div>`;
    }
    const last = blocks.at(-1);
    if (last && "html" in last) last.html += html;
    else blocks.push({ html });
  }
  return { blocks, headings };
}
