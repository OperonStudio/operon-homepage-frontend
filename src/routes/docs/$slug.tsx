import { createFileRoute, notFound } from "@tanstack/react-router";
import { DocPage } from "#/modules/docs";
import { docHead } from "#/modules/docs/head";
import { findDoc } from "#/modules/docs/list";
import { loadDoc } from "#/modules/docs/load";

export const Route = createFileRoute("/docs/$slug")({
  loader: async ({ params: { slug } }) => {
    const doc = findDoc(slug);
    // The overview has an address of its own.
    if (!doc || slug === "index") throw notFound();
    return { doc, page: await loadDoc(slug) };
  },
  head: ({ params }) => docHead(params.slug),
  component: () => <DocPage {...Route.useLoaderData()} />,
});
