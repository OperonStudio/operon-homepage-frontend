import { css } from "@morph-css/kit";

export const openingStyle = css({
  position: "relative",
  zIndex: 1,
  display: "flex",
  flexWrap: "wrap",
  alignItems: "flex-end",
  columnGap: "72px",
  rowGap: "28px",
  paddingTop: "88px",
  paddingBottom: "44px",
  "@media (max-width: 700px)": { paddingTop: "48px" },
});

export const leadStyle = css({
  flex: "999 1 620px",
  minWidth: 0,
  "@media (max-width: 700px)": { flexBasis: "100%" },
});

export const titleStyle = css({
  margin: 0,
  fontSize: "clamp(48px, 6.5vw, 92px)",
  lineHeight: 0.95,
  letterSpacing: "-0.052em",
  fontWeight: 600,
  textWrap: "balance",
});

export const audienceStyle = css({
  margin: "24px 0 0",
  fontSize: "19px",
  lineHeight: 1.5,
  textWrap: "balance",
});

export const introStyle = css({
  flex: "1 1 340px",
  minWidth: 0,
  "@media (max-width: 480px)": { flexBasis: "100%" },
});

export const introTextStyle = css({
  margin: "0 0 24px",
  fontSize: "19px",
  lineHeight: 1.5,
  color: "var(--operon-color-text-muted)",
});

export const connectStyle = css({
  margin: "14px 0 0",
  fontSize: "15px",
  lineHeight: 1.5,
  color: "var(--operon-color-text-muted)",
});

// The 1001-1300 and 1000 ranges must not overlap: the compiler decides which
// media query comes last, not the order they are written in.
export const sceneStyle = css({
  position: "relative",
  height: "720px",
  "@media (max-width: 1000px)": {
    height: "auto",
    padding: "0 20px 16px",
  },
});

export const ringsStyle = css({
  position: "absolute",
  top: "-120px",
  right: 0,
  bottom: 0,
  left: 0,
  overflow: "hidden",
  pointerEvents: "none",
});

// ── The shop ────────────────────────────────────────────────────────────────

export const shopStyle = css({
  position: "absolute",
  left: "50%",
  top: "36px",
  display: "flex",
  flexDirection: "column",
  width: "980px",
  height: "600px",
  marginLeft: "-610px",
  "@media (min-width: 1001px) and (max-width: 1300px)": {
    left: 0,
    width: "calc(100% - 200px)",
    marginLeft: "20px",
  },
  "@media (max-width: 1000px)": {
    position: "relative",
    top: 0,
    left: 0,
    width: "100%",
    height: "auto",
    marginLeft: 0,
    marginBottom: "14px",
  },
});

export const addressStyle = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "4px 10px",
  minHeight: "42px",
  boxSizing: "border-box",
  padding: "8px 16px",
  backgroundColor: "var(--operon-color-surface-sunken)",
  borderBottom: "1px solid var(--operon-color-border)",
  fontSize: "13px",
  color: "var(--operon-color-text-muted)",
});

export const addressNameStyle = css({
  display: "flex",
  alignItems: "center",
  gap: "10px",
});

export const shopNavStyle = css({
  display: "flex",
  alignItems: "center",
  gap: "22px",
  minHeight: "54px",
  // Clears the change panel, which overlaps this corner.
  padding: "0 176px 0 26px",
  "@media (min-width: 1001px) and (max-width: 1300px)": {
    padding: "0 244px 0 26px",
  },
  fontSize: "14px",
  color: "var(--operon-color-text-muted)",
  "@media (max-width: 1000px)": { padding: "0 20px", gap: "16px" },
});

export const shopNameStyle = css({
  marginRight: "auto",
  fontSize: "17px",
  letterSpacing: "-0.02em",
  fontWeight: 600,
  color: "var(--operon-color-text)",
});

export const shopBasketStyle = css({ color: "var(--operon-color-text)" });

export const shopBodyStyle = css({
  display: "flex",
  flex: 1,
  flexWrap: "wrap",
  // The panel overlaps more of the window here; keep the words clear of it.
  "@media (min-width: 1001px) and (max-width: 1300px)": {
    paddingRight: "224px",
  },
});

export const shopPictureStyle = css({
  display: "flex",
  alignItems: "flex-end",
  justifyContent: "center",
  flex: "1 1 300px",
  minWidth: 0,
  minHeight: "280px",
  background:
    "linear-gradient(var(--lamp-table), var(--lamp-table)) bottom / 100% 68px no-repeat var(--lamp-wall)",
});

