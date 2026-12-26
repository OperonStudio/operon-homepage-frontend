import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "#/lib/page-head";
import { AnalyticsPage } from "#/modules/analytics";

export const Route = createFileRoute("/analytics/")({
  head: () =>
    pageHead({
      title: "Analytics by Operon: count anything you can point at",
      description:
        "Open your live page, pick a button, and it is an event. No tracking ticket, and no release to wait for.",
      path: "/analytics",
    }),
  component: AnalyticsPage,
});
