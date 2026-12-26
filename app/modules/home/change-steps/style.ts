import { css } from "@morph-css/kit";

export const headingStyle = css({ "&&": { maxWidth: "760px" } });

export const introStyle = css({ marginBottom: "56px" });

export const stepsStyle = css({
  display: "flex",
  flexWrap: "wrap",
  columnGap: "28px",
  rowGap: "40px",
});

export const stepStyle = css({
  flex: "1 1 340px",
  minWidth: 0,
  "@media (max-width: 480px)": { flexBasis: "100%" },
});

export const pictureStyle = css({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  boxSizing: "border-box",
  minHeight: "252px",
  padding: "26px",
  borderRadius: "var(--operon-radius-xl)",
  backgroundColor: "var(--operon-color-surface-sunken)",
});

export const cardStyle = css({ padding: "8px 16px", fontSize: "14px" });

export const rowStyle = css({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  minHeight: "42px",
});

export const nextRowStyle = css({
  borderTop: "1px solid var(--operon-color-border)",
});

export const checkStyle = css({
  display: "flex",
  color: "var(--operon-color-success)",
});

export const mediumStyle = css({ fontWeight: 500 });

export const approvalStyle = css({
  display: "flex",
  alignItems: "center",
  gap: "12px",
  padding: "8px 0",
});

export const personStyle = css({
  "&&": {
    width: "32px",
    height: "32px",
    fontSize: "13px",
    backgroundColor: "var(--operon-color-accent-soft)",
    color: "var(--operon-color-accent-strong)",
  },
});

export const personTextStyle = css({ flex: 1 });

export const titleStyle = css({
  margin: "22px 0 6px",
  fontSize: "20px",
  letterSpacing: "-0.02em",
  fontWeight: 600,
});

export const textStyle = css({
  margin: 0,
  maxWidth: "360px",
  fontSize: "16px",
  lineHeight: 1.5,
  color: "var(--operon-color-text-muted)",
});
