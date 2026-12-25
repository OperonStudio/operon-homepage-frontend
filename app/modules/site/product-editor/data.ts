/** The versions of one example page, and who each is for. Order is rule order. */
export const VARIANTS = [
  {
    key: "es",
    label: "Spain",
    rule: "Country is Spain",
    visitor: "A visitor in Spain",
    title: "La lámpara Arc",
    description: "Aluminio, luz cálida, brazo estable.",
    price: "95 €",
    was: "119 €",
    button: "Añadir a la cesta",
  },
  {
    key: "team",
    label: "Studio members",
    rule: "Plan is studio",
    visitor: "A studio member",
    title: "Arc, for studios",
    description: "Sold in sets of six, delivered together.",
    price: "570 €",
    was: "714 €",
    button: "Order a set",
  },
  {
    key: "default",
    label: "Everyone else",
    rule: "No rule matched",
    visitor: "A visitor in India",
    title: "The Arc lamp",
    description: "Aluminium, warm light, steady arm.",
    price: "119 €",
    was: "",
    button: "Add to basket",
  },
] as const;

export type VariantKey = (typeof VARIANTS)[number]["key"];
