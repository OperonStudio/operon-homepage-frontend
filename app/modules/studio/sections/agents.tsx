import {
  Badge,
  Button,
  ConfirmModal,
  DataTable,
  EmptyState,
  ErrorState,
  formatDateTime,
  LoadingRows,
  toast,
} from "@operonstudio/ui";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import {
  type AgentAction,
  agentsKey,
  agentsQuery,
  type Connection,
  disconnectMutation,
} from "../agents/api";
import { Page } from "../page";
import { useCan, useScope } from "../scope";
import { useGiveToAgent } from "../start/hook";
import * as classes from "../style";

const KIND: Record<string, string> = {
  create_project: "Project",
  create_environment: "Environment",
  save_collection: "Content",
  create_context_variable: "Context variable",
  save_rule: "Rule",
  save_tracker: "Tracker",
  create_development_key: "API key",
};

/** The agents that can work here, and what they made. */
export const StudioAgents = () => {
  const { workspaceId } = useScope();
  const can = useCan();
  const queryClient = useQueryClient();
  const agents = useQuery(agentsQuery(workspaceId));
  const giveToAgent = useGiveToAgent();
  const [ending, setEnding] = useState<Connection | null>(null);
  const disconnect = useMutation({
    ...disconnectMutation(workspaceId),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: agentsKey(workspaceId) }),
    onError: () => toast.error("The agent is still connected. Try again."),
  });

  return (
    <Page
      title="Connected agents"
      intro="Coding agents that people here let in. Each one works in Development only, with the role of the person who connected it."
    >
      {agents.isError ? (
        <ErrorState
          title="The agents did not load"
          onRetry={() => agents.refetch()}
        />
      ) : !agents.data ? (
        <LoadingRows />
      ) : (
        <>
          {agents.data.connections.length === 0 ? (
            <EmptyState
              title={
                agents.data.url
                  ? "No agent is connected"
                  : "Connecting an agent is not available yet"
              }
              description={
                agents.data.url
                  ? "Your own agent can set up a project here, step by step, while you watch."
                  : "It is not switched on here."
              }
              action={
                agents.data.url &&
                can("editor") && (
                  <Button onClick={giveToAgent}>
                    Give a project to my agent
                  </Button>
                )
              }
            />
          ) : (
            <DataTable
              label="Agents"
              rows={agents.data.connections}
              rowKey={({ id }) => id}
              columns={[
                {
                  key: "agent",
                  header: "Name",
                  cell: ({ agent }) => agent,
                },
                {
                  key: "person",
                  header: "Connected by",
                  cell: ({ person, isMine }) => (
                    <span {...classes.inlineStyle}>
                      {person}
                      {isMine && <Badge color="neutral">You</Badge>}
                    </span>
                  ),
                },
                {
                  key: "used",
                  header: "Last used",
                  cell: ({ lastUsedAt }) => formatDateTime(lastUsedAt),
                },
                {
                  key: "actions",
                  header: "",
                  align: "right",
                  cell: (connection) => (
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label={`Disconnect ${connection.agent}`}
                      onClick={() => setEnding(connection)}
                    >
                      Disconnect
                    </Button>
                  ),
                },
              ]}
            />
          )}
          {agents.data.actions.length > 0 && (
            <Made actions={agents.data.actions} />
          )}
        </>
      )}
      <ConfirmModal
        isOpen={ending !== null}
        onClose={() => setEnding(null)}
        onConfirm={() => ending && disconnect.mutate(ending.id)}
        title={`Disconnect ${ending?.agent}?`}
        message="It stops working here at once. What it made stays."
        confirmText="Disconnect"
        isDestructive
      />
    </Page>
  );
};

const Made = ({ actions }: { actions: AgentAction[] }) => (
  <section {...classes.sectionStyle}>
    <h2 {...classes.headingStyle}>What agents made or changed</h2>
    <DataTable
      label="What agents made or changed"
      rows={actions}
      rowKey={({ id }) => id}
      columns={[
        {
          key: "name",
          header: "Name",
          cell: ({ name, url, status }) =>
            status === "done" && url ? (
              <a href={url} {...classes.linkStyle}>
                {name}
              </a>
            ) : (
              <span {...classes.inlineStyle}>
                {name}
                {status !== "done" && (
                  <Badge color="neutral">
                    {status === "failed" ? "Did not work" : "Not finished"}
                  </Badge>
                )}
              </span>
            ),
        },
        {
          key: "kind",
          header: "What",
          cell: ({ tool }) => KIND[tool] ?? tool,
        },
        {
          key: "by",
          header: "By",
          cell: ({ agent, person }) => `${agent}, for ${person}`,
        },
        { key: "at", header: "When", cell: ({ at }) => formatDateTime(at) },
      ]}
    />
  </section>
);
