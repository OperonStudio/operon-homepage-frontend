import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "#/modules/docs";
import { docHead } from "#/modules/docs/head";
import { DOCS } from "#/modules/docs/list";
import { loadDoc } from "#/modules/docs/load";

export const Route = createFileRoute("/docs/")({
  loader: () => loadDoc("index"),
  head: () => docHead("index"),
  component: () => <DocPage doc={DOCS[0]} page={Route.useLoaderData()} />,
});
