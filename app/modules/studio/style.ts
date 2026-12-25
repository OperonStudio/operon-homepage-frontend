import { css } from "@morph-css/kit";

export const sectionStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
});

export const headingStyle = css({
  margin: 0,
  fontSize: "var(--operon-font-size-lg)",
  fontWeight: 600,
  letterSpacing: "-0.02em",
});

export const inlineStyle = css({
  display: "inline-flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "8px",
});

export const formStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "16px",
});

export const mutedStyle = css({ color: "var(--operon-color-text-muted)" });

export const monoStyle = css({
  fontFamily: "var(--operon-typography-mono)",
  fontSize: "var(--operon-font-size-sm)",
});

export const tilesStyle = css({
  display: "grid",
  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
  gap: "12px",
  "@media (max-width: 860px)": {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
});

export const panelsStyle = css({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  alignItems: "start",
  gap: "16px",
  "@media (max-width: 860px)": {
    gridTemplateColumns: "minmax(0, 1fr)",
  },
});

export const linkStyle = css({
  fontSize: "var(--operon-font-size-sm)",
  fontWeight: 500,
  color: "var(--operon-color-accent)",
  textDecoration: "none",
  "&:hover": { textDecoration: "underline" },
});
