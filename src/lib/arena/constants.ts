/**
 * Arena facts used by estimate geometry + import docs.
 * Confidence tags follow docs/research/RESEARCH.md — do not treat as surveyed CAD.
 */

/** Published hockey seated capacity (Verified / Wikipedia + KHL arena pages). */
export const HOCKEY_CAPACITY_SEATED = 15_086;

/**
 * Dinamo home-game ice since 2021/22 («Canadian»).
 * Official club materials; still label the 3D scene until club confirms match config.
 */
export const ICE_LENGTH_M = 60;
export const ICE_WIDTH_M = 26;

/** Optional presets supported by boards (Official) — not all wired in the viewer yet. */
export const ICE_PRESETS_M = {
  canadian: { length: 60, width: 26 },
  finnish: { length: 60, width: 28 },
  european: { length: 60, width: 30 },
} as const;

/** Four stands with separate entrances (Official / Verified). */
export const STAND_IDS = ["A", "B", "C", "D"] as const;
export type StandId = (typeof STAND_IDS)[number];

/**
 * Estimate sample size for procedural seats (aligned with PERFORMANCE_BUDGETS.maxSeatsInstanced).
 * Full capacity is ~15,086 — never instance that many until official coords + LOD exist.
 */
export const ESTIMATE_SEAT_SAMPLE_TARGET = 480;

/** Three bowl tiers described in secondary sources (Unverified → treat as Estimate). */
export const ESTIMATE_TIER_COUNT = 3;

/**
 * Estimate blocks per stand (left / center / right along the arc).
 * Panel “sections” become A1–A3 … D1–D3 — not Official Ticketpro sector letters.
 */
export const ESTIMATE_BLOCKS_PER_STAND = 3;
