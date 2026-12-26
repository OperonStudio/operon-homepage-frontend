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

export const linksStyle = css({
  display: "inline-flex",
  flexWrap: "wrap",
  gap: "4px 14px",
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

/** What a button does beside the button, or above it on a phone. */
export const settingStyle = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "12px 24px",
  paddingBottom: "10px",
  "& > :first-child": { flex: "1 1 320px", maxWidth: "70ch", margin: 0 },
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

/** A choice that is a card. */
export const choiceStyle = css({
  display: "grid",
  padding: 0,
  border: "none",
  borderRadius: "var(--operon-radius-lg)",
  background: "none",
  color: "inherit",
  font: "inherit",
  textAlign: "left",
  cursor: "pointer",
});

/** A name with one plain line on what it is. */
export const thingStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "2px",
  minWidth: 0,
  whiteSpace: "normal",
  overflowWrap: "anywhere",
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

/** The question on the page that lets an agent in. */
export const askingStyle = css({
  margin: 0,
  fontSize: "28px",
  lineHeight: 1.15,
  letterSpacing: "-0.03em",
  fontWeight: 600,
  overflowWrap: "anywhere",
});

export const pointsTitleStyle = css({
  margin: "0 0 4px",
  fontSize: "var(--operon-font-size-md)",
  fontWeight: 600,
});

export const pointsStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "4px",
  margin: 0,
  paddingLeft: "20px",
});

/** What to do beside how far it is, or above it where there is no room. */
export const agentStyle = css({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) 300px",
  gap: "32px",
  alignItems: "start",
  "@media (max-width: 1100px)": { gridTemplateColumns: "minmax(0, 1fr)" },
});

export const agentColumnStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "28px",
  minWidth: 0,
});

export const progressStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  minWidth: 0,
  "@media (min-width: 1101px)": { position: "sticky", top: "24px" },
});

export const scrollStyle = css({ overflowX: "auto", padding: "2px" });

export const stepStyle = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "10px",
  color: "var(--operon-color-text-muted)",
  "&[data-done=true]": { color: "var(--operon-color-text)" },
  "&[data-done=true] > :first-child": {
    borderColor: "var(--operon-color-text)",
    backgroundColor: "var(--operon-color-text)",
    color: "var(--operon-color-surface)",
  },
});

export const markStyle = css({
  display: "grid",
  placeItems: "center",
  flex: "none",
  width: "18px",
  height: "18px",
  boxSizing: "border-box",
  border: "1.5px solid var(--operon-color-control)",
  borderRadius: "50%",
});

/** For screen readers only. */
export const hiddenStyle = css({
  position: "absolute",
  width: "1px",
  height: "1px",
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
});
