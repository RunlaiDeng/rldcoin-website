import test from "node:test";
import assert from "node:assert/strict";
import { openedSlots, SUPPLY_CAP } from "../src/lib/issuance";

test("slot openings match the issuance schedule before each anniversary", () => {
  assert.equal(SUPPLY_CAP, 4_096_000_000);
  assert.equal(openedSlots(0), 0);
  assert.equal(openedSlots(1), 31_536_000);
  assert.equal(openedSlots(10), 315_360_000);
  assert.equal(openedSlots(40), 1_261_440_000);
  assert.equal(openedSlots(100), 3_153_600_000);
  assert.equal(openedSlots(129), 4_068_144_000);
  assert.equal(openedSlots(130), SUPPLY_CAP);
  assert.equal(openedSlots(131), SUPPLY_CAP);
});

test("the timeline accepts only whole, nonnegative years", () => {
  for (const invalid of [-1, 1.5, NaN, Infinity]) {
    assert.throws(() => openedSlots(invalid), RangeError);
  }
});
