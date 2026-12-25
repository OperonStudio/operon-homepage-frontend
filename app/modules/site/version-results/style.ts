import { css } from "@morph-css/kit";

export const cardStyle = css({ padding: "18px 22px 8px" });

export const tableStyle = css({
  width: "100%",
  borderCollapse: "collapse",
  fontSize: "14px",
});

export const headStyle = css({
  padding: "0 0 10px 12px",
  fontSize: "13px",
  fontWeight: 400,
  textAlign: "left",
  color: "var(--operon-color-text-muted)",
});

export const headNumberStyle = css({ "&&": { textAlign: "right" } });

export const cellStyle = css({
  height: "54px",
  padding: "0 0 0 12px",
  borderTop: "1px solid var(--operon-color-border)",
});

export const versionStyle = css({
  width: "44px",
  "@media (max-width: 560px)": { width: "24px" },
  "&&": {
    paddingLeft: 0,
    color: "var(--operon-color-text-muted)",
  },
});

export const nameStyle = css({
  "&&": { fontWeight: 500, textAlign: "left" },
});

export const shareStyle = css({
  width: "32%",
  "@media (max-width: 560px)": { width: "26%" },
});

export const numberStyle = css({
  width: "60px",
  "@media (max-width: 560px)": { width: "44px" },
  "&&": {
    textAlign: "right",
    fontVariantNumeric: "tabular-nums",
  },
});

export const trackStyle = css({
  display: "flex",
  height: "8px",
  borderRadius: "var(--operon-radius-xs)",
  overflow: "hidden",
  backgroundColor: "var(--operon-color-border-subtle)",
});

export const barStyle = css({
  backgroundColor: "var(--operon-color-mark)",
  "&[data-best='true']": { backgroundColor: "var(--operon-color-accent)" },
});
