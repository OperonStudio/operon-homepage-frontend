import { css } from "@morph-css/kit";

export const frameStyle = css({
  display: "flex",
  fontSize: "14px",
  textAlign: "left",
  backgroundColor: "var(--operon-color-surface)",
});

export const sideStyle = css({
  display: "flex",
  flexDirection: "column",
  flex: "none",
  gap: "18px",
  boxSizing: "border-box",
  width: "236px",
  padding: "14px 12px",
  backgroundColor: "var(--operon-color-surface-sunken)",
  borderRight: "1px solid var(--operon-color-border)",
  "@media (max-width: 860px)": { display: "none" },
});

export const workspaceStyle = css({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  minHeight: "40px",
  padding: "0 8px",
  fontSize: "15px",
  fontWeight: 600,
});

export const workspaceMarkStyle = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "26px",
  height: "26px",
  borderRadius: "var(--operon-radius-sm)",
  backgroundColor: "var(--operon-color-primary)",
  color: "var(--operon-color-text-inverse)",
});

export const growStyle = css({ flex: 1, minWidth: 0 });

export const searchStyle = css({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  minHeight: "36px",
  padding: "0 10px",
  borderRadius: "var(--operon-radius-md)",
  backgroundColor: "var(--operon-color-surface)",
  boxShadow: "var(--operon-shadow-xs)",
  color: "var(--operon-color-text-muted)",
});

export const smallStyle = css({ fontSize: "12px" });

export const groupStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "2px",
});

export const groupEndStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "2px",
  marginTop: "auto",
});

export const groupTitleStyle = css({
  padding: "0 10px 4px",
  fontSize: "13px",
  color: "var(--operon-color-text-muted)",
});

export const itemStyle = css({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  minHeight: "34px",
  padding: "0 10px",
  borderRadius: "var(--operon-radius-sm)",
  fontWeight: 500,
  color: "var(--operon-color-text-muted)",
  "&[data-active='true']": {
    color: "var(--operon-color-text)",
    backgroundColor: "var(--operon-color-primary-light)",
  },
});

export const pageItemStyle = css({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  minHeight: "32px",
  padding: "0 10px",
  borderRadius: "var(--operon-radius-sm)",
  color: "var(--operon-color-text-muted)",
  "&[data-active='true']": {
    fontWeight: 500,
    color: "var(--operon-color-text)",
    backgroundColor: "var(--operon-color-surface)",
    boxShadow: "var(--operon-shadow-sm)",
  },
});

export const itemCountStyle = css({
  minWidth: "20px",
  borderRadius: "var(--operon-radius-sm)",
  backgroundColor: "var(--operon-color-accent)",
  color: "var(--operon-color-text-inverse)",
  fontSize: "12px",
  lineHeight: "20px",
  textAlign: "center",
});

export const pageCountStyle = css({
  fontSize: "13px",
  fontWeight: 400,
  color: "var(--operon-color-text-muted)",
});

export const mainStyle = css({
  display: "flex",
  flexDirection: "column",
  flex: 1,
  minWidth: 0,
});

export const topbarStyle = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  columnGap: "12px",
  rowGap: "8px",
  boxSizing: "border-box",
  minHeight: "56px",
  padding: "8px 20px",
  borderBottom: "1px solid var(--operon-color-border)",
});

export const crumbStyle = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "8px",
  marginRight: "auto",
});

export const crumbMutedStyle = css({
  display: "flex",
  color: "var(--operon-color-text-muted)",
});

export const crumbCurrentStyle = css({ fontWeight: 600 });

/** Drawn, not real: a control in a picture of the console. */
export const drawnButtonStyle = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "7px",
  minHeight: "34px",
  padding: "0 13px",
  borderRadius: "var(--operon-radius-md)",
  fontSize: "14px",
  fontWeight: 500,
  backgroundColor: "var(--operon-color-surface)",
  boxShadow: "var(--operon-shadow-xs)",
  whiteSpace: "nowrap",
});

export const drawnButtonInkStyle = css({
  "&&": {
    backgroundColor: "var(--operon-color-primary)",
    color: "var(--operon-color-text-inverse)",
    boxShadow: "none",
  },
});
