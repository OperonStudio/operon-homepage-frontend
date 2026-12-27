import { expect, it } from "vitest";
import { isMarketingPage } from "./pages";

it.each([
  "/",
  "/compose",
  "/analytics/",
  "/agents",
  "/docs",
  "/docs/sdk",
  "/privacy",
])("%s may load the SDK", (path) => expect(isMarketingPage(path)).toBe(true));

it.each([
  "/login",
  "/register",
  "/forgot",
  "/reset",
  "/connect",
  "/studio",
  "/studio/keys",
  "/docsify",
  "/nothing",
])("%s may not", (path) => expect(isMarketingPage(path)).toBe(false));
