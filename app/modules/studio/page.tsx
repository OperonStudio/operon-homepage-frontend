import { useAuth } from "@operonstudio/auth";
import {
  AppShell,
  type AppShellProps,
  Button,
  consoleNav,
  EmptyState,
  ErrorState,
  LoadingRows,
  PageBody,
  PromptModal,
} from "@operonstudio/ui";
import { Link, useLocation } from "@tanstack/react-router";
import { type ReactNode, useState } from "react";
import { CONSOLE_URLS } from "#/common/products";
import { usePins } from "./project-links";
import { useCreateWorkspace, useScope, useScopeLevels } from "./scope";
import { dockStyle } from "./style";

interface PageProps extends Pick<AppShellProps, "actions" | "children"> {
  /** What the sidebar calls this screen. */
  title: string;
  /** One line under the title, on what this screen is for. */
  intro?: string;
  /** Stays at the bottom of the screen, under the content. */
  dock?: ReactNode;
  /** Shown even when there is no workspace yet. */
  always?: ReactNode;
}

/** One Studio screen inside the shell every Operon console shares. */
export const Page = ({
  title,
  intro,
  actions,
  dock,
  always,
  children,
}: PageProps) => {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const { workspaces } = useScope();
  const { workspace, environment } = useScopeLevels();
  const hasWorkspace = Boolean(workspaces.data?.length);
  const nav = consoleNav({
    current: "studio",
    urls: CONSOLE_URLS,
    pathname,
    link: ({ href, ...props }) => (
      <Link to={href} activeOptions={{ exact: true }} {...props} />
    ),
    pins: usePins(),
  });

  return (
    <AppShell
      {...nav}
      workspace={workspace}
      scope={hasWorkspace ? [environment] : []}
      isScopeLoading={workspaces.isPending}
      crumbs={[{ label: title }]}
      actions={hasWorkspace && actions}
      user={
        user
          ? { name: user.name || user.email || "Signed in", email: user.email }
          : undefined
      }
      onSignOut={async () => {
        await logout();
        window.location.href = "/";
      }}
    >
      <PageBody intro={hasWorkspace ? intro : undefined}>
        {workspaces.isError ? (
          <ErrorState
            title="Your workspaces did not load"
            onRetry={() => workspaces.refetch()}
          />
        ) : workspaces.isPending ? (
          <LoadingRows />
        ) : hasWorkspace ? (
          children
        ) : (
          <FirstWorkspace />
        )}
        {always}
      </PageBody>
      {hasWorkspace && dock && (
        <div data-dock {...dockStyle}>
          <div>{dock}</div>
        </div>
      )}
    </AppShell>
  );
};

function FirstWorkspace() {
  const [isNaming, setIsNaming] = useState(false);
  const create = useCreateWorkspace();
  return (
    <>
      <EmptyState
        title="Start with a workspace"
        description="It holds your projects, their content and events, and the people who can see them. It comes with development, staging and production."
        action={
          <Button loading={create.isPending} onClick={() => setIsNaming(true)}>
            Create workspace
          </Button>
        }
      />
      <PromptModal
        isOpen={isNaming}
        onClose={() => setIsNaming(false)}
        onSubmit={(name) => create.mutate(name)}
        title="Name your workspace"
        placeholder="My team"
        submitText="Create workspace"
      />
    </>
  );
}
