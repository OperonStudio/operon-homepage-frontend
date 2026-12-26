import { useCallback, useEffect, useRef, useState } from "react";
import { REQUEST } from "./data";

/** The change as it moves along. The order is the order it is shown in. */
export const STEP = {
  listening: 0,
  copy: 1,
  audience: 2,
  ready: 3,
  promoting: 4,
  live: 5,
} as const;

const TYPING_MS = 30;
const START_AFTER_MS = 1600;
const TIMELINE = [
  [2300, STEP.copy],
  [2750, STEP.audience],
  [3200, STEP.ready],
  [4700, STEP.promoting],
  [4950, STEP.live],
] as const;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Plays the change once after the page settles, and again on Replay. With
 * Reduce Motion on nothing plays: the finished change is shown, and Promote
 * and Restore still work.
 */
export const useHeroDemo = () => {
  const [step, setStep] = useState<number>(STEP.live);
  const [typed, setTyped] = useState(REQUEST.length);
  const timers = useRef<number[]>([]);

  const stop = useCallback(() => {
    for (const timer of timers.current) window.clearTimeout(timer);
    timers.current = [];
  }, []);

  const play = useCallback(() => {
    stop();
    if (prefersReducedMotion()) {
      setStep(STEP.live);
      setTyped(REQUEST.length);
      return;
    }
    setStep(STEP.listening);
    setTyped(0);
    const at = (ms: number, run: () => void) =>
      timers.current.push(window.setTimeout(run, ms));
    for (let i = 1; i <= REQUEST.length; i++) {
      at(i * TYPING_MS, () => setTyped(i));
    }
    for (const [ms, next] of TIMELINE) at(ms, () => setStep(next));
  }, [stop]);

  useEffect(() => {
    if (!prefersReducedMotion()) {
      timers.current.push(window.setTimeout(play, START_AFTER_MS));
    }
    return stop;
  }, [play, stop]);

  const isLive = step >= STEP.live;

  const promoteOrRestore = () => {
    if (step < STEP.ready) return;
    stop();
    setTyped(REQUEST.length);
    setStep(isLive ? STEP.ready : STEP.live);
  };

  return {
    step,
    isLive,
    request: REQUEST.slice(0, typed),
    play,
    promoteOrRestore,
  };
};
