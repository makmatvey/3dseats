import { listDemoMatches } from "@/lib/ticketing/catalog";
import type { MatchSummary } from "./types";

/**
 * Legacy stub list — mirrors the DEMO Ticketpro catalog.
 * Prefer `getTicketingAdapter().listMatches()` in product UI.
 */
export const MOCK_MATCHES: MatchSummary[] = listDemoMatches().map(
  ({ id, homeTeam, awayTeam, startsAt, venue }) => ({
    id,
    homeTeam,
    awayTeam,
    startsAt,
    venue,
  }),
);
