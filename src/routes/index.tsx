import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "#/lib/page-head";
import { HomePage } from "#/modules/home";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Operon: change your product while it’s running",
      description:
        "Edit copy, targeting and tracking on your live product. See each change, approve it, and undo it without a release.",
      path: "/",
    }),
  component: HomePage,
});
