import { PRODUCTS } from "@operonstudio/ui";
import type { Project } from "./api";

/** Absent products mean every product: projects predate the field. */
export const uses = (project: Pick<Project, "products">, product: string) =>
  project.products?.includes(product) ?? true;

export const productsOf = (project: Pick<Project, "products">) =>
  PRODUCTS.filter(({ value }) => uses(project, value));
