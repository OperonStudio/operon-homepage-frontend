import { Button, Panel, PanelRow, writeScope } from "@operonstudio/ui";
import { Link } from "@tanstack/react-router";
import { type RefObject, useEffect, useState } from "react";
import { linkStyle, mutedStyle } from "../style";
import type { Turn } from "./chats";
import type { Flow, FlowKey } from "./flows";
import { ClosedGuide, OpenGuide } from "./guide";
import type { Place, Reply } from "./reply";
import * as classes from "./style";
import type { Guide } from "./use-guide";

interface ConversationProps {
  turns: Turn[];
  /** The question whose answer is being looked up. */
  searching?: string;
  flows: Record<FlowKey, Flow>;
  guide: Guide;
  /** Whether the last turn is waiting for an answer. */
  isAsking: boolean;
  composer: RefObject<HTMLTextAreaElement | null>;
}

/** The open chat, the newest answer last. */
export const Conversation = ({
  turns,
  searching,
  flows,
  guide,
  isAsking,
  composer,
}: ConversationProps) => {
  // The newest answer sits right above the message box.
  useEffect(() => {
    if (turns.length > 0 || searching) {
      window.scrollTo(0, document.body.scrollHeight);
    }
  }, [turns, searching]);

  return (
    <div role="log" aria-label="Conversation" {...classes.logStyle}>
      {turns.map(({ id, question, reply, draft }, index) => (
        <section key={id} {...classes.turnStyle}>
          <h2 {...classes.questionStyle}>{question}</h2>
          {draft &&
            (isAsking && index === turns.length - 1 ? (
              <OpenGuide guide={guide} composer={composer} />
            ) : (
              <ClosedGuide flow={flows[draft.flow]} draft={draft} />
            ))}
          {reply && <Answer reply={reply} />}
        </section>
      ))}
      {searching && (
        <section {...classes.turnStyle}>
          <h2 {...classes.questionStyle}>{searching}</h2>
          <p {...classes.textStyle}>Searching…</p>
        </section>
      )}
    </div>
  );
};

const SHOWN = 6;

function Answer({ reply: { text, places } }: { reply: Reply }) {
  const [isAll, setIsAll] = useState(false);
  if (!places) return <p {...classes.textStyle}>{text}</p>;
  return (
    <Panel title={text}>
      {places.slice(0, isAll ? undefined : SHOWN).map((place) => (
        <PanelRow
          key={`${place.href} ${place.label}`}
          label={
            <span {...classes.placeStyle}>
              <span>{place.label}</span>
              <span {...mutedStyle}>{place.detail}</span>
            </span>
          }
          value={<PlaceLinks place={place} />}
        />
      ))}
      {!isAll && places.length > SHOWN && (
        <Button variant="ghost" size="sm" onClick={() => setIsAll(true)}>
          Show all {places.length}
        </Button>
      )}
    </Panel>
  );
}

function PlaceLinks({ place }: { place: Place }) {
  const switchScope = () => {
    if (place.projectId) writeScope("project", place.projectId);
    if (place.environmentId) writeScope("environment", place.environmentId);
  };
  const open = {
    "aria-label": `Open ${place.label}, ${place.detail}`,
    onClick: switchScope,
    children: "Open",
    ...linkStyle,
  };
  return (
    <span {...classes.placeLinksStyle}>
      {place.href.startsWith("/") ? (
        <Link to={place.href} {...open} />
      ) : (
        <a href={place.href} {...open} />
      )}
      <a
        href={place.href}
        target="_blank"
        rel="noopener"
        aria-label={`Open ${place.label}, ${place.detail}, in new window`}
        onClick={switchScope}
        {...linkStyle}
      >
        Open in new window
      </a>
    </span>
  );
}
