export const SUPPLY_CAP = 4_096_000_000;
export const TARGET_SECONDS = 10;
const SECONDS_PER_YEAR = 365 * 86_400;

// Count events in a whole number of 365-day years, excluding the anniversary.
function elapsed(years: number): number {
  if (!Number.isSafeInteger(years) || years < 0) {
    throw new RangeError("Expected a nonnegative whole number of years");
  }
  return years * SECONDS_PER_YEAR;
}

export function openedSlots(years: number): number {
  return Math.min(elapsed(years), SUPPLY_CAP);
}

// Illustration only. Assume one accepted block every ten seconds starting
// at the beginning of the schedule, always claiming one available reward.
export function atTarget(years: number): number {
  return Math.min(
    Math.floor(elapsed(years) / TARGET_SECONDS),
    openedSlots(years),
  );
}

// Counts include the slot at the block's timestamp. Each slot is worth 1 RLD.
// Fees only change who holds existing atoms, so they are not an input.
export function blockSubsidy(open: number, issued: number): 0 | 1 {
  if (
    !Number.isSafeInteger(open) ||
    !Number.isSafeInteger(issued) ||
    issued < 0 ||
    issued > open ||
    open > SUPPLY_CAP
  ) {
    throw new RangeError("Invalid slot or issuance count");
  }
  return issued < open ? 1 : 0;
}
