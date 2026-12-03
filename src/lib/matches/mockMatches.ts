import type { MatchSummary } from "./types";

/** Local fixture list for UI stubs — not a live schedule feed. */
export const MOCK_MATCHES: MatchSummary[] = [
  {
    id: "mock-2026-12-10",
    homeTeam: "HC Dinamo Minsk",
    awayTeam: "Opponent A",
    startsAt: "2026-12-10T18:00:00+03:00",
    venue: "Minsk Arena (estimate layout)",
  },
  {
    id: "mock-2026-12-17",
    homeTeam: "HC Dinamo Minsk",
    awayTeam: "Opponent B",
    startsAt: "2026-12-17T19:30:00+03:00",
    venue: "Minsk Arena (estimate layout)",
  },
  {
    id: "mock-2026-12-28",
    homeTeam: "HC Dinamo Minsk",
    awayTeam: "Opponent C",
    startsAt: "2026-12-28T17:00:00+03:00",
    venue: "Minsk Arena (estimate layout)",
  },
];
