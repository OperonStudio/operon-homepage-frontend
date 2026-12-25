import { CONSOLE_URLS } from "#/common/products";
import type { Role } from "../api";

export interface Place {
  kind: "page" | "project" | "collection" | "event";
  label: string;
  /** What it is and where. Searched along with the label. */
  detail: string;
  href: string;
  /** The project to switch to before following the link. */
  projectId?: string;
}

export interface Reply {
  text: string;
  places?: Place[];
  /** The dialog this reply opens. */
  opens?: "project" | "invite";
}

interface Workspace {
  places: Place[];
  can: (role: Role) => boolean;
}

interface Creatable {
  noun: RegExp;
  /** Finishes "Your role can’t …" and "You can … here". */
  act: string;
  needs: Role;
  opens?: Reply["opens"];
  /** Where it is made, when that is not a dialog Studio can open. */
  page?: Place;
}

const page = (label: string, detail: string, href: string): Place => ({
  kind: "page",
  label,
  detail,
  href,
});

const CREATABLE: Creatable[] = [
  {
    noun: /^projects?$/,
    act: "create projects",
    needs: "editor",
    opens: "project",
  },
  {
    noun: /^(someone|person|people|teammates?|members?|users?|colleagues?)$/,
    act: "invite people",
    needs: "owner",
    opens: "invite",
  },
  {
    noun: /^environments?$/,
    act: "create environments",
    needs: "editor",
    page: page("Environments", "Page in Studio", "/studio/environments"),
  },
  {
    noun: /^keys?$/,
    act: "make API keys",
    needs: "owner",
    page: page("API keys", "Page in Studio", "/studio/keys"),
  },
  {
    noun: /^collections?$/,
    act: "create collections",
    needs: "editor",
    page: page(
      "Content",
      "Page in Compose",
      `${CONSOLE_URLS.compose}/projects`,
    ),
  },
  {
    noun: /^(events?|trackers?)$/,
    act: "add events",
    needs: "editor",
    page: page(
      "Visual editor",
      "Page in Analytics",
      `${CONSOLE_URLS.analytics}/visual-editor`,
    ),
  },
];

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
const FIND = /^(find|show|open|go to|take me to|search|list|where|look for) /;
const FILLER = new Set(
  "a all an any are do does find for go have i in is list look me my of on open please search show take the to we what where which".split(
    " ",
  ),
);

/**
 * Answers one message. There is no AI model behind this: it searches what the
 * workspace holds and knows which forms exist. A model can take its place as
 * long as it returns a `Reply`.
 */
export function replyTo(text: string, { places, can }: Workspace): Reply {
  const said = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_-]+/gu, " ")
    .trim()
    .replace(LEAD_IN, "");
  const words = said.split(" ").filter(Boolean);

  const isCreating = /^(new|create|add|make) /.test(said);
  const wanted = /^invite\b/.test(said)
    ? CREATABLE.find(({ opens }) => opens === "invite")
    : isCreating
      ? words
          .slice(1, 5)
          .map((word) => CREATABLE.find(({ noun }) => noun.test(word)))
          .find(Boolean)
      : undefined;
  if (wanted) {
    if (!can(wanted.needs)) {
      return { text: `Your role in this workspace can’t ${wanted.act}.` };
    }
    if (wanted.page) {
      return { text: `You can ${wanted.act} here.`, places: [wanted.page] };
    }
    return {
      text: "Opened the form. Nothing happens until you confirm it there.",
      opens: wanted.opens,
    };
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
    can("editor") && "“new project” to start one",
    can("owner") && "“invite” to bring someone in",
  ].filter(Boolean);
  const offer = `You can find a project, collection, event or page by its name.${
    starts.length > 0 ? ` You can also type ${starts.join(" or ")}.` : ""
  }`;
  if (/^(help|hi|hello|what can you do)$/.test(said)) return { text: offer };
  if (FIND.test(said)) {
    return {
      text: `Nothing here matches “${names.join(" ") || kind || said}”. ${offer}`,
    };
  }
  return { text: `That isn’t possible here yet. ${offer}` };
}
