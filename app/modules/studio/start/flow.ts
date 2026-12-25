import { errorText } from "@operonstudio/ui";
import type { QueryClient } from "@tanstack/react-query";
import {
  createEnvironment,
  createProject,
  deleteEnvironment,
  environmentsQuery,
  type Project,
  platformKeys,
  projectsQuery,
} from "../api";
import {
  type Answers,
  type Flow,
  manyOf,
  type Option,
  productsIn,
  productsQuestion,
  valuesOf,
} from "../ask/flows";

const USUAL = ["Development", "Staging", "Production"];
const NOT_ONLINE: Option = { value: "none", label: "Not online yet" };

/** A site's address as people type it, with or without https. */
export function readAddress(text: string): Option | string {
  if (/^(none|no|not yet|not online yet|skip)$/i.test(text)) return NOT_ONLINE;
  const isPlain = !/\s/.test(text);
  const typed = /^https?:\/\//i.test(text) ? text : `https://${text}`;
  if (isPlain && URL.canParse(typed)) {
    const { hostname, host, pathname } = new URL(typed);
    if (hostname === "localhost" || /\.[a-z][a-z\d-]+$/i.test(hostname)) {
      const address = host + pathname.replace(/\/$/, "");
      return { value: address, label: address };
    }
  }
  return `“${text}” is not an address. Type one, such as shop.example.com.`;
}

const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

/** A list of names, each once, spelled as the ones that exist. */
export function readNames(text: string, known: string[]): Option {
  const names = text
    .split(/\n|,|\band\b/i)
    .map((name) => name.trim())
    .filter(Boolean)
    .map((name) => known.find((one) => same(one, name)) ?? name);
  return manyOf(
    names.filter(
      (name, index) => names.findIndex((one) => same(one, name)) === index,
    ),
  );
}

/** Says what was made before the part that failed. */
function halfway(done: string[], error: unknown, what: string) {
  const reason = errorText(error, "The server did not answer.");
  const kept =
    done.length > 0
      ? ` ${manyOf(done).label} ${done.length > 1 ? "are" : "is"} done and will not be repeated.`
      : "";
  const message = `${what} ${reason}${kept} Confirm again to do the rest.`;
  return Object.assign(new Error(message), { status: 409, body: { message } });
}

interface StartContext {
  queryClient: QueryClient;
  workspaceId: string;
  onMade: (projectId: string) => void;
}

/** The questions behind a project and the environments it needs. */
export function startFlow({
  queryClient,
  workspaceId,
  onMade,
}: StartContext): Flow {
  // Every step walks all the questions, so they share what was just read.
  // Before anything is made it is read again.
  const environments = async (staleTime = 10_000) =>
    await queryClient.fetchQuery({
      ...environmentsQuery(workspaceId),
      staleTime,
    });
  const projects = async (staleTime = 10_000) =>
    await queryClient.fetchQuery({ ...projectsQuery(workspaceId), staleTime });
  /** Those nobody wants. Once there are projects, their content is in them. */
  const unwanted = async (answers: Answers) => {
    const wanted = valuesOf(answers.environments);
    if ((await projects()).length > 0) return [];
    return (await environments()).filter(
      ({ name }) => !wanted.some((one) => same(one, name)),
    );
  };

  return {
    title: "New project",
    failed: "This was not finished. Try again.",
    questions: [
      {
        key: "name",
        label: "Name",
        ask: () => "What is your site or app called?",
        read: async (text) =>
          (await projects()).some(({ name }) => same(name, text))
            ? `There is a project called “${text}” already. Type another name, such as ${text} 2.`
            : { value: text, label: text },
      },
      {
        key: "address",
        label: "Address",
        ask: () => "What is its address?",
        shortcuts: [NOT_ONLINE],
        read: readAddress,
      },
      {
        ...productsQuestion,
        ask: () => "Which products do you want to start with?",
      },
      {
        key: "environments",
        label: "Environments",
        ask: () =>
          "Which environments do you need? Each one keeps its own copy of the content, so you can try things before visitors see them.",
        many: true,
        options: async () => {
          const names = (await environments()).map(({ name }) => name);
          const isFirst = (await projects()).length === 0;
          return valuesOf(
            readNames([...(isFirst ? USUAL : []), ...names].join("\n"), names),
          ).map((name) => ({ value: name, label: name }));
        },
        read: async (text) =>
          readNames(
            text,
            (await environments()).map(({ name }) => name),
          ),
      },
    ],
    note: async (answers) => {
      const names = (await unwanted(answers)).map(({ name }) => name);
      return names.length > 0
        ? `${manyOf(names).label} will be removed. Nothing is in there yet.`
        : undefined;
    },
    create: async (answers) => {
      const { name, address } = answers;
      const done: string[] = [];
      const step = async <T>(what: string, run: () => PromiseLike<T>) => {
        try {
          return await run();
        } catch (error) {
          throw halfway(done, error, what);
        }
      };

      await step("Nothing was made.", () =>
        Promise.all([projects(0), environments(0)]),
      );
      const extra = await unwanted(answers);
      const existing = await environments();
      // The project goes last: once it is there, all of this is.
      let project: Project;
      try {
        for (const wanted of valuesOf(answers.environments)) {
          if (!existing.some((one) => same(one.name, wanted))) {
            await step(`${wanted} was not added.`, () =>
              createEnvironment(workspaceId, wanted),
            );
          }
          done.push(wanted);
        }
        for (const { id, name } of extra) {
          await step(`${name} was not removed.`, () =>
            deleteEnvironment(workspaceId, id),
          );
        }
        project = await step("The project was not created.", () =>
          createProject(workspaceId, {
            name: name.value,
            description:
              address.value === NOT_ONLINE.value ? undefined : address.value,
            products: productsIn(answers),
          }),
        );
      } finally {
        for (const queryKey of [
          platformKeys.environments(workspaceId),
          platformKeys.projects(workspaceId),
        ]) {
          await queryClient.invalidateQueries({ queryKey });
        }
      }
      onMade(project.id);
      return { text: `“${project.name}” is ready.` };
    },
  };
}
