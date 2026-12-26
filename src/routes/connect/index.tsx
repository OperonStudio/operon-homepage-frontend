import { RequireAuth } from "@operonstudio/auth";
import { ErrorState, LoadingScreen } from "@operonstudio/ui";
import { createFileRoute } from "@tanstack/react-router";
import { ConnectAgent } from "#/modules/studio";

/** Where an agent sends a person to let it in. */
export const Route = createFileRoute("/connect/")({
  head: () => ({
    meta: [
      { title: "Connect an agent — Operon" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <RequireAuth
      homepageUrl=""
      fallback={<LoadingScreen label="Opening Operon" />}
      renderError={(retry) => <ErrorState onRetry={retry} />}
    >
      <ConnectAgent />
    </RequireAuth>
  ),
});
