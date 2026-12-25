import { css } from "@morph-css/kit";

export const introStyle = css({ "&&": { maxWidth: "540px" } });

export const readersStyle = css({
  padding: "26px 28px 20px",
  "@media (max-width: 480px)": { padding: "22px 20px 16px" },
});

export const readerStyle = css({
  padding: "22px 0",
  borderTop: "1px solid var(--operon-color-border)",
});

export const readerHeadStyle = css({
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  gap: "12px",
  marginBottom: "12px",
  fontSize: "17px",
  fontWeight: 500,
});

export const readerCountStyle = css({
  fontSize: "30px",
  letterSpacing: "-0.04em",
  fontWeight: 600,
  fontVariantNumeric: "tabular-nums",
});

export const readerTrackStyle = css({
  display: "flex",
  height: "12px",
  borderRadius: "var(--operon-radius-sm)",
  overflow: "hidden",
  backgroundColor: "var(--operon-color-border-subtle)",
});

export const peopleBarStyle = css({
  width: "100%",
  backgroundColor: "var(--operon-color-primary)",
});

export const agentsBarStyle = css({
  width: "15%",
  backgroundColor: "var(--operon-color-accent)",
});

export const noteStyle = css({
  paddingTop: "14px",
  borderTop: "1px solid var(--operon-color-border)",
  fontSize: "14px",
  color: "var(--operon-color-text-muted)",
});
