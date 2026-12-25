import {
  Button,
  Card,
  Composer,
  distinctNames,
  EmptyState,
  ErrorState,
  LoadingRows,
  Panel,
  PanelRow,
  writeScope,
} from "@operonstudio/ui";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useRef } from "react";
import { type Project, projectsQuery } from "../api";
import { Conversation } from "../ask";
import { useAsk } from "../ask/hook";
import { Page } from "../page";
import { PRODUCTS, uses } from "../products";
import { useCan, useScope } from "../scope";
import * as classes from "../style";
import { ProjectForm } from "./projects";
import { InviteForm } from "./team";

const SHOWN = 5;

/** The products, the projects in them, and a box to find or start something. */
export const StudioOverview = () => {
  const { workspaceId } = useScope();
  const canCreate = useCan()("editor");
  const projects = useQuery(projectsQuery(workspaceId));
  const { turns, send, clear, opened, close } = useAsk();
  const composer = useRef<HTMLTextAreaElement>(null);

  const closeForm = () => {
    close();
    composer.current?.focus();
  };

  return (
    <Page
      title="Overview"
      actions={
        turns.length > 0 && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              clear();
              composer.current?.focus();
            }}
          >
            Back to products
          </Button>
        )
      }
      dock={
        <Composer
          ref={composer}
          label={
            canCreate
              ? "Find something or start a project"
              : "Find a project, event or page"
          }
          onSend={send}
        />
      }
    >
      {turns.length === 0 && (
        <>
          <section {...classes.sectionStyle}>
            <h2 {...classes.headingStyle}>Your products</h2>
            <div {...classes.productsStyle}>
              {PRODUCTS.map((product) => (
                <a
                  key={product.value}
                  href={product.href}
                  {...classes.productStyle}
                >
                  <Card interactive shadow="sm" padding="md">
                    <div {...classes.productBodyStyle}>
                      <h3 {...classes.productNameStyle}>
                        <product.Icon size={20} />
                        {product.label}
                      </h3>
                      <p {...classes.lineStyle}>{product.about}</p>
                      {projects.data && (
                        <span {...classes.mutedStyle}>
                          {countProjects(projects.data, product.value)}
                        </span>
                      )}
                    </div>
                  </Card>
                </a>
              ))}
            </div>
          </section>
          {projects.isError ? (
            <ErrorState
              title="Your projects did not load"
              onRetry={() => projects.refetch()}
            />
          ) : projects.isPending ? (
            <LoadingRows />
          ) : (
            <Projects projects={projects.data} canCreate={canCreate} />
          )}
        </>
      )}
      <Conversation turns={turns} />
      {opened === "project" && <ProjectForm onClose={closeForm} />}
      {opened === "invite" && <InviteForm onClose={closeForm} />}
    </Page>
  );
};

function countProjects(projects: Project[], product: string) {
  const count = projects.filter((project) => uses(project, product)).length;
  if (count === 0) return "No projects yet";
  return `${count} ${count === 1 ? "project" : "projects"}`;
}

function Projects({
  projects,
  canCreate,
}: {
  projects: Project[];
  canCreate: boolean;
}) {
  if (projects.length === 0) {
    return (
      <EmptyState
        title="No projects yet"
        description="A project is one site or app. Its content, rules and events live in it."
        action={
          canCreate && (
            <Link to="/studio/projects" style={{ textDecoration: "none" }}>
              <Button>Go to projects</Button>
            </Link>
          )
        }
      />
    );
  }
  const names = distinctNames(projects);
  return (
    <Panel
      title="Projects"
      action={
        <Link to="/studio/projects" {...classes.linkStyle}>
          All projects
        </Link>
      }
    >
      {projects.slice(0, SHOWN).map((project) => (
        <PanelRow
          key={project.id}
          label={names[project.id]}
          value={
            <span {...classes.inlineStyle}>
              {PRODUCTS.filter(({ value }) => uses(project, value)).map(
                (product) => (
                  <a
                    key={product.value}
                    href={product.project.href(project.id)}
                    onClick={() => writeScope("project", project.id)}
                    aria-label={`${product.project.label} of ${project.name}`}
                    {...classes.linkStyle}
                  >
                    {product.project.label}
                  </a>
                ),
              )}
            </span>
          }
        />
      ))}
    </Panel>
  );
}
