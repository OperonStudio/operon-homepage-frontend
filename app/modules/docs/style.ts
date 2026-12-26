import { css } from "@morph-css/kit";

/**
 * Pages on the left, words in the middle, headings on the right. The article
 * comes first in the document, so on a phone the list of pages follows it.
 */
export const layoutStyle = css({
  display: "grid",
  gridTemplateColumns: "200px minmax(0, 720px) 200px",
  gridTemplateAreas: "'nav article contents'",
  justifyContent: "space-between",
  columnGap: "48px",
  paddingTop: "56px",
  paddingBottom: "112px",
  "@media (max-width: 1180px)": {
    gridTemplateColumns: "200px minmax(0, 720px)",
    gridTemplateAreas: "'nav article'",
    justifyContent: "start",
  },
  "@media (max-width: 860px)": {
    gridTemplateColumns: "minmax(0, 1fr)",
    gridTemplateAreas: "'article' 'nav'",
    rowGap: "48px",
    paddingTop: "32px",
    paddingBottom: "64px",
  },
});

export const articleStyle = css({ gridArea: "article", minWidth: 0 });

export const titleStyle = css({
  margin: "10px 0 14px",
  fontSize: "clamp(34px, 3.9vw, 48px)",
  lineHeight: 1.04,
  letterSpacing: "-0.04em",
  fontWeight: 600,
  textWrap: "balance",
});

export const introStyle = css({
  margin: "0 0 22px",
  fontSize: "19px",
  textWrap: "pretty",
  color: "var(--operon-color-text-muted)",
});

export const toolsStyle = css({
  marginBottom: "28px",
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "18px",
  paddingBottom: "28px",
  borderBottom: "1px solid var(--operon-color-border)",
});

export const quietLinkStyle = css({
  padding: "6px 0",
  fontSize: "14px",
  color: "var(--operon-color-text-muted)",
  "&:hover": { color: "var(--operon-color-text)" },
});

export const endStyle = css({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  gap: "12px 24px",
  marginTop: "56px",
  paddingTop: "22px",
  borderTop: "1px solid var(--operon-color-border)",
  fontSize: "15px",
  color: "var(--operon-color-text-muted)",
});

export const nextStyle = css({
  padding: "6px 0",
  fontWeight: 500,
  color: "var(--operon-color-text)",
});

export const navStyle = css({
  gridArea: "nav",
  position: "sticky",
  top: "32px",
  alignSelf: "start",
  "@media (max-width: 860px)": {
    position: "static",
    paddingTop: "20px",
    borderTop: "1px solid var(--operon-color-border)",
  },
});

export const listStyle = css({ margin: 0, padding: 0, listStyle: "none" });

export const navLinkStyle = css({
  display: "block",
  padding: "7px 0",
  fontSize: "15px",
  textDecoration: "none",
  color: "var(--operon-color-text-muted)",
  "&:hover": { color: "var(--operon-color-text)" },
  "&[aria-current='page']": {
    fontWeight: 500,
    color: "var(--operon-color-text)",
  },
  "@media (max-width: 860px)": { padding: "11px 0" },
});

export const contentsStyle = css({
  gridArea: "contents",
  position: "sticky",
  top: "32px",
  alignSelf: "start",
  "@media (max-width: 1180px)": { display: "none" },
});

export const contentsTitleStyle = css({
  paddingBottom: "8px",
  fontSize: "14px",
  fontWeight: 500,
});

export const contentsLinkStyle = css({
  display: "block",
  padding: "5px 0",
  fontSize: "14px",
  lineHeight: 1.4,
  textDecoration: "none",
  color: "var(--operon-color-text-muted)",
  "&:hover": { color: "var(--operon-color-text)" },
});
