import { css } from "@morph-css/kit";

export const actionsStyle = css({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "12px",
});

export const setupStyle = css({
  display: "flex",
  flexDirection: "column",
  fontSize: "15px",
});

export const othersStyle = css({
  margin: "32px 0 6px",
  fontSize: "15px",
  fontWeight: 500,
});

export const otherStyle = css({
  borderBottom: "1px solid var(--operon-color-border)",
  "&[open]": { paddingBottom: "20px" },
});

export const summaryStyle = css({
  padding: "13px 0",
  cursor: "pointer",
  "&:hover": { color: "var(--operon-color-text-muted)" },
});

export const howStyle = css({
  margin: "0 0 16px",
  paddingLeft: "20px",
  lineHeight: 1.6,
  color: "var(--operon-color-text-muted)",
});

export const promptStyle = css({ marginTop: "28px" });

export const stepsStyle = css({
  margin: 0,
  padding: 0,
  listStyle: "none",
});

export const stepStyle = css({
  padding: "22px 0",
  borderTop: "1px solid var(--operon-color-border)",
});

export const stepTitleStyle = css({
  margin: "0 0 4px",
  fontSize: "20px",
  letterSpacing: "-0.02em",
  fontWeight: 600,
});
