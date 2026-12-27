import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "#/lib/page-head";
import type { CompiledDoc } from "#/modules/docs/markdown";
import { PrivacyPage } from "#/modules/privacy";

export const Route = createFileRoute("/privacy/")({
  loader: async (): Promise<CompiledDoc> =>
    (await import("#/modules/privacy/page.md")).default,
  head: () => pageHead("/privacy"),
  component: () => <PrivacyPage page={Route.useLoaderData()} />,
});
