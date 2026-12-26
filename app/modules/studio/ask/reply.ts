import { CONSOLE_URLS } from "#/common/products";
import type { Role } from "../api";
import type { Answers, FlowKey } from "./flows";
import { placeIn } from "./values";

export interface Place {
  kind: "page" | "project" | "collection" | "event";
  label: string;
  /** What it is and where. Searched along with the label. */
  detail: string;
  href: string;
  /** The project to switch to before following the link. */
  projectId?: string;
  /** The environment to switch to before following the link. */
  environmentId?: string;
}

export interface Reply {
  text: string;
  places?: Place[];
  /** The guided questions this reply begins, with what was already said. */
  starts?: { flow: FlowKey; answers: Answers };
}

interface Workspace {
  places: Place[];
  can: (role: Role) => boolean;
}

interface Creatable {
  /** What has to follow "new" or "create a" for the request to be clear. */
  asks: RegExp;
  /** Finishes "Your role can’t …" and "You can … here". */
  act: string;
  needs: Role;
  flow?: FlowKey;
  /** Where it is made, when there are no questions for it. */
  page?: Place;
}

const page = (label: string, detail: string, href: string): Place => ({
  kind: "page",
  label,
  detail,
  href,
});

const PERSON =
  "(someone|somebody|person|people|(team ?)?mates?|(team )?members?|users?|colleagues?)";

const CREATABLE: Creatable[] = [
  {
    asks: /^([\w-]+ )?rules?( |$)/,
    act: "create rules",
    needs: "editor",
    flow: "rule",
  },
  {
    asks: /^projects?( (called|named|for|in|with|to) .*)?$/,
    act: "create projects",
    needs: "editor",
    flow: "project",
  },
  {
    // "People in Spain" are visitors, so nothing else may follow the noun.
    asks: new RegExp(`^${PERSON}( to ((the|my|our|this) )?(team|workspace))?$`),
    act: "invite people",
    needs: "owner",
    flow: "invite",
  },
  {
    asks: /^environments?( |$)/,
    act: "create environments",
    needs: "editor",
    page: page("Environments", "Page in Studio", "/studio/environments"),
  },
  {
    asks: /^(api )?keys?( |$)/,
    act: "make API keys",
    needs: "owner",
    page: page("API keys", "Page in Studio", "/studio/keys"),
  },
  {
    asks: /^(content )?collections?( |$)/,
    act: "create collections",
    needs: "editor",
    page: page(
      "Content",
      "Page in Compose",
      `${CONSOLE_URLS.compose}/projects`,
    ),
  },
  {
    asks: /^(events?|trackers?)( |$)/,
    act: "add events",
    needs: "editor",
    page: page(
      "Visual editor",
      "Page in Analytics",
      `${CONSOLE_URLS.analytics}/visual-editor`,
    ),
  },
];

/** What was already answered in the request itself. */
function answersIn(text: string, flow: FlowKey): Answers {
  const said =
    flow === "invite"
      ? { email: text.match(/[^\s@<]+@[^\s@]+\.[^\s@>,;]*[^\s@>,;.!?]/)?.[0] }
      : flow === "project"
        ? { name: text.match(/\b(?:called|named) ["“']?(.+?)["”'.!]*$/i)?.[1] }
        : { value: placeIn(text) };
  return Object.fromEntries(
    Object.entries(said).flatMap(([key, value]) =>
      value ? [[key, { value, label: value }]] : [],
    ),
  );
}

const KINDS: Record<string, Place["kind"]> = {
  project: "project",
  projects: "project",
  collection: "collection",
  collections: "collection",
  event: "event",
  events: "event",
  tracker: "event",
  trackers: "event",
  page: "page",
  pages: "page",
  screen: "page",
  screens: "page",
};

const LEAD_IN =
  /^((please|(can|could) (you|i)|how (do|can) i|i (want|need|would like) to|help me) )+/;
const CREATE =
  /^(new|create|add|make|start) ((a|an|the|my|our|me|another|new|one|some|more) )*/;
const FIND = /^(find|show|open|go to|take me to|search|list|where|look for) /;
const FILLER = new Set(
  "a all an any are do does find for go have i in is list look me my of on open please search show take the to we what where which".split(
    " ",
  ),
);

/**
 * Answers one message. There is no AI model behind this: it searches what the
 * workspace holds and knows which guided questions exist. A model can take its place as
 * long as it returns a `Reply`.
 */
export function replyTo(text: string, { places, can }: Workspace): Reply {
  const said = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_-]+/gu, " ")
    .trim()
    .replace(LEAD_IN, "");
  const words = said.split(" ").filter(Boolean);

  const wanted = /^invite( |$)/.test(said)
    ? CREATABLE.find(({ flow }) => flow === "invite")
    : CREATE.test(said)
      ? CREATABLE.find(({ asks }) => asks.test(said.replace(CREATE, "")))
      : undefined;
  if (wanted) {
    const { act, needs, flow, page } = wanted;
    if (!can(needs)) {
      return { text: `Your role in this workspace can’t ${act}.` };
    }
    if (flow) {
      return { text: "", starts: { flow, answers: answersIn(text, flow) } };
    }
    return { text: `You can ${act} here.`, places: page && [page] };
  }

  const kind = words.map((word) => KINDS[word]).find(Boolean);
  const names = words.filter((word) => !KINDS[word] && !FILLER.has(word));
  const matches = places.filter(({ label, detail }) =>
    names.every((name) => `${label} ${detail}`.toLowerCase().includes(name)),
  );
  const ofKind = matches.filter(
    (place) =>
      place.kind === kind ||
      (names.length === 0 &&
        place.kind === "page" &&
        words.includes(place.label.toLowerCase())),
  );
  const found = ofKind.length > 0 ? ofKind : names.length > 0 ? matches : [];
  if (found.length > 0) {
    return {
      text: found.length === 1 ? "One match." : `${found.length} matches.`,
      places: found,
    };
  }

  const starts = [
    can("editor") && "“new project”",
    can("editor") && "“new rule”",
    can("owner") && "“invite someone”",
  ].filter((start) => start !== false);
  const offer = `You can find a project, collection, event or page by its name.${
    starts.length > 0
      ? ` You can also type ${new Intl.ListFormat("en", { type: "disjunction" }).format(starts)}.`
      : ""
  }`;
  if (/^(help|hi|hello|what can you do)$/.test(said)) return { text: offer };
  if (FIND.test(said)) {
    return {
      text: `Nothing here matches “${names.join(" ") || kind || said}”. ${offer}`,
    };
  }
  return { text: `That isn’t possible here yet. ${offer}` };
}
