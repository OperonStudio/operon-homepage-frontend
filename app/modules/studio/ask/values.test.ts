import { expect, test } from "vitest";
import { findCountry, placeIn, readValue } from "./values";

const country = { name: "country", type: "string" };
const value = (text: string, used: string[] = []) => {
  const read = readValue(text, country, used);
  return typeof read === "string" ? undefined : read.value;
};

test.each([
  ["Spain", "ES"],
  ["  spain ", "ES"],
  ["es", "ES"],
  ["The Netherlands", "NL"],
  ["UK", "GB"],
  ["U.S.A.", "US"],
  ["Türkiye", "TR"],
  ["Germany", "DE"],
  ["Côte d'Ivoire", "CI"],
  ["Hong Kong", "HK"],
  ["Atlantis", undefined],
  ["European Union", undefined],
])("reads a country: %s", (text, code) => {
  expect(findCountry(text)?.value).toBe(code);
  if (code) expect(value(text)).toBe(code);
});

test("writes a country as the other rules do", () => {
  expect(value("Spain", ["FR", "DE"])).toBe("ES");
  expect(value("Spain", ["fr"])).toBe("es");
  expect(value("ES", ["France"])).toBe("Spain");
  expect(value("ES", ["france"])).toBe("spain");
  // A value of their own that is no country is still one they use.
  expect(value("Nordics", ["nordics"])).toBe("nordics");
});

test("explains what it cannot read, with an example", () => {
  expect(readValue("Spian", country, [])).toMatch(/such as Spain or ES/);
  const number = { name: "basketValue", type: "number" };
  expect(readValue("lots", number, ["80"])).toMatch(/such as 80/);
  expect(readValue("50", number, [])).toEqual({ value: "50", label: "50" });
  const date = { name: "firstVisit", type: "date" };
  expect(readValue("May", date, [])).toMatch(/such as 2026-05-31/);
  expect(readValue("2026-13-45", date, [])).toMatch(/not a date/);
  expect(readValue("2026-05-31", date, [])).toEqual({
    value: "2026-05-31T00:00:00.000Z",
    label: "2026-05-31",
  });
});

test("keeps the spelling other rules use", () => {
  const plan = { name: "plan", type: "string" };
  expect(readValue("PRO", plan, ["pro"])).toEqual({
    value: "pro",
    label: "pro",
  });
  expect(readValue("Gold", plan, ["pro"])).toEqual({
    value: "Gold",
    label: "Gold",
  });
});

test.each([
  ["make a rule for people in Spain", "Spain"],
  ["new rule for visitors from the United Kingdom.", "the United Kingdom"],
  ["add a rule for customers who live in France", "France"],
  ["add a rule for users based in Narnia", "Narnia"],
  ["make a rule for Spain", "Spain"],
  ["make a rule for members", undefined],
  ["new rule for the home page", undefined],
  ["new rule in staging", undefined],
])("finds where people are: %s", (text, place) => {
  expect(placeIn(text)).toBe(place);
});
