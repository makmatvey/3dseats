import type { Seat, SeatStatus } from "./types";

const SECTION_ARC = [
  { id: "A", startAngle: -Math.PI * 0.75, endAngle: -Math.PI * 0.25 },
  { id: "B", startAngle: -Math.PI * 0.25, endAngle: Math.PI * 0.25 },
  { id: "C", startAngle: Math.PI * 0.25, endAngle: Math.PI * 0.75 },
  { id: "D", startAngle: Math.PI * 0.75, endAngle: Math.PI * 1.25 },
] as const;

/**
 * Procedural estimate seats around a rink-sized ice pad.
 * Not surveyed geometry — replace with official arena data when available.
 */
export function generatePlaceholderSeats(): Seat[] {
  const seats: Seat[] = [];
  const rowsPerSection = 4;
  const seatsPerRow = 12;
  const baseRadius = 14;
  const rowGap = 1.15;

  for (const section of SECTION_ARC) {
    for (let rowIndex = 0; rowIndex < rowsPerSection; rowIndex += 1) {
      const radius = baseRadius + rowIndex * rowGap;
      const y = 0.4 + rowIndex * 0.55;
      const rowLabel = String(rowIndex + 1);

      for (let seatIndex = 0; seatIndex < seatsPerRow; seatIndex += 1) {
        const t = seatIndex / (seatsPerRow - 1);
        const angle =
          section.startAngle + (section.endAngle - section.startAngle) * t;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const number = seatIndex + 1;
        const id = `${section.id}-${rowLabel}-${number}`;

        const status: SeatStatus =
          (section.id === "C" && number % 7 === 0) ||
          (section.id === "A" && rowIndex === 0 && number < 3)
            ? "sold"
            : "available";

        seats.push({
          id,
          section: section.id,
          row: rowLabel,
          number,
          position: [x, y, z],
          lookAt: [0, 0.2, 0],
          priceByn: 25 + rowIndex * 8 + (section.id === "B" ? 10 : 0),
          status,
        });
      }
    }
  }

  return seats;
}
