import { Link } from "@tanstack/react-router";
import { type Fact, FactList } from "../site/fact-list";
import {
  captionStyle,
  inkBandStyle,
  inkHeadingStyle,
  inkPaddingStyle,
  inkTextStyle,
  linkButtonStyle,
  merge,
  openingStyle,
  openingTextStyle,
  splitStyle,
  splitTextStyle,
  splitTopStyle,
  stageInnerStyle,
  stageStyle,
  titleStyle,
  windowStyle,
  wrapStyle,
} from "../site/style";
import { Picker } from "./picker";
import * as classes from "./style";

const FACTS: Fact[] = [
  { lead: "event", name: "arc_add_to_basket", note: "The name you gave it" },
  { lead: "element", name: "add-to-basket", note: "What was clicked" },
  { lead: "page", name: "/arc-lamp", note: "Where they were" },
  { lead: "country", name: "ES", note: "Context you send" },
];

export const AnalyticsPage = () => (
  <>
    <section {...merge(wrapStyle, openingStyle)}>
      <h1 {...titleStyle}>Count anything you can point at.</h1>
      <p {...merge(openingTextStyle, classes.introStyle)}>
        Open your live page, pick a button, and it is an event. No tracking
        ticket, and no release to wait for.
      </p>
      <Link to="/register" {...linkButtonStyle}>
        Start for free
      </Link>
    </section>

    <section {...stageStyle}>
      <div {...merge(wrapStyle, stageInnerStyle)}>
        <div {...windowStyle}>
          <Picker />
        </div>
        <p {...captionStyle}>
          Pick the photo, the button or the delivery link. Example data.
        </p>
      </div>
    </section>

    <section {...inkBandStyle}>
      <div {...merge(wrapStyle, inkPaddingStyle, splitStyle, splitTopStyle)}>
        <div {...splitTextStyle}>
          <h2 {...inkHeadingStyle}>Four facts, and you can read them all.</h2>
          <p {...inkTextStyle}>
            An event says what happened, to which element, and on which page.
            Add your own fields when you need them.
          </p>
        </div>
        <FactList facts={FACTS} leadWidth={96} />
      </div>
    </section>
  </>
);
