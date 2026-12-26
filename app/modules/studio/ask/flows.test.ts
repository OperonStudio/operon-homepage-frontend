import { QueryClient } from "@tanstack/react-query";
import { expect, test } from "vitest";
import { platformKeys } from "../api";
import {
  type Answers,
  flowsFor,
  nextStep,
  type Question,
  readAnswer,
} from "./flows";
import { replyTo } from "./reply";

const is = (value: string) => ({ value, label: value });
const LISTS: Record<string, string[]> = { shop: ["hero", "footer"], blog: [] };
const questions: Question[] = [
  {
    key: "project",
    label: "Project",
    ask: () => "Which project?",
    options: async () => Object.keys(LISTS).map(is),
  },
  {
    key: "collection",
    label: "Collection",
    ask: () => "Which collection?",
    options: async ({ project }) => LISTS[project.value].map(is),
  },
  {
    key: "country",
    label: "Country",
    ask: () => "Which country?",
    read: (text) => (text.length === 2 ? is(text) : "Two letters."),
  },
  {
    key: "name",
    label: "Name",
    ask: () => "Which name?",
    preset: ({ country }) => `In ${country.value}`,
  },
];
const step = (answers: Answers, editing?: string) =>
  nextStep({ questions }, answers, editing);

test("asks one question at a time, then has only the summary left", async () => {
  expect((await step({})).question?.key).toBe("project");
  const second = await step({ project: is("shop") });
  expect(second.question?.key).toBe("collection");
  expect(second.options).toHaveLength(2);
  const all = {
    project: is("shop"),
    collection: is("hero"),
    country: is("ES"),
  };
  expect(await step(all)).toEqual({ answers: { ...all, name: is("In ES") } });
});

test("goes back to any answer and drops only what no longer holds", async () => {
  const all = {
    project: is("shop"),
    collection: is("hero"),
    country: is("ES"),
  };
  expect((await step(all, "project")).question?.key).toBe("project");
  expect((await step(all, "name")).question?.key).toBe("name");
  const moved = await step({ ...all, project: is("blog") });
  expect(moved.question?.key).toBe("collection");
  expect(moved.options).toEqual([]);
});

test("reads a typed answer, or says why it cannot", async () => {
  const project = await step({});
  expect(await readAnswer(project, " Shop ")).toEqual(is("shop"));
  expect(await readAnswer(project, "blo")).toEqual(is("blog"));
  expect(await readAnswer(project, "o")).toMatch(/^More than one/);
  expect(await readAnswer(project, "zebra")).toMatch(
    /^“zebra” is not one of these/,
  );
  const country = await step({
    project: is("shop"),
    collection: is("hero"),
  });
  expect(await readAnswer(country, "Spain")).toBe("Two letters.");
  expect(await readAnswer(country, "ES")).toEqual(is("ES"));
});

test("asks about something said earlier when it cannot be used", async () => {
  const asked = await step({
    project: is("shop"),
    collection: is("hero"),
    country: is("Spain"),
  });
  expect(asked.question?.key).toBe("country");
  expect(asked.problem).toBe("Two letters.");
});

/** The real questions for a rule, over made-up records. */
function ruleStep(
  text: string,
  { country = ["ES"], variables = ["country string", "plan string"] } = {},
) {
  const queryClient = new QueryClient();
  const scope = { workspaceId: "w", environmentId: "dev", projectId: "p" };
  const one = (id: string) => [{ id, name: id }];
  const set = queryClient.setQueryData.bind(queryClient);
  set(platformKeys.environments("w"), one("dev"));
  set(platformKeys.projects("w"), one("p"));
  set(platformKeys.collections(scope), one("hero"));
  set(platformKeys.collection(scope, "hero"), {
    variants: [{ key: "spanish" }],
    ruleEngine: {
      decisions: country.map((value) => ({
        priority: 1,
        conditions: [{ attribute: "country", value }],
      })),
    },
  });
  set(
    platformKeys.contexts("w"),
    variables.map((one) => {
      const [name, type] = one.split(" ");
      return { name, type };
    }),
  );
  const { starts } = replyTo(text, { places: [], can: () => true });
  if (starts?.flow !== "rule") throw new Error("Not a rule");
  const { rule } = flowsFor({
    queryClient,
    workspaceId: "w",
    environmentId: "dev",
  });
  return nextStep(rule, {
    ...starts.answers,
    project: is("p"),
    collection: is("hero"),
  });
}

test("fills in who a rule is for, the way visitors send it", async () => {
  const { answers, question } = await ruleStep(
    "make a rule for people in Spain",
  );
  expect(answers.attribute.value).toBe("country");
  expect(answers.value).toEqual({ value: "ES", label: "Spain (ES)" });
  expect(question?.key).toBe("variant");
});

test("follows the form other rules already use", async () => {
  const text = "make a rule for people in Spain";
  const lower = await ruleStep(text, { country: ["fr"] });
  expect(lower.answers.value.value).toBe("es");
  const names = await ruleStep(text, { country: ["France"] });
  expect(names.answers.value.value).toBe("Spain");
});

test("says when it does not know the place, with an example", async () => {
  const { question, problem } = await ruleStep("new rule for users in Narnia");
  expect(question?.key).toBe("value");
  expect(problem).toMatch(/“Narnia” is not a country.*such as Spain or ES/);
});

test("asks what to go by when nothing holds a country", async () => {
  const { question, line } = await ruleStep("make a rule for people in Spain", {
    variables: ["plan string"],
  });
  expect(question?.key).toBe("attribute");
  expect(line).toMatch(/^No variable here holds a country/);
});

test("asks everything when nobody was named", async () => {
  expect((await ruleStep("new rule")).question?.key).toBe("attribute");
});
