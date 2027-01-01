import release from "./release.json";

const ATOMS = 10n ** 24n;

// The operator guide and the process test both spend one quarter of a reward.
// Keep amounts as integers until the last step of rendering.
export const TRIAL = {
  amount: ATOMS / 4n,
  fee: 17n,
  alice: ATOMS - ATOMS / 4n - 17n,
  bob: ATOMS / 4n,
  miner: ATOMS + 17n,
} as const;

export const CI_RESULTS = {
  platforms: ["Ubuntu 24.04", "Windows Server 2022", "macOS 26 Intel"],
  rustTests: release.rustTests,
  clientTests: release.clientTests,
  monitorTests: release.monitorTests,
} as const;

export function formatRld(atoms: string | bigint): string {
  if (!/^(0|[1-9][0-9]*)$/.test(String(atoms))) {
    throw new RangeError("Expected a nonnegative integer atom count");
  }
  const value = BigInt(atoms);
  const whole = (value / ATOMS).toLocaleString("en-US");
  const remainder = (value % ATOMS)
    .toString()
    .padStart(24, "0")
    .replace(/0+$/, "");
  return remainder ? `${whole}.${remainder}` : whole;
}
