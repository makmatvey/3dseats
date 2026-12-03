/**
 * Deterministic DEMO failure injection for the mock Ticketpro adapter.
 * Not a live network layer — for UI state demos and tests only.
 */

export const DEMO_FAIL_MODES = [
  "off",
  "list",
  "seats",
  "empty",
  "network",
] as const;

export type DemoFailMode = (typeof DEMO_FAIL_MODES)[number];

export type DemoFailCode =
  | "demo_list_failed"
  | "demo_seats_failed"
  | "demo_network"
  | "demo_empty";

export class DemoTicketingError extends Error {
  readonly code: DemoFailCode;
  readonly isDemo = true as const;

  constructor(code: DemoFailCode, message: string) {
    super(message);
    this.name = "DemoTicketingError";
    this.code = code;
  }
}

export function parseDemoFailMode(raw: string | undefined): DemoFailMode {
  const value = (raw ?? "off").trim().toLowerCase();
  if ((DEMO_FAIL_MODES as readonly string[]).includes(value)) {
    return value as DemoFailMode;
  }
  return "off";
}

/** Reads NEXT_PUBLIC_TICKETING_DEMO_FAIL (default off). */
export function getDemoFailMode(): DemoFailMode {
  return parseDemoFailMode(process.env.NEXT_PUBLIC_TICKETING_DEMO_FAIL);
}

export function isDemoTicketingError(error: unknown): error is DemoTicketingError {
  return error instanceof DemoTicketingError;
}
