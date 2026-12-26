import { RequireAuth } from "@operonstudio/auth";
import { ErrorState, LoadingScreen } from "@operonstudio/ui";
import { createFileRoute } from "@tanstack/react-router";
import { privateHead } from "#/lib/page-head";
import { ConnectAgent } from "#/modules/studio";

/** Where an agent sends a person to let it in. */
export const Route = createFileRoute("/connect/")({
  head: () => privateHead("Connect an agent · Operon"),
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
