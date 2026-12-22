import assert from "node:assert/strict";
import { test } from "node:test";
import { formatDistance, kilometres, pickNear } from "./location.ts";

test("distance across the city", () => {
  // Chennai Central to Chennai Airport is about 15 km in a straight line.
  const km = kilometres({ latitude: 13.0827, longitude: 80.2757 }, { latitude: 12.9941, longitude: 80.1709 });
  assert.ok(km > 14 && km < 16, String(km));
});
test("distance labels", () => {
  assert.deepEqual([0, 0.34, 0.96, 0.98, 1.24, 9.96, 14.2].map(formatDistance), ["50 m", "350 m", "950 m", "1.0 km", "1.2 km", "10.0 km", "14 km"]);
});
test("a surprise is close by and does not repeat", () => {
  const spots = Array.from({ length: 30 }, (_, i) => ({ name: String(i), latitude: 13 + i / 100, longitude: 80.2 }));
  const here = { latitude: 13, longitude: 80.2 };
  assert.equal(pickNear(spots, here, [], () => 0.999).name, "9");
  assert.equal(pickNear(spots, here, ["0"], () => 0).name, "1");
  assert.equal(pickNear(spots, undefined, [], () => 0.999).name, "29");
  assert.equal(pickNear(spots.slice(0, 1), here, ["0"], () => 0).name, "0");
  assert.equal(pickNear([], here, []), undefined);
  const chain = [{ name: "A", latitude: 13.2, longitude: 80.2 }, { name: "A", latitude: 13.01, longitude: 80.2 }, { name: "B", latitude: 13.3, longitude: 80.2 }];
  assert.equal(pickNear(chain, here, [], () => 0).latitude, 13.01);
  assert.equal(pickNear(chain, here, [], () => 0.5).name, "B");
});
