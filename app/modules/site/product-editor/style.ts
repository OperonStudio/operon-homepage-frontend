import { css } from "@morph-css/kit";

export const tabsStyle = css({
  display: "flex",
  gap: "22px",
  padding: "0 20px",
  borderBottom: "1px solid var(--operon-color-border)",
  color: "var(--operon-color-text-muted)",
});

export const tabStyle = css({
  padding: "12px 0 10px",
  borderBottom: "2px solid transparent",
  "&[data-active='true']": {
    color: "var(--operon-color-text)",
    fontWeight: 500,
    borderBottomColor: "var(--operon-color-text)",
  },
});

export const columnsStyle = css({ display: "flex", flex: 1, flexWrap: "wrap" });

export const variantsStyle = css({
  display: "flex",
  flexDirection: "column",
  flex: "1 1 210px",
  gap: "8px",
  boxSizing: "border-box",
  minWidth: 0,
  padding: "18px 14px",
  borderRight: "1px solid var(--operon-color-border)",
});

export const variantStyle = css({
  "&&": {
    borderColor: "var(--operon-color-border)",
    borderRadius: "var(--operon-radius-md)",
    padding: 0,
    backgroundColor: "var(--operon-color-surface)",
    fontSize: "14px",
  },
  "&&:focus-visible": {
    outline: "2px solid var(--operon-color-focus-ring)",
    outlineOffset: "2px",
  },
  "&&[aria-pressed='true']": {
    borderColor: "var(--operon-color-accent)",
    backgroundColor: "var(--operon-color-accent-light)",
    boxShadow: "inset 0 0 0 0.5px var(--operon-color-accent)",
  },
});

export const variantLabelStyle = css({ display: "block", fontWeight: 500 });

export const variantRuleStyle = css({
  display: "block",
  marginTop: "3px",
  fontSize: "13px",
  color: "var(--operon-color-text-muted)",
});

export const addStyle = css({
  display: "flex",
  alignItems: "center",
  gap: "8px",
  minHeight: "40px",
  padding: "0 14px",
  color: "var(--operon-color-text-muted)",
});

export const fieldsStyle = css({
  display: "flex",
  flexDirection: "column",
  flex: "1.2 1 250px",
  gap: "16px",
  boxSizing: "border-box",
  minWidth: 0,
  padding: "20px",
  borderRight: "1px solid var(--operon-color-border)",
});

export const fieldPairStyle = css({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: "12px",
});

export const fieldStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  fontSize: "13px",
  color: "var(--operon-color-text-muted)",
});

/** Reads as an input, but it is a picture of one: nothing here can be typed. */
export const fieldValueStyle = css({
  display: "flex",
  alignItems: "center",
  boxSizing: "border-box",
  minHeight: "40px",
  padding: "0 12px",
  borderRadius: "var(--operon-radius-md)",
  boxShadow: "inset 0 0 0 1px var(--operon-color-control)",
  overflow: "hidden",
  whiteSpace: "nowrap",
  fontSize: "14px",
  fontWeight: 500,
  color: "var(--operon-color-text)",
});

export const previewStyle = css({
  display: "flex",
  flexDirection: "column",
  flex: "1.7 1 330px",
  gap: "14px",
  boxSizing: "border-box",
  minWidth: 0,
  padding: "18px 20px",
  backgroundColor: "var(--operon-color-surface-sunken)",
  "@media (max-width: 480px)": { flexBasis: "100%" },
});

export const pickerStyle = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "10px",
  fontWeight: 500,
});

export const selectWrapStyle = css({ width: "184px" });

export const selectStyle = css({
  "&&": {
    paddingTop: "7px",
    paddingBottom: "7px",
    paddingLeft: "12px",
    borderWidth: "1px",
    borderColor: "var(--operon-color-control)",
    fontWeight: 500,
  },
  "&&:focus": {
    borderColor: "var(--operon-color-focus-ring)",
    boxShadow: "0 0 0 1px var(--operon-color-focus-ring)",
  },
});

export const shopStyle = css({
  display: "flex",
  alignItems: "stretch",
  overflow: "hidden",
  minHeight: "230px",
});

export const shopPictureStyle = css({
  display: "flex",
  alignItems: "flex-end",
  flex: 1,
  minWidth: 0,
  backgroundColor: "var(--lamp-wall)",
});

export const shopTextStyle = css({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  flex: 1,
  gap: "9px",
  minWidth: 0,
  padding: "18px",
});

export const shopTitleStyle = css({
  fontSize: "23px",
  lineHeight: 1.05,
  letterSpacing: "-0.03em",
  fontWeight: 600,
});

export const shopPriceStyle = css({ fontSize: "16px", fontWeight: 500 });

export const shopWasStyle = css({
  marginLeft: "4px",
  fontSize: "13px",
  color: "var(--operon-color-text-muted)",
});

export const shopButtonStyle = css({
  display: "inline-flex",
  alignItems: "center",
  alignSelf: "flex-start",
  minHeight: "34px",
  padding: "0 13px",
  borderRadius: "var(--operon-radius-full)",
  backgroundColor: "var(--operon-color-primary)",
  color: "var(--operon-color-text-inverse)",
  fontSize: "13px",
  fontWeight: 500,
});

export const reasonsStyle = css({ padding: "12px 16px 6px" });

export const reasonsTitleStyle = css({
  paddingBottom: "10px",
  fontWeight: 500,
});

export const reasonStyle = css({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  minHeight: "38px",
  borderTop: "1px solid var(--operon-color-border)",
  color: "var(--operon-color-text-muted)",
  "&[data-matched='true']": { color: "var(--operon-color-text)" },
});

export const reasonDotStyle = css({
  width: "8px",
  height: "8px",
  borderRadius: "50%",
  backgroundColor: "var(--operon-color-disabled)",
  "&[data-matched='true']": {
    backgroundColor: "var(--operon-color-success)",
  },
});

export const reasonLabelStyle = css({ flex: 1 });
export const reasonResultStyle = css({ fontSize: "13px" });
