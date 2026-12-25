import { useAuth } from "@operonstudio/auth";
import {
  errorText,
  readScope,
  type ScopeLevel,
  subscribeToScope,
  toast,
  writeScope,
} from "@operonstudio/ui";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useSyncExternalStore } from "react";
import {
  createEnvironmentMutation,
  createWorkspaceMutation,
  environmentsQuery,
  membersQuery,
  platformKeys,
  type Role,
  workspacesQuery,
} from "./api";

const useStoredScope = (level: "workspace" | "environment") =>
  useSyncExternalStore(
    subscribeToScope,
    () => readScope(level),
    () => "",
  );

/**
 * The workspace and environment Studio is pointed at.
 *
 * A stored id is only honoured if it still exists. When it does not, the first
 * of what does exist is selected and written back, so every console agrees.
 */
export function useScope() {
  const storedWorkspace = useStoredScope("workspace");
  const storedEnvironment = useStoredScope("environment");

  const workspaces = useQuery(workspacesQuery);
  const workspace =
    workspaces.data?.find((w) => w.id === storedWorkspace) ??
    workspaces.data?.[0];
  const workspaceId = workspace?.id ?? "";

  const environments = useQuery(environmentsQuery(workspaceId));
  const environment =
    environments.data?.find((e) => e.id === storedEnvironment) ??
    environments.data?.[0];
  const environmentId = environment?.id ?? "";

  useEffect(() => {
    if (workspaceId && workspaceId !== storedWorkspace) {
      writeScope("workspace", workspaceId);
    }
    if (environmentId && environmentId !== storedEnvironment) {
      writeScope("environment", environmentId);
    }
  }, [workspaceId, environmentId, storedWorkspace, storedEnvironment]);

  return {
    workspaceId,
    environmentId,
    workspaces,
    environments,
    workspace,
    environment,
  };
}

const RANK: Record<Role, number> = { viewer: 1, editor: 2, owner: 3 };

/**
 * Whether the signed-in person may do something in this workspace.
 *
 * The backend decides. This only keeps a console from offering a button that
 * would be refused, so when the roster cannot be read it hides nothing.
 */
export function useCan() {
  const { workspaceId } = useScope();
  const { user } = useAuth();
  const {
    data: members,
    isError,
    isPending,
  } = useQuery(membersQuery(workspaceId));
  const role = members?.find((member) => member.userId === user?.id)?.role;
  return Object.assign(
    (needed: Role) =>
      isError || (role !== undefined && RANK[role] >= RANK[needed]),
    /** The role is not known yet, so nothing is allowed for now. */
    { isPending },
  );
}

export function useCreateWorkspace() {
  const queryClient = useQueryClient();
  return useMutation({
    ...createWorkspaceMutation,
    onSuccess: async (workspace) => {
      await queryClient.invalidateQueries({
        queryKey: platformKeys.workspaces(),
      });
      writeScope("workspace", workspace.id);
      toast.success(`Workspace "${workspace.name}" created`);
    },
    onError: () => toast.error("The workspace was not created. Try again."),
  });
}

export function useCreateEnvironment() {
  const { workspaceId } = useScope();
  const queryClient = useQueryClient();
  return useMutation({
    ...createEnvironmentMutation(workspaceId),
    onSuccess: async (environment) => {
      await queryClient.invalidateQueries({
        queryKey: platformKeys.environments(workspaceId),
      });
      writeScope("environment", environment.id);
      toast.success(`Environment "${environment.name}" created`);
    },
    onError: (err) =>
      toast.error(
        errorText(err, "The environment was not created. Try again."),
      ),
  });
}

/** The two switchers of the shell, workspace and environment. */
export function useScopeLevels() {
  const { workspaceId, environmentId, workspaces, environments } = useScope();
  const can = useCan();
  const createWorkspace = useCreateWorkspace();
  const createEnvironment = useCreateEnvironment();

  const workspace: ScopeLevel = {
    label: "Workspace",
    value: workspaceId,
    options: workspaces.data ?? [],
    onChange: (id) => writeScope("workspace", id),
    onCreate: (name) => createWorkspace.mutate(name),
    isCreating: createWorkspace.isPending,
  };
  const environment: ScopeLevel = {
    label: "Environment",
    value: environmentId,
    options: environments.data ?? [],
    onChange: (id) => writeScope("environment", id),
    onCreate: can("editor")
      ? (name) => createEnvironment.mutate(name)
      : undefined,
    isCreating: createEnvironment.isPending,
  };
  return { workspace, environment };
}
