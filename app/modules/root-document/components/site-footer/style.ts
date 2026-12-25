import { css } from "@morph-css/kit";

export const bandStyle = css({ position: "relative", overflow: "hidden" });

export const markStyle = css({
  position: "absolute",
  top: "-70px",
  right: "-90px",
  color: "var(--operon-ink-raised)",
});

export const closingStyle = css({
  position: "relative",
  paddingTop: "128px",
  paddingBottom: "120px",
  "@media (max-width: 700px)": {
    paddingTop: "88px",
    paddingBottom: "80px",
  },
});

export const titleStyle = css({
  margin: "0 0 32px",
  maxWidth: "800px",
  fontSize: "clamp(44px, 6vw, 84px)",
  lineHeight: 0.98,
  letterSpacing: "-0.045em",
  fontWeight: 600,
});

export const footerStyle = css({
  position: "relative",
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  columnGap: "28px",
  rowGap: "6px",
  paddingTop: "28px",
  paddingBottom: "40px",
  fontSize: "15px",
  boxShadow: "inset 0 1px 0 var(--operon-ink-border-strong)",
});

export const logoStyle = css({
  marginRight: "auto",
  "@media (max-width: 560px)": { width: "100%", marginBottom: "6px" },
});

export const linkStyle = css({
  padding: "12px 0",
  textDecoration: "none",
  color: "var(--operon-ink-text-muted)",
  "&:hover": { color: "var(--operon-color-text-inverse)" },
});
