import { Check, Undo2 } from "@operonstudio/icons";
import { Avatar } from "@operonstudio/ui";
import type { ReactNode } from "react";
import { ContentGlyph, RuleGlyph } from "../../site/glyphs";
import { Status } from "../../site/status";
import {
  floatingCardStyle,
  headingStyle,
  merge,
  mutedStyle,
  sectionStyle,
  textStyle,
  wrapStyle,
} from "../../site/style";
import * as classes from "./style";

const CHECKS = [
  "Fields match the schema",
  "You can edit production",
  "No other rule matches Spain",
];

const row = (first: boolean) =>
  first ? classes.rowStyle : merge(classes.rowStyle, classes.nextRowStyle);

const Step = ({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: ReactNode;
}) => (
  <div {...classes.stepStyle}>
    <div {...classes.pictureStyle}>
      <div {...merge(floatingCardStyle, classes.cardStyle)}>{children}</div>
    </div>
    <h3 {...classes.titleStyle}>{title}</h3>
    <p {...classes.textStyle}>{text}</p>
  </div>
);

export const ChangeSteps = () => (
  <section {...merge(wrapStyle, sectionStyle)}>
    <div {...classes.introStyle}>
      <h2 {...merge(headingStyle, classes.headingStyle)}>
        A release is a lot of ceremony for a price.
      </h2>
      <p {...textStyle}>
        Operon treats copy, a rule and an event as one change. It is drafted,
        checked and approved in one place, then it is simply on.
      </p>
    </div>
    <div {...classes.stepsStyle}>
      <Step
        title="It checks before you do"
        text="Schema, permissions and rule clashes are tested while the draft is written."
      >
        {CHECKS.map((check, i) => (
          <div key={check} {...row(i === 0)}>
            <span {...classes.checkStyle}>
              <Check size={16} strokeWidth={2.6} />
            </span>
            {check}
          </div>
        ))}
      </Step>
      <Step
        title="One owner says yes"
        text="Every part goes live together. If one part fails, none of it does."
      >
        <div {...classes.approvalStyle}>
          <Avatar fallback="MK" {...classes.personStyle} />
          <div {...classes.personTextStyle}>
            <div {...classes.mediumStyle}>Mira approved</div>
            <div {...mutedStyle}>Copy, rule and event</div>
          </div>
          <Status tone="live" withDot>
            Live
          </Status>
        </div>
      </Step>
      <Step
        title="Undo puts it all back"
        text="Each change is one version, so going back is one click and never a new release."
      >
        <div {...merge(row(true), classes.mediumStyle)}>
          <Undo2 size={16} strokeWidth={2} />
          Version 14 restored
        </div>
        <div {...merge(row(false), mutedStyle)}>
          <ContentGlyph />
          Copy and price
        </div>
        <div {...merge(row(false), mutedStyle)}>
          <RuleGlyph />
          Rule and event
        </div>
      </Step>
    </div>
  </section>
);
