import { css, cx } from "@morph-css/kit";
import { Chip } from "@operonstudio/ui";

const shape = css({
  "&&": {
    height: "26px",
    padding: "0 9px",
    borderRadius: "var(--operon-radius-sm)",
    fontSize: "13px",
    borderColor: "transparent",
  },
});

const tones = {
  live: css({ "&&": { color: "var(--operon-color-success)" } }),
  ready: css({
    "&&": {
      backgroundColor: "var(--operon-color-info-ghost)",
      color: "var(--operon-color-info)",
    },
  }),
  idle: css({
    "&&": {
      backgroundColor: "var(--operon-color-border-subtle)",
      color: "var(--operon-color-text-muted)",
    },
  }),
};

const dot = css({
  width: "7px",
  height: "7px",
  borderRadius: "50%",
  backgroundColor: "currentColor",
});

interface StatusProps {
  tone: keyof typeof tones;
  /** Green dot. Only for something that is live right now. */
  withDot?: boolean;
  announce?: boolean;
  children: string;
}

export const Status = ({ tone, withDot, announce, children }: StatusProps) => (
  <Chip
    variant="subtle"
    color="success"
    size="sm"
    className={cx(shape.className, tones[tone].className)}
    startIcon={withDot ? <span {...dot} /> : undefined}
    aria-live={announce ? "polite" : undefined}
  >
    {children}
  </Chip>
);
