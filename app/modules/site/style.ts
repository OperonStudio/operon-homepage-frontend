import { css, cx } from "@morph-css/kit";

/** `css()` returns a class name, so spreading two onto one element keeps only the last. */
export const merge = (...styles: { className?: string }[]) => ({
  className: cx(...styles.map((style) => style.className)),
});

// ── Layout ──────────────────────────────────────────────────────────────────

export const wrapStyle = css({
  boxSizing: "border-box",
  width: "100%",
  maxWidth: "1328px",
  marginLeft: "auto",
  marginRight: "auto",
  paddingLeft: "40px",
  paddingRight: "40px",
  "@media (max-width: 700px)": {
    paddingLeft: "20px",
    paddingRight: "20px",
  },
});

export const sectionStyle = css({
  paddingTop: "128px",
  paddingBottom: "128px",
  "@media (max-width: 700px)": {
    paddingTop: "80px",
    paddingBottom: "80px",
  },
});

export const sunkenBandStyle = css({
  backgroundColor: "var(--operon-color-surface-sunken)",
  borderTop: "1px solid var(--operon-color-border)",
  borderBottom: "1px solid var(--operon-color-border)",
});

export const sunkenPaddingStyle = css({
  paddingTop: "112px",
  paddingBottom: "112px",
  "@media (max-width: 700px)": {
    paddingTop: "72px",
    paddingBottom: "72px",
  },
});

export const inkBandStyle = css({
  backgroundColor: "var(--operon-color-primary)",
  color: "var(--operon-color-text-inverse)",
});

export const inkPaddingStyle = css({
  paddingTop: "120px",
  paddingBottom: "120px",
  "@media (max-width: 700px)": {
    paddingTop: "80px",
    paddingBottom: "80px",
  },
});

/** Words beside a picture. Wraps to one column when either side runs out of room. */
export const splitStyle = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  columnGap: "96px",
  rowGap: "56px",
});

export const splitTopStyle = css({ "&&": { alignItems: "flex-start" } });

export const splitTextStyle = css({
  flex: "1 1 400px",
  minWidth: 0,
  "@media (max-width: 480px)": { flexBasis: "100%" },
});

export const splitPictureStyle = css({
  flex: "1 1 540px",
  minWidth: 0,
  boxSizing: "border-box",
  "@media (max-width: 640px)": { flexBasis: "100%" },
});

// ── Type ────────────────────────────────────────────────────────────────────

export const titleStyle = css({
  margin: "0 0 24px",
  maxWidth: "960px",
  fontSize: "clamp(46px, 6vw, 84px)",
  lineHeight: 0.97,
  letterSpacing: "-0.05em",
  fontWeight: 600,
  textWrap: "balance",
});

export const headingStyle = css({
  margin: "0 0 18px",
  maxWidth: "640px",
  fontSize: "clamp(34px, 3.9vw, 54px)",
  lineHeight: 1.04,
  letterSpacing: "-0.04em",
  fontWeight: 600,
  textWrap: "balance",
});

export const inkHeadingStyle = css({
  margin: "0 0 18px",
  fontSize: "clamp(36px, 4.4vw, 62px)",
  lineHeight: 1,
  letterSpacing: "-0.045em",
  fontWeight: 600,
  textWrap: "balance",
});

export const textStyle = css({
  margin: 0,
  maxWidth: "500px",
  fontSize: "18px",
  lineHeight: 1.55,
  textWrap: "pretty",
  color: "var(--operon-color-text-muted)",
});

export const inkTextStyle = css({
  margin: 0,
  maxWidth: "440px",
  fontSize: "18px",
  lineHeight: 1.55,
  color: "var(--operon-ink-text-muted)",
});

export const captionStyle = css({
  margin: "26px 0 0",
  textAlign: "center",
  fontSize: "16px",
  color: "var(--operon-color-text-muted)",
});

export const mutedStyle = css({ color: "var(--operon-color-text-muted)" });

// ── Links that look like buttons ────────────────────────────────────────────
// `Button` in @operonstudio/ui renders a <button>, and a <button> inside an <a>
// is invalid. It needs a link form; until it has one these match its shape.

export const linkButtonStyle = css({
  display: "inline-flex",
  alignItems: "center",
  minHeight: "44px",
  padding: "0 18px",
  borderRadius: "var(--operon-radius-md)",
  fontSize: "16px",
  fontWeight: 500,
  textDecoration: "none",
  whiteSpace: "nowrap",
  backgroundColor: "var(--operon-color-primary)",
  color: "var(--operon-color-text-inverse)",
  transition: "background-color var(--operon-motion-normal)",
  "&:hover": { backgroundColor: "var(--operon-color-primary-hover)" },
});

export const linkButtonQuietStyle = css({
  "&&": {
    backgroundColor: "var(--operon-color-surface)",
    color: "var(--operon-color-text)",
    boxShadow: "inset 0 0 0 1px var(--operon-color-control)",
  },
  "&&:hover": { backgroundColor: "var(--operon-color-surface-sunken)" },
});

export const linkButtonOnInkStyle = css({
  "&&": {
    backgroundColor: "var(--operon-color-surface)",
    color: "var(--operon-color-text)",
  },
  "&&:hover": { backgroundColor: "var(--operon-color-primary-light)" },
});

/** A real `Button`, at the height and corner the site uses. */
export const siteButtonStyle = css({
  "&&": {
    height: "44px",
    borderRadius: "var(--operon-radius-md)",
    fontSize: "15px",
    fontWeight: 500,
    letterSpacing: "normal",
  },
});

export const siteButtonQuietStyle = css({
  "&&": {
    height: "44px",
    borderRadius: "var(--operon-radius-md)",
    fontSize: "15px",
    fontWeight: 500,
    letterSpacing: "normal",
    borderWidth: "1px",
    borderColor: "var(--operon-color-control)",
  },
});

// ── Surfaces ────────────────────────────────────────────────────────────────

export const floatingCardStyle = css({
  borderRadius: "var(--operon-radius-lg)",
  backgroundColor: "var(--operon-color-surface)",
  boxShadow: "var(--operon-shadow-md)",
});

export const windowStyle = css({
  borderRadius: "var(--operon-radius-xl)",
  overflow: "hidden",
  backgroundColor: "var(--operon-color-surface)",
  boxShadow: "var(--operon-shadow-lg)",
});

export const cardHeadStyle = css({
  display: "flex",
  justifyContent: "space-between",
  gap: "12px",
  paddingBottom: "14px",
  fontSize: "14px",
});

export const strongStyle = css({ fontWeight: 600 });

// ── Product page opening: a centred title over the product itself ───────────

export const openingStyle = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  paddingTop: "96px",
  paddingBottom: "64px",
  textAlign: "center",
  "@media (max-width: 700px)": {
    paddingTop: "56px",
    paddingBottom: "44px",
  },
});

export const openingTextStyle = css({
  margin: "0 0 28px",
  maxWidth: "560px",
  fontSize: "19px",
  color: "var(--operon-color-text-muted)",
  textWrap: "balance",
});

export const stageStyle = css({
  background:
    "linear-gradient(var(--operon-color-surface) 0 38%, var(--operon-color-surface-sunken) 38%)",
});

export const stageInnerStyle = css({
  paddingBottom: "96px",
  "@media (max-width: 700px)": { paddingBottom: "64px" },
});
