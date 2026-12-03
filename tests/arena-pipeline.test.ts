import { describe, expect, it } from "vitest";
import {
  ESTIMATE_SEAT_SAMPLE_TARGET,
  HOCKEY_CAPACITY_SEATED,
  ICE_LENGTH_M,
  ICE_WIDTH_M,
  STAND_IDS,
} from "@/lib/arena/constants";
import {
  DEFAULT_OFFICIAL_ARENA_GLB,
  forceEstimateArena,
  resolveOfficialGlbUrl,
} from "@/lib/arena/paths";
import {
  generatePlaceholderSeats,
  listStands,
} from "@/lib/seats/generatePlaceholderSeats";
import { resolveSeatMap } from "@/lib/seats/resolveSeatMap";

describe("arena pipeline constants + estimate seats", () => {
  it("locks RESEARCH ice and stand letters without claiming CAD accuracy", () => {
    expect(ICE_LENGTH_M).toBe(60);
    expect(ICE_WIDTH_M).toBe(26);
    expect(HOCKEY_CAPACITY_SEATED).toBe(15_086);
    expect([...STAND_IDS]).toEqual(["A", "B", "C", "D"]);
  });

  it("keeps the estimate seat sample under the performance budget", () => {
    const seats = generatePlaceholderSeats();
    expect(seats.length).toBeGreaterThan(100);
    expect(seats.length).toBeLessThanOrEqual(ESTIMATE_SEAT_SAMPLE_TARGET);
    expect(listStands(seats)).toEqual(["A", "B", "C", "D"]);
    expect(
      seats.every((seat) => seat.section.startsWith(seat.stand)),
    ).toBe(true);
    expect(new Set(seats.map((seat) => seat.section)).size).toBeGreaterThan(4);
    expect(seats.some((seat) => seat.tier === 3)).toBe(true);
  });

  it("resolves default GLB path and estimate seat map without a file", async () => {
    expect(resolveOfficialGlbUrl()).toBe(DEFAULT_OFFICIAL_ARENA_GLB);
    expect(forceEstimateArena()).toBe(false);
    const map = await resolveSeatMap("/models/arena/seats-missing-for-test.json");
    expect(map.source).toBe("estimate");
    expect(map.seats.length).toBeGreaterThan(0);
  });
});
