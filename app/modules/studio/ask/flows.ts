import { distinctNames, PRODUCTS } from "@operonstudio/ui";
import type { FetchQueryOptions, QueryClient } from "@tanstack/react-query";
import { CONSOLE_URLS } from "#/common/products";
import {
  collectionQuery,
  collectionsQuery,
  contextsQuery,
  createProject,
  createRule,
  environmentsQuery,
  inviteMember,
  platformKeys,
  projectsQuery,
} from "../api";
import { uses } from "../products";
import { ROLES } from "../roles";
import { projectPlaces } from "./places";
import type { Reply } from "./reply";
import { examplesOf, holdsCountry, readValue } from "./values";

export type FlowKey = "project" | "invite" | "rule";

export interface Option {
  value: string;
  label: string;
}

export type Answers = Record<string, Option>;

export interface Question {
  key: string;
  /** What the summary calls the answer. */
  label: string;
  ask: (answers: Answers, given: Answers) => string | Promise<string>;
  /** What there is to choose from. Without it the answer is typed. */
  options?: (answers: Answers) => Promise<Option[] | undefined>;
  /** Any number of the options, and others that are typed. */
  many?: boolean;
  /** Buttons beside an answer that is typed. */
  shortcuts?: Option[];
  /** Said when there is nothing to choose from. */
  empty?: string;
  /**
   * Answers for the person. It is not asked, but the summary can change it.
   * `given` also holds what was said about later questions.
   */
  preset?: (
    answers: Answers,
    given: Answers,
  ) => string | undefined | Promise<string | undefined>;
  /** What a typed answer means, or why it cannot be used. */
  read?: (
    text: string,
    answers: Answers,
  ) => Option | string | Promise<Option | string>;
  /** Answers that mean nothing once this one changes. */
  resets?: string[];
}

export interface Flow {
  title: string;
  questions: Question[];
  /** What confirming does, when the button does not say enough. */
  note?: (answers: Answers) => string | undefined | Promise<string | undefined>;
  /** Makes it. The server validates and checks the role. */
  create: (answers: Answers) => Promise<Reply>;
  failed: string;
}

export interface Step {
  /** Every answer that still holds, up to the question. */
  answers: Answers;
  /** What to ask now. Absent when there is only the summary left. */
  question?: Question;
  /** The question as it is asked, or what confirming does. */
  line?: string;
  options?: Option[];
  /** Why what was said already does not answer it. */
  problem?: string;
}

/** Several values as one answer, and back. */
export const manyOf = (values: string[]): Option => ({
  value: values.join("\n"),
  label: new Intl.ListFormat("en").format(values),
});
export const valuesOf = (answer?: Option) => answer?.value.split("\n") ?? [];

/** Walks the questions to the first one that still needs an answer. */
export async function nextStep(
  { questions, note }: Pick<Flow, "questions" | "note">,
  given: Answers,
  editing?: string,
): Promise<Step> {
  const answers: Answers = {};
  for (const question of questions) {
    const { key, preset, read } = question;
    const options = await question.options?.(answers);
    const value = given[key]?.value ?? (await preset?.(answers, given));
    const answer =
      options && !question.many
        ? options.find((option) => option.value === value)
        : value &&
          (read ? await read(value, answers) : { value, label: value });
    const isRead = answer && typeof answer !== "string";
    if (!isRead || key === editing) {
      const line = await question.ask(answers, given);
      const problem = typeof answer === "string" && answer ? answer : undefined;
      return { answers, question, line, options, problem };
    }
    answers[key] = answer;
  }
  return { answers, line: await note?.(answers) };
}

/** A typed answer, or the reason it cannot be used. */
export async function readAnswer(
  { answers, question, options }: Step,
  text: string,
): Promise<Option | string> {
  const said = text.trim();
  if (!options || question?.many) {
    return (
      (await question?.read?.(said, answers)) ?? { value: said, label: said }
    );
  }
  const low = said.toLowerCase();
  const exact = options.find(({ value, label }) =>
    [value, label].some((name) => name.toLowerCase() === low),
  );
  const near = options.filter(({ label }) => label.toLowerCase().includes(low));
  if (exact) return exact;
  if (near.length === 1) return near[0];
  return near.length > 1
    ? `More than one of these matches “${said}”. Choose one.`
    : `“${said}” is not one of these. Choose one, or type its name.`;
}