export const shopLampStyle = css({
  width: "min(420px, 100%)",
  aspectRatio: "420 / 400",
});

export const shopTextStyle = css({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  flex: "1 1 260px",
  gap: "14px",
  boxSizing: "border-box",
  minWidth: 0,
  padding: "34px 34px 30px",
  "@media (max-width: 1000px)": { padding: "26px 24px" },
});

export const shopTitleStyle = css({
  fontSize: "40px",
  lineHeight: 1.02,
  letterSpacing: "-0.035em",
  fontWeight: 600,
});

export const shopDescriptionStyle = css({
  maxWidth: "240px",
  fontSize: "16px",
  lineHeight: 1.5,
  color: "var(--operon-color-text-muted)",
  textWrap: "balance",
});

export const shopPriceStyle = css({
  display: "flex",
  alignItems: "baseline",
  gap: "10px",
  fontSize: "24px",
  letterSpacing: "-0.02em",
  fontWeight: 500,
});

export const shopWasStyle = css({
  fontSize: "17px",
  color: "var(--operon-color-text-muted)",
});

export const shopButtonStyle = css({
  display: "inline-flex",
  alignItems: "center",
  alignSelf: "flex-start",
  minHeight: "46px",
  padding: "0 20px",
  borderRadius: "var(--operon-radius-full)",
  backgroundColor: "var(--operon-color-primary)",
  color: "var(--operon-color-text-inverse)",
  fontSize: "15px",
  fontWeight: 500,
});

// ── The change ──────────────────────────────────────────────────────────────

export const panelStyle = css({
  position: "absolute",
  left: "50%",
  top: "88px",
  boxSizing: "border-box",
  width: "384px",
  marginLeft: "226px",
  padding: "18px 20px 20px",
  "@media (min-width: 1001px) and (max-width: 1300px)": {
    left: "auto",
    right: "20px",
    marginLeft: 0,
  },
  "@media (max-width: 1000px)": {
    position: "relative",
    top: 0,
    left: 0,
    right: 0,
    width: "100%",
    marginLeft: 0,
  },
});

export const panelHeadStyle = css({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginBottom: "14px",
});

export const panelTitleStyle = css({
  flex: 1,
  fontSize: "15px",
  fontWeight: 600,
});

export const requestStyle = css({
  boxSizing: "border-box",
  minHeight: "68px",
  marginBottom: "14px",
  padding: "12px 14px",
  borderRadius: "var(--operon-radius-md)",
  backgroundColor: "var(--operon-color-surface-sunken)",
  fontSize: "15px",
  lineHeight: 1.45,
});

export const caretStyle = css({
  display: "inline-block",
  width: "2px",
  height: "17px",
  marginLeft: "1px",
  verticalAlign: "-3px",
  backgroundColor: "var(--operon-color-accent)",
});

export const partStyle = css({
  display: "flex",
  gap: "12px",
  padding: "13px 0",
  borderTop: "1px solid var(--operon-color-border)",
  opacity: 0,
  transform: "translateY(8px)",
  transition: "opacity .35s ease, transform .35s cubic-bezier(.2, .8, .2, 1)",
  "&[data-shown='true']": { opacity: 1, transform: "none" },
});

export const partIconStyle = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "28px",
  height: "28px",
  borderRadius: "var(--operon-radius-sm)",
  backgroundColor: "var(--operon-color-surface-sunken)",
});

export const partTextStyle = css({
  flex: 1,
  minWidth: 0,
  fontSize: "14px",
  lineHeight: 1.45,
});

export const partTitleStyle = css({ fontWeight: 500 });
export const partBeforeStyle = css({ color: "var(--operon-color-text-muted)" });
export const partAfterStyle = css({ color: "var(--operon-color-success)" });

export const actionsStyle = css({
  display: "flex",
  gap: "8px",
  marginTop: "8px",
});

export const approveStyle = css({
  "&&": {
    flex: 1,
    transitionProperty: "background-color, transform",
    transitionDuration: "200ms, 120ms",
  },
  "&&[data-pressed='true']": { transform: "scale(0.96)" },
  "&&[aria-disabled='true']": {
    backgroundColor: "var(--operon-color-disabled)",
    color: "var(--operon-color-disabled-text)",
    cursor: "default",
  },
  "&&[data-undo='true']": {
    backgroundColor: "var(--operon-color-border-subtle)",
    color: "var(--operon-color-text)",
  },
  "&&[data-undo='true']:hover": {
    backgroundColor: "var(--operon-color-border)",
  },
});
