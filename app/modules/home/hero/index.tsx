import { Badge, Button, OperonMark } from "@operonstudio/ui";
import { useId } from "react";
import { ContentGlyph, PageGlyph, RuleGlyph } from "../../site/glyphs";
import { Lamp } from "../../site/lamp";
import { StartLink } from "../../site/start-link";
import { Status } from "../../site/status";
import {
  merge,
  siteButtonQuietStyle,
  siteButtonStyle,
  windowStyle,
  wrapStyle,
} from "../../site/style";
import { useWords } from "../../site-content";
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
    title: "Version",
    before: "14",
    after: "15",
    Icon: PageGlyph,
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
        Ready in Development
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
  const { step, isLive, request, play, promoteOrRestore } = useHeroDemo();
  const words = useWords()["homepage-hero"];
  const shop = isLive ? SHOP.after : SHOP.before;
  const [lamps, desks, basket] = shop.nav;

  return (
    <>
      <section {...merge(wrapStyle, classes.openingStyle)}>
        <div {...classes.leadStyle}>
          <h1 {...classes.titleStyle}>{words.headline}</h1>
          <p {...classes.audienceStyle}>
            For teams and solo builders who want to change their live site
            without a release.
          </p>
        </div>
        <div {...classes.introStyle}>
          <p {...classes.introTextStyle}>{words.intro}</p>
          <StartLink />
          <p {...classes.connectStyle}>
            Connects with a small SDK or your coding agent.
          </p>
        </div>
      </section>

      <div {...classes.sceneStyle}>
        <Rings />
        <div {...merge(windowStyle, classes.shopStyle)}>
          <div {...classes.addressStyle}>
            <span {...classes.addressNameStyle}>
              halden.shop/arc-lamp
              <Badge color="neutral">Example shop</Badge>
            </span>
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
            <OperonMark size={22} />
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
              onClick={promoteOrRestore}
              aria-disabled={step < STEP.ready}
              data-undo={isLive}
              data-pressed={step === STEP.promoting}
            >
              {isLive ? "Restore 14" : "Promote"}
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
