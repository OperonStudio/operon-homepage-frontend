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
  "Visitor in Spain",
  "Rule “Country is Spain” matches",
  "They get the Spanish version",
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
        Operon keeps your copy, and the rules for who sees it, outside your
        code. Change them in Development, promote them, and they are live.
      </p>
    </div>
    <div {...classes.stepsStyle}>
      <Step
        title="Try it as any visitor"
        text="Describe a visitor and see what they would get, and which rule decided it."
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
        title="A person makes it live"
        text="Promoting copies the content and its rules together, exactly as you tested them."
      >
        <div {...classes.approvalStyle}>
          <Avatar fallback="MK" {...classes.personStyle} />
          <div {...classes.personTextStyle}>
            <div {...classes.mediumStyle}>Mira promoted</div>
            <div {...mutedStyle}>To Production</div>
          </div>
          <Status tone="live" withDot>
            Live
          </Status>
        </div>
      </Step>
      <Step
        title="Go back in one click"
        text="Every save is a version. Restoring an old one never needs a release."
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
          Who sees it
        </div>
      </Step>
    </div>
  </section>
);
