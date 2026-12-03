import { mockTicketproAdapter } from "./mockTicketpro";
import type { TicketingPort } from "./port";

export type { TicketingPort } from "./port";
export { mockTicketproAdapter } from "./mockTicketpro";

/**
 * Factory for the active ticketing adapter.
 * Only the mock is wired until official Ticketpro access exists.
 */
export function getTicketingAdapter(): TicketingPort {
  const mode = process.env.NEXT_PUBLIC_TICKETING_MODE ?? "mock";

  if (mode !== "mock") {
    throw new Error(
      `Unsupported NEXT_PUBLIC_TICKETING_MODE="${mode}". Only "mock" is available.`,
    );
  }

  return mockTicketproAdapter;
}
