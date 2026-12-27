import { css } from "@morph-css/kit";
import { Check, X } from "@operonstudio/icons";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { type Fact, FactList } from "../site/fact-list";
import {
  inkBandStyle,
  inkHeadingStyle,
  inkPaddingStyle,
  inkTextStyle,
  linkButtonOnInkStyle,
  linkButtonStyle,
  merge,
  splitStyle,
  splitTextStyle,
  splitTopStyle,
  wrapStyle,
} from "../site/style";

const more = css({ marginTop: "28px" });
const allowed = css({ display: "flex", color: "var(--operon-ink-success)" });
const refused = css({ display: "flex", color: "var(--operon-ink-danger)" });

const Allowed = () => (
  <span {...allowed}>
    <Check size={18} strokeWidth={2.6} role="img" aria-label="Allowed" />
  </span>
);

const TOOLS: Fact[] = [
  {
    name: "get_workspace",
    note: "What is there already",
    lead: <Allowed />,
  },
  {
    name: "save_collection",
    note: "Content, in Development",
    lead: <Allowed />,
  },
  {
    name: "save_rule",
    note: "Who sees it, in Development",
    lead: <Allowed />,
  },
  {
    name: "simulate_visitor",
    note: "What a visitor would see",
    lead: <Allowed />,
  },
  {
    name: "publish",
    note: "People only",
    lead: (
      <span {...refused}>
        <X size={18} strokeWidth={2.6} role="img" aria-label="Not allowed" />
      </span>
    ),
    off: true,
  },
];

/** The home page opens this with a link to the rest. */
export const Agents = () => (
  <AgentLimits>
    <Link
      to="/agents"
      data-operon-id="agents"
      {...merge(linkButtonStyle, linkButtonOnInkStyle, more)}
    >
      Connect an agent
    </Link>
  </AgentLimits>
);

export const AgentLimits = ({ children }: { children?: ReactNode }) => (
  <section id="agents" {...inkBandStyle}>
    <div {...merge(wrapStyle, inkPaddingStyle, splitStyle, splitTopStyle)}>
      <div {...splitTextStyle}>
        <h2 {...inkHeadingStyle}>Give agents the keyboard, not the switch.</h2>
        <p {...inkTextStyle}>
          Connect Claude Code, or another MCP client. It can look, build and
          test in Development. Publishing isn’t a permission you turn off. The
          tool doesn’t exist.
        </p>
        {children}
      </div>
      <FactList facts={TOOLS} />
    </div>
  </section>
);
