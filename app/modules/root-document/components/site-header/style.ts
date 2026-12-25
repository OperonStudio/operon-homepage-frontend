import { css } from "@morph-css/kit";

export const headerStyle = css({
  borderBottom: "1px solid var(--operon-color-border)",
  backgroundColor: "var(--operon-color-surface)",
});

export const rowStyle = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  columnGap: "36px",
  minHeight: "72px",
  "@media (max-width: 700px)": { columnGap: "12px", paddingTop: "12px" },
});

export const logoStyle = css({
  display: "flex",
  color: "var(--operon-color-text)",
});

export const navStyle = css({
  display: "flex",
  gap: "28px",
  marginRight: "auto",
  // Drops to its own row, under the logo and the sign-in links.
  "@media (max-width: 700px)": { order: 1, width: "100%", gap: "24px" },
});

export const navLinkStyle = css({
  padding: "12px 0",
  fontSize: "16px",
  textDecoration: "none",
  color: "var(--operon-color-text-muted)",
  "&:hover": { color: "var(--operon-color-text)" },
  "&[aria-current='page']": { color: "var(--operon-color-text)" },
});

export const accountStyle = css({
  display: "flex",
  alignItems: "center",
  gap: "22px",
  "@media (max-width: 700px)": { marginLeft: "auto", gap: "16px" },
});

export const accountLinkStyle = css({
  padding: "12px 0",
  fontSize: "16px",
  textDecoration: "none",
  whiteSpace: "nowrap",
  color: "var(--operon-color-text)",
});

export const signOutStyle = css({
  "&&": {
    padding: "12px 0",
    fontSize: "16px",
    fontWeight: 400,
    letterSpacing: "normal",
  },
});