const ALL = "all";

/** Which consoles list the project. */
export const productsQuestion: Question = {
  key: "products",
  label: "Used in",
  ask: () => "What will you use it for?",
  options: async () => [
    {
      value: ALL,
      label: PRODUCTS.map(({ label }) => label).join(" and "),
    },
    ...PRODUCTS.map(({ value, label, description }) => ({
      value,
      label: `${label}: ${description.toLowerCase()}`,
    })),
  ],
};

export const productsIn = ({ products }: Answers): string[] =>
  products.value === ALL
    ? PRODUCTS.map(({ value }) => value)
    : [products.value];

export interface FlowContext {
  queryClient: QueryClient;
  workspaceId: string;
  environmentId: string;
}

/** The three things that can be made by answering questions. */
export function flowsFor({
  queryClient,
  workspaceId,
  environmentId,
}: FlowContext): Record<FlowKey, Flow> {
  // Every step walks all the questions, so what was just read is read once.
  const load = <T, K extends readonly unknown[]>(
    query: FetchQueryOptions<T, Error, T, K>,
  ) => queryClient.fetchQuery({ staleTime: 30_000, ...query });
  const named = (records: Parameters<typeof distinctNames>[0]) => {
    const names = distinctNames(records);
    return records.map(({ id }) => ({ value: id, label: names[id] }));
  };
  const scopeOf = ({ environment, project }: Answers) => ({
    workspaceId,
    environmentId: environment.value,
    projectId: project.value,
  });
  const variables = () => load(contextsQuery(workspaceId));
  const variableOf = async ({
    attribute,
  }: Answers): Promise<{ name: string; type?: string }> =>
    (await variables()).find(({ name }) => name === attribute.value) ?? {
      name: attribute.value,
    };
  /** What the rules of the project already compare a variable with. */
  const usedValues = async (answers: Answers) => {
    const scope = scopeOf(answers);
    const collections = await load(collectionsQuery(scope));
    const views = await Promise.all(
      collections.map(({ id }) => load(collectionQuery(scope, id))),
    );
    const used = views
      .flatMap(({ ruleEngine }) => ruleEngine.decisions ?? [])
      .flatMap(({ conditions }) => conditions ?? [])
      .filter(({ attribute }) => attribute === answers.attribute.value)
      .map(({ value }) => String(value));
    return [...new Set(used)];
  };

  return {
    project: {
      title: "New project",
      failed: "The project was not created. Try again.",
      questions: [
        {
          key: "name",
          label: "Name",
          ask: () => "What should the project be called?",
        },
        productsQuestion,
      ],
      create: async (answers) => {
        const project = await createProject(workspaceId, {
          name: answers.name.value,
          products: productsIn(answers),
        });
        queryClient.invalidateQueries({
          queryKey: platformKeys.projects(workspaceId),
        });
        return {
          text: `Project “${project.name}” created.`,
          places: projectPlaces(project),
        };
      },
    },

    invite: {
      title: "Invite someone",
      failed: "The invitation was not sent. Try again.",
      questions: [
        {
          key: "email",
          label: "Email",
          ask: () => "What is their email address?",
          read: (text) =>
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)
              ? { value: text, label: text }
              : `“${text}” is not an email address. Type one, such as ana@example.com.`,
        },
        {
          key: "role",
          label: "Role",
          ask: () => "What should they be able to do?",
          options: async () => ROLES,
        },
      ],
      create: async ({ email, role }) => {
        const invitation = await inviteMember(workspaceId, {
          email: email.value,
          role: role.value,
        });
        queryClient.invalidateQueries({
          queryKey: platformKeys.invitations(workspaceId),
        });
        return {
          text: `Invitation sent to ${invitation.email}.`,
          places: [
            {
              kind: "page",
              label: "Team",
              detail: "Page in Studio",
              href: "/studio/team",
            },
          ],
        };
      },
    },

    rule: {
      title: "New rule",
      failed: "The rule was not created. Try again.",
      note: ({ environment }) =>
        `Visitors get this in ${environment.label} as soon as you confirm.`,
      questions: [
        {
          key: "environment",
          label: "Environment",
          ask: () => "Which environment is it for?",
          options: async () =>
            named(await load(environmentsQuery(workspaceId))),
          preset: () => environmentId,
        },
        {
          key: "project",
          label: "Project",
          ask: () => "Which project is it for?",
          options: async () =>
            named(
              (await load(projectsQuery(workspaceId))).filter((project) =>
                uses(project, "compose"),
              ),
            ),
          empty: "No project here is used in Compose yet. Make one first.",
        },
        {
          key: "collection",
          label: "Collection",
          ask: () => "Which collection should it change?",
          options: async (answers) =>
            named(await load(collectionsQuery(scopeOf(answers)))),
          empty:
            "This project has no collections yet. Add one in Compose first, or choose another project.",
        },
        {
          key: "attribute",
          label: "Based on",
          ask: (_, { value, attribute }) =>
            value && !attribute
              ? `No variable here holds a country, so a rule cannot look for “${value.label}”. Choose something else to tell visitors apart by, or add country under Context in Compose first.`
              : "Who should get it? Choose what to tell visitors apart by.",
          options: async () =>
            (await variables()).map(({ name }) => ({
              value: name,
              label: name,
            })),
          // Where somebody is was said first, so it picks the variable.
          preset: async (_, { value }) =>
            value && (await variables()).find(holdsCountry)?.name,
          empty:
            "There is nothing to tell visitors apart by yet. Add a variable under Context in Compose first, such as country.",
          resets: ["value"],
        },
        {
          key: "value",
          label: "Has to be",
          ask: async (answers) =>
            `What does ${answers.attribute.label} have to be?${examplesOf(await usedValues(answers))}`,
          options: async (answers) =>
            (await variableOf(answers)).type === "boolean"
              ? [
                  { value: "true", label: "Yes" },
                  { value: "false", label: "No" },
                ]
              : undefined,
          read: async (text, answers) =>
            readValue(
              text,
              await variableOf(answers),
              await usedValues(answers),
            ),
        },
        {
          key: "variant",
          label: "They see",
          ask: () => "Which variant should they see?",
          options: async (answers) => {
            const { variants } = await load(
              collectionQuery(scopeOf(answers), answers.collection.value),
            );
            return (variants ?? []).map(({ key }) => ({
              value: key,
              label: key,
            }));
          },
          empty:
            "This collection has no variants yet. Add one in Compose first.",
        },
        {
          key: "name",
          label: "Rule name",
          ask: () => "What should the rule be called?",
          preset: ({ attribute, value }) =>
            `${attribute.label} is ${value.label}`,
        },
      ],
      create: async (answers) => {
        const scope = scopeOf(answers);
        const { collection, attribute, value, variant, name } = answers;
        // Read again: a rule added since would otherwise share its place.
        const { ruleEngine } = await queryClient.fetchQuery(
          collectionQuery(scope, collection.value),
        );
        const last = Math.max(
          0,
          ...(ruleEngine.decisions ?? []).map(({ priority }) => priority),
        );
        const rule = await createRule(scope, collection.value, {
          label: name.value,
          priority: last + 1,
          variant: variant.value,
          conditions: [
            { attribute: attribute.value, operator: "=", value: value.value },
          ],
        });
        queryClient.invalidateQueries({
          queryKey: platformKeys.collections(scope),
        });
        return {
          text: `Rule “${rule.label}” created in ${answers.environment.label}.`,
          places: [
            {
              kind: "page",
              label: `Rules of ${collection.label}`,
              detail: "Page in Compose",
              href: `${CONSOLE_URLS.compose}/rule-engine/${scope.projectId}/${collection.value}`,
              projectId: scope.projectId,
              environmentId: scope.environmentId,
            },
          ],
        };
      },
    },
  };
}
