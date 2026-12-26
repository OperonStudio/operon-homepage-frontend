import { breadcrumbs, pageHead } from "#/lib/page-head";
import { docPath, findDoc } from "./list";

export const docHead = (slug: string) => {
  const doc = findDoc(slug);
  if (!doc) return {};

  const path = docPath(slug);
  const trail = [{ name: "Docs", path: "/docs" }];
  if (slug !== "index") trail.push({ name: doc.title, path });
  // A trail of one step says nothing.
  const head = pageHead(path, trail.length > 1 ? [breadcrumbs(trail)] : []);
  return {
    ...head,
    links: [
      ...("links" in head ? head.links : []),
      { rel: "alternate", type: "text/markdown", href: `${path}.md` },
    ],
  };
};
