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

export const placeStyle = css({
  textDecoration: "none",
  "&:hover": { textDecoration: "underline" },
});
