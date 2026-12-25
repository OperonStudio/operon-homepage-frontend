import { PinButton, useQuickLinks, writeScope } from "@operonstudio/ui";
import { CONSOLE_URLS } from "#/common/products";
import { apiClient } from "#/lib";
import type { Project } from "./api";
import { productsOf } from "./products";
import { useScope } from "./scope";
import * as classes from "./style";

export const usePins = () =>
  useQuickLinks(apiClient, "/api", useScope().workspaceId);

/** What a project has in each of its products, each with its own pin. */
export function ProjectLinks({ project }: { project: Project }) {
  const pins = usePins();
  return (
    <span {...classes.inlineStyle}>
      {productsOf(project).map(
        ({ value, label, project: { path, ...page } }) => (
          <span key={value} {...classes.pinnedLinkStyle}>
            <a
              href={`${CONSOLE_URLS[value]}${path(project.id)}`}
              onClick={() => writeScope("project", project.id)}
              aria-label={`${page.label} of ${project.name}`}
              {...classes.linkStyle}
            >
              {page.label}
            </a>
            <PinButton
              pins={pins}
              target={{
                product: value,
                path: path(project.id),
                projectId: project.id,
              }}
              name={`${project.name} in ${label}`}
            />
          </span>
        ),
      )}
    </span>
  );
}
