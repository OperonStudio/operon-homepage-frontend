import { RequireAuth } from "@operonstudio/auth";
import { ErrorState, LoadingScreen } from "@operonstudio/ui";
import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/studio")({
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
