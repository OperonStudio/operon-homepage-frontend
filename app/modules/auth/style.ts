import { css } from "@morph-css/kit";

export const authContainerStyle = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  flex: 1,
  boxSizing: "border-box",
  width: "100%",
  padding: "72px 20px 96px",
  backgroundColor: "var(--operon-color-surface-sunken)",
  "@media (max-width: 700px)": { padding: "32px 20px 48px" },
});

export const authCardStyle = css({
  display: "flex",
  flexDirection: "column",
  boxSizing: "border-box",
  width: "100%",
  maxWidth: "440px",
  padding: "40px",
  borderRadius: "var(--operon-radius-xl)",
  backgroundColor: "var(--operon-color-surface)",
  boxShadow: "var(--operon-shadow-md)",
  "@media (max-width: 700px)": { padding: "28px 24px" },
});

export const authTitleStyle = css({
  margin: "0 0 8px",
  fontSize: "36px",
  lineHeight: 1.04,
  letterSpacing: "-0.04em",
  fontWeight: 600,
});

export const authSubtitleStyle = css({
  marginBottom: "28px",
  color: "var(--operon-color-text-muted)",
});

export const authFormStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "18px",
  width: "100%",
});

export const authFieldStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "6px",
});

export const authLabelStyle = css({ fontSize: "14px", fontWeight: 500 });

export const authLabelRowStyle = css({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
});

export const authInputStyle = css({
  "&&": {
    height: "44px",
    padding: "0 14px",
    borderWidth: "1px",
    borderColor: "var(--operon-color-control)",
  },
  "&&:focus": {
    borderColor: "var(--operon-color-focus-ring)",
    boxShadow: "0 0 0 1px var(--operon-color-focus-ring)",
  },
});

export const authSubmitStyle = css({
  "&&": { marginTop: "6px", fontSize: "16px" },
});

export const authLinkStyle = css({
  fontSize: "14px",
  fontWeight: 500,
  color: "var(--operon-color-accent)",
  textDecoration: "none",
  "&:hover": { textDecoration: "underline" },
});

export const authFooterStyle = css({
  marginTop: "24px",
  fontSize: "14px",
  color: "var(--operon-color-text-muted)",
  textAlign: "center",
});

export const authNoteStyle = css({
  display: "block",
  margin: 0,
  lineHeight: 1.55,
  overflowWrap: "anywhere",
});

export const authErrorStyle = css({
  margin: 0,
  fontSize: "14px",
  color: "var(--operon-color-danger)",
});
