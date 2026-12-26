import { css } from "@morph-css/kit";
import type { ReactNode } from "react";

const listStyle = css({
  flex: "1 1 520px",
  minWidth: 0,
  margin: 0,
  padding: 0,
  listStyle: "none",
  fontSize: "15px",
  borderBottom: "1px solid var(--operon-ink-border)",
  "@media (max-width: 640px)": { flexBasis: "100%" },
});

const rowStyle = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  columnGap: "20px",
  rowGap: "4px",
  boxSizing: "border-box",
  minHeight: "58px",
  padding: "14px 0",
  borderTop: "1px solid var(--operon-ink-border)",
});

const leadStyle = css({
  display: "flex",
  flex: "none",
  fontFamily: "var(--operon-typography-mono)",
  fontSize: "14.5px",
  color: "var(--operon-ink-text-subtle)",
});

const nameStyle = css({
  flex: "1 1 140px",
  fontFamily: "var(--operon-typography-mono)",
  "&[data-off='true']": {
    textDecoration: "line-through",
    color: "var(--operon-ink-text-subtle)",
  },
});

const noteStyle = css({
  flex: "1 1 140px",
  color: "var(--operon-ink-text-subtle)",
});

export interface Fact {
  name: string;
  note: string;
  lead: ReactNode;
  off?: boolean;
}

/** Ruled rows on an ink band: a lead, a name in mono, and what it means. */
export const FactList = ({
  facts,
  leadWidth,
}: {
  facts: Fact[];
  leadWidth?: number;
}) => (
  <ul {...listStyle}>
    {facts.map(({ name, note, lead, off }) => (
      <li key={name} {...rowStyle}>
        <span {...leadStyle} style={{ width: leadWidth }}>
          {lead}
        </span>
        <span {...nameStyle} data-off={off}>
          {name}
        </span>
        <span {...noteStyle}>{note}</span>
      </li>
    ))}
  </ul>
);
