import {
  Button,
  Card,
  Composer,
  ErrorState,
  LoadingRows,
  Panel,
  PanelRow,
  toast,
  writeScope,
} from "@operonstudio/ui";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Navigate, useNavigate } from "@tanstack/react-router";
import { useRef } from "react";
import { CONSOLE_URLS } from "#/common/products";
import { agentsQuery } from "../agents/api";
import { environmentsQuery, type Project, projectsQuery } from "../api";
import { OpenGuide } from "../ask/guide";
import { logStyle, turnStyle } from "../ask/style";
import { Page } from "../page";
import { productsOf } from "../products";
import { useCan, useScope } from "../scope";
import { GiveToAgent } from "../start/agent";
import { useStart, useStartGuide } from "../start/hook";
import * as classes from "../style";

/** Sets up a project: one question first, then the way that was chosen. */
export const StudioStart = () => {
  const { workspaceId } = useScope();
  const can = useCan();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const projects = useQuery(projectsQuery(workspaceId));
  const { start, save } = useStart();
  const guide = useStartGuide();
  const composer = useRef<HTMLTextAreaElement>(null);

  if (projects.isError) {
    return (
      <Page title="Set up a project">
        <ErrorState
          title="Your projects did not load"
          onRetry={() => projects.refetch()}
        />
      </Page>
    );
  }
  if (!projects.data || can.isPending) {
    return (
      <Page title="Set up a project">
        <LoadingRows />
      </Page>
    );
  }

  const isFirst = projects.data.length === 0;
  // The first project is the owner's to set up. Later ones need an editor.
  if (!can(isFirst ? "owner" : "editor"))
    return <Navigate to="/studio" replace />;

  const giveToAgent = async () => {
    try {
      const { now } = await queryClient.fetchQuery(agentsQuery(workspaceId));
      save({ agentSince: now });
    } catch {
      toast.error("The prompt did not load. Try again.");
    }
  };

  const made = projects.data.find(({ id }) => id === start.madeId);
  const leave = () => {
    save({ isSkipped: true });
    navigate({ to: "/studio" });
  };

  return (
    <Page
      title="Set up a project"
      actions={
        (start.draft || made || start.agentSince) && (
          <Button size="sm" variant="outline" onClick={() => save({})}>
            {made ? "Set up another" : "Start again"}
          </Button>
        )
      }
      dock={
        start.draft && (
          <Composer
            ref={composer}
            label="Type your answer"
            onSend={guide.type}
          />
        )
      }
    >
      <div {...(start.agentSince ? classes.sectionStyle : logStyle)}>
        {start.agentSince ? (
          <GiveToAgent
            since={start.agentSince}
            onGuide={() => save({ draft: { answers: {} } })}
            onDone={leave}
          />
        ) : start.draft ? (
          <section {...turnStyle}>
            <OpenGuide guide={guide} composer={composer} />
          </section>
        ) : made ? (
          <Made project={made} onDone={leave} />
        ) : (
          <section {...classes.sectionStyle}>
            <h2 {...classes.headingStyle}>
              {isFirst
                ? "How do you want to set up your first project?"
                : "How do you want to set up the new project?"}
            </h2>
            <div {...classes.productsStyle}>
              <button
                type="button"
                onClick={() => save({ draft: { answers: {} } })}
                {...classes.choiceStyle}
              >
                <Card interactive shadow="sm" padding="md">
                  <div {...classes.productBodyStyle}>
                    <h3 {...classes.productNameStyle}>Set it up with me</h3>
                    <p {...classes.lineStyle}>
                      Answer four short questions. You see everything before it
                      is made.
                    </p>
                  </div>
                </Card>
              </button>
              <button
                type="button"
                onClick={giveToAgent}
                {...classes.choiceStyle}
              >
                <Card interactive shadow="sm" padding="md">
                  <div {...classes.productBodyStyle}>
                    <h3 {...classes.productNameStyle}>Give it to my agent</h3>
                    <p {...classes.lineStyle}>
                      Copy one prompt into Claude Code, Cursor or another agent.
                      It asks before it builds, and you watch it here.
                    </p>
                  </div>
                </Card>
              </button>
            </div>
            <div>
              <Button size="sm" variant="ghost" onClick={leave}>
                {isFirst ? "Skip" : "Back to overview"}
              </Button>
            </div>
          </section>
        )}
      </div>
    </Page>
  );
};

/** What exists now, what each thing is, and the one thing to do next. */
function Made({ project, onDone }: { project: Project; onDone: () => void }) {
  const { workspaceId } = useScope();
  const environments = useQuery(environmentsQuery(workspaceId));
  const products = productsOf(project);
  const hasContent = products.some(({ value }) => value === "compose");
  const development = environments.data?.find(
    ({ name }) => name.toLowerCase() === "development",
  );
  const things = [
    {
      name: project.name,
      about:
        "Your project. One site or app, with its content, rules and events.",
    },
    ...(environments.data ?? []).map(({ name }) => ({
      name,
      about:
        ABOUT[name.toLowerCase()] ??
        "An environment, with its own copy of the content.",
    })),
    ...products.map(({ label, about }) => ({ name: label, about })),
  ];

  return (
    <section {...classes.sectionStyle}>
      <h2 {...classes.headingStyle}>“{project.name}” is ready</h2>
      <Panel title="What was made">
        {things.map(({ name, about }) => (
          <PanelRow
            key={name}
            label={
              <span {...classes.thingStyle}>
                <span>{name}</span>
                <span {...classes.mutedStyle}>{about}</span>
              </span>
            }
          />
        ))}
      </Panel>
      <p {...classes.lineStyle}>
        {hasContent
          ? "Next, add the first piece of content, such as the headline of your home page."
          : "Next, add the Operon script to your site, so events can arrive."}
      </p>
      <div {...classes.inlineStyle}>
        <Button
          onClick={() => {
            writeScope("project", project.id);
            if (development) writeScope("environment", development.id);
            window.location.assign(
              hasContent
                ? `${CONSOLE_URLS.compose}/projects/${project.id}`
                : `${CONSOLE_URLS.analytics}/setup`,
            );
          }}
        >
          {hasContent ? "Add content" : "Install the script"}
        </Button>
        <Button variant="ghost" onClick={onDone}>
          Go to overview
        </Button>
      </div>
    </section>
  );
}

const ABOUT: Record<string, string> = {
  development: "An environment. Build and try things here.",
  staging: "An environment. Check changes here before they go live.",
  production: "An environment. What your real visitors get.",
};
