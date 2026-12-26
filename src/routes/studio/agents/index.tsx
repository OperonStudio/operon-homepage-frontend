import { createFileRoute } from "@tanstack/react-router";
import { StudioAgents } from "#/modules/studio";

export const Route = createFileRoute("/studio/agents/")({
  component: StudioAgents,
});
