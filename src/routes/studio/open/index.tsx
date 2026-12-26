import { LoadingScreen } from "@operonstudio/ui";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { type OpenSearch, open } from "#/modules/studio/agents/open";

/**
 * A link to one place in Operon, for people who follow it from outside. The
 * consoles keep the chosen workspace in the browser, so it is set on the way.
 */
export const Route = createFileRoute("/studio/open/")({
  validateSearch: (search: Record<string, unknown>): OpenSearch =>
    Object.fromEntries(
      Object.entries(search).map(([name, value]) => [name, String(value)]),
    ),
  component: Opening,
});

function Opening() {
  const search = Route.useSearch();
  useEffect(() => open(search), [search]);
  return <LoadingScreen label="Opening" />;
}
