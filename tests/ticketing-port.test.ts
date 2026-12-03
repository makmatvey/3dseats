import { afterEach, describe, expect, it } from "vitest";
import { listDemoMatches, MOCK_CATALOG } from "@/lib/ticketing/catalog";
import { getTicketingAdapter, mockTicketproAdapter } from "@/lib/ticketing";
import { DEMO_LABEL, MOCK_TICKETPRO_PROVIDER } from "@/lib/ticketing/types";

/**
 * Exercises the public mock/ticketing surface without rewriting the adapter.
 * Availability shape is read through a small normalizer so Record and
 * AvailabilitySnapshot both pass while ticketpro WIP lands.
 */
function availabilityMap(
  snapshot: Awaited<ReturnType<typeof mockTicketproAdapter.getAvailability>>,
): Record<string, boolean> {
  if (
    snapshot &&
    typeof snapshot === "object" &&
    "bySeatId" in snapshot &&
    snapshot.bySeatId &&
    typeof snapshot.bySeatId === "object"
  ) {
    return snapshot.bySeatId as Record<string, boolean>;
  }
  return snapshot as Record<string, boolean>;
}

describe("TicketingPort public surface", () => {
  afterEach(() => {
    delete process.env.NEXT_PUBLIC_TICKETING_MODE;
  });

  it("exposes DEMO catalog matches for the mock port", () => {
    expect(MOCK_CATALOG.provider).toBe(MOCK_TICKETPRO_PROVIDER);
    expect(MOCK_CATALOG.isDemo).toBe(true);
    expect(MOCK_CATALOG.disclaimer.toLowerCase()).toContain("demo");
    expect(DEMO_LABEL).toBe("DEMO");

    const matches = listDemoMatches();
    expect(matches.length).toBe(MOCK_CATALOG.matches.length);
    for (const match of matches) {
      expect(match.isDemo).toBe(true);
      expect(["low", "medium", "high"]).toContain(match.demand);
    }
  });

  it("wires only the mock adapter factory", () => {
    process.env.NEXT_PUBLIC_TICKETING_MODE = "mock";
    expect(getTicketingAdapter()).toBe(mockTicketproAdapter);
    expect(mockTicketproAdapter.provider).toBe(MOCK_TICKETPRO_PROVIDER);
  });

  it("rejects unsupported ticketing modes", () => {
    process.env.NEXT_PUBLIC_TICKETING_MODE = "live";
    expect(() => getTicketingAdapter()).toThrow(
      /Unsupported NEXT_PUBLIC_TICKETING_MODE/,
    );
  });

  it("returns seat-map availability without inventing a purchase API", async () => {
    const matchId = "mock-2026-12-10";
    const seats = await mockTicketproAdapter.getSeatMap(matchId);
    expect(seats.length).toBeGreaterThan(10);

    const available = seats.find((seat) => seat.status === "available");
    const sold = seats.find((seat) => seat.status === "sold");
    expect(available).toBeDefined();
    expect(sold).toBeDefined();

    const snapshot = await mockTicketproAdapter.getAvailability(matchId, [
      available!.id,
      sold!.id,
      "missing-seat",
    ]);
    const bySeatId = availabilityMap(snapshot);

    expect(bySeatId[available!.id]).toBe(true);
    expect(bySeatId[sold!.id]).toBe(false);
    expect(bySeatId["missing-seat"]).toBe(false);

    expect(mockTicketproAdapter).not.toHaveProperty("purchase");
    expect(mockTicketproAdapter).not.toHaveProperty("holdSeat");
    expect(mockTicketproAdapter).not.toHaveProperty("checkout");
  });
});
