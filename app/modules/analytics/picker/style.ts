import { css } from "@morph-css/kit";

export const columnsStyle = css({ display: "flex", flex: 1, flexWrap: "wrap" });

export const pageStyle = css({
  display: "flex",
  flexDirection: "column",
  flex: "2 1 460px",
  gap: "14px",
  boxSizing: "border-box",
  minWidth: 0,
  padding: "22px",
  backgroundColor: "var(--operon-color-surface-sunken)",
  "@media (max-width: 560px)": { flexBasis: "100%", padding: "16px" },
});

export const hintStyle = css({
  display: "flex",
  alignItems: "center",
  gap: "8px",
  color: "var(--operon-color-text-muted)",
});

export const shopStyle = css({
  display: "flex",
  flex: 1,
  flexWrap: "wrap",
  overflow: "hidden",
});

export const pictureStyle = css({
  display: "flex",
  alignItems: "flex-end",
  justifyContent: "center",
  flex: "1 1 230px",
  minWidth: 0,
  minHeight: "330px",
  boxSizing: "border-box",
  padding: "18px 18px 10px",
  background:
    "linear-gradient(var(--lamp-table), var(--lamp-table)) bottom / 100% 68px no-repeat var(--lamp-wall)",
});

/** The outline the inspector draws. It sits on top of the page's own element. */
export const targetStyle = css({
  display: "block",
  margin: 0,
  padding: 0,
  border: 0,
  background: "none",
  color: "inherit",
  font: "inherit",
  textAlign: "left",
  cursor: "pointer",
  borderRadius: "var(--operon-radius-md)",
  transition: "box-shadow .15s",
  boxShadow:
    "0 0 0 4px transparent, 0 0 0 5px color-mix(in srgb, var(--operon-color-accent) 28%, transparent)",
  "&[aria-pressed='true']": {
    boxShadow:
      "0 0 0 4px var(--operon-color-surface), 0 0 0 6px var(--operon-color-accent)",
  },
});

export const roundTargetStyle = css({
  "&&": { borderRadius: "var(--operon-radius-full)" },
});

export const photoTargetStyle = css({
  "&&": { width: "min(330px, 100%)", aspectRatio: "420 / 400" },
});

export const textStyle = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  justifyContent: "center",
  flex: "1 1 210px",
  gap: "15px",
  boxSizing: "border-box",
  minWidth: 0,
  padding: "28px",
});

export const titleStyle = css({
  fontSize: "33px",
  lineHeight: 1.02,
  letterSpacing: "-0.035em",
  fontWeight: 600,
});

export const descriptionStyle = css({
  fontSize: "15px",
  color: "var(--operon-color-text-muted)",
});

export const priceStyle = css({ fontSize: "20px", fontWeight: 500 });

export const buyStyle = css({
  display: "inline-flex",
  alignItems: "center",
  minHeight: "46px",
  padding: "0 20px",
  borderRadius: "var(--operon-radius-full)",
  backgroundColor: "var(--operon-color-primary)",
  color: "var(--operon-color-text-inverse)",
  fontSize: "15px",
  fontWeight: 500,
});

export const deliveryStyle = css({
  display: "flex",
  alignItems: "center",
  gap: "8px",
  minHeight: "44px",
  padding: "0 6px",
  fontSize: "14px",
  color: "var(--operon-color-text-muted)",
});

// ── What it counted ─────────────────────────────────────────────────────────

export const resultStyle = css({
  display: "flex",
  flexDirection: "column",
  flex: "1 1 300px",
  gap: "18px",
  boxSizing: "border-box",
  minWidth: 0,
  padding: "22px",
  borderLeft: "1px solid var(--operon-color-border)",
  "@media (max-width: 480px)": { flexBasis: "100%", borderLeft: "none" },
});

export const eventRowStyle = css({
  display: "flex",
  alignItems: "center",
  gap: "8px",
  marginBottom: "8px",
});

export const eventStyle = css({
  flex: 1,
  minWidth: 0,
  overflowWrap: "anywhere",
  fontFamily: "var(--operon-typography-mono)",
  fontWeight: 500,
});

export const ruledStyle = css({
  borderTop: "1px solid var(--operon-color-border)",
  paddingTop: "14px",
});

export const totalStyle = css({
  fontSize: "42px",
  lineHeight: 1,
  letterSpacing: "-0.045em",
  fontWeight: 600,
});

export const totalNoteStyle = css({
  marginTop: "6px",
  color: "var(--operon-color-text-muted)",
});

export const daysStyle = css({ display: "flex", gap: "7px" });

export const dayStyle = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "flex-end",
  flex: 1,
  gap: "7px",
  height: "150px",
  fontSize: "12px",
  color: "var(--operon-color-text-muted)",
  fontVariantNumeric: "tabular-nums",
});

export const dayBarStyle = css({
  width: "100%",
  maxWidth: "26px",
  borderRadius: "var(--operon-radius-xs) var(--operon-radius-xs) 0 0",
  backgroundColor: "var(--operon-color-accent)",
  transition: "height .35s cubic-bezier(.2, .8, .2, 1)",
});

export const placeStyle = css({
  display: "grid",
  gridTemplateColumns: "76px minmax(0, 1fr) 48px",
  alignItems: "center",
  gap: "12px",
  minHeight: "32px",
});

export const placeTrackStyle = css({
  display: "flex",
  height: "7px",
  borderRadius: "var(--operon-radius-xs)",
  overflow: "hidden",
  backgroundColor: "var(--operon-color-border-subtle)",
});

export const placeBarStyle = css({
  backgroundColor: "var(--operon-color-mark-strong)",
  transition: "width .35s",
});

export const placeCountStyle = css({
  textAlign: "right",
  fontVariantNumeric: "tabular-nums",
});
