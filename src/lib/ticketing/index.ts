import { mockTicketproAdapter } from "./mockTicketpro";
import type { TicketingPort } from "./port";

export type { TicketingPort } from "./port";
export type {
  AvailabilitySnapshot,
  DemoMatchSummary,
  SeatPriceQuote,
} from "./types";
export { DEMO_LABEL, MOCK_TICKETPRO_PROVIDER } from "./types";
export { mockTicketproAdapter, resetMockTicketproCache } from "./mockTicketpro";
export { MOCK_CATALOG, listDemoMatches } from "./catalog";
export {
  DEMO_FAIL_MODES,
  DemoTicketingError,
  getDemoFailMode,
  isDemoTicketingError,
  parseDemoFailMode,
  type DemoFailCode,
  type DemoFailMode,
} from "./demoFailure";

/**
 * Factory for the active ticketing adapter.
 * Only the DEMO mock is wired until official Ticketpro access exists.
 */
export function getTicketingAdapter(): TicketingPort {
  const mode = process.env.NEXT_PUBLIC_TICKETING_MODE ?? "mock";

  if (mode !== "mock") {
    throw new Error(
      `Unsupported NEXT_PUBLIC_TICKETING_MODE="${mode}". Only "mock" (DEMO) is available — do not invent a live Ticketpro adapter.`,
    );
  }

  return mockTicketproAdapter;
}
