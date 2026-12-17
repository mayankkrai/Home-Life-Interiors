import { test } from "node:test";
import assert from "node:assert/strict";
import { measure } from "../src/pricing.js";

test("Kitchen uses net slab area, including both island and wall worktops", () => {
  for (const [shape, values, area] of [
    ["L", [10, 8, 2], 32],
    ["U", [10, 8, 7, 2], 42],
    ["parallel", [10, 9, 2], 38],
    ["island", [10, 2, 6, 3], 38],
    ["L", [8.5, 7, 2.5], 32.5]
  ]) {
    const result = measure("kitchen", shape, values, 0);
    assert.equal(result.area, area);
    assert.deepEqual(result.cost, [4200 * area, 6000 * area]);
  }
});
test("Room area and finish multipliers", () => {
  assert.deepEqual(measure("bed1", "L", ["12.5", "10"], 0).cost,[112500,156250]);
  assert.deepEqual(measure("living", "L", [10,10], 1).cost,[104000,143000]);
  assert.deepEqual(measure("bed2", "L", [10,10], 2).cost,[153000,212500]);
});
test("Invalid or incomplete dimensions never produce a quote", () => {
  for (const n of ["", "  ", "abc", "1e3", -5, 0, 101, 10.233]) {
    assert.equal(measure("bed1","L",[n, 10],0).cost, undefined);
  }
  for (const [shape, values] of [["L",[2,8,2]],["U",[4, 8, 8, 2]],["U",[10, 2, 7, 2]],["island",[10,2,"",3]]]) {
    assert(measure("kitchen",shape,values,0).error);
  }
});
