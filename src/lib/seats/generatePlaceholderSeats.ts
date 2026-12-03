import type { Seat, SeatStatus, SectionId } from "./types";
import { SECTION_IDS } from "./types";

const SECTION_ARC: ReadonlyArray<{
  id: SectionId;
  startAngle: number;
  endAngle: number;
}> = [
  { id: "A", startAngle: -Math.PI * 0.78, endAngle: -Math.PI * 0.22 },
  { id: "B", startAngle: -Math.PI * 0.22, endAngle: Math.PI * 0.22 },
  { id: "C", startAngle: Math.PI * 0.22, endAngle: Math.PI * 0.78 },
  { id: "D", startAngle: Math.PI * 0.78, endAngle: Math.PI * 1.22 },
];

export const PLACEHOLDER_ROWS_PER_SECTION = 6;
export const PLACEHOLDER_SEATS_PER_ROW = 14;

/**
 * Procedural estimate seats around a rink-sized ice pad.
 * Not surveyed geometry — replace with official arena data when available.
 */
export function generatePlaceholderSeats(): Seat[] {
  const seats: Seat[] = [];
  const baseRadius = 14.2;
  const rowGap = 1.05;
  const iceLookAt: [number, number, number] = [0, 0.35, 0];

  for (const section of SECTION_ARC) {
    for (let rowIndex = 0; rowIndex < PLACEHOLDER_ROWS_PER_SECTION; rowIndex += 1) {
      const radius = baseRadius + rowIndex * rowGap;
      const y = 0.55 + rowIndex * 0.48;
      const rowLabel = String(rowIndex + 1);
      const isUpper = rowIndex >= 4;

      for (let seatIndex = 0; seatIndex < PLACEHOLDER_SEATS_PER_ROW; seatIndex += 1) {
        const t = seatIndex / (PLACEHOLDER_SEATS_PER_ROW - 1);
        const angle =
          section.startAngle + (section.endAngle - section.startAngle) * t;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const number = seatIndex + 1;
        const id = `${section.id}-${rowLabel}-${number}`;
        const facingAngle = angle + Math.PI;

        const status: SeatStatus =
          (section.id === "C" && number % 7 === 0) ||
          (section.id === "A" && rowIndex === 0 && number < 3) ||
          (section.id === "D" && rowIndex === 5 && number > 11)
            ? "sold"
            : "available";

        const outwardX = Math.cos(angle);
        const outwardZ = Math.sin(angle);

        seats.push({
          id,
          section: section.id,
          row: rowLabel,
          number,
          position: [x, y, z],
          eyePosition: [
            x + outwardX * 0.15,
            y + 1.15,
            z + outwardZ * 0.15,
          ],
          lookAt: iceLookAt,
          facingAngle,
          priceByn:
            (isUpper ? 18 : 28) +
            rowIndex * 6 +
            (section.id === "B" ? 12 : 0),
          status,
        });
      }
    }
  }

  return seats;
}

export function listSections(seats: Seat[]): string[] {
  const set = new Set(seats.map((seat) => seat.section));
  return SECTION_IDS.filter((id) => set.has(id));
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
