import {
  ESTIMATE_BLOCKS_PER_STAND,
  ESTIMATE_SEAT_SAMPLE_TARGET,
  ESTIMATE_TIER_COUNT,
  ICE_LENGTH_M,
  ICE_WIDTH_M,
  STAND_IDS,
  type StandId,
} from "@/lib/arena/constants";
import { PERFORMANCE_BUDGETS } from "@/lib/graphics/quality";
import type { Seat, SeatStatus, SectionId } from "./types";

/**
 * Quadrant arcs for stands A–D (Estimate mapping — which letter faces which
 * compass direction is not verified in RESEARCH; letters match Official stand IDs only).
 */
const STAND_ARC: ReadonlyArray<{
  id: StandId;
  startAngle: number;
  endAngle: number;
}> = [
  { id: "A", startAngle: -Math.PI * 0.78, endAngle: -Math.PI * 0.22 },
  { id: "B", startAngle: -Math.PI * 0.22, endAngle: Math.PI * 0.22 },
  { id: "C", startAngle: Math.PI * 0.22, endAngle: Math.PI * 0.78 },
  { id: "D", startAngle: Math.PI * 0.78, endAngle: Math.PI * 1.22 },
];

/** Rows per tier in the denser estimate sample (not real Minsk-Arena counts). */
export const PLACEHOLDER_ROWS_PER_TIER = 3;
/**
 * Seats along each estimate block arc.
 * 4 stands × 3 blocks × 3 tiers × 3 rows × 4 seats = 432 (≤ perf budget 480).
 */
export const PLACEHOLDER_SEATS_PER_ROW = 4;

/** Total rows per stand (across all blocks share the same row labels). */
export const PLACEHOLDER_ROWS_PER_SECTION =
  PLACEHOLDER_ROWS_PER_TIER * ESTIMATE_TIER_COUNT;

/** Estimate block codes per stand, e.g. A → A1,A2,A3. Not Ticketpro sector letters. */
export function estimateSectionId(
  stand: StandId,
  blockIndex: number,
): string {
  return `${stand}${blockIndex + 1}`;
}

export function listEstimateSectionIds(): string[] {
  const ids: string[] = [];
  for (const stand of STAND_IDS) {
    for (let block = 0; block < ESTIMATE_BLOCKS_PER_STAND; block += 1) {
      ids.push(estimateSectionId(stand, block));
    }
  }
  return ids;
}

/**
 * Procedural denser estimate seats around a 60×26 m ice pad.
 * Stands stay A–D; each stand splits into estimate blocks for panel filters.
 * Sample stays under PERFORMANCE_BUDGETS.maxSeatsInstanced — not 15,086 capacity.
 */
export function generatePlaceholderSeats(): Seat[] {
  const seats: Seat[] = [];
  const iceLookAt: [number, number, number] = [0, 0.4, 0];
  const boardClearance = 3.0;
  const a0 = ICE_LENGTH_M / 2 + boardClearance;
  const b0 = ICE_WIDTH_M / 2 + boardClearance;
  const rowGap = 0.95;
  const maxSeats = Math.min(
    ESTIMATE_SEAT_SAMPLE_TARGET,
    PERFORMANCE_BUDGETS.maxSeatsInstanced,
  );

  for (const stand of STAND_ARC) {
    const standSpan = stand.endAngle - stand.startAngle;
    const blockSpan = standSpan / ESTIMATE_BLOCKS_PER_STAND;

    for (let block = 0; block < ESTIMATE_BLOCKS_PER_STAND; block += 1) {
      const section = estimateSectionId(stand.id, block);
      // Small aisle gap between estimate blocks inside a stand.
      const gap = blockSpan * 0.06;
      const blockStart = stand.startAngle + block * blockSpan + gap;
      const blockEnd = stand.startAngle + (block + 1) * blockSpan - gap;

      for (let tierIndex = 0; tierIndex < ESTIMATE_TIER_COUNT; tierIndex += 1) {
        const tier = (tierIndex + 1) as 1 | 2 | 3;
        for (
          let rowInTier = 0;
          rowInTier < PLACEHOLDER_ROWS_PER_TIER;
          rowInTier += 1
        ) {
          const globalRow = tierIndex * PLACEHOLDER_ROWS_PER_TIER + rowInTier;
          const radiusLift = globalRow * rowGap + tierIndex * 1.25;
          const a = a0 + radiusLift;
          const b = b0 + radiusLift * 0.72;
          const y = 0.65 + globalRow * 0.48 + tierIndex * 0.8;
          const rowLabel = String(globalRow + 1);

          for (
            let seatIndex = 0;
            seatIndex < PLACEHOLDER_SEATS_PER_ROW;
            seatIndex += 1
          ) {
            const t = seatIndex / (PLACEHOLDER_SEATS_PER_ROW - 1);
            const angle = blockStart + (blockEnd - blockStart) * t;
            const x = Math.cos(angle) * a;
            const z = Math.sin(angle) * b;
            const number = seatIndex + 1;
            const id = `${section}-${rowLabel}-${number}`;
            const facingAngle = Math.atan2(-z, -x);

            const status: SeatStatus =
              (stand.id === "C" && tier === 1 && number === 1 && block === 1) ||
              (stand.id === "A" && globalRow === 0 && number === 1 && block === 0) ||
              (stand.id === "D" && tier === 3 && number === 4 && block === 2)
                ? "sold"
                : "available";

            const outwardX = Math.cos(angle);
            const outwardZ = Math.sin(angle);

            seats.push({
              id,
              section,
              stand: stand.id,
              row: rowLabel,
              number,
              tier,
              position: [x, y, z],
              eyePosition: [
                x + outwardX * 0.18,
                y + 1.15,
                z + outwardZ * 0.18,
              ],
              lookAt: iceLookAt,
              facingAngle,
              priceByn:
                (tier === 1 ? 55 : tier === 2 ? 35 : 22) +
                rowInTier * 4 +
                (stand.id === "B" ? 15 : 0) +
                (block === 1 ? 5 : 0),
              status,
            });
          }
        }
      }
    }
  }

  if (seats.length > maxSeats) {
    return seats.slice(0, maxSeats);
  }

  return seats;
}

export function listSections(seats: Seat[]): string[] {
  const set = new Set(seats.map((seat) => seat.section));
  return listEstimateSectionIds().filter((id) => set.has(id));
}

export function listStands(seats: Seat[]): string[] {
  const set = new Set(seats.map((seat) => seat.stand));
  return STAND_IDS.filter((id) => set.has(id));
}

export function listRows(seats: Seat[], section: string | null): string[] {
  const rows = new Set(
    seats
      .filter((seat) => (section ? seat.section === section : true))
      .map((seat) => seat.row),
  );
  return [...rows].sort((a, b) => Number(a) - Number(b));
}

export function listSeatsInRow(
  seats: Seat[],
  section: string | null,
  row: string | null,
): Seat[] {
  return seats
    .filter((seat) => {
      if (section && seat.section !== section) {
        return false;
      }
      if (row && seat.row !== row) {
        return false;
      }
      return true;
    })
    .sort((a, b) => a.number - b.number);
}

export type { SectionId };
