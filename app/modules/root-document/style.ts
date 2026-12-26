import { css } from "@morph-css/kit";

export const siteStyle = css({
  display: "flex",
  flexDirection: "column",
  minHeight: "var(--operon-viewport-height, 100vh)",
  // Clips the hero's rings and the closing mark without making a scroll container.
  overflowX: "clip",
  fontSize: "17px",
  lineHeight: 1.5,
  backgroundColor: "var(--operon-color-background)",
  color: "var(--operon-color-text)",
});

export const mainStyle = css({
  display: "flex",
  flexDirection: "column",
  flex: 1,
});
