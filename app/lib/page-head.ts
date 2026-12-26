const SITE_URL = "https://operonstudio.tech";

interface PageHead {
  title: string;
  description: string;
  path: string;
}

/** Title, description, canonical address and link preview for one page. */
export const pageHead = ({ title, description, path }: PageHead) => ({
  meta: [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Operon" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: `${SITE_URL}${path}` },
    { property: "og:image", content: `${SITE_URL}/og.png` },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "Operon" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
  links: [{ rel: "canonical", href: `${SITE_URL}${path}` }],
});
