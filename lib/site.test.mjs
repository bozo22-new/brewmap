import assert from "node:assert/strict";
import { test } from "node:test";
import { areaPath, reportUrl } from "./site.ts";

const cafe = { id: "nickys", name: "Nicky's Cafe & Fine Pastries", area: "OMR" };

test("report link carries the café, and is empty without a form", () => {
  const url = new URL(reportUrl(cafe, "https://docs.google.com/forms/d/e/x/viewform?usp=pp_url&entry.1=CAFE"));
  assert.equal(url.searchParams.get("entry.1"), "Nicky's Cafe & Fine Pastries, OMR (nickys)");
  assert.equal(reportUrl(cafe, ""), "");
});

test("area addresses", () => assert.deepEqual(["T. Nagar", "OMR", "George Town"].map(areaPath), ["/area/t-nagar", "/area/omr", "/area/george-town"]));
