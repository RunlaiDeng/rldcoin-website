import test from "node:test";
import assert from "node:assert/strict";
import { formatRld, TRIAL } from "../src/lib/network";

test("renders fractional and large atom counts without rounding", () => {
  assert.equal(formatRld("0"), "0");
  assert.equal(formatRld("1"), "0.000000000000000000000001");
  assert.equal(formatRld(10n ** 24n), "1");
  assert.equal(formatRld((10n ** 35n).toString()), "100,000,000,000");
  for (const value of ["", "0.1", "-1", "0001", "1e5", " 1"]) {
    assert.throws(() => formatRld(value), RangeError);
  }
});

test("the two-block walk-through conserves both rewards down to the 17-atom fee", () => {
  const reward = 10n ** 24n;
  assert.equal(TRIAL.amount, 250000000000000000000000n);
  assert.equal(TRIAL.alice + TRIAL.amount + TRIAL.fee, reward);
  assert.equal(TRIAL.bob, TRIAL.amount);
  assert.equal(TRIAL.miner, reward + TRIAL.fee);
  assert.equal(TRIAL.alice + TRIAL.bob + TRIAL.miner, 2n * reward);
  assert.equal(formatRld(TRIAL.alice), "0.749999999999999999999983");
  assert.equal(formatRld(TRIAL.bob), "0.25");
  assert.equal(formatRld(TRIAL.miner), "1.000000000000000000000017");
});
