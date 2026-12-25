import {
  ChevronDown,
  ChevronRight,
  KeyRound,
  Search,
  Settings,
} from "@operonstudio/icons";
import { OperonMark } from "@operonstudio/ui";
import type { ReactNode } from "react";
import {
  ChangesGlyph,
  ContentGlyph,
  EventGlyph,
  PageGlyph,
  ResultsGlyph,
  RuleGlyph,
} from "../glyphs";
import { merge } from "../style";
import * as classes from "./style";

const NAV = [
  { label: "Changes", Icon: ChangesGlyph, count: 2 },
  { label: "Content", Icon: ContentGlyph },
  { label: "Rules", Icon: RuleGlyph },
  { label: "Events", Icon: EventGlyph },
  { label: "Results", Icon: ResultsGlyph },
];

const PAGES = [
  { label: "arc-lamp", count: 3 },
  { label: "plinth-desk", count: 2 },
  { label: "home-banner", count: 4 },
  { label: "delivery-note", count: 1 },
];

interface ConsoleFrameProps {
  section: "Content" | "Events";
  /** What is open, after the section in the breadcrumb. */
  current: string;
  /** Highlighted under "Product pages". */
  page?: string;
  status?: ReactNode;
  minHeight: number;
  children: ReactNode;
}

/**
 * A picture of the console around a working example. Everything it draws itself
 * is hidden from assistive technology, because none of it does anything.
 */
export const ConsoleFrame = ({
  section,
  current,
  page,
  status,
  minHeight,
  children,
}: ConsoleFrameProps) => (
  <div {...classes.frameStyle} style={{ minHeight }}>
    <div {...classes.sideStyle} aria-hidden="true">
      <div {...classes.workspaceStyle}>
        <span {...classes.workspaceMarkStyle}>
          <OperonMark size={18} />
        </span>
        <span {...classes.growStyle}>Halden</span>
        <ChevronDown size={14} />
      </div>
      <div {...classes.searchStyle}>
        <Search size={16} />
        <span {...classes.growStyle}>Search</span>
        <span {...classes.smallStyle}>Ctrl K</span>
      </div>
      <div {...classes.groupStyle}>
        {NAV.map(({ label, Icon, count }) => (
          <div
            key={label}
            {...classes.itemStyle}
            data-active={label === section}
          >
            <Icon />
            <span {...classes.growStyle}>{label}</span>
            {count && <span {...classes.itemCountStyle}>{count}</span>}
          </div>
        ))}
      </div>
      <div {...classes.groupStyle}>
        <div {...classes.groupTitleStyle}>Product pages</div>
        {PAGES.map(({ label, count }) => (
          <div
            key={label}
            {...classes.pageItemStyle}
            data-active={label === page}
          >
            <PageGlyph size={15} />
            <span {...classes.growStyle}>{label}</span>
            <span {...classes.pageCountStyle}>{count}</span>
          </div>
        ))}
      </div>
      <div {...classes.groupEndStyle}>
        <div {...classes.itemStyle}>
          <KeyRound size={16} />
          API keys
        </div>
        <div {...classes.itemStyle}>
          <Settings size={16} />
          Settings
        </div>
      </div>
    </div>
    <div {...classes.mainStyle}>
      <div {...classes.topbarStyle} aria-hidden="true">
        <span {...classes.crumbStyle}>
          <span {...classes.crumbMutedStyle}>{section}</span>
          <span {...classes.crumbMutedStyle}>
            <ChevronRight size={13} />
          </span>
          <span {...classes.crumbCurrentStyle}>{current}</span>
          {status}
        </span>
        <span {...classes.drawnButtonStyle}>
          Production
          <ChevronDown size={13} />
        </span>
        <span {...merge(classes.drawnButtonStyle, classes.drawnButtonInkStyle)}>
          Propose change
        </span>
      </div>
      {children}
    </div>
  </div>
);
