import { createFileRoute } from "@tanstack/react-router";
import { pageHead, software } from "#/lib/page-head";
import { AnalyticsPage } from "#/modules/analytics";

export const Route = createFileRoute("/analytics/")({
  head: () =>
    pageHead("/analytics", [
      software("Analytics by Operon", "/analytics", "DeveloperApplication"),
    ]),
  component: AnalyticsPage,
});
