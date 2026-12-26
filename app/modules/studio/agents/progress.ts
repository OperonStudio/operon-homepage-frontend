import type { AgentAction, Agents, Arrivals } from "./api";
import { openHref } from "./open";

export interface Step {
  label: string;
  /** What it was, such as the project's name. */
  detail?: string;
  href?: string;
  isDone: boolean;
}

interface Seen {
  agents: Agents;
  arrivals?: Arrivals;
  /** When the prompt was first shown. Anything older is not its work. */
  since: string;
  userId: string;
  workspaceId: string;
  environmentId: string;
}

const isAfter = (at: string | undefined, since: string) =>
  // Some times come in whole seconds, so compare in those.
  at !== undefined &&
  Math.floor(Date.parse(at) / 1000) >= Math.floor(Date.parse(since) / 1000);

/** What this person's agents changed since then, newest first. */
const workOf = ({ agents, since, userId }: Seen) =>
  agents.actions.filter(
    ({ userId: by, status, at }) =>
      by === userId && status === "done" && isAfter(at, since),
  );

/** The project the agent is working in, once it is in one. */
export const projectOf = (seen: Seen) =>
  workOf(seen).find(({ projectId }) => projectId)?.projectId;

/** Every line is read from what the servers recorded, so none can be early. */
export function progressOf(seen: Seen): Step[] {
  const { agents, arrivals, since, workspaceId, environmentId } = seen;
  const work = workOf(seen);
  const project = projectOf(seen);
  const oldestFirst = [...work].reverse();
  const first = (tool: string) =>
    oldestFirst.find((action) => action.tool === tool);
  const step = (label: string, action?: AgentAction): Step => ({
    label,
    detail: action?.name,
    href: action?.url,
    isDone: action !== undefined,
  });
  const connected = agents.connections.find(
    ({ isMine, lastUsedAt }) => isMine && isAfter(lastUsedAt, since),
  );
  const place = (path: string) =>
    openHref({
      workspace: workspaceId,
      project,
      environment: environmentId,
      product: "analytics",
      path,
    });
  const made = first("create_project");
  const hasSdk = isAfter(arrivals?.sdkSeenAt, since);
  const hasEvent = isAfter(arrivals?.lastEventAt, since);

  return [
    {
      label: "Agent connected",
      detail: connected?.agent,
      href: "/studio/agents",
      isDone: connected !== undefined,
    },
    made || !project
      ? step("Project made", made)
      : { label: "Project chosen", href: "/studio/projects", isDone: true },
    step("First content", first("save_collection")),
    step("First rule", first("save_rule")),
    { label: "SDK installed", href: place("/setup"), isDone: hasSdk },
    {
      label: "First event received",
      href: place("/telemetry"),
      isDone: hasEvent,
    },
  ];
}
