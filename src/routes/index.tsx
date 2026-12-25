import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "#/lib/page-head";
import { HomePage } from "#/modules/home";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Operon: change your product while it’s running",
      description:
        "Edit copy and who sees it, count what people do, and go back to any version without a release.",
      path: "/",
    }),
  component: HomePage,
});
