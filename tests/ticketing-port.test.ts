import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  DEMO_LABEL,
  getTicketingAdapter,
  MOCK_CATALOG,
  MOCK_TICKETPRO_PROVIDER,
  mockTicketproAdapter,
  resetMockTicketproCache,
  type TicketingPort,
} from "@/lib/ticketing";

describe("TicketingPort public surface", () => {
  beforeEach(() => {
    resetMockTicketproCache();
  });

  afterEach(() => {
    delete process.env.NEXT_PUBLIC_TICKETING_MODE;
  });

  it("exposes DEMO catalog matches for the mock port", async () => {
    expect(MOCK_CATALOG.provider).toBe(MOCK_TICKETPRO_PROVIDER);
    expect(MOCK_CATALOG.isDemo).toBe(true);
    expect(MOCK_CATALOG.disclaimer.toLowerCase()).toContain("demo");
    expect(DEMO_LABEL).toBe("DEMO");

    const matches = await mockTicketproAdapter.listMatches();
    expect(matches.length).toBe(MOCK_CATALOG.matches.length);
    for (const match of matches) {
      expect(match.isDemo).toBe(true);
      expect(["low", "medium", "high"]).toContain(match.demand);
    }
  });

  it("wires only the mock adapter factory", () => {
    process.env.NEXT_PUBLIC_TICKETING_MODE = "mock";
    const adapter = getTicketingAdapter();
    expect(adapter).toBe(mockTicketproAdapter);
    expect(adapter.provider).toBe(MOCK_TICKETPRO_PROVIDER);
    expect(adapter.isDemo).toBe(true);
  });

  it("rejects unsupported ticketing modes", () => {
    process.env.NEXT_PUBLIC_TICKETING_MODE = "live";
    expect(() => getTicketingAdapter()).toThrow(
      /Unsupported NEXT_PUBLIC_TICKETING_MODE/,
    );
  });

  it("returns AvailabilitySnapshot without inventing a purchase API", async () => {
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

    expect(snapshot.matchId).toBe(matchId);
    expect(snapshot.isDemo).toBe(true);
    expect(snapshot.label).toBe(DEMO_LABEL);
    expect(snapshot.bySeatId[available!.id]).toBe(true);
    expect(snapshot.bySeatId[sold!.id]).toBe(false);
    expect(snapshot.bySeatId["missing-seat"]).toBe(false);

    const port: TicketingPort = mockTicketproAdapter;
    expect(typeof port.getPricing).toBe("function");
    expect(port).not.toHaveProperty("purchase");
    expect(port).not.toHaveProperty("holdSeat");
    expect(port).not.toHaveProperty("checkout");
  });
});
