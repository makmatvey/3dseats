import { describe, expect, it } from "vitest";
import { resolveSeatFlowStep } from "@/components/seat/SeatFlowStepper";
import {
  allSectionStats,
  sectionStats,
} from "@/components/seat/sectionStats";
import { generatePlaceholderSeats } from "@/lib/seats/generatePlaceholderSeats";

describe("seat flow helpers", () => {
  it("resolves match → section → row → seat steps", () => {
    expect(
      resolveSeatFlowStep({
        matchId: null,
        filterSection: null,
        filterRow: null,
        selectedSeatId: null,
      }),
    ).toBe("match");

    expect(
      resolveSeatFlowStep({
        matchId: "mock-1",
        filterSection: null,
        filterRow: null,
        selectedSeatId: null,
      }),
    ).toBe("section");

    expect(
      resolveSeatFlowStep({
        matchId: "mock-1",
        filterSection: "A1",
        filterRow: null,
        selectedSeatId: null,
      }),
    ).toBe("row");

    expect(
      resolveSeatFlowStep({
        matchId: "mock-1",
        filterSection: "A1",
        filterRow: "1",
        selectedSeatId: null,
      }),
    ).toBe("seat");

    expect(
      resolveSeatFlowStep({
        matchId: "mock-1",
        filterSection: "A1",
        filterRow: "1",
        selectedSeatId: "A1-1-1",
      }),
    ).toBe("seat");
  });

  it("summarizes DEMO section availability and pricing", () => {
    const seats = generatePlaceholderSeats();
    const stats = sectionStats(seats, "B2");
    expect(stats.section).toBe("B2");
    expect(stats.total).toBeGreaterThan(0);
    expect(stats.available).toBeGreaterThan(0);
    expect(stats.minPriceByn).toBeTypeOf("number");

    const all = allSectionStats(seats, ["A1", "Z9"]);
    expect(all[0]?.available).toBeGreaterThanOrEqual(0);
    expect(all[1]?.total).toBe(0);
    expect(all[1]?.minPriceByn).toBeNull();
  });
});
