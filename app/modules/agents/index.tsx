import { CopyBlock } from "@operonstudio/ui";
import { Link } from "@tanstack/react-router";
import { MCP_URL } from "#/common/site";
import { AgentLimits } from "../home/agents";
import { StartLink } from "../site/start-link";
import {
  headingStyle,
  linkButtonQuietStyle,
  linkButtonStyle,
  merge,
  openingStyle,
  openingTextStyle,
  sectionStyle,
  splitPictureStyle,
  splitStyle,
  splitTextStyle,
  splitTopStyle,
  sunkenBandStyle,
  sunkenPaddingStyle,
  textStyle,
  titleStyle,
  wrapStyle,
} from "../site/style";
import { AGENTS, promptFor } from "../studio/agents/prompt";
import * as classes from "./style";

const [CLAUDE_CODE, ...OTHERS] = AGENTS;

const STEPS = [
  {
    title: "It reads",
    text: "What your workspace already has, and the code of your site.",
  },
  {
    title: "It plans",
    text: "The content with its exact words, the rules and the trackers. Operon tells every agent to wait for your yes. The agent does the asking.",
  },
  {
    title: "You approve",
    text: "Say yes, or say what to change. It then builds in Development and changes your site’s code.",
  },
  {
    title: "It proves it",
    text: "It tries each rule as a visitor, clicks what it tracks and looks for the event.",
  },
  {
    title: "You publish",
    text: "Look at it in Development, then promote the content yourself.",
  },
];

export const AgentsPage = () => (
  <>
    <section {...merge(wrapStyle, openingStyle)}>
      <h1 {...titleStyle}>Two commands, then a plan.</h1>
      <p {...openingTextStyle}>
        Your coding agent can set up Operon for you over MCP. It shows you a
        plan, builds in Development, and leaves publishing to you.
      </p>
      <div {...classes.actionsStyle}>
        <StartLink />
        <Link
          to="/docs/$slug"
          data-operon-id="docs"
          params={{ slug: "agent-quickstart" }}
          {...merge(linkButtonStyle, linkButtonQuietStyle)}
        >
          Read the docs
        </Link>
      </div>
    </section>

    <section {...sunkenBandStyle}>
      <div {...merge(wrapStyle, sunkenPaddingStyle, splitStyle, splitTopStyle)}>
        <div {...splitTextStyle}>
          <h2 {...headingStyle}>Connect it in your browser.</h2>
          <p {...textStyle}>
            Run both in your site’s folder. The second opens Operon in your
            browser, where you choose a workspace and allow it. There is no key
            to paste, and it ends after 30 days or when you say so.
          </p>
        </div>
        <div {...merge(splitPictureStyle, classes.setupStyle)}>
          <CopyBlock
            label="Claude Code"
            value={CLAUDE_CODE.setup(MCP_URL).text}
          />
          <h3 {...classes.othersStyle}>Another agent</h3>
          {OTHERS.map((agent) => {
            const { label, text } = agent.setup(MCP_URL);
            return (
              <details key={agent.value} {...classes.otherStyle}>
                <summary {...classes.summaryStyle}>
                  {agent.value === "other" ? "Any MCP client" : agent.label}
                </summary>
                <ol {...classes.howStyle}>
                  {agent.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <CopyBlock label={label} value={text} />
              </details>
            );
          })}
        </div>
      </div>
    </section>

    <section {...merge(wrapStyle, sectionStyle, splitStyle, splitTopStyle)}>
      <div {...splitTextStyle}>
        <h2 {...headingStyle}>You see the plan first.</h2>
        <p {...textStyle}>
          Paste this prompt and answer its questions. It asks for a plan before
          anything is made. Operon cannot check that the agent waited for you,
          so it keeps every agent in Development.
        </p>
        <div {...classes.promptStyle}>
          <CopyBlock label="Prompt" value={promptFor(CLAUDE_CODE, MCP_URL)} />
        </div>
      </div>
      <ol {...merge(splitPictureStyle, classes.stepsStyle)}>
        {STEPS.map(({ title, text }) => (
          <li key={title} {...classes.stepStyle}>
            <h3 {...classes.stepTitleStyle}>{title}</h3>
            <p {...textStyle}>{text}</p>
          </li>
        ))}
      </ol>
    </section>

    <AgentLimits />
  </>
);
