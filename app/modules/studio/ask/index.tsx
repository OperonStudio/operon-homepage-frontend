import { Button, Panel, PanelRow, writeScope } from "@operonstudio/ui";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { linkStyle } from "../style";
import type { Turn } from "./hook";
import type { Place, Reply } from "./reply";
import * as classes from "./style";

/** The questions asked on this page and what was found for each. */
export const Conversation = ({ turns }: { turns: Turn[] }) => {
  // The newest answer sits right above the message box.
  useEffect(() => {
    if (turns.length > 0) window.scrollTo(0, document.body.scrollHeight);
  }, [turns]);

  return (
    <div role="log" aria-label="Conversation" {...classes.logStyle}>
      {turns.map(({ id, question, reply }) => (
        <section key={id} {...classes.turnStyle}>
          <h2 {...classes.questionStyle}>{question}</h2>
          {reply ? (
            <Answer reply={reply} />
          ) : (
            <p {...classes.textStyle}>Searching…</p>
          )}
        </section>
      ))}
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
        <PlaceLink key={`${place.href} ${place.label}`} place={place} />
      ))}
      {!isAll && places.length > SHOWN && (
        <Button variant="ghost" size="sm" onClick={() => setIsAll(true)}>
          Show all {places.length}
        </Button>
      )}
    </Panel>
  );
}

function PlaceLink({ place }: { place: Place }) {
  const row = (
    <PanelRow
      label={<span {...linkStyle}>{place.label}</span>}
      meta={place.detail}
    />
  );
  return place.href.startsWith("/") ? (
    <Link to={place.href} {...classes.placeStyle}>
      {row}
    </Link>
  ) : (
    <a
      href={place.href}
      onClick={() => place.projectId && writeScope("project", place.projectId)}
      {...classes.placeStyle}
    >
      {row}
    </a>
  );
}
