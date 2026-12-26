import { describe, expect, it } from "vitest";
import type { AgentAction, Agents } from "./api";
import { openHref, placeOf } from "./open";
import { progressOf, projectOf } from "./progress";
import { AGENTS, promptFor } from "./prompt";

const action = (
  tool: string,
  name: string,
  more: Partial<AgentAction> = {},
): AgentAction => ({
  id: name,
  connectionId: "c",
  userId: "ana",
  person: "Ana",
  agent: "Cursor",
  tool,
  name,
  projectId: "p",
  url: `/open/${name}`,
  status: "done",
  at: "2026-12-26T10:05:00Z",
  ...more,
});

const seen = (agents: Partial<Agents>, arrivals = {}) => ({
  agents: { url: "", now: "", connections: [], actions: [], ...agents },
  arrivals,
  since: "2026-12-26T10:00:00.500Z",
  userId: "ana",
  workspaceId: "w",
  environmentId: "dev",
});

const done = (state: ReturnType<typeof seen>) =>
  progressOf(state)
    .filter(({ isDone }) => isDone)
    .map(({ label, detail }) => (detail ? `${label}: ${detail}` : label));

describe("progress", () => {
  it("starts empty, whatever happened before", () => {
    const old = { at: "2026-12-26T09:59:00Z" };
    expect(
      done(
        seen(
          { actions: [action("create_project", "Old", old)] },
          { sdkSeenAt: old.at, lastEventAt: old.at },
        ),
      ),
    ).toEqual([]);
  });

  it("counts only this person's finished work", () => {
    const state = seen({
      actions: [
        action("save_rule", "Broken", { status: "failed" }),
        action("save_collection", "Theirs", { userId: "bob" }),
      ],
    });
    expect(done(state)).toEqual([]);
    expect(projectOf(state)).toBeUndefined();
  });

  it("fills in with the first of each, and where it is", () => {
    const state = seen(
      {
        connections: [
          {
            id: "c",
            agent: "Cursor",
            person: "Ana",
            isMine: true,
            connectedAt: "2026-12-26T10:01:00Z",
            lastUsedAt: "2026-12-26T10:06:00Z",
            expiresAt: "",
          },
        ],
        actions: [
          action("save_collection", "footer"),
          action("save_rule", "Spain"),
          action("save_collection", "hero"),
          action("create_project", "Shop"),
        ],
      },
      { sdkSeenAt: "2026-12-26T10:00:00Z", lastEventAt: undefined },
    );
    expect(done(state)).toEqual([
      "Agent connected: Cursor",
      "Project made: Shop",
      "First content: hero",
      "First rule: Spain",
      "SDK installed",
    ]);
    expect(progressOf(state).at(-1)?.href).toContain("project=p");
  });

  it("says when the agent uses a project that was there", () => {
    expect(
      done(seen({ actions: [action("save_collection", "hero")] })),
    ).toEqual(["Project chosen", "First content: hero"]);
  });
});

describe("the prompt", () => {
  it.each(AGENTS)("connects $label to the address it is given", (kind) => {
    const prompt = promptFor(kind, "https://api.test/mcp");
    expect(kind.setup("https://api.test/mcp").text).toContain(
      "https://api.test/mcp",
    );
    expect(prompt).toContain("https://api.test/mcp");
    expect(prompt).not.toMatch(/localhost|opc_|Bearer/);
  });
});

describe("a link to a place", () => {
  it("only leads to our own consoles", () => {
    expect(placeOf({ product: "compose", path: "/projects/p" })).toMatch(
      /^https?:\/\/[^/]+\/projects\/p$/,
    );
    expect(placeOf({ product: "studio", path: "/studio/keys" })).toBe(
      "/studio/keys",
    );
    for (const search of [
      {},
      { product: "studio", path: "//evil.test" },
      { product: "studio", path: "/\\evil.test" },
      { product: "compose", path: "@evil.test" },
      { product: "toString", path: "/" },
    ]) {
      expect(placeOf(search)).toBe("/studio");
    }
    expect(openHref({ product: "compose", path: "/a b" })).toBe(
      "/studio/open?product=compose&path=%2Fa+b",
    );
  });
});
