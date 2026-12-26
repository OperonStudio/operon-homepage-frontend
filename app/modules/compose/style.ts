import { css } from "@morph-css/kit";

// ── Version history ─────────────────────────────────────────────────────────

export const historyStyle = css({
  flex: "1 1 480px",
  boxSizing: "border-box",
  minWidth: 0,
  margin: 0,
  padding: "34px 32px 8px",
  listStyle: "none",
  borderRadius: "var(--operon-radius-xl)",
  backgroundColor: "var(--operon-color-surface-sunken)",
  fontSize: "15px",
  "@media (max-width: 580px)": { flexBasis: "100%", padding: "28px 20px 4px" },
});

export const versionStyle = css({ display: "flex", gap: "18px" });

export const railStyle = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "12px",
});

export const railDotStyle = css({
  boxSizing: "border-box",
  width: "12px",
  height: "12px",
  marginTop: "6px",
  borderRadius: "50%",
  border: "2px solid var(--operon-color-mark)",
  backgroundColor: "var(--operon-color-surface)",
  "&[data-live='true']": {
    borderColor: "var(--operon-color-text)",
    backgroundColor: "var(--operon-color-text)",
  },
});

export const railLineStyle = css({
  flex: 1,
  width: "2px",
  backgroundColor: "var(--operon-color-border)",
});

export const versionBodyStyle = css({
  display: "flex",
  alignItems: "flex-start",
  flex: 1,
  gap: "12px",
  minWidth: 0,
  paddingBottom: "26px",
});

export const versionTextStyle = css({ flex: 1, minWidth: 0 });
export const versionTitleStyle = css({ fontWeight: 500 });
export const versionAuthorStyle = css({
  fontSize: "14px",
  color: "var(--operon-color-text-muted)",
});

// ── Environments ────────────────────────────────────────────────────────────

export const introStyle = css({ marginBottom: "48px" });

export const environmentsStyle = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "16px",
});

export const environmentStyle = css({
  display: "flex",
  flexDirection: "column",
  flex: "1 1 220px",
  gap: "30px",
  boxSizing: "border-box",
  minWidth: 0,
  padding: "20px 22px",
});

export const arrowStyle = css({
  display: "flex",
  color: "var(--operon-color-text-muted)",
  // Cards stack below this width, so the arrow points down the stack.
  "@media (max-width: 860px)": {
    width: "100%",
    justifyContent: "center",
    transform: "rotate(90deg)",
  },
});

export const environmentHeadStyle = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  fontSize: "16px",
  fontWeight: 600,
});

export const environmentVersionStyle = css({
  fontSize: "34px",
  letterSpacing: "-0.04em",
  fontWeight: 600,
});

export const environmentNoteStyle = css({
  fontSize: "15px",
  color: "var(--operon-color-text-muted)",
});

// ── Code ────────────────────────────────────────────────────────────────────

export const codeStyle = css({
  margin: 0,
  padding: "28px 30px",
  borderRadius: "var(--operon-radius-xl)",
  overflowX: "auto",
  backgroundColor: "var(--operon-color-primary)",
  color: "var(--operon-ink-text)",
  fontFamily: "var(--operon-typography-mono)",
  fontSize: "14.5px",
  lineHeight: 1.8,
  "@media (max-width: 480px)": { padding: "22px 20px", fontSize: "13px" },
});

export const codeCommentStyle = css({ color: "var(--operon-ink-text-faint)" });
export const codeValueStyle = css({ color: "var(--operon-ink-code)" });
