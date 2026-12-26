import { PAGES } from "#/common/pages";
import { absolute, SITE_URL } from "#/common/site";

/** For search engines: facts that are also written on the page. */
type StructuredData = Record<string, unknown>;

/**
 * Title, description, canonical address and link preview of a public page.
 *
 * An address that is not in `PAGES` gets a head that says not to list it, so
 * a forgotten entry hides a page instead of publishing half a one.
 */
export const pageHead = (path: string, data: StructuredData[] = []) => {
  const page = PAGES.find((known) => known.path === path);
  if (!page) return privateHead("Operon");
  const { title, description, image } = page;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Operon" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absolute(path) },
      { property: "og:image", content: absolute(image) },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: title },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absolute(path) }],
    scripts: data.map((entry) => ({
      type: "application/ld+json",
      children: JSON.stringify({ "@context": "https://schema.org", ...entry }),
    })),
  };
};

/**
 * For sign-in and Studio. robots.txt must not block these, or a crawler never
 * sees the tag.
 */
export const privateHead = (title: string) => ({
  meta: [{ title }, { name: "robots", content: "noindex" }],
});

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const ORGANIZATION: StructuredData = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "Operon",
  url: absolute("/"),
  logo: absolute("/apple-touch-icon.png"),
};

export const WEBSITE: StructuredData = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Operon",
  url: absolute("/"),
  publisher: { "@id": ORGANIZATION_ID },
};

/** One product, described with the words its own page opens with. */
export const software = (
  name: string,
  path: string,
  category: string,
): StructuredData => ({
  "@type": "SoftwareApplication",
  name,
  url: absolute(path),
  description: PAGES.find((page) => page.path === path)?.description,
  applicationCategory: category,
  operatingSystem: "Web",
  publisher: {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "Operon",
  },
});

export const breadcrumbs = (
  trail: { name: string; path: string }[],
): StructuredData => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map(({ name, path }, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: absolute(path),
  })),
});
