/** How much water a river carries: a river or a great river. The line between them is read off a map's own rivers'
 * discharge, so a small world still has great rivers of its own */

export const RIVER_TIERS = ["river", "great"] as const;

export type RiverTier = (typeof RIVER_TIERS)[number];

/** The word a tier is called by, a locale key: a label reads it in the interface language */
export const RIVER_TIER_NAMES: Record<RiverTier, string> = {
  river: "River",
  great: "Great river"
};

/** The share of a map's rivers below the great tier's start */
const GREAT_SHARE = 0.9;

/** The discharge the great tier starts at */
export interface RiverTierBounds {
  great: number;
}

/** Where the great tier starts, off the discharges of a map's rivers */
export function getRiverTierBounds(discharges: readonly number[]): RiverTierBounds {
  if (!discharges.length) return { great: Infinity };
  const sorted = [...discharges].sort((a, b) => a - b);
  const at = (share: number) => sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * share))];
  return { great: at(GREAT_SHARE) };
}

/** The tier a discharge falls in */
export function getRiverTier(discharge: number, bounds: RiverTierBounds): RiverTier {
  return discharge < bounds.great ? "river" : "great";
}

/** The tier a type word says of a river's water: a word of the user's own, or one a save kept, reads as a river
 * unless it is the word the great tier goes by */
export function tierOfType(type: string | undefined): RiverTier {
  if (!type) return "river";
  return RIVER_TIERS.find(tier => RIVER_TIER_NAMES[tier] === type) ?? "river";
}
