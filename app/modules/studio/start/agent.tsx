import { useAuth } from "@operonstudio/auth";
import { Check } from "@operonstudio/icons";
import {
  Button,
  CopyBlock,
  EmptyState,
  ErrorState,
  LoadingRows,
  Panel,
  PanelRow,
  SegmentedControl,
} from "@operonstudio/ui";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { type Agents, agentsQuery, arrivalsQuery } from "../agents/api";
import { progressOf, projectOf } from "../agents/progress";
import { AGENTS, promptFor } from "../agents/prompt";
import { environmentsQuery } from "../api";
import { useScope } from "../scope";
import * as classes from "../style";

const OFTEN = 4000;

interface Props {
  /** When the prompt was first shown, by the server's clock. */
  since: string;
  /** Sets the project up by questions instead. */
  onGuide: () => void;
  onDone: () => void;
}

/** How to connect an agent, what to tell it, and how far it is. */
export function GiveToAgent({ since, onGuide, onDone }: Props) {
  const { workspaceId } = useScope();
  const agents = useQuery({
    ...agentsQuery(workspaceId),
    refetchInterval: OFTEN,
  });
  const [value, setValue] = useState(AGENTS[0].value);
  const kind = AGENTS.find((one) => one.value === value) ?? AGENTS[0];

  if (!agents.data) {
    return agents.isError ? (
      <ErrorState
        title="The prompt did not load"
        onRetry={() => agents.refetch()}
      />
    ) : (
      <LoadingRows />
    );
  }

  if (!agents.data.url) {
    return (
      <EmptyState
        title="Connecting an agent is not available yet"
        description="It is not switched on here. You can set the project up yourself now, and connect an agent later."
        action={<Button onClick={onGuide}>Set it up with me</Button>}
      />
    );
  }

  const setup = kind.setup(agents.data.url);
  return (
    <div {...classes.agentStyle}>
      <div {...classes.agentColumnStyle}>
        <section {...classes.sectionStyle}>
          <h2 {...classes.headingStyle}>1. Connect your agent</h2>
          <div {...classes.scrollStyle}>
            <SegmentedControl
              label="Your agent"
              options={AGENTS}
              value={kind.value}
              onChange={setValue}
            />
          </div>
          <CopyBlock label={setup.label} value={setup.text} />
          <ol {...classes.pointsStyle}>
            {kind.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
        <section {...classes.sectionStyle}>
          <h2 {...classes.headingStyle}>2. Give it this prompt</h2>
          <CopyBlock label="Prompt" value={promptFor(kind, agents.data.url)} />
        </section>
      </div>
      <Progress agents={agents.data} since={since} onDone={onDone} />
    </div>
  );
}

function Progress({
  agents,
  since,
  onDone,
}: Omit<Props, "onGuide"> & {
  agents: Agents;
}) {
  const { user } = useAuth();
  const { workspaceId } = useScope();
  const environments = useQuery(environmentsQuery(workspaceId));
  const environmentId =
    environments.data?.find(({ name }) => name.toLowerCase() === "development")
      ?.id ?? "";
  const seen = {
    agents,
    since,
    userId: user?.id ?? "",
    workspaceId,
    environmentId,
  };
  const arrivals = useQuery({
    ...arrivalsQuery({
      workspaceId,
      environmentId,
      projectId: projectOf(seen) ?? "",
    }),
    refetchInterval: OFTEN,
  });
  const steps = progressOf({ ...seen, arrivals: arrivals.data });
  const isDone = steps.every((step) => step.isDone);

  return (
    <section {...classes.progressStyle} aria-live="polite">
      <Panel title={isDone ? "Everything is in place" : "Progress"}>
        {steps.map(({ label, detail, href, isDone }) => (
          <PanelRow
            key={label}
            label={
              <span {...classes.stepStyle} data-done={isDone}>
                <span {...classes.markStyle}>
                  {isDone && <Check size={12} />}
                </span>
                {label}
                {!isDone && <span {...classes.hiddenStyle}>, not yet</span>}
              </span>
            }
            value={
              isDone &&
              href && (
                <a href={href} {...classes.linkStyle}>
                  {detail ?? "Open"}
                </a>
              )
            }
          />
        ))}
      </Panel>
      <p {...classes.mutedStyle}>
        {isDone
          ? "Look at what it made, then promote it when you are happy with it."
          : "This fills in as your agent works. You can leave and come back."}
      </p>
      <div>
        <Button
          size="sm"
          variant={isDone ? "primary" : "ghost"}
          onClick={onDone}
        >
          Go to overview
        </Button>
      </div>
    </section>
  );
}
