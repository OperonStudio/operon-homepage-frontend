import {
  type ConsoleKey,
  consoleNav,
  consoleUrls,
  PRODUCTS,
  type QuickLinks,
} from "@operonstudio/ui";
import { expect, test } from "vitest";

const nav = (current: ConsoleKey, pathname: string) =>
  consoleNav({
    current,
    pathname,
    urls: consoleUrls(current, false, {}),
    link: () => null,
    pins: {
      links: [
        { id: "1", product: "compose", path: "/rule-engine", label: "Rules" },
      ],
    } as QuickLinks,
  });

test("every console shows the same sections, with its own product open", () => {
  for (const current of ["studio", "compose", "analytics"] as const) {
    const [studio, quickLinks, products] = nav(current, "/").navGroups;
    expect(studio.items.map(({ label }) => label)).toEqual([
      "Overview",
      "Projects",
      "Environments",
    ]);
    expect(quickLinks.items[0]).toMatchObject({
      label: "Rules",
      detail: "Compose",
    });
    expect(products.sections?.map(({ key }) => key)).toEqual(
      PRODUCTS.map(({ value }) => value),
    );
    expect(
      products.sections?.filter((s) => s.isCurrent).map(({ key }) => key),
    ).toEqual(current === "studio" ? [] : [current]);
  }
});

test("marks the page being looked at once, and the links that leave", () => {
  const { navGroups, footerItems } = nav("compose", "/rule-engine/p1");
  const all = [
    ...navGroups.flatMap(({ items, sections = [] }) => [
      ...items,
      ...sections.flatMap((section) => section.items),
    ]),
    ...footerItems,
  ];
  expect(all.filter((i) => i.isActive).map((i) => i.key)).toEqual([
    "compose/rule-engine",
  ]);
  for (const { href, opensIn } of all) {
    expect(Boolean(opensIn)).toBe(!href.startsWith("/"));
  }
});
