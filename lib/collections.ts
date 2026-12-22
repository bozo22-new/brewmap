import { cafes } from "./cafes";
import type { Cafe } from "./cafes";
import { openLate } from "./hours";

const tagged = (tag: string) => (cafe: Cafe) => cafe.tags.includes(tag);

// Only things the checked listings can answer.
export const collections = [
  { slug: "work-and-study", label: "Work & study", title: "Cafés to work or study in", line: "Bring a laptop or a textbook. Wi-Fi is marked where a source mentions it.", match: tagged("Work & study") },
  { slug: "coffee-dates", label: "Coffee dates", title: "Cafés for a date", line: "Places that suit two people and a slow afternoon.", match: tagged("Coffee date") },
  { slug: "specialty-coffee", label: "Specialty coffee", title: "Specialty coffee cafés", line: "For when the coffee is the reason you’re going.", match: tagged("Specialty coffee") },
  { slug: "outdoor-seating", label: "Outdoor seating", title: "Cafés with tables outside", line: "Worth calling ahead when it rains.", match: (cafe: Cafe) => cafe.outdoor },
  { slug: "desserts", label: "Desserts", title: "Cafés for dessert", line: "For when cake matters more than coffee.", match: tagged("Desserts") },
  { slug: "open-late", label: "Open late", title: "Cafés open late", line: "Listed as open until at least 11:30 pm every day of the week.", match: (cafe: Cafe) => Boolean(cafe.hours && openLate(cafe.hours)) },
].map(({ match, ...collection }) => ({
  ...collection,
  path: `/discover/${collection.slug}`,
  cafes: cafes.filter((cafe) => !cafe.unchecked && match(cafe)),
}));
