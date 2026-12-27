import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { createReader } from "./reader";
import { pickWords, SHIPPED_WORDS } from "./words";

const URL = "https://compose.example/api/content/operon";
const HERO = { headline: "New headline", intro: "New intro" };

const reader = (apiKey = "opc_test") =>
  createReader({ url: URL, apiKey, waitMs: 500 });

const answers = (hero: unknown, status = 200) =>
  vi.fn(async (url: string) =>
    url.endsWith("/homepage-hero")
      ? Response.json(hero, { status })
      : Response.json({ message: "not found" }, { status: 404 }),
  );

beforeEach(() => {
  vi.useFakeTimers();
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("uses what Operon answers, and keeps the rest", async () => {
  vi.stubGlobal("fetch", answers(HERO));
  const words = await reader()();
  expect(words["homepage-hero"]).toEqual(HERO);
  expect(words["homepage-buttons"]).toEqual(SHIPPED_WORDS["homepage-buttons"]);
});

it("asks nobody without a key", async () => {
  const fetch = answers(HERO);
  vi.stubGlobal("fetch", fetch);
  expect(await reader("")()).toEqual(SHIPPED_WORDS);
  expect(fetch).not.toHaveBeenCalled();
});

it("keeps the shipped words when the key is refused or Operon is down", async () => {
  vi.stubGlobal("fetch", answers({ message: "invalid key" }, 401));
  expect(await reader()()).toEqual(SHIPPED_WORDS);
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("refused")));
  expect(await reader()()).toEqual(SHIPPED_WORDS);
});

it("waits half a second at most, and uses a late answer on the next page", async () => {
  let answer = (_: Response) => {};
  vi.stubGlobal(
    "fetch",
    vi.fn((url: string) =>
      url.endsWith("/homepage-hero")
        ? new Promise<Response>((resolve) => {
            answer = resolve;
          })
        : Promise.reject(new Error("refused")),
    ),
  );
  const read = reader();
  let first: unknown;
  read().then((words) => {
    first = words;
  });
  await vi.advanceTimersByTimeAsync(499);
  expect(first).toBeUndefined();
  await vi.advanceTimersByTimeAsync(1);
  expect(first).toEqual(SHIPPED_WORDS);

  // Nobody else waits while Operon is still thinking.
  expect(await read()).toEqual(SHIPPED_WORDS);

  answer(Response.json(HERO));
  await vi.advanceTimersByTimeAsync(0);
  expect((await read())["homepage-hero"]).toEqual(HERO);
});

it("asks once a minute, and keeps the last good words after a failure", async () => {
  const fetch = answers(HERO);
  vi.stubGlobal("fetch", fetch);
  const read = reader();
  await read();
  await read();
  expect(fetch).toHaveBeenCalledTimes(3);

  vi.setSystemTime(Date.now() + 60_000);
  const down = vi.fn().mockRejectedValue(new Error("refused"));
  vi.stubGlobal("fetch", down);
  expect((await read())["homepage-hero"]).toEqual(HERO);
  expect(down).toHaveBeenCalledTimes(3);
});

it("ignores fields that are empty, missing or not words", () => {
  const current = { headline: "a", intro: "b", more: "c" };
  expect(pickWords(current, { headline: " ", intro: 4, extra: "x" })).toEqual(
    current,
  );
  expect(pickWords(current, null)).toEqual(current);
  expect(pickWords(current, "text")).toEqual(current);
});
