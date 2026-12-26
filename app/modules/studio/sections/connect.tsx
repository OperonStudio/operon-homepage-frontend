import { useAuth } from "@operonstudio/auth";
import {
  Button,
  errorText,
  Field,
  readScope,
  Select,
  Spinner,
  toast,
} from "@operonstudio/ui";
import { useMutation, useQuery } from "@tanstack/react-query";
import { type ReactNode, useState } from "react";
import * as auth from "../../auth/style";
import { agentRequestQuery, decideMutation } from "../agents/api";
import * as classes from "../style";

const Sheet = ({ title, children }: { title: string; children: ReactNode }) => (
  <div {...auth.authContainerStyle}>
    <div {...auth.authCardStyle}>
      <div {...classes.formStyle}>
        <h1 {...classes.askingStyle}>{title}</h1>
        {children}
      </div>
    </div>
  </div>
);

/** Shows who is asking, for what, and lets the person allow or refuse it. */
export const ConnectAgent = () => {
  const { search } = window.location;
  const { user } = useAuth();
  const request = useQuery(agentRequestQuery(search));
  const [chosen, setChosen] = useState(() => readScope("workspace"));
  const decide = useMutation({
    ...decideMutation(search),
    onSuccess: ({ redirectTo }) => window.location.assign(redirectTo),
    onError: (err) =>
      toast.error(errorText(err, "Your answer was not sent. Try again.")),
  });

  if (request.isError) {
    return (
      <Sheet title="This agent cannot connect">
        <p {...classes.lineStyle}>
          {errorText(request.error, "The request did not load.")}
        </p>
        <p {...classes.mutedStyle}>
          Nothing was shared. You can close this page.
        </p>
      </Sheet>
    );
  }
  if (!request.data) {
    return (
      <Sheet title="Connect an agent">
        <Spinner />
      </Sheet>
    );
  }

  const { agent, vouchedBy, returnsTo, workspaces } = request.data;
  const workspace = workspaces.find(({ id }) => id === chosen) ?? workspaces[0];

  if (decide.isSuccess) {
    return (
      <Sheet title={decide.variables.allow ? "Connected" : "Refused"}>
        <p {...classes.lineStyle}>
          {decide.variables.allow
            ? `Go back to ${agent}. It can start now.`
            : `${agent} was not let in.`}{" "}
          You can close this page.
        </p>
      </Sheet>
    );
  }
  if (!workspace) {
    return (
      <Sheet title="Make a workspace first">
        <p {...classes.lineStyle}>
          An agent works inside a workspace, and you have none yet.
        </p>
        <a href="/studio" {...classes.linkStyle}>
          Open Studio
        </a>
      </Sheet>
    );
  }

  const canEdit = workspace.role !== "viewer";
  return (
    <Sheet title={`Let ${agent} work in Operon?`}>
      <p {...classes.lineStyle}>
        {vouchedBy
          ? `${vouchedBy} confirms this name.`
          : "Operon cannot confirm this name. The agent chose it."}{" "}
        Only go on if you started this yourself, just now.
      </p>
      {workspaces.length > 1 ? (
        <Field label="Workspace" htmlFor="connect-workspace">
          <Select
            id="connect-workspace"
            value={workspace.id}
            onChange={(event) => setChosen(event.target.value)}
            options={workspaces.map(({ id, name }) => ({
              value: id,
              label: name,
            }))}
          />
        </Field>
      ) : (
        <p {...classes.lineStyle}>
          Workspace: <strong>{workspace.name}</strong>
        </p>
      )}
      <Points
        title="It can"
        points={
          canEdit
            ? [
                "See the projects, content, rules and events here",
                "Make projects and environments",
                "Make and edit content, rules and trackers in Development",
                workspace.role === "owner"
                  ? "Make a public key for Development"
                  : "Do what an editor can, because you are one",
              ]
            : [
                "See the projects, content, rules and events here",
                "Change nothing, because you are a viewer",
              ]
        }
      />
      <Points
        title="It cannot"
        points={[
          "Publish to Staging or Production",
          "Delete anything",
          "Invite people, change roles or see secret keys",
        ]}
      />
      <p {...classes.mutedStyle}>
        This lasts 30 days. You can end it any time in Studio, under Connected
        agents. You are signed in as {user?.email}
        {returnsTo && `, and go back to ${returnsTo} after you choose`}.
      </p>
      <div {...classes.inlineStyle}>
        <Button
          loading={decide.isPending && decide.variables.allow}
          disabled={decide.isPending}
          onClick={() =>
            decide.mutate({ allow: true, workspaceId: workspace.id })
          }
        >
          Allow
        </Button>
        <Button
          variant="outline"
          disabled={decide.isPending}
          onClick={() => decide.mutate({ allow: false })}
        >
          Refuse
        </Button>
      </div>
    </Sheet>
  );
};

const Points = ({ title, points }: { title: string; points: string[] }) => (
  <section>
    <h2 {...classes.pointsTitleStyle}>{title}</h2>
    <ul {...classes.pointsStyle}>
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  </section>
);
