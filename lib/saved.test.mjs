import assert from "node:assert/strict";
import { test } from "node:test";
import { readSaved, setNote, toggleList } from "./saved.ts";

test("cafés saved before there were lists are kept", () => {
  assert.deepEqual(readSaved(null, '["a","b"]'), { a: { lists: ["want"] }, b: { lists: ["want"] } });
  assert.deepEqual(readSaved("{}", '["a"]'), {});
  assert.deepEqual(readSaved(null, null), {});
});
test("damaged storage never breaks the page", () => {
  for (const text of ["oops", "null", "3", '{"a":null}', '{"a":{"lists":"want"}}', '{"a":{"lists":["nope"]}}']) assert.deepEqual(readSaved(text, null), {});
});
test("what is stored reads back the same", () => {
  const saved = { a: { lists: ["visited", "favourite"], note: "Window seat" }, b: { lists: [], note: "x" } };
  assert.deepEqual(readSaved(JSON.stringify(saved), null), saved);
});
test("visiting takes a café off Want to visit", () => {
  assert.deepEqual(toggleList({ a: { lists: ["want", "favourite"] } }, "a", "visited").a.lists, ["favourite", "visited"]);
});
test("leaving every list keeps the note, and an empty entry goes", () => {
  const noted = setNote(toggleList({}, "a", "want"), "a", "Try the kaapi");
  assert.deepEqual(toggleList(noted, "a", "want"), { a: { lists: [], note: "Try the kaapi" } });
  assert.deepEqual(setNote(toggleList(noted, "a", "want"), "a", ""), {});
});
