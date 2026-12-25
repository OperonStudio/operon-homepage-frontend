import { ChevronRight } from "@operonstudio/icons";
import { Link } from "@tanstack/react-router";
import { Fragment } from "react";
import { drawnButtonStyle } from "../site/console-frame/style";
import { ProductEditor } from "../site/product-editor";
import { Status } from "../site/status";
import {
  captionStyle,
  floatingCardStyle,
  headingStyle,
  linkButtonStyle,
  merge,
  openingStyle,
  openingTextStyle,
  sectionStyle,
  splitPictureStyle,
  splitStyle,
  splitTextStyle,
  splitTopStyle,
  stageInnerStyle,
  stageStyle,
  sunkenBandStyle,
  sunkenPaddingStyle,
  textStyle,
  titleStyle,
  windowStyle,
  wrapStyle,
} from "../site/style";
import * as classes from "./style";

const HISTORY = [
  {
    title: "Spain price and copy",
    author: "Drafted by Claude Code, approved by Mira",
    live: true,
  },
  { title: "New description", author: "Devansh" },
  { title: "Arc, in black", author: "Mira" },
  { title: "First version", author: "Devansh" },
];

const ENVIRONMENTS = [
  {
    name: "Development",
    status: <Status tone="idle">Open</Status>,
    version: 18,
    note: "Two drafts open",
  },
  {
    name: "Staging",
    status: <Status tone="ready">Ready</Status>,
    version: 16,
    note: "Waiting to be promoted",
  },
  {
    name: "Production",
    status: (
      <Status tone="live" withDot>
        Live
      </Status>
    ),
    version: 15,
    note: "What visitors see now",
  },
];

const Comment = ({ children }: { children: string }) => (
  <span {...classes.codeCommentStyle}>{children}</span>
);
const Value = ({ children }: { children: string }) => (
  <span {...classes.codeValueStyle}>{children}</span>
);

export const ComposePage = () => (
  <>
    <section {...merge(wrapStyle, openingStyle)}>
      <h1 {...titleStyle}>One page, written for each reader.</h1>
      <p {...openingTextStyle}>
        Compose is a content store with the targeting built in. Write the
        versions, say who gets which, and change either without a deploy.
      </p>
      <Link to="/register" {...linkButtonStyle}>
        Start for free
      </Link>
    </section>

    <section {...stageStyle}>
      <div {...merge(wrapStyle, stageInnerStyle)}>
        <div {...windowStyle}>
          <ProductEditor minHeight={620} />
        </div>
        <p {...captionStyle}>
          Choose a visitor and watch the page and its rule change.
        </p>
      </div>
    </section>

    <section {...merge(wrapStyle, sectionStyle, splitStyle, splitTopStyle)}>
      <div {...splitTextStyle}>
        <h2 {...headingStyle}>Every version is still there.</h2>
        <p {...textStyle}>
          Publishing never overwrites. Going back adds a new version from an old
          one, so the history stays true.
        </p>
      </div>
      <ol {...classes.historyStyle}>
        {HISTORY.map(({ title, author, live = false }, i) => (
          <li key={title} {...classes.versionStyle}>
            <span {...classes.railStyle} aria-hidden="true">
              <span {...classes.railDotStyle} data-live={live} />
              {i < HISTORY.length - 1 && <span {...classes.railLineStyle} />}
            </span>
            <div {...classes.versionBodyStyle}>
              <div {...classes.versionTextStyle}>
                <div {...classes.versionTitleStyle}>{title}</div>
                <div {...classes.versionAuthorStyle}>{author}</div>
              </div>
              {live ? (
                <Status tone="live" withDot>
                  Live
                </Status>
              ) : (
                <span {...drawnButtonStyle} aria-hidden="true">
                  Restore
                </span>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>

    <section {...sunkenBandStyle}>
      <div {...merge(wrapStyle, sunkenPaddingStyle)}>
        <div {...classes.introStyle}>
          <h2 {...headingStyle}>Try it somewhere safe first.</h2>
          <p {...textStyle}>
            Each environment keeps its own versions. Promote the one you tested,
            exactly as you tested it.
          </p>
        </div>
        <div {...classes.environmentsStyle}>
          {ENVIRONMENTS.map(({ name, status, version, note }, i) => (
            <Fragment key={name}>
              {i > 0 && (
                <span {...classes.arrowStyle} aria-hidden="true">
                  <ChevronRight size={22} />
                </span>
              )}
              <div {...merge(floatingCardStyle, classes.environmentStyle)}>
                <div {...classes.environmentHeadStyle}>
                  {name}
                  {status}
                </div>
                <div>
                  <div {...classes.environmentVersionStyle}>{version}</div>
                  <div {...classes.environmentNoteStyle}>{note}</div>
                </div>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>

    <section {...merge(wrapStyle, sectionStyle, splitStyle)}>
      <div {...splitTextStyle}>
        <h2 {...headingStyle}>Your code asks once.</h2>
        <p {...textStyle}>
          Send what you know about the visitor. Compose picks the version and
          tells you which one it chose.
        </p>
      </div>
      <div {...splitPictureStyle}>
        {/* ComposeClient in @operonstudio/request/compose. */}
        <pre {...classes.codeStyle}>
          <Comment>
            {"// one read per page, with the visitor's context"}
          </Comment>
          {`
const { data, meta } = await compose.getWithMeta('arc-lamp', {
  country: 'ES',
});

data.title      `}
          <Value>{'// "La lámpara Arc"'}</Value>
          {"\ndata.price      "}
          <Value>{'// "95 €"'}</Value>
          {"\nmeta.version    "}
          <Value>{"// 15"}</Value>
        </pre>
      </div>
    </section>
  </>
);
