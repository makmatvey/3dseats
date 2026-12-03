import type { MatchSummary } from "@/lib/matches/types";
import type { Seat, SeatId } from "@/lib/seats/types";

/**
 * Replaceable ticketing port.
 * Real Ticketpro endpoints are closed — do not invent production URLs here.
 */
export type TicketingPort = {
  readonly provider: "mock-ticketpro";
  listMatches(): Promise<MatchSummary[]>;
  getSeatMap(matchId: string): Promise<Seat[]>;
  getAvailability(matchId: string, seatIds: SeatId[]): Promise<Record<SeatId, boolean>>;
};
