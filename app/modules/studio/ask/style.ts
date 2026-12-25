import { css } from "@morph-css/kit";

export const logStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "32px",
  width: "100%",
  maxWidth: "720px",
  margin: "0 auto",
});

export const turnStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  minWidth: 0,
});

export const questionStyle = css({
  alignSelf: "flex-end",
  maxWidth: "85%",
  margin: 0,
  padding: "8px 14px",
  borderRadius: "var(--operon-radius-lg)",
  backgroundColor: "var(--operon-color-primary-light)",
  fontSize: "var(--operon-font-size-md)",
  fontWeight: 400,
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
});

export const textStyle = css({ margin: 0, overflowWrap: "anywhere" });

/** What is asked now. It takes the focus once the last button is gone. */
export const lineStyle = css({
  margin: 0,
  fontWeight: 500,
  outline: "none",
  overflowWrap: "anywhere",
});

export const hintStyle = css({
  margin: "-8px 0 0",
  fontSize: "var(--operon-font-size-sm)",
  color: "var(--operon-color-text-muted)",
});

export const optionsStyle = css({
  display: "flex",
  flexWrap: "wrap",
  gap: "8px",
  // A long name breaks instead of running off a phone.
  "& > button": {
    maxWidth: "100%",
    height: "auto",
    minHeight: "36px",
    paddingTop: "6px",
    paddingBottom: "6px",
    whiteSpace: "normal",
    overflowWrap: "anywhere",
    textAlign: "left",
  },
});

export const manyStyle = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "12px",
  width: "100%",
});

export const answerStyle = css({
  display: "block",
  // Leaves room for the label on a phone.
  maxWidth: "34vw",
  whiteSpace: "normal",
  overflowWrap: "anywhere",
  textAlign: "right",
});

/** A name with a quiet line under it. */
export const placeStyle = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  minWidth: 0,
  whiteSpace: "normal",
  overflowWrap: "anywhere",
  "& > span:last-child": { fontSize: "var(--operon-font-size-sm)" },
});

export const placeLinksStyle = css({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "flex-end",
  gap: "4px 14px",
});

export const chatStyle = css({
  "&&": {
    justifyContent: "flex-start",
    maxWidth: "100%",
    minWidth: 0,
    color: "var(--operon-color-text)",
  },
});

export const chatTitleStyle = css({
  overflow: "hidden",
  textOverflow: "ellipsis",
});
