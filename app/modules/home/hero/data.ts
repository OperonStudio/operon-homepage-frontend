export const REQUEST =
  "Give visitors in Spain 20% off the Arc lamp, and say it in Spanish";

export const SHOP = {
  before: {
    title: "The Arc lamp",
    description:
      "Aluminium, warm light, and an arm that stays where you leave it.",
    price: "119 €",
    was: "",
    button: "Add to basket",
    nav: ["Lamps", "Desks", "Basket"],
  },
  after: {
    title: "La lámpara Arc",
    description: "Aluminio, luz cálida y un brazo que se queda donde lo dejas.",
    price: "95 €",
    was: "119 €",
    button: "Añadir a la cesta",
    nav: ["Lámparas", "Mesas", "Cesta"],
  },
};

const circle = (cx: number, cy: number, r: number, sweep: 0 | 1) => {
  // The ring is cut along the same diagonal as the logo.
  const d = r * Math.SQRT1_2;
  const from = `${Math.round(cx + d)} ${Math.round(cy - d)}`;
  const to = `${Math.round(cx - d)} ${Math.round(cy + d)}`;
  return `M${from}A${r} ${r} 0 0 ${sweep} ${to}`;
};

/** Forty rings spreading out from the two halves of the mark. */
export const RINGS = Array.from({ length: 40 }, (_, i) => {
  const r = 220 + i * 16;
  return circle(770, 420, r, 1) + circle(670, 520, r, 0);
});
