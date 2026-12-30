import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { hoursForSearch, formatWeek, openLate, openStatus } from "./hours.ts";

// 21 December 2026 is a Monday.
const at = (day, time) => Date.parse(`2026-12-${20 + day}T${time}:00+05:30`) / 60000;
const label = (hours, day, time) => openStatus(hours, at(day, time)).label;

test("regular day", () => {
  assert.equal(label("08:00-23:00", 1, "07:59"), "Opens at 8 am");
  assert.equal(label("08:00-23:00", 1, "08:00"), "Open until 11 pm");
  assert.equal(label("08:00-23:00", 1, "23:00"), "Closed now");
  assert.equal(label("10:00-22:30", 1, "12:00"), "Open until 10:30 pm");
});
test("past midnight", () => {
  assert.equal(label("11:00-02:00", 1, "23:30"), "Open until 2 am");
  assert.equal(label("11:00-02:00", 1, "01:59"), "Open until 2 am");
  assert.equal(label("11:00-02:00", 1, "02:00"), "Opens at 11 am");
  assert.equal(label("09:00-00:00", 1, "23:59"), "Open until 12 am");
});
test("afternoon break", () => {
  assert.equal(label("10:00-15:00,19:00-23:00", 1, "16:00"), "Opens at 7 pm");
  assert.equal(label("10:00-15:00,19:00-23:00", 1, "20:00"), "Open until 11 pm");
});
test("all day", () => assert.equal(label("00:00-00:00", 1, "03:00"), "Open 24 hours"));
test("days that differ", () => {
  const week = [null, ...Array(5).fill("12:00-22:00"), "12:00-01:00"];
  assert.equal(label(week, 1, "13:00"), "Closed now");
  assert.equal(label(week, 2, "13:00"), "Open until 10 pm");
  // Early Monday still belongs to Sunday night.
  assert.equal(label(week, 1, "00:30"), "Open until 1 am");
  assert.equal(formatWeek(week)[0].time, "Not listed");
});
test("day off", () => {
  const week = [...Array(6).fill("09:00-19:00"), ""];
  assert.equal(label(week, 7, "12:00"), "Closed now");
  assert.equal(formatWeek(week)[6].time, "Closed");
});
test("every stored entry is well formed", () => {
  const read = (file) => Object.entries(JSON.parse(readFileSync(new URL(file, import.meta.url))));
  const researched = read("./researched.json").flatMap(([id, { hours }]) => (hours ? [[id, hours]] : []));
  for (const [id, hours] of [...read("./hours.json"), ...researched]) {
    const entries = [hours].flat();
    assert.ok(entries.length === 1 || entries.length === 7, id);
    for (const entry of entries) if (entry) assert.match(entry, /^([01]\d|2[0-3]):[0-5]\d-([01]\d|2[0-3]):[0-5]\d(,([01]\d|2[0-3]):[0-5]\d-([01]\d|2[0-3]):[0-5]\d)?$/, id);
  }
});
test("open late means every day", () => {
  assert.equal(openLate("10:00-23:30"), true);
  assert.equal(openLate("11:00-02:00"), true);
  assert.equal(openLate("00:00-00:00"), true);
  assert.equal(openLate("10:00-23:00"), false);
  assert.equal(openLate([...Array(6).fill("10:00-00:00"), ""]), false);
  assert.equal(openLate([...Array(6).fill("10:00-00:00"), null]), false);
});

test("hours for search engines: split days, days off, unlisted days and all day", () => {
  const week = hoursForSearch([null, "", "00:00-00:00", "11:00-02:00", "08:00-11:00,16:00-20:00", null, null]);
  assert.deepEqual(week.map(({ dayOfWeek, opens, closes }) => `${dayOfWeek} ${opens}-${closes}`), [
    "Tuesday 00:00-00:00", "Wednesday 00:00-23:59", "Thursday 11:00-02:00", "Friday 08:00-11:00", "Friday 16:00-20:00",
  ]);
  assert.equal(hoursForSearch("09:00-21:00").length, 7);
});
