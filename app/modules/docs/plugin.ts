import type { Plugin } from "vite";
import { compile } from "./markdown.ts";

/** `import page from "./page.md"` gives the compiled page. `?raw` is untouched. */
export const docsPlugin = (): Plugin => ({
  name: "operon-docs",
  enforce: "pre",
  transform(source, id) {
    if (!id.endsWith(".md")) return;
    return {
      code: `export default ${JSON.stringify(compile(source))}`,
      map: null,
    };
  },
});
