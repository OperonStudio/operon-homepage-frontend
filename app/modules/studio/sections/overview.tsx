import {
  Avatar,
  Button,
  distinctNames,
  EmptyState,
  ErrorState,
  LoadingRows,
  Panel,
  PanelRow,
  StatTile,
  writeScope,
} from "@operonstudio/ui";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { CONSOLE_URLS } from "#/common/products";
import {
  apiKeysQuery,
  invitationsQuery,
  membersQuery,
  type Project,
  projectsQuery,
} from "../api";
import { Page } from "../page";
import { useCan, useScope } from "../scope";
import * as classes from "../style";

const SHOWN = 5;

const plural = (count: number, one: string, many = `${one}s`) =>
  `${count} ${count === 1 ? one : many}`;

/** What is in this workspace, and the way into each part of it. */
export const StudioOverview = () => {
  const { workspaceId, environmentId, environment, environments } = useScope();
  const can = useCan();
  const projects = useQuery(projectsQuery(workspaceId));
  const members = useQuery(membersQuery(workspaceId));
  const invitations = useQuery(invitationsQuery(workspaceId));
  const keys = useQuery(apiKeysQuery(workspaceId, environmentId));
  const lists = [projects, members, invitations, keys, environments];

  const content = () => {
    if (lists.some((list) => list.isError)) {
      return (
        <ErrorState
          title="Your workspace did not load"
          onRetry={() => {
            for (const list of lists) if (list.isError) list.refetch();
          }}
        />
      );
    }
    if (!projects.data || !members.data) {
      return <LoadingRows rows={4} height={88} />;
    }
    if (projects.data.length === 0) {
      return (
        <EmptyState
          title="No projects yet"
          description="A project is one site or app. Its content, rules and events live in it."
          action={
            can("editor") && (
              <Link to="/studio/projects" style={{ textDecoration: "none" }}>
                <Button>Go to projects</Button>
              </Link>
            )
          }
        />
      );
    }

    const keyCount = keys.data?.reduce((sum, p) => sum + p.keys.length, 0);
    const names = distinctNames(projects.data);
    const invited = invitations.data?.length ?? 0;
    return (
      <>
        <div {...classes.tilesStyle}>
          <StatTile label="Projects" value={projects.data.length} />
          <StatTile
            label="Environments"
            value={environments.data?.length ?? 0}
          />
          <StatTile
            label="API keys"
            value={keyCount ?? 0}
            footer={environment && `in ${environment.name}`}
          />
          <StatTile
            label="People"
            value={members.data.length}
            footer={invited > 0 && `${plural(invited, "invitation")} waiting`}
          />
        </div>
        <div {...classes.panelsStyle}>
          <Panel
            title="Projects"
            action={
              <Link to="/studio/projects" {...classes.linkStyle}>
                All projects
              </Link>
            }
          >
            {projects.data.slice(0, SHOWN).map((project) => (
              <PanelRow
                key={project.id}
                label={names[project.id]}
                value={<ProjectLinks project={project} />}
              />
            ))}
          </Panel>
          <Panel
            title="People"
            action={
              <Link to="/studio/team" {...classes.linkStyle}>
                Team
              </Link>
            }
          >
            {members.data.slice(0, SHOWN).map((member) => {
              const name = member.name || member.email;
              return (
                <PanelRow
                  key={member.id || member.userId}
                  icon={<Avatar size="sm" fallback={name[0]?.toUpperCase()} />}
                  label={name}
                  meta={member.role}
                />
              );
            })}
          </Panel>
        </div>
      </>
    );
  };

  return <Page title="Overview">{content()}</Page>;
};

/** Absent products mean every product: projects predate the field. */
const uses = (project: Project, product: string) =>
  project.products?.includes(product) ?? true;

function ProjectLinks({ project }: { project: Project }) {
  return (
    <span {...classes.inlineStyle}>
      {uses(project, "compose") && (
        <a
          href={`${CONSOLE_URLS.compose}/projects/${project.id}`}
          aria-label={`Content of ${project.name}`}
          {...classes.linkStyle}
        >
          Content
        </a>
      )}
      {uses(project, "analytics") && (
        <a
          href={`${CONSOLE_URLS.analytics}/dashboard`}
          onClick={() => writeScope("project", project.id)}
          aria-label={`Events of ${project.name}`}
          {...classes.linkStyle}
        >
          Events
        </a>
      )}
    </span>
  );
}
