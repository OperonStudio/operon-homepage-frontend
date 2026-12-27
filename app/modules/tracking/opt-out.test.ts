// @vitest-environment jsdom
import { beforeEach, expect, it, vi } from "vitest";
import { hasOptedOut, setOptOut, subscribeToOptOut } from "./opt-out";

const calls: string[] = [];
vi.mock("@operon-studio/sdk", () => ({
  optOut: () => calls.push("optOut"),
  optIn: () => calls.push("optIn"),
}));

beforeEach(() => {
  calls.length = 0;
});

it("remembers an opt out, and tells the page after the SDK has stopped", async () => {
  const unsubscribe = subscribeToOptOut(() => calls.push(`told`));
  expect(hasOptedOut()).toBe(false);

  await setOptOut(true);
  expect(hasOptedOut()).toBe(true);
  expect(calls).toEqual(["optOut", "told"]);

  await setOptOut(false);
  expect(hasOptedOut()).toBe(false);
  expect(calls).toEqual(["optOut", "told", "optIn", "told"]);
  unsubscribe();
});
