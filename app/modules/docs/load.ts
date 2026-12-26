import { notFound } from "@tanstack/react-router";
import type { CompiledDoc } from "./markdown";

const pages = import.meta.glob<CompiledDoc>("./pages/*.md", {
  import: "default",
});

/** One page's words, in a file of their own so that no other page loads them. */
export async function loadDoc(slug: string): Promise<CompiledDoc> {
  const load = pages[`./pages/${slug}.md`];
  if (!load) throw notFound();
  return load();
}
