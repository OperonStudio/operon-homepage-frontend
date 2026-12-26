import { QueryClient } from "@tanstack/react-query";
import { beforeEach, expect, test, vi } from "vitest";
import * as api from "../api";
import { nextStep } from "../ask/flows";
import { readAddress, readNames, startFlow } from "./flow";

vi.mock("#/lib", () => ({ apiClient: {} }));
vi.mock("../api", async (load) => ({
  ...(await load<typeof api>()),
  createProject: vi.fn(),
  createEnvironment: vi.fn(),
  deleteEnvironment: vi.fn(),
  environmentsQuery: () => ({
    queryKey: ["environments"],
    queryFn: async () => [...environments],
  }),
  projectsQuery: () => ({
    queryKey: ["projects"],
    queryFn: async () => [...projects],
  }),
}));

let environments: { id: string; name: string }[] = [];
let projects: { id: string; name: string }[] = [];
const named = (name: string) => ({ id: name, name });

const onMade = vi.fn();
const queryClient = new QueryClient();
const flow = startFlow({
  queryClient,
  workspaceId: "w",
  onMade,
});
const is = (value: string) => ({ value, label: value });
const answers = (wanted: string) => ({
  name: is("Shop"),
  address: is("shop.example.com"),
  products: is("compose"),
  environments: is(wanted),
});

beforeEach(() => {
  vi.clearAllMocks();
  queryClient.clear();
  environments = ["Development", "Staging", "Production"].map(named);
  projects = [];
  vi.mocked(api.createEnvironment).mockImplementation(async (_, name) => {
    environments.push(named(name));
    return named(name);
  });
  vi.mocked(api.deleteEnvironment).mockImplementation(async (_, id) => {
    environments = environments.filter((one) => one.id !== id);
  });
  vi.mocked(api.createProject).mockImplementation(
    async (_, { name }) => named(name) as api.Project,
  );
});

test.each([
  ["shop.example.com", "shop.example.com"],
  ["https://Shop.example.com/", "shop.example.com"],
  ["localhost:3000", "localhost:3000"],
  ["not yet", "none"],
])("reads an address: %s", (text, value) => {
  expect(readAddress(text)).toMatchObject({ value });
});

test.each([
  "shop",
  "my shop",
  "javascript:alert(1)",
])("refuses an address: %s", (text) => {
  expect(readAddress(text)).toMatch(/such as shop.example.com/);
});

test("reads a list of names once each, as they are spelled", () => {
  expect(readNames("development, QA and qa", ["Development"]).value).toBe(
    "Development\nQA",
  );
});

test("preselects the usual environments and any there are", async () => {
  environments.push(named("QA"));
  const step = await nextStep(flow, {
    ...answers(""),
    environments: is(""),
  });
  expect(step.question?.key).toBe("environments");
  expect(step.options?.map(({ value }) => value)).toEqual([
    "Development",
    "Staging",
    "Production",
    "QA",
  ]);
});

test("makes only what is missing, and says what goes away", async () => {
  const given = answers("Development\nProduction\nQA");
  expect((await nextStep(flow, given)).line).toMatch(
    /^Staging will be removed/,
  );
  await flow.create(given);
  expect(environments.map(({ name }) => name)).toEqual([
    "Development",
    "Production",
    "QA",
  ]);
  expect(api.createProject).toHaveBeenCalledWith("w", {
    name: "Shop",
    description: "shop.example.com",
    products: ["compose"],
  });
  expect(onMade).toHaveBeenCalledWith("Shop");
});

test("never removes an environment once there are projects", async () => {
  projects = [named("Blog")];
  const given = answers("Development");
  expect((await nextStep(flow, given)).line).toBeUndefined();
  await flow.create(given);
  expect(api.deleteEnvironment).not.toHaveBeenCalled();
});

test("keeps what worked and retries only the rest", async () => {
  vi.mocked(api.createProject).mockRejectedValueOnce({ status: 500 });
  const given = answers("Development\nStaging\nProduction\nQA");
  await expect(flow.create(given)).rejects.toMatchObject({
    body: {
      message: expect.stringMatching(
        /^The project was not created.*QA are done and will not be repeated/,
      ),
    },
  });
  expect(onMade).not.toHaveBeenCalled();
  await flow.create(given);
  expect(api.createEnvironment).toHaveBeenCalledTimes(1);
  expect(onMade).toHaveBeenCalledTimes(1);
});
