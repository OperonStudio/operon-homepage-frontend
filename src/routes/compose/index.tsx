import { createFileRoute } from "@tanstack/react-router";
import { pageHead, software } from "#/lib/page-head";
import { ComposePage } from "#/modules/compose";

export const Route = createFileRoute("/compose/")({
  head: () =>
    pageHead("/compose", [
      software("Compose by Operon", "/compose", "DeveloperApplication"),
    ]),
  component: ComposePage,
});
