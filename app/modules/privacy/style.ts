import { css } from "@morph-css/kit";

export const pageStyle = css({
  "&&": { maxWidth: "800px" },
  paddingTop: "56px",
  paddingBottom: "112px",
  "@media (max-width: 860px)": { paddingTop: "32px", paddingBottom: "64px" },
});

export const panelStyle = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "12px",
  margin: "0 0 32px",
  padding: "24px",
  borderRadius: "var(--operon-radius-xl)",
  border: "1px solid var(--operon-color-border)",
  backgroundColor: "var(--operon-color-surface-sunken)",
});

export const stateStyle = css({ margin: 0, fontWeight: 500 });

export const noteStyle = css({
  margin: 0,
  fontSize: "15px",
  lineHeight: 1.5,
  color: "var(--operon-color-text-muted)",
  overflowWrap: "anywhere",
});
