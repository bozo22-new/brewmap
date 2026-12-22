import assert from "node:assert/strict";
import { test } from "node:test";
import { createSearch } from "./search.ts";

const search = createSearch([
  "Blume Café, Anna Nagar",
  "Coffee Shastra, T. Nagar",
  "Starbucks, OMR",
  "Chaiwala's Tea, Adyar",
  "Sway, Besant Nagar",
]);
const cases = {
  "": [0, 1, 2, 3, 4],
  cafe: [0],
  "CAFÉS": [0],
  "coffee t nagar": [1],
  "t.nagar coffee": [1],
  tnagar: [1],
  annanagar: [0],
  besantnagar: [4],
  "nagar anna": [0],
  stabucks: [2],
  "starbucks in omr": [2],
  chaiwalas: [3],
  "starbucks adyar": [],
  dosa: [],
};

for (const [query, expected] of Object.entries(cases)) {
  test(`"${query}"`, () => assert.deepEqual([...search(query)], expected));
}
