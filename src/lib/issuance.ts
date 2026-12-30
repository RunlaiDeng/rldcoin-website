// Each of the 4,096 roots has one million unique slots worth 1 RLD each.
export const SUPPLY_CAP = 4096 * 1_000_000;
const SECONDS_PER_YEAR = 365 * 86_400;

// Count openings from the starting second up to (excluding) the anniversary.
export function openedSlots(years: number): number {
  if (!Number.isSafeInteger(years) || years < 0) {
    throw new RangeError("Expected a nonnegative whole number of years");
  }
  return Math.min(years * SECONDS_PER_YEAR, SUPPLY_CAP);
}
