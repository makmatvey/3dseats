import { beforeEach, describe, expect, it } from "vitest";
import {
  DEMO_LABEL,
  getTicketingAdapter,
  MOCK_CATALOG,
  MOCK_TICKETPRO_PROVIDER,
  mockTicketproAdapter,
  resetMockTicketproCache,
} from "@/lib/ticketing";

describe("mock Ticketpro adapter (DEMO)", () => {
  beforeEach(() => {
    resetMockTicketproCache();
  });

  it("is the only wired provider and is labeled DEMO", () => {
    const adapter = getTicketingAdapter();
    expect(adapter.provider).toBe(MOCK_TICKETPRO_PROVIDER);
    expect(adapter.isDemo).toBe(true);
    expect(adapter).toBe(mockTicketproAdapter);
    expect(MOCK_CATALOG.disclaimer.toLowerCase()).toContain("demo");
  });

  it("lists DEMO matches with demand metadata", async () => {
    const matches = await mockTicketproAdapter.listMatches();
    expect(matches.length).toBe(MOCK_CATALOG.matches.length);
    expect(matches.length).toBeGreaterThanOrEqual(6);
    for (const match of matches) {
      expect(match.isDemo).toBe(true);
      expect(match.awayTeam).toContain("[DEMO]");
      expect(match.venue).toContain("DEMO");
      expect(match.competition.toLowerCase()).toContain("demo");
      expect(["low", "medium", "high"]).toContain(match.demand);
      expect(Number.isNaN(Date.parse(match.startsAt))).toBe(false);
    }
    const ids = matches.map((match) => match.id);
    expect(ids).toContain("mock-2026-12-10");
    expect(ids).toContain("mock-2027-02-14");
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("varies availability by match demand without inventing purchase", async () => {
    const high = await mockTicketproAdapter.getSeatMap("mock-2026-12-17");
    const low = await mockTicketproAdapter.getSeatMap("mock-2026-12-28");

    const soldHigh = high.filter((s) => s.status === "sold").length;
    const soldLow = low.filter((s) => s.status === "sold").length;
    expect(soldHigh).toBeGreaterThan(soldLow);

    const statuses = new Set(high.map((s) => s.status));
    expect(statuses.has("available")).toBe(true);
    expect(statuses.has("sold")).toBe(true);
    expect(statuses.has("held")).toBe(true);
    expect(statuses.has("blocked")).toBe(true);

    const sample = high.slice(0, 8).map((s) => s.id);
    const snapshot = await mockTicketproAdapter.getAvailability(
      "mock-2026-12-17",
      sample,
    );
    expect(snapshot.isDemo).toBe(true);
    expect(snapshot.label).toBe(DEMO_LABEL);
    expect(snapshot.matchId).toBe("mock-2026-12-17");
    expect(Object.keys(snapshot.bySeatId)).toEqual(sample);
  });

  it("returns DEMO BYN pricing with section tiers and match multipliers", async () => {
    const baseMatchSeats = await mockTicketproAdapter.getSeatMap(
      "mock-2026-12-10",
    );
    const premiumSeats = await mockTicketproAdapter.getSeatMap(
      "mock-2026-12-17",
    );

    const center = baseMatchSeats.find(
      (s) => s.section === "B" && s.row === "1" && s.number === 1,
    )!;
    const endZone = baseMatchSeats.find(
      (s) => s.section === "D" && s.row === "1" && s.number === 1,
    )!;
    expect(center.priceByn).toBeGreaterThan(endZone.priceByn);

    const premiumCenter = premiumSeats.find((s) => s.id === center.id)!;
    expect(premiumCenter.priceByn).toBeGreaterThan(center.priceByn);

    const quotes = await mockTicketproAdapter.getPricing("mock-2026-12-10", [
      center.id,
      endZone.id,
      "missing-seat",
    ]);
    expect(quotes[center.id]?.isDemo).toBe(true);
    expect(quotes[center.id]?.label).toBe(DEMO_LABEL);
    expect(quotes[center.id]?.currency).toBe("BYN");
    expect(quotes[center.id]?.amount).toBe(center.priceByn);
    expect(quotes[center.id]?.tierLabel).toContain(DEMO_LABEL);
    expect(quotes["missing-seat"]).toBeUndefined();
  });

  it("rejects unknown match ids", async () => {
    await expect(
      mockTicketproAdapter.getSeatMap("not-a-real-match"),
    ).rejects.toThrow(/DEMO/);
  });

  it("rejects non-mock factory modes", () => {
    const previous = process.env.NEXT_PUBLIC_TICKETING_MODE;
    process.env.NEXT_PUBLIC_TICKETING_MODE = "live";
    try {
      expect(() => getTicketingAdapter()).toThrow(/Only "mock"/);
    } finally {
      if (previous === undefined) {
        delete process.env.NEXT_PUBLIC_TICKETING_MODE;
      } else {
        process.env.NEXT_PUBLIC_TICKETING_MODE = previous;
      }
    }
  });
});
