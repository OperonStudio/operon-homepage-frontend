import type { ComponentType } from "react";
import { CONSOLE_URLS } from "#/common/products";
import { ContentGlyph, EventGlyph } from "../site/glyphs";
import type { Project } from "./api";

interface Product {
  /** What the API calls it in a project's `products`. */
  value: string;
  label: string;
  description: string;
  /** One plain sentence on what it does. */
  about: string;
  Icon: ComponentType<{ size?: number }>;
  href: string;
  /** What a project has in this product, and where that is. */
  project: { label: string; href: (projectId: string) => string };
}

/** What a project can be set up for. The API may name others. */
export const PRODUCTS: Product[] = [
  {
    value: "compose",
    label: "Compose",
    description: "Content and rules",
    about: "Write your site’s content and choose who sees which version.",
    Icon: ContentGlyph,
    href: `${CONSOLE_URLS.compose}/projects`,
    project: {
      label: "Content",
      href: (id) => `${CONSOLE_URLS.compose}/projects/${id}`,
    },
  },
  {
    value: "analytics",
    label: "Analytics",
    description: "Events",
    about: "See what people do on your site.",
    Icon: EventGlyph,
    href: `${CONSOLE_URLS.analytics}/dashboard`,
    project: {
      label: "Events",
      href: () => `${CONSOLE_URLS.analytics}/dashboard`,
    },
  },
];

/** Absent products mean every product: projects predate the field. */
export const uses = (project: Project, product: string) =>
  project.products?.includes(product) ?? true;
