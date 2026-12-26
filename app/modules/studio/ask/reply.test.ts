import { expect, test } from "vitest";
import type { Role } from "../api";
import { type Place, replyTo } from "./reply";

const place = (kind: Place["kind"], label: string, detail: string): Place => ({
  kind,
  label,
  detail,
  href: `/${label}`,
});
const places = [
  place("page", "Projects", "Page in Studio"),
  place("page", "Events", "Page in Analytics"),
  place("project", "Halden shop", "Project content"),
  place("collection", "home-hero", "Collection in Halden shop"),
  place("collection", "arc-lamp", "Collection in Halden shop"),
  place("event", "basket_item_added", "Event in Halden shop"),
];
const RANK = { viewer: 1, editor: 2, owner: 3 };
const ask = (text: string, role: Role = "owner") =>
  replyTo(text, { places, can: (needed) => RANK[role] >= RANK[needed] });
const labels = (text: string) => ask(text).places?.map((p) => p.label);

test.each([
  ["arc lamp", ["arc-lamp"]],
  ["Where is the home hero?", ["home-hero"]],
  ["find basket", ["basket_item_added"]],
  ["show me all collections", ["home-hero", "arc-lamp"]],
  ["events in halden", ["basket_item_added"]],
  ["open projects", ["Projects", "Halden shop"]],
  ["halden shop project", ["Halden shop"]],
])("finds: %s", (text, expected) => {
  expect(labels(text)).toEqual(expected);
});

const flow = (text: string, role?: Role) => ask(text, role).starts?.flow;

test.each([
  "new project",
  "Create a project",
  "please add a new project.",
  "make a project for people in Spain",
])("asks about a project: %s", (text) => {
  expect(flow(text, "owner")).toBe("project");
  expect(flow(text, "editor")).toBe("project");
  expect(flow(text, "viewer")).toBeUndefined();
});

test.each([
  "invite someone",
  "add a teammate",
  "add a new team member to the workspace",
  "I want to invite my boss",
])("asks about an invitation, for owners only: %s", (text) => {
  expect(flow(text, "owner")).toBe("invite");
  expect(flow(text, "editor")).toBeUndefined();
  expect(flow(text, "viewer")).toBeUndefined();
});

test.each([
  "make a rule for people in Spain",
  "new rule",
  "Add a project rule for members",
  "create a new collection rule",
])("asks about a rule, not a person or project: %s", (text) => {
  expect(flow(text, "editor")).toBe("rule");
  expect(ask(text, "viewer")).toEqual({
    text: "Your role in this workspace can’t create rules.",
  });
});

test.each([
  "make people in Spain see the summer hero",
  "add users from Spain to the hero",
  "show people in Spain another hero",
  "create a banner for new members",
  "make the project page blue",
])("starts nothing when the request is not clear: %s", (text) => {
  expect(ask(text).starts).toBeUndefined();
});

test("does not ask again for what was said", () => {
  expect(ask("Invite Ana@Example.com.").starts?.answers.email.value).toBe(
    "Ana@Example.com",
  );
  expect(ask("new project called “Summer Shop”").starts?.answers.name).toEqual({
    value: "Summer Shop",
    label: "Summer Shop",
  });
  expect(ask("new project").starts?.answers).toEqual({});
});

test("links to the page where other things are made", () => {
  expect(ask("create an environment", "editor").places).toHaveLength(1);
  expect(ask("create an environment", "viewer").places).toBeUndefined();
  expect(ask("new api key", "editor").places).toBeUndefined();
});

test.each([
  "delete the new project",
  "publish home-hero",
  "write a blog post",
  "how many events this week?",
  "do not invite anyone",
  "???",
])("says it cannot: %s", (text) => {
  const reply = ask(text);
  expect(reply.text).toMatch(/^That isn’t possible here yet\./);
  expect(reply.starts).toBeUndefined();
  expect(reply.places).toBeUndefined();
});

test("offers only what the role may do", () => {
  expect(ask("help", "owner").text).toMatch(/new project.*new rule.*invite/);
  expect(ask("help", "editor").text).toMatch(/new project/);
  expect(ask("help", "editor").text).not.toMatch(/invite/);
  expect(ask("help", "viewer").text).not.toMatch(/new|invite/);
});

test("says when nothing matches", () => {
  expect(ask("find zebra").text).toMatch(/^Nothing here matches “zebra”/);
});
