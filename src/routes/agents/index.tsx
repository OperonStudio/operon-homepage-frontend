import { createFileRoute } from "@tanstack/react-router";
import { pageHead, software } from "#/lib/page-head";
import { AgentsPage } from "#/modules/agents";

export const Route = createFileRoute("/agents/")({
  head: () =>
    pageHead("/agents", [
      software("Operon MCP server", "/agents", "DeveloperApplication"),
    ]),
  component: AgentsPage,
});
