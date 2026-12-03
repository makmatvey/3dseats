import type { Seat, SeatId } from "@/lib/seats/types";
import type {
  AvailabilitySnapshot,
  DemoMatchSummary,
  SeatPriceQuote,
} from "./types";
import { MOCK_TICKETPRO_PROVIDER } from "./types";

/**
 * Replaceable ticketing port.
 *
 * Real Ticketpro endpoints are closed — do not invent production URLs,
 * auth schemes, or purchase flows here. The mock adapter is the only
 * implementation until the club grants official API access.
 *
 * Intentionally omitted: hold, reserve, checkout, payment, order status.
 */
export type TicketingPort = {
  readonly provider: typeof MOCK_TICKETPRO_PROVIDER;
  /** Always true until a real adapter exists. */
  readonly isDemo: true;

  listMatches(): Promise<DemoMatchSummary[]>;
  getSeatMap(matchId: string): Promise<Seat[]>;
  /**
   * Availability for the requested seats.
   * Missing seat ids are treated as unavailable.
   */
  getAvailability(
    matchId: string,
    seatIds: SeatId[],
  ): Promise<AvailabilitySnapshot>;
  /**
   * DEMO pricing quotes in BYN. Not live Ticketpro tariffs.
   */
  getPricing(
    matchId: string,
    seatIds: SeatId[],
  ): Promise<Record<SeatId, SeatPriceQuote>>;
};
