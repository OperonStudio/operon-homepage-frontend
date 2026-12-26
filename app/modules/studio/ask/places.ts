import {
  type ConsolePage,
  distinctNames,
  PRODUCTS,
  STUDIO_PAGES,
} from "@operonstudio/ui";
import type { QueryClient } from "@tanstack/react-query";
import { CONSOLE_URLS } from "#/common/products";
import {
  collectionsQuery,
  type Project,
  projectsQuery,
  trackersQuery,
} from "../api";
import { productsOf } from "../products";
import type { Place } from "./reply";

const pagesOf = (label: string, url: string, pages: ConsolePage[]) =>
  pages.map(
    (page): Place => ({
      kind: "page",
      label: page.label,
      detail: `Page in ${label}`,
      href: `${url}${page.path}`,
    }),
  );

/** Every screen in the consoles' own menus. */
const PAGES: Place[] = [
  ...pagesOf("Studio", CONSOLE_URLS.studio, [
    ...STUDIO_PAGES.main,
    ...STUDIO_PAGES.footer,
  ]),
  ...PRODUCTS.flatMap(({ label, value, pages }) =>
    pagesOf(label, CONSOLE_URLS[value], pages),
  ),
];

/** A project once for each product it is used in. */
export const projectPlaces = (project: Project, name = project.name) =>
  productsOf(project).map(
    (product): Place => ({
      kind: "project",
      label: name,
      detail: `Project in ${product.label}`,
      href: `${CONSOLE_URLS[product.value]}${product.project.path(project.id)}`,
      projectId: project.id,
    }),
  );

/**
 * Everything a message can find. A list that does not load is left out and
 * named in `missing`, so one service being down does not hide the others.
 */
export async function loadPlaces(
  queryClient: QueryClient,
  workspaceId: string,
  environmentId: string,
) {
  const missing = new Set<string>();
  const load = <T>(what: string, list: Promise<T[]>) =>
    list.catch((): T[] => {
      missing.add(what);
      return [];
    });

  const projects = await load(
    "Projects",
    queryClient.fetchQuery(projectsQuery(workspaceId)),
  );
  const names = distinctNames(projects);
  const found = await Promise.all(
    projects.map(async (project): Promise<Place[]> => {
      const projectId = project.id;
      const scope = { workspaceId, environmentId, projectId };
      const inProject = { projectId };
      const has = (value: string) =>
        environmentId &&
        productsOf(project).some((product) => product.value === value);
      const [collections, trackers] = await Promise.all([
        has("compose")
          ? load("Collections", queryClient.fetchQuery(collectionsQuery(scope)))
          : [],
        has("analytics")
          ? load("Events", queryClient.fetchQuery(trackersQuery(scope)))
          : [],
      ]);
      return [
        ...projectPlaces(project, names[projectId]),
        ...collections.map(
          (collection): Place => ({
            ...inProject,
            kind: "collection",
            label: collection.name,
            detail: `Collection in ${names[projectId]}`,
            href: `${CONSOLE_URLS.compose}/projects/${projectId}?collection=${collection.id}`,
          }),
        ),
        ...trackers.map(
          (tracker): Place => ({
            ...inProject,
            kind: "event",
            label: tracker.eventName,
            detail: `Event in ${names[projectId]}`,
            href: `${CONSOLE_URLS.analytics}/trackers`,
          }),
        ),
      ];
    }),
  );
  return { places: [...PAGES, ...found.flat()], missing: [...missing] };
}
