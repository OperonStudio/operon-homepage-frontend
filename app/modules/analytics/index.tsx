import { Link } from "@tanstack/react-router";
import { type Fact, FactList } from "../site/fact-list";
import {
  captionStyle,
  cardHeadStyle,
  floatingCardStyle,
  headingStyle,
  inkBandStyle,
  inkHeadingStyle,
  inkPaddingStyle,
  inkTextStyle,
  linkButtonStyle,
  merge,
  mutedStyle,
  openingStyle,
  openingTextStyle,
  sectionStyle,
  splitPictureStyle,
  splitStyle,
  splitTextStyle,
  splitTopStyle,
  stageInnerStyle,
  stageStyle,
  strongStyle,
  sunkenBandStyle,
  sunkenPaddingStyle,
  textStyle,
  titleStyle,
  windowStyle,
  wrapStyle,
} from "../site/style";
import { VersionResults } from "../site/version-results";
import { Picker } from "./picker";
import * as classes from "./style";

const READERS = [
  { name: "People", count: "4,120", bar: classes.peopleBarStyle },
  { name: "AI agents", count: "610", bar: classes.agentsBarStyle },
];

const FACTS: Fact[] = [
  { lead: "event", name: "arc_add_to_basket", note: "The name you gave it" },
  { lead: "element", name: "add-to-basket", note: "What was clicked" },
  { lead: "version", name: "15", note: "What they were reading" },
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

    <section {...merge(wrapStyle, sectionStyle, splitStyle)}>
      <div {...splitTextStyle}>
        <h2 {...headingStyle}>Know which words did it.</h2>
        <p {...textStyle}>
          Every event carries the version the visitor saw. So a result belongs
          to a sentence, not to a week.
        </p>
      </div>
      <div {...splitPictureStyle}>
        <VersionResults />
      </div>
    </section>

    <section {...sunkenBandStyle}>
      <div {...merge(wrapStyle, sunkenPaddingStyle, splitStyle)}>
        <div {...splitTextStyle}>
          <h2 {...headingStyle}>Some of your readers are not people.</h2>
          <p {...textStyle}>
            Agents read pages without running scripts, so most tools miss them.
            Operon serves the content, so it can count them on their own line.
          </p>
        </div>
        <div
          {...merge(splitPictureStyle, floatingCardStyle, classes.readersStyle)}
        >
          <div {...cardHeadStyle}>
            <span {...strongStyle}>Who read arc-lamp</span>
            <span {...mutedStyle}>Example data</span>
          </div>
          {READERS.map(({ name, count, bar }) => (
            <div key={name} {...classes.readerStyle}>
              <div {...classes.readerHeadStyle}>
                {name}
                <span {...classes.readerCountStyle}>{count}</span>
              </div>
              <div {...classes.readerTrackStyle}>
                <span {...bar} />
              </div>
            </div>
          ))}
          <div {...classes.noteStyle}>
            Agents are recognised by how they identify themselves, so treat this
            as an estimate.
          </div>
        </div>
      </div>
    </section>

    <section {...inkBandStyle}>
      <div {...merge(wrapStyle, inkPaddingStyle, splitStyle, splitTopStyle)}>
        <div {...splitTextStyle}>
          <h2 {...inkHeadingStyle}>Four facts, and you can read them all.</h2>
          <p {...inkTextStyle}>
            An event says what happened, where, and to which version. Add your
            own fields when you need them.
          </p>
        </div>
        <FactList facts={FACTS} leadWidth={96} />
      </div>
    </section>
  </>
);
