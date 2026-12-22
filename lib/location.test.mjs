import assert from "node:assert/strict";
import { test } from "node:test";
import { formatDistance, kilometres } from "./location.ts";

test("distance across the city", () => {
  // Chennai Central to Chennai Airport is about 15 km in a straight line.
  const km = kilometres({ latitude: 13.0827, longitude: 80.2757 }, { latitude: 12.9941, longitude: 80.1709 });
  assert.ok(km > 14 && km < 16, String(km));
});
test("distance labels", () => {
  assert.deepEqual([0, 0.34, 0.96, 0.98, 1.24, 9.96, 14.2].map(formatDistance), ["50 m", "350 m", "950 m", "1.0 km", "1.2 km", "10.0 km", "14 km"]);
});
