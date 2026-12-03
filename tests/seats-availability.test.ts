import { describe, expect, it } from "vitest";
import { ESTIMATE_TIER_COUNT } from "@/lib/arena/constants";
import {
  generatePlaceholderSeats,
  listRows,
  listSeatsInRow,
  listSections,
  PLACEHOLDER_ROWS_PER_TIER,
  PLACEHOLDER_SEATS_PER_ROW,
} from "@/lib/seats/generatePlaceholderSeats";
import { SECTION_IDS } from "@/lib/seats/types";

describe("placeholder seats availability", () => {
  it("generates unique ids with mixed available/sold seats", () => {
    const seats = generatePlaceholderSeats();
    const ids = seats.map((seat) => seat.id);
    const rowsPerStand = ESTIMATE_TIER_COUNT * PLACEHOLDER_ROWS_PER_TIER;

    expect(seats.length).toBe(
      SECTION_IDS.length * rowsPerStand * PLACEHOLDER_SEATS_PER_ROW,
    );
    expect(new Set(ids).size).toBe(ids.length);
    expect(seats.some((seat) => seat.status === "available")).toBe(true);
    expect(seats.some((seat) => seat.status === "sold")).toBe(true);

    for (const seat of seats) {
      expect(seat.id).toBe(`${seat.section}-${seat.row}-${seat.number}`);
      expect(seat.stand).toBe(seat.section);
      expect(seat.position).toHaveLength(3);
      expect(seat.eyePosition).toHaveLength(3);
      expect(seat.lookAt).toHaveLength(3);
      expect(seat.priceByn).toBeGreaterThan(0);
    }
  });

  it("lists sections, rows, and seats for panel filters", () => {
    const seats = generatePlaceholderSeats();
    const rowsPerStand = ESTIMATE_TIER_COUNT * PLACEHOLDER_ROWS_PER_TIER;

    expect(listSections(seats)).toEqual([...SECTION_IDS]);

    const rowsA = listRows(seats, "A");
    expect(rowsA).toHaveLength(rowsPerStand);
    expect(rowsA).toEqual(
      [...rowsA].sort((a, b) => Number(a) - Number(b)),
    );

    const inRow = listSeatsInRow(seats, "B", "1");
    expect(inRow).toHaveLength(PLACEHOLDER_SEATS_PER_ROW);
    expect(inRow.every((seat) => seat.section === "B" && seat.row === "1")).toBe(
      true,
    );
    expect(inRow.map((seat) => seat.number)).toEqual(
      [...inRow.map((seat) => seat.number)].sort((a, b) => a - b),
    );
  });
});
