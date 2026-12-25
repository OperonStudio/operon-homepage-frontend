import { Button } from "@operonstudio/ui";
import { Link } from "@tanstack/react-router";
import { useId } from "react";
import { Mark } from "#/common/brand";
import { ContentGlyph, EventGlyph, RuleGlyph } from "../../site/glyphs";
import { Lamp } from "../../site/lamp";
import { Status } from "../../site/status";
import {
  linkButtonStyle,
  merge,
  siteButtonQuietStyle,
  siteButtonStyle,
  windowStyle,
  wrapStyle,
} from "../../site/style";
import { RINGS, SHOP } from "./data";
import { STEP, useHeroDemo } from "./hook";
import * as classes from "./style";

const PARTS = [
  {
    title: "Copy and price",
    before: "The Arc lamp, 119 €",
    after: "La lámpara Arc, 95 €",
    Icon: ContentGlyph,
  },
  {
    title: "Who sees it",
    before: "Everyone",
    after: "Visitors in Spain",
    Icon: RuleGlyph,
  },
  {
    title: "Event",
    before: "Not tracked",
    after: "Counts add to basket",
    Icon: EventGlyph,
  },
];

const ChangeStatus = ({ step }: { step: number }) => {
  if (step >= STEP.live) {
    return (
      <Status tone="live" announce>
        Live
      </Status>
    );
  }
  if (step >= STEP.ready) {
    return (
      <Status tone="ready" announce>
        Ready to approve
      </Status>
    );
  }
  return (
    <Status tone="idle" announce>
      {step > STEP.listening ? "Drafting" : "Listening"}
    </Status>
  );
};

const Rings = () => {
  const id = useId();
  return (
    <div {...classes.ringsStyle} aria-hidden="true">
      <svg
        viewBox="0 0 1440 840"
        preserveAspectRatio="xMidYMid slice"
        width="100%"
        height="100%"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`${id}fade`} cx="50%" cy="58%" r="52%">
            <stop offset="0" stopColor="white" />
            <stop offset="1" stopColor="black" />
          </radialGradient>
          <mask id={`${id}mask`}>
            <rect width="1440" height="840" fill={`url(#${id}fade)`} />
          </mask>
        </defs>
        <g
          mask={`url(#${id}mask)`}
          fill="none"
          stroke="var(--operon-color-accent-line)"
          strokeWidth="1.25"
        >
          {RINGS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </svg>
    </div>
  );
};

export const Hero = () => {
  const { step, isLive, request, play, approveOrUndo } = useHeroDemo();
  const shop = isLive ? SHOP.after : SHOP.before;
  const [lamps, desks, basket] = shop.nav;

  return (
    <>
      <section {...merge(wrapStyle, classes.openingStyle)}>
        <h1 {...classes.titleStyle}>Change your product while it’s running.</h1>
        <div {...classes.introStyle}>
          <p {...classes.introTextStyle}>
            Your team and your agents edit copy, targeting and tracking on the
            live product. You see it, approve it, and can undo it.
          </p>
          <Link to="/register" {...linkButtonStyle}>
            Start for free
          </Link>
        </div>
      </section>

      <div {...classes.sceneStyle}>
        <Rings />
        <div {...merge(windowStyle, classes.shopStyle)}>
          <div {...classes.addressStyle}>
            <span>halden.shop/arc-lamp</span>
            <span>Seen by a visitor in Spain</span>
          </div>
          <div {...classes.shopNavStyle}>
            <span {...classes.shopNameStyle}>Halden</span>
            <span>{lamps}</span>
            <span>{desks}</span>
            <span {...classes.shopBasketStyle}>{basket}</span>
          </div>
          <div {...classes.shopBodyStyle}>
            <div {...classes.shopPictureStyle}>
              <div {...classes.shopLampStyle}>
                <Lamp lit={isLive} />
              </div>
            </div>
            <div {...classes.shopTextStyle}>
              <div {...classes.shopTitleStyle}>{shop.title}</div>
              <div {...classes.shopDescriptionStyle}>{shop.description}</div>
              <div {...classes.shopPriceStyle}>
                {shop.price}
                {shop.was && <s {...classes.shopWasStyle}>{shop.was}</s>}
              </div>
              <span {...classes.shopButtonStyle}>{shop.button}</span>
            </div>
          </div>
        </div>

        <div {...merge(windowStyle, classes.panelStyle)}>
          <div {...classes.panelHeadStyle}>
            <Mark size={22} />
            <span {...classes.panelTitleStyle}>New change</span>
            <ChangeStatus step={step} />
          </div>
          <div {...classes.requestStyle}>
            {request}
            {step === STEP.listening && <span {...classes.caretStyle} />}
          </div>
          {PARTS.map(({ title, before, after, Icon }, i) => (
            <div key={title} {...classes.partStyle} data-shown={step > i}>
              <span {...classes.partIconStyle}>
                <Icon />
              </span>
              <div {...classes.partTextStyle}>
                <div {...classes.partTitleStyle}>{title}</div>
                <div {...classes.partBeforeStyle}>{before}</div>
                <div {...classes.partAfterStyle}>{after}</div>
              </div>
            </div>
          ))}
          <div {...classes.actionsStyle}>
            <Button
              {...merge(siteButtonStyle, classes.approveStyle)}
              onClick={approveOrUndo}
              aria-disabled={step < STEP.ready}
              data-undo={isLive}
              data-pressed={step === STEP.approving}
            >
              {isLive ? "Undo" : "Approve"}
            </Button>
            <Button variant="outline" onClick={play} {...siteButtonQuietStyle}>
              Replay
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};
