import { RequireAuth } from "@operonstudio/auth";
import { ErrorState, LoadingScreen } from "@operonstudio/ui";
import { createFileRoute, Outlet } from "@tanstack/react-router";
import { privateHead } from "#/lib/page-head";

export const Route = createFileRoute("/studio")({
  head: () => privateHead("Studio · Operon"),
  component: () => (
    <RequireAuth
      homepageUrl=""
      fallback={<LoadingScreen label="Opening Studio" />}
      renderError={(retry) => <ErrorState onRetry={retry} />}
    >
      <Outlet />
    </RequireAuth>
  ),
});
