import { createFileRoute } from "@tanstack/react-router";
import { StudioStart } from "#/modules/studio";

export const Route = createFileRoute("/studio/start/")({
  component: StudioStart,
});
