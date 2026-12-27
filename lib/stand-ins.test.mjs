import assert from "node:assert/strict";
import { test } from "node:test";
import { createStandIns, isStandIn, photoKind } from "./stand-ins.ts";

test("photo matches what the café is known for", () => {
  assert.equal(photoKind("Leo Coffee", "Coffee shop"), "filter");
  assert.equal(photoKind("Chai Waale", "Café"), "tea");
  assert.equal(photoKind("The Coffee Bean & Tea Leaf", "Coffee shop"), "coffee");
  assert.equal(photoKind("Cakewalk", "Bakery"), "bakery");
  assert.equal(photoKind("Hard Rock Cafe", "Café"), "cafe");
});

test("a neighbourhood sees every photo before one repeats", () => {
  const standIn = createStandIns();
  const seen = [];
  for (let i = 0; i < 12; i++) {
    seen.push(standIn("Beans", "Coffee shop", "Adyar"));
    standIn("Beans", "Coffee shop", `Area ${i % 5}`);
  }
  assert.equal(new Set(seen).size, 12);
  assert.ok(seen.every(isStandIn));
  // Runs past the end of the list without getting stuck.
  for (let i = 0; i < 100; i++) assert.ok(standIn("Beans", "Coffee shop", "Adyar"));
});
