import type { Option } from "./flows";

/** Names people use that are not the official one. */
const ALSO: Record<string, string> = {
  america: "US",
  britain: "GB",
  burma: "MM",
  "czech republic": "CZ",
  england: "GB",
  "great britain": "GB",
  holland: "NL",
  "ivory coast": "CI",
  turkey: "TR",
  uae: "AE",
  uk: "GB",
  usa: "US",
};
const NOT_COUNTRIES = ["EU", "EZ", "QO", "UN", "XA", "XB", "ZZ"];

const simple = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[‘’]/g, "'")
    .replace(/^the |[.]| sar china$| \(.*\)$/g, "")
    .trim();

const NAMES = new Intl.DisplayNames(["en"], {
  type: "region",
  fallback: "none",
});
const LETTERS = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
const COUNTRIES = new Map<string, Option>();
for (const code of LETTERS.flatMap((a) => LETTERS.map((b) => a + b))) {
  const name = NAMES.of(code);
  // An old code, such as DD for East Germany, turns into the current one.
  const isCurrent = new Intl.Locale(`und-${code}`).region === code;
  if (!name || !isCurrent || NOT_COUNTRIES.includes(code)) continue;
  const country = { value: code, label: name };
  COUNTRIES.set(simple(code), country);
  COUNTRIES.set(simple(name), country);
}

/** The two-letter code and the name, from either. */
export const findCountry = (text: string) =>
  COUNTRIES.get(ALSO[simple(text)]?.toLowerCase() ?? simple(text));

/** Whether a context variable holds the visitor's country. */
export const holdsCountry = ({ name, type }: { name: string; type?: string }) =>
  type === "string" && /country/i.test(name);

/** The ways a site can send a country. The first is what most of them send. */
const FORMS: ((country: Option) => string)[] = [
  ({ value }) => value,
  ({ value }) => value.toLowerCase(),
  ({ label }) => label,
  ({ label }) => label.toLowerCase(),
];

const listed = (values: string[]) =>
  new Intl.ListFormat("en", { type: "disjunction" }).format(values.slice(0, 3));

/**
 * Turns what somebody typed into the value visitors arrive with, or says why it
 * cannot. `used` is what other rules already compare this variable with.
 */
export function readValue(
  text: string,
  variable: { name: string; type?: string },
  used: string[],
): Option | string {
  const said = text.trim();
  const { name, type } = variable;
  if (type === "number") {
    return said !== "" && Number.isFinite(Number(said))
      ? { value: said, label: said }
      : `“${said}” is not a number, and ${name} is one. Type a number, such as ${used[0] ?? "50"}.`;
  }
  if (type === "date") {
    const date = /^\d{4}-\d\d-\d\d/.test(said) ? new Date(said) : undefined;
    return date && !Number.isNaN(date.getTime())
      ? { value: date.toISOString(), label: said }
      : `“${said}” is not a date Operon can read. Type the year, month and day, such as 2026-05-31.`;
  }

  const same = used.find((value) => simple(value) === simple(said));
  if (!holdsCountry(variable)) {
    const value = same ?? said;
    return { value, label: value };
  }
  const country = findCountry(said);
  if (!country) {
    if (same) return { value: same, label: same };
    return `“${said}” is not a country Operon knows. Type its name or two-letter code, such as Spain or ES.`;
  }
  const form =
    FORMS.find((write) =>
      used.some((value) => {
        const other = findCountry(value);
        return other && write(other) === value;
      }),
    ) ?? FORMS[0];
  const value = form(country);
  return {
    value,
    label: value === country.label ? value : `${country.label} (${value})`,
  };
}

/** Said with the question, so the answer looks like the others. */
export const examplesOf = (used: string[]) =>
  used.length > 0 ? ` Other rules here use ${listed(used)}.` : "";

const PEOPLE =
  "people|persons|visitors|users|customers|members|shoppers|readers|everyone|everybody|anyone|those";

/** Where the people a request is about are, as it was said. */
export function placeIn(text: string): string | undefined {
  const clean = text.trim().replace(/[.!?]+$/, "");
  const lives = clean.match(
    new RegExp(
      `\\b(?:${PEOPLE})(?: who| that)?(?: are| live| come)? ?(?:living |based )?(?:in|from) (.+)$`,
      "i",
    ),
  )?.[1];
  if (lives) return lives;
  // Without people in it, "for x" could be anything, so x has to be a country.
  const bare = clean.match(/\bfor (.+)$/i)?.[1];
  return bare && findCountry(bare) ? bare : undefined;
}
