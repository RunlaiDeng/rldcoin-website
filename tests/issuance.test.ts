import test from "node:test";
import assert from "node:assert/strict";
import {
  atTarget,
  blockSubsidy,
  openedSlots,
  SUPPLY_CAP,
} from "../src/lib/issuance";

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

test("a slot cannot create a balance without a block", () => {
  assert.equal(atTarget(0), 0);
  assert.equal(atTarget(1), 3_153_600);
  assert.equal(openedSlots(130) - atTarget(130), 3_686_032_000);
  assert.equal(atTarget(1298), 4_093_372_800);
  assert.equal(atTarget(1299), SUPPLY_CAP);
  assert.equal(atTarget(1300), SUPPLY_CAP);
  assert.throws(() => atTarget(-1), RangeError);
});

test("the mint uses a single available slot, never a batch or an extra slot", () => {
  assert.equal(blockSubsidy(0, 0), 0);
  assert.equal(blockSubsidy(1, 0), 1);
  assert.equal(blockSubsidy(1, 1), 0);
  assert.equal(blockSubsidy(11, 1), 1);
  assert.equal(blockSubsidy(SUPPLY_CAP, SUPPLY_CAP - 1), 1);
  assert.equal(blockSubsidy(SUPPLY_CAP, SUPPLY_CAP), 0);
  for (const [open, issued] of [
    [1, 2],
    [SUPPLY_CAP + 1, 1],
    [1, -1],
    [1.5, 1],
    [1, NaN],
  ])
    assert.throws(() => blockSubsidy(open, issued), RangeError);
});
