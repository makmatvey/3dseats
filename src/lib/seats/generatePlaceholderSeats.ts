import {
  ESTIMATE_SEAT_SAMPLE_TARGET,
  ESTIMATE_TIER_COUNT,
  ICE_LENGTH_M,
  ICE_WIDTH_M,
  STAND_IDS,
  type StandId,
} from "@/lib/arena/constants";
import type { Seat, SeatStatus, SectionId } from "./types";
import { SECTION_IDS } from "./types";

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

/** Rows per tier in the sparse estimate sample (not real Minsk-Arena counts). */
export const PLACEHOLDER_ROWS_PER_TIER = 3;
/** 11 × 3 tiers × 3 rows × 4 stands = 396 (under PERFORMANCE_BUDGETS.maxSeatsInstanced). */
export const PLACEHOLDER_SEATS_PER_ROW = 11;

/** Total rows per stand in the estimate sample. */
export const PLACEHOLDER_ROWS_PER_SECTION =
  PLACEHOLDER_ROWS_PER_TIER * ESTIMATE_TIER_COUNT;

/**
 * Procedural estimate seats around a 60×26 m ice pad.
 * Sample only (~480) for performance — not the published 15,086 capacity.
 */
export function generatePlaceholderSeats(): Seat[] {
  const seats: Seat[] = [];
  const iceLookAt: [number, number, number] = [0, 0.4, 0];
  const boardClearance = 3.2;
  const a0 = ICE_LENGTH_M / 2 + boardClearance;
  const b0 = ICE_WIDTH_M / 2 + boardClearance;
  const rowGap = 1.15;

  for (const stand of STAND_ARC) {
    for (let tierIndex = 0; tierIndex < ESTIMATE_TIER_COUNT; tierIndex += 1) {
      const tier = (tierIndex + 1) as 1 | 2 | 3;
      for (let rowInTier = 0; rowInTier < PLACEHOLDER_ROWS_PER_TIER; rowInTier += 1) {
        const globalRow = tierIndex * PLACEHOLDER_ROWS_PER_TIER + rowInTier;
        const radiusLift = globalRow * rowGap + tierIndex * 1.4;
        const a = a0 + radiusLift;
        const b = b0 + radiusLift * 0.72;
        const y = 0.7 + globalRow * 0.52 + tierIndex * 0.85;
        const rowLabel = String(globalRow + 1);

        for (
          let seatIndex = 0;
          seatIndex < PLACEHOLDER_SEATS_PER_ROW;
          seatIndex += 1
        ) {
          const t = seatIndex / (PLACEHOLDER_SEATS_PER_ROW - 1);
          const angle =
            stand.startAngle + (stand.endAngle - stand.startAngle) * t;
          const x = Math.cos(angle) * a;
          const z = Math.sin(angle) * b;
          const number = seatIndex + 1;
          const id = `${stand.id}-${rowLabel}-${number}`;
          const facingAngle = Math.atan2(-z, -x);

          const status: SeatStatus =
            (stand.id === "C" && tier === 1 && number % 7 === 0) ||
            (stand.id === "A" && globalRow === 0 && number < 3) ||
            (stand.id === "D" && tier === 3 && number > 10)
              ? "sold"
              : "available";

          const outwardX = Math.cos(angle);
          const outwardZ = Math.sin(angle);

          seats.push({
            id,
            section: stand.id,
            stand: stand.id,
            row: rowLabel,
            number,
            tier,
            position: [x, y, z],
            eyePosition: [
              x + outwardX * 0.2,
              y + 1.2,
              z + outwardZ * 0.2,
            ],
            lookAt: iceLookAt,
            facingAngle,
            priceByn:
              (tier === 1 ? 55 : tier === 2 ? 35 : 22) +
              rowInTier * 4 +
              (stand.id === "B" ? 15 : 0),
            status,
          });
        }
      }
    }
  }

  if (seats.length > ESTIMATE_SEAT_SAMPLE_TARGET * 1.25) {
    // Guardrail: keep estimate interactive on mid-range devices.
    return seats.slice(0, ESTIMATE_SEAT_SAMPLE_TARGET);
  }

  return seats;
}

export function listSections(seats: Seat[]): string[] {
  const set = new Set(seats.map((seat) => seat.section));
  return SECTION_IDS.filter((id) => set.has(id));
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
