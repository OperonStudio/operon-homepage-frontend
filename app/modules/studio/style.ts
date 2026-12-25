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

export const pinnedLinkStyle = css({
  display: "inline-flex",
  alignItems: "center",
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

export const productsStyle = css({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
  gap: "16px",
});

/** The whole card is the link. */
export const productStyle = css({
  display: "grid",
  borderRadius: "var(--operon-radius-lg)",
  color: "inherit",
  textDecoration: "none",
});

export const productBodyStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "6px",
});

export const productNameStyle = css({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  margin: 0,
  "& svg": { width: "20px", height: "20px" },
  fontSize: "var(--operon-font-size-lg)",
  fontWeight: 600,
  letterSpacing: "-0.02em",
});

export const lineStyle = css({ margin: 0 });

/**
 * Sticks to the bottom and still takes up room, so the end of the page is
 * never behind it, however tall it grows.
 */
export const dockStyle = css({
  position: "sticky",
  bottom: 0,
  zIndex: "var(--operon-z-docked)",
  marginTop: "auto",
  padding: "8px 16px max(16px, env(safe-area-inset-bottom))",
  backgroundColor: "var(--operon-color-background)",
  "& > *": { maxWidth: "720px", margin: "0 auto" },
});

export const linkStyle = css({
  fontSize: "var(--operon-font-size-sm)",
  fontWeight: 500,
  color: "var(--operon-color-accent)",
  textDecoration: "none",
  "&:hover": { textDecoration: "underline" },
});
