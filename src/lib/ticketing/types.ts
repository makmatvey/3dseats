import type { MatchSummary } from "@/lib/matches/types";
import type { SeatId } from "@/lib/seats/types";

/** Mock-only provider id. Real Ticketpro is not wired. */
export const MOCK_TICKETPRO_PROVIDER = "mock-ticketpro" as const;

/** Visible DEMO marker for UI and docs. */
export const DEMO_LABEL = "DEMO" as const;

export type DemoMatchSummary = MatchSummary & {
  /** Always true for the mock catalog. */
  isDemo: true;
  demand: "low" | "medium" | "high";
  /** DEMO competition label from the mock catalog. */
  competition: string;
};

export type SeatPriceQuote = {
  seatId: SeatId;
  currency: "BYN";
  amount: number;
  /** Mock quotes are never live Ticketpro prices. */
  isDemo: true;
  label: typeof DEMO_LABEL;
  tierLabel: string;
};

export type AvailabilitySnapshot = {
  matchId: string;
  isDemo: true;
  label: typeof DEMO_LABEL;
  bySeatId: Record<SeatId, boolean>;
};
