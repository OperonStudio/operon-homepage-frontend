import { expect, test } from "vitest";
import { type Answers, nextStep, type Question, readAnswer } from "./flows";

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
    check: (text) => text.length !== 2 && "Two letters.",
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
  expect(readAnswer(project, " Shop ")).toEqual(is("shop"));
  expect(readAnswer(project, "blo")).toEqual(is("blog"));
  expect(readAnswer(project, "o")).toMatch(/^More than one/);
  expect(readAnswer(project, "zebra")).toMatch(/^“zebra” is not one of these/);
  const country = await step({
    project: is("shop"),
    collection: is("hero"),
  });
  expect(readAnswer(country, "Spain")).toBe("Two letters.");
  expect(readAnswer(country, "ES")).toEqual(is("ES"));
});
