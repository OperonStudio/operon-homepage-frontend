import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "#/lib/page-head";
import { ComposePage } from "#/modules/compose";

export const Route = createFileRoute("/compose/")({
  head: () =>
    pageHead({
      title: "Compose by Operon: one page, written for each reader",
      description:
        "A content store with the targeting built in. Write the versions, say who gets which, and change either without a deploy.",
      path: "/compose",
    }),
  component: ComposePage,
});
