import { createFileRoute } from "@tanstack/react-router";
import { StudioSettings } from "#/modules/studio";

export const Route = createFileRoute("/studio/settings/")({
  component: StudioSettings,
});
