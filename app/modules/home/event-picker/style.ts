import { css } from "@morph-css/kit";

export const stackStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
});

export const linkStyle = css({ marginTop: "26px" });

export const cardStyle = css({
  boxSizing: "border-box",
  minHeight: "300px",
  padding: "26px",
  overflow: "hidden",
});

export const productStyle = css({
  display: "flex",
  alignItems: "center",
  gap: "24px",
});

export const pictureStyle = css({
  flex: "none",
  width: "150px",
  height: "150px",
  borderRadius: "var(--operon-radius-lg)",
  overflow: "hidden",
  backgroundColor: "var(--lamp-wall)",
  "@media (max-width: 480px)": { width: "104px", height: "104px" },
});

export const productTextStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
});

export const productTitleStyle = css({
  fontSize: "26px",
  letterSpacing: "-0.03em",
  fontWeight: 600,
  "@media (max-width: 480px)": { fontSize: "22px" },
});

export const pickedStyle = css({
  position: "relative",
  alignSelf: "flex-start",
  "&::after": {
    content: "''",
    position: "absolute",
    inset: "-6px",
    border: "2px solid var(--operon-color-accent)",
    borderRadius: "var(--operon-radius-md)",
  },
});

export const productButtonStyle = css({
  display: "inline-flex",
  alignItems: "center",
  minHeight: "44px",
  padding: "0 20px",
  borderRadius: "var(--operon-radius-full)",
  backgroundColor: "var(--operon-color-primary)",
  color: "var(--operon-color-text-inverse)",
  fontSize: "15px",
  fontWeight: 500,
  whiteSpace: "nowrap",
});

export const nameCardStyle = css({
  maxWidth: "300px",
  marginTop: "26px",
  marginLeft: "60px",
  padding: "14px 16px",
  fontSize: "14px",
  "@media (max-width: 480px)": { marginLeft: 0 },
});

export const nameTitleStyle = css({ marginBottom: "10px", fontWeight: 600 });

export const nameStyle = css({
  display: "flex",
  alignItems: "center",
  minHeight: "38px",
  padding: "0 12px",
  borderRadius: "var(--operon-radius-sm)",
  boxShadow: "inset 0 0 0 1.5px var(--operon-color-accent)",
  fontFamily: "var(--operon-typography-mono)",
  fontSize: "13px",
});
