import { MOCK_MATCHES } from "@/lib/matches/mockMatches";
import { generatePlaceholderSeats } from "@/lib/seats/generatePlaceholderSeats";
import type { Seat, SeatId } from "@/lib/seats/types";
import type { TicketingPort } from "./port";

const seatCache = new Map<string, Seat[]>();

function seatsForMatch(matchId: string): Seat[] {
  const cached = seatCache.get(matchId);
  if (cached) {
    return cached;
  }

  const seats = generatePlaceholderSeats();
  seatCache.set(matchId, seats);
  return seats;
}

/**
 * In-memory mock. Labels availability only — never claims a purchase completed.
 */
export const mockTicketproAdapter: TicketingPort = {
  provider: "mock-ticketpro",

  async listMatches() {
    return MOCK_MATCHES;
  },

  async getSeatMap(matchId) {
    return seatsForMatch(matchId).map((seat) => ({ ...seat }));
  },

  async getAvailability(matchId, seatIds) {
    const seats = seatsForMatch(matchId);
    const byId = new Map(seats.map((seat) => [seat.id, seat]));
    const result: Record<SeatId, boolean> = {};

    for (const seatId of seatIds) {
      const seat = byId.get(seatId);
      result[seatId] = seat?.status === "available";
    }

    return result;
  },
};
