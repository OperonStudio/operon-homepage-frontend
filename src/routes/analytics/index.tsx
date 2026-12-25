import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "#/lib/page-head";
import { AnalyticsPage } from "#/modules/analytics";

export const Route = createFileRoute("/analytics/")({
  head: () =>
    pageHead({
      title: "Analytics by Operon: count anything you can point at",
      description:
        "Open your live page, pick a button, and it is an event. See what each version of your copy did.",
      path: "/analytics",
    }),
  component: AnalyticsPage,
});
