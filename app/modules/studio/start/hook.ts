import { useAuth } from "@operonstudio/auth";
import { toast } from "@operonstudio/ui";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useSyncExternalStore } from "react";
import { agentsQuery } from "../agents/api";
import type { Draft } from "../ask/chats";
import { useGuide } from "../ask/use-guide";
import { useScope } from "../scope";
import { createStore } from "../stored";
import { startFlow } from "./flow";

/** How far somebody is with setting up a project in this workspace. */
export interface Start {
  draft?: Draft;
  /** When it was handed to an agent, by the server's clock. */
  agentSince?: string;
  /** The project the questions made. */
  madeId?: string;
  /** They would rather look around first. */
  isSkipped?: boolean;
}

const store = createStore<Start>({});

/** Kept in this browser, so a refresh does not lose it. */
export function useStart() {
  const { user } = useAuth();
  const { workspaceId } = useScope();
  const key = `operon.start.${user?.id ?? ""}.${workspaceId}`;
  const start = useSyncExternalStore(
    store.subscribe,
    () => store.read(key),
    store.empty,
  );
  const save = (next: Start) => {
    try {
      store.write(key, next);
    } catch {
      toast.error(
        "This browser could not save your place. Its storage is full.",
      );
    }
  };
  return { start, save };
}

/**
 * Opens the page that hands a new project to an agent. It counts from now, so
 * what an earlier setup made is not shown as this one's.
 */
export function useGiveToAgent() {
  const { workspaceId } = useScope();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { save } = useStart();
  return async () => {
    try {
      const { now } = await queryClient.fetchQuery(agentsQuery(workspaceId));
      save({ agentSince: now });
      navigate({ to: "/studio/start" });
    } catch {
      toast.error("The prompt did not load. Try again.");
    }
  };
}

export function useStartGuide() {
  const queryClient = useQueryClient();
  const { workspaceId } = useScope();
  const { start, save } = useStart();
  return useGuide({
    id: "start",
    flow: startFlow({
      queryClient,
      workspaceId,
      onMade: (madeId) => save({ madeId }),
    }),
    draft: start.draft,
    onChange: (draft) => save(draft.isCancelled ? {} : { draft }),
    onDone: () => {},
  });
}
