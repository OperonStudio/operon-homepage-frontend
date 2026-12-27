import { Button } from "@operonstudio/ui";
import { useState, useSyncExternalStore } from "react";
import {
  asksForPrivacy,
  hasOptedOut,
  randomId,
  setOptOut,
  subscribeToOptOut,
} from "../tracking/opt-out";
import * as classes from "./style";

const nothing = () => "";
/** The SDK makes the id a moment after the page opens, and tells nobody. */
const watch = (listener: () => void) => {
  const timer = setInterval(listener, 1000);
  return () => clearInterval(timer);
};
const no = () => false;

export const OptOut = () => {
  const isOut = useSyncExternalStore(subscribeToOptOut, hasOptedOut, no);
  const id = useSyncExternalStore(watch, randomId, nothing);
  const isPrivate = useSyncExternalStore(subscribeToOptOut, asksForPrivacy, no);
  const [isSaving, setIsSaving] = useState(false);

  const change = async () => {
    setIsSaving(true);
    // Without the SDK the cookie alone still stops the counting.
    await setOptOut(!isOut).catch(() => {});
    setIsSaving(false);
  };

  return (
    <section id="opt-out" aria-label="Opt out" {...classes.panelStyle}>
      <output {...classes.stateStyle}>
        {isOut
          ? "You opted out. We count nothing in this browser."
          : isPrivate
            ? "Your browser sends Global Privacy Control, so we count nothing."
            : "We count page views and some clicks in this browser."}
      </output>
      <p {...classes.noteStyle}>
        This covers our site and the Compose console. A console that is open in
        another tab stops when you go to another page in it.
      </p>
      {id && !isOut && (
        <p {...classes.noteStyle}>
          Random id of this browser: <code>{id}</code>
        </p>
      )}
      <Button variant="outline" onClick={change} loading={isSaving}>
        {isOut ? "Allow counting again" : "Opt out"}
      </Button>
    </section>
  );
};
