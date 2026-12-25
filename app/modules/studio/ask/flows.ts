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
  ask: (answers: Answers) => string;
  /** What there is to choose from. Without it the answer is typed. */
  options?: (answers: Answers) => Promise<Option[] | undefined>;
  /** Said when there is nothing to choose from. */
  empty?: string;
  /** Answers for the person. It is not asked, but the summary can change it. */
  preset?: (answers: Answers) => string;
  /** Why a typed answer cannot be used. */
  check?: (text: string, answers: Answers) => string | false;
  /** Answers that mean nothing once this one changes. */
  resets?: string[];
}

export interface Flow {
  title: string;
  questions: Question[];
  /** What confirming does, when the button does not say enough. */
  note?: (answers: Answers) => string;
  /** Makes it. The server validates and checks the role. */
  create: (answers: Answers) => Promise<Reply>;
  failed: string;
}

export interface Step {
  /** Every answer that still holds, up to the question. */
  answers: Answers;
  /** What to ask now. Absent when there is only the summary left. */
  question?: Question;
  options?: Option[];
}

/** Walks the questions to the first one that still needs an answer. */
export async function nextStep(
  { questions }: Pick<Flow, "questions">,
  given: Answers,
  editing?: string,
): Promise<Step> {
  const answers: Answers = {};
  for (const question of questions) {
    const { key, preset } = question;
    const options = await question.options?.(answers);
    const value = given[key]?.value ?? preset?.(answers);
    const answer = options
      ? options.find((option) => option.value === value)
      : value && { value, label: value };
    if (!answer || key === editing) return { answers, question, options };
    answers[key] = answer;
  }
  return { answers };
}

/** A typed answer, or the reason it cannot be used. */
export function readAnswer(
  { answers, question, options }: Step,
  text: string,
): Option | string {
  const said = text.trim();
  if (!options) {
    return (
      question?.check?.(said, answers) || {
        value: said,
        label: said,
      }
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

interface FlowContext {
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
  const typeOf = (variable: string) =>
    queryClient
      .getQueryData(contextsQuery(workspaceId).queryKey)
      ?.find(({ name }) => name === variable)?.type;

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
        {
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
        },
      ],
      create: async ({ name, products }) => {
        const project = await createProject(workspaceId, {
          name: name.value,
          products:
            products.value === ALL
              ? PRODUCTS.map(({ value }) => value)
              : [products.value],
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
          check: (text) =>
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text) &&
            `“${text}” is not an email address.`,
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
          ask: () =>
            "Who should get it? Choose what to tell visitors apart by.",
          options: async () =>
            (await load(contextsQuery(workspaceId))).map(({ name }) => ({
              value: name,
              label: name,
            })),
          empty:
            "There is nothing to tell visitors apart by yet. Add a variable under Context in Compose first, such as country.",
          resets: ["value"],
        },
        {
          key: "value",
          label: "Has to be",
          ask: ({ attribute }) => `What does ${attribute.label} have to be?`,
          options: async ({ attribute }) =>
            typeOf(attribute.value) === "boolean"
              ? [
                  { value: "true", label: "Yes" },
                  { value: "false", label: "No" },
                ]
              : undefined,
          check: (text, { attribute }) =>
            typeOf(attribute.value) === "number" &&
            Number.isNaN(Number(text)) &&
            `“${text}” is not a number, and ${attribute.label} is one.`,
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
