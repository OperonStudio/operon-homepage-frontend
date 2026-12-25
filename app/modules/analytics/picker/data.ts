export const DAYS = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
export const PLACES = ["Spain", "India", "Elsewhere"];

/** What each element on the example page has counted. Example data. */
export const EVENTS = {
  photo: {
    label: "Lamp photo",
    event: "arc_photo_seen",
    when: "Counts when it comes into view",
    byDay: [430, 455, 470, 500, 520, 540, 495],
    byPlace: [1490, 1020, 900],
  },
  buy: {
    label: "Add to basket button",
    event: "arc_add_to_basket",
    when: "Counts each click",
    byDay: [22, 28, 31, 26, 34, 38, 33],
    byPlace: [118, 52, 42],
  },
  delivery: {
    label: "Delivery and returns",
    event: "arc_delivery_opened",
    when: "Counts each click",
    byDay: [10, 12, 14, 11, 16, 18, 15],
    byPlace: [51, 25, 20],
  },
};

export type Target = keyof typeof EVENTS;
