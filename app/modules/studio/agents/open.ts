import { writeScope } from "@operonstudio/ui";
import { CONSOLE_URLS } from "#/common/products";

/** What a link to a place in Operon carries. */
export interface OpenSearch {
  workspace?: string;
  project?: string;
  environment?: string;
  product?: string;
  path?: string;
}

/** The address it stands for, or Studio when it stands for none of ours. */
export function placeOf({ product = "", path = "" }: OpenSearch): string {
  const isOurs =
    Object.hasOwn(CONSOLE_URLS, product) && /^\/(?![/\\])/.test(path);
  return isOurs
    ? `${CONSOLE_URLS[product as keyof typeof CONSOLE_URLS]}${path}`
    : "/studio";
}

/** Goes there, with the workspace, project and environment it is in. */
export function open(search: OpenSearch) {
  for (const level of ["workspace", "project", "environment"] as const) {
    const id = search[level];
    if (id) writeScope(level, id);
  }
  window.location.replace(placeOf(search));
}

export const openHref = (search: OpenSearch) =>
  `/studio/open?${new URLSearchParams({ ...search })}`;
