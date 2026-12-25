import { consoleNav, distinctNames } from "@operonstudio/ui";
import type { QueryClient } from "@tanstack/react-query";
import { CONSOLE_URLS } from "#/common/products";
import { collectionsQuery, projectsQuery, trackersQuery } from "../api";
import { PRODUCTS, uses } from "../products";
import type { Place } from "./reply";

const CONSOLES = [
  { key: "studio", label: "Studio" },
  { key: "compose", label: "Compose" },
  { key: "analytics", label: "Analytics" },
] as const;

/** Every screen in the consoles' own menus. */
const PAGES: Place[] = CONSOLES.flatMap(({ key, label }) => {
  const nav = consoleNav({
    current: key,
    urls: CONSOLE_URLS,
    pathname: "",
    link: () => null,
  });
  return [...nav.navGroups.flatMap((group) => group.items), ...nav.footerItems]
    .filter((item) => item.key.startsWith(key))
    .map((item) => ({
      kind: "page",
      label: item.label,
      detail: `Page in ${label}`,
      href: item.href,
    }));
});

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
    projects.map(async ({ id: projectId, ...project }): Promise<Place[]> => {
      const scope = { workspaceId, environmentId, projectId };
      const inProject = { projectId };
      const products = PRODUCTS.filter(({ value }) =>
        uses({ id: projectId, ...project }, value),
      );
      const has = (value: string) =>
        environmentId && products.some((product) => product.value === value);
      const [collections, trackers] = await Promise.all([
        has("compose")
          ? load("Collections", queryClient.fetchQuery(collectionsQuery(scope)))
          : [],
        has("analytics")
          ? load("Events", queryClient.fetchQuery(trackersQuery(scope)))
          : [],
      ]);
      return [
        ...products.map(
          (product): Place => ({
            ...inProject,
            kind: "project",
            label: names[projectId],
            detail: `Project in ${product.label}`,
            href: product.project.href(projectId),
          }),
        ),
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
