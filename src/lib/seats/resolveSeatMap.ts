import { generatePlaceholderSeats } from "./generatePlaceholderSeats";
import type { Seat } from "./types";
import { resolveOfficialSeatsUrl } from "@/lib/arena/paths";

export type SeatMapSource = "official-json" | "estimate";

export type ResolvedSeatMap = {
  source: SeatMapSource;
  seats: Seat[];
};

type OfficialSeatRow = {
  id: string;
  stand: string;
  section?: string;
  row: string;
  number: number;
  position: [number, number, number];
  eyePosition: [number, number, number];
  lookAt?: [number, number, number];
  facingAngle?: number;
  priceByn?: number;
  status?: Seat["status"];
  tier?: 1 | 2 | 3;
};

function isSeatRow(value: unknown): value is OfficialSeatRow {
  if (!value || typeof value !== "object") {
    return false;
  }
  const row = value as OfficialSeatRow;
  return (
    typeof row.id === "string" &&
    typeof row.stand === "string" &&
    typeof row.row === "string" &&
    typeof row.number === "number" &&
    Array.isArray(row.position) &&
    row.position.length === 3 &&
    Array.isArray(row.eyePosition) &&
    row.eyePosition.length === 3
  );
}

/**
 * Prefer official seats.json when present; otherwise procedural estimate sample.
 * Does not invent Ticketpro IDs.
 */
export async function resolveSeatMap(
  seatsUrl: string | null = resolveOfficialSeatsUrl(),
): Promise<ResolvedSeatMap> {
  if (seatsUrl) {
    try {
      const response = await fetch(seatsUrl, { cache: "no-store" });
      if (response.ok) {
        const payload = (await response.json()) as {
          seats?: unknown;
        };
        const rows = Array.isArray(payload.seats) ? payload.seats : [];
        const seats: Seat[] = [];
        for (const row of rows) {
          if (!isSeatRow(row)) {
            continue;
          }
          seats.push({
            id: row.id,
            section: row.section ?? row.stand,
            stand: row.stand,
            row: row.row,
            number: row.number,
            position: row.position,
            eyePosition: row.eyePosition,
            lookAt: row.lookAt ?? [0, 0.4, 0],
            facingAngle: row.facingAngle ?? 0,
            priceByn: row.priceByn ?? 0,
            status: row.status ?? "available",
            tier: row.tier,
          });
        }
        if (seats.length > 0) {
          return { source: "official-json", seats };
        }
      }
    } catch {
      // fall through to estimate
    }
  }

  return {
    source: "estimate",
    seats: generatePlaceholderSeats(),
  };
}
