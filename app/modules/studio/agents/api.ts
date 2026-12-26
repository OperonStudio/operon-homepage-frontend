import { mutationOptions, queryOptions } from "@tanstack/react-query";
import { apiClient } from "#/lib";
import type { ProjectScope, Role } from "../api";

export interface Connection {
  id: string;
  agent: string;
  person: string;
  isMine: boolean;
  connectedAt: string;
  lastUsedAt: string;
  expiresAt: string;
}

/** One thing an agent made or changed, or tried to. */
export interface AgentAction {
  id: string;
  connectionId: string;
  userId: string;
  person: string;
  agent: string;
  tool: string;
  name: string;
  projectId?: string;
  url?: string;
  status: "started" | "done" | "failed";
  at: string;
}

export interface Agents {
  /** The address an agent connects to. Empty when that is not available. */
  url: string;
  /** The server's clock, to tell what happened after a page opened. */
  now: string;
  connections: Connection[];
  actions: AgentAction[];
}

const agentsPath = (workspaceId: string) =>
  `/api/workspaces/${workspaceId}/agents`;

export const agentsKey = (workspaceId: string) => [
  "platform",
  workspaceId,
  "agents",
];

export const agentsQuery = (workspaceId: string) =>
  queryOptions({
    queryKey: agentsKey(workspaceId),
    queryFn: async () => await apiClient.get<Agents>(agentsPath(workspaceId)),
    enabled: Boolean(workspaceId),
  });

export const disconnectMutation = (workspaceId: string) =>
  mutationOptions({
    mutationFn: async (connectionId: string) =>
      await apiClient.delete(`${agentsPath(workspaceId)}/${connectionId}`),
  });

/** When a site last loaded the script, and when it last sent an event. */
export interface Arrivals {
  sdkSeenAt?: string;
  lastEventAt?: string;
}

export const arrivalsQuery = ({
  workspaceId,
  projectId,
  environmentId,
}: ProjectScope) =>
  queryOptions({
    queryKey: ["analytics", "arrivals", workspaceId, projectId, environmentId],
    queryFn: async () =>
      await apiClient.get<Arrivals>(
        `/analytics/api/workspaces/${workspaceId}/overview?projectId=${projectId}&environmentId=${environmentId}&days=1`,
      ),
    enabled: Boolean(workspaceId && projectId && environmentId),
  });

// ── Letting an agent in ─────────────────────────────────────────────────────

export interface AgentRequest {
  agent: string;
  /** The site that confirms the agent's name. */
  vouchedBy?: string;
  /** Where the answer goes. Absent for a program on this computer. */
  returnsTo?: string;
  workspaces: { id: string; name: string; role: Role }[];
}

/** `search` is what the agent put in the address, passed on as it came. */
export const agentRequestQuery = (search: string) =>
  queryOptions({
    queryKey: ["agent-request", search],
    queryFn: async () =>
      await apiClient.get<AgentRequest>(`/api/agents/request${search}`),
    retry: false,
    staleTime: Number.POSITIVE_INFINITY,
  });

export const decideMutation = (search: string) =>
  mutationOptions({
    mutationFn: async (decision: { allow: boolean; workspaceId?: string }) =>
      await apiClient.post<{ redirectTo: string }>(
        `/api/agents/request${search}`,
        decision,
      ),
  });
