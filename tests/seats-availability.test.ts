import { describe, expect, it } from "vitest";
import {
  ESTIMATE_BLOCKS_PER_STAND,
  ESTIMATE_TIER_COUNT,
} from "@/lib/arena/constants";
import { PERFORMANCE_BUDGETS } from "@/lib/graphics/quality";
import {
  generatePlaceholderSeats,
  listEstimateSectionIds,
  listRows,
  listSeatsInRow,
  listSections,
  listStands,
  PLACEHOLDER_ROWS_PER_TIER,
  PLACEHOLDER_SEATS_PER_ROW,
} from "@/lib/seats/generatePlaceholderSeats";
import { SECTION_IDS } from "@/lib/seats/types";

describe("placeholder seats availability", () => {
  it("generates a denser unique map under the instancing budget", () => {
    const seats = generatePlaceholderSeats();
    const ids = seats.map((seat) => seat.id);
    const expected =
      SECTION_IDS.length *
      ESTIMATE_BLOCKS_PER_STAND *
      ESTIMATE_TIER_COUNT *
      PLACEHOLDER_ROWS_PER_TIER *
      PLACEHOLDER_SEATS_PER_ROW;

    expect(seats.length).toBe(expected);
    expect(seats.length).toBeLessThanOrEqual(
      PERFORMANCE_BUDGETS.maxSeatsInstanced,
    );
    expect(new Set(ids).size).toBe(ids.length);
    expect(seats.some((seat) => seat.status === "available")).toBe(true);
    expect(seats.some((seat) => seat.status === "sold")).toBe(true);

    for (const seat of seats) {
      expect(seat.id).toBe(`${seat.section}-${seat.row}-${seat.number}`);
      expect(seat.section.startsWith(seat.stand)).toBe(true);
      expect(SECTION_IDS.includes(seat.stand as (typeof SECTION_IDS)[number])).toBe(
        true,
      );
      expect(seat.position).toHaveLength(3);
      expect(seat.eyePosition).toHaveLength(3);
      expect(seat.lookAt).toHaveLength(3);
      expect(seat.priceByn).toBeGreaterThan(0);
    }
  });

  it("lists estimate blocks as sections while stands stay A–D", () => {
    const seats = generatePlaceholderSeats();
    const rowsPerStand = ESTIMATE_TIER_COUNT * PLACEHOLDER_ROWS_PER_TIER;

    expect(listStands(seats)).toEqual([...SECTION_IDS]);
    expect(listSections(seats)).toEqual(listEstimateSectionIds());
    expect(listSections(seats).length).toBe(
      SECTION_IDS.length * ESTIMATE_BLOCKS_PER_STAND,
    );

    const rowsA1 = listRows(seats, "A1");
    expect(rowsA1).toHaveLength(rowsPerStand);
    expect(rowsA1).toEqual(
      [...rowsA1].sort((a, b) => Number(a) - Number(b)),
    );

    const inRow = listSeatsInRow(seats, "B2", "1");
    expect(inRow).toHaveLength(PLACEHOLDER_SEATS_PER_ROW);
    expect(
      inRow.every((seat) => seat.section === "B2" && seat.row === "1"),
    ).toBe(true);
    expect(inRow.map((seat) => seat.number)).toEqual(
      [...inRow.map((seat) => seat.number)].sort((a, b) => a - b),
    );
  });
});
