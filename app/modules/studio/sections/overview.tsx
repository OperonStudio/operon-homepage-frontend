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
  PRODUCTS,
} from "@operonstudio/ui";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useRef } from "react";
import { CONSOLE_URLS } from "#/common/products";
import { type Project, projectsQuery } from "../api";
import { Conversation } from "../ask";
import { History } from "../ask/history";
import { useAsk } from "../ask/hook";
import { Page } from "../page";
import { uses } from "../products";
import { ProjectLinks } from "../project-links";
import { useCan, useScope } from "../scope";
import * as classes from "../style";

const SHOWN = 5;

/** The products, their projects, past chats, and a box to start a new one. */
export const StudioOverview = () => {
  const { workspaceId } = useScope();
  const canCreate = useCan()("editor");
  const projects = useQuery(projectsQuery(workspaceId));
  const ask = useAsk();
  const { turns, searching, isAsking } = ask;
  const isChatting = turns.length > 0 || searching !== undefined;
  const composer = useRef<HTMLTextAreaElement>(null);

  return (
    <Page
      title="Overview"
      actions={
        isChatting && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              ask.open();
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
            isAsking
              ? "Type your answer"
              : canCreate
                ? "Find or create something"
                : "Find a project, event or page"
          }
          onSend={ask.send}
        />
      }
    >
      {!isChatting && (
        <>
          <section {...classes.sectionStyle}>
            <h2 {...classes.headingStyle}>Your products</h2>
            <div {...classes.productsStyle}>
              {PRODUCTS.map((product) => (
                <a
                  key={product.value}
                  href={`${CONSOLE_URLS[product.value]}${product.pages[0].path}`}
                  {...classes.productStyle}
                >
                  <Card interactive shadow="sm" padding="md">
                    <div {...classes.productBodyStyle}>
                      <h3 {...classes.productNameStyle}>
                        {product.icon}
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
          <History
            chats={ask.chats}
            onOpen={ask.open}
            onRename={ask.rename}
            onDelete={ask.remove}
          />
        </>
      )}
      {isChatting && (
        <Conversation
          turns={turns}
          searching={searching}
          guide={ask.guide}
          isAsking={isAsking}
          composer={composer}
        />
      )}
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
          value={<ProjectLinks project={project} />}
        />
      ))}
    </Panel>
  );
}
