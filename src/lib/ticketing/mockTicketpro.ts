import { generatePlaceholderSeats } from "@/lib/seats/generatePlaceholderSeats";
import type { Seat, SeatId, SeatStatus } from "@/lib/seats/types";
import {
  getCatalogMatch,
  listDemoMatches,
  MOCK_CATALOG,
  type MockCatalogMatch,
  type PricingTier,
} from "./catalog";
import { DemoTicketingError, getDemoFailMode } from "./demoFailure";
import type { TicketingPort } from "./port";
import {
  DEMO_LABEL,
  MOCK_TICKETPRO_PROVIDER,
  type AvailabilitySnapshot,
  type SeatPriceQuote,
} from "./types";

const seatCache = new Map<string, Seat[]>();

/** Deterministic 0..1 from match + seat id (no Math.random). */
function demoUnit(matchId: string, seatId: string): number {
  let hash = 2166136261;
  const key = `${matchId}:${seatId}`;
  for (let i = 0; i < key.length; i += 1) {
    hash ^= key.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) / 4294967295;
}

function demandSoldBias(demand: MockCatalogMatch["demand"]): number {
  switch (demand) {
    case "high":
      return 0.38;
    case "low":
      return 0.12;
    default:
      return 0.22;
  }
}

function resolveStatus(
  match: MockCatalogMatch,
  seat: Seat,
  unit: number,
): SeatStatus {
  // Keep a few blocked pads for accessibility / camera cutouts in DEMO maps.
  if (seat.stand === "A" && seat.row === "1" && seat.number <= 2) {
    return "blocked";
  }
  if (seat.stand === "D" && seat.row === "9" && seat.number >= 3) {
    return "blocked";
  }

  const soldCut = demandSoldBias(match.demand);
  if (unit < soldCut) {
    return "sold";
  }
  if (unit < soldCut + 0.06) {
    return "held";
  }
  return "available";
}

function tierForSection(section: string): PricingTier {
  return (
    MOCK_CATALOG.pricingTiers[section] ?? {
      base: 28,
      rowStep: 5,
      label: "General",
    }
  );
}

function priceForSeat(match: MockCatalogMatch, seat: Seat): number {
  // Pricing bands keyed by stand A–D in the DEMO catalog (not estimate block ids).
  const tier = tierForSection(seat.stand);
  const rowIndex = Math.max(0, Number(seat.row) - 1);
  const upper =
    rowIndex >= MOCK_CATALOG.upperRowFrom ? MOCK_CATALOG.upperRowDiscount : 0;
  const raw =
    (tier.base + rowIndex * tier.rowStep - upper) * match.priceMultiplier;
  return Math.max(10, Math.round(raw));
}

function seatsForMatch(matchId: string): Seat[] {
  const cached = seatCache.get(matchId);
  if (cached) {
    return cached;
  }

  const match = getCatalogMatch(matchId);
  if (!match) {
    seatCache.set(matchId, []);
    return [];
  }

  const seats = generatePlaceholderSeats().map((seat) => {
    const unit = demoUnit(matchId, seat.id);
    const status = resolveStatus(match, seat, unit);
    return {
      ...seat,
      status,
      priceByn: priceForSeat(match, seat),
    };
  });

  seatCache.set(matchId, seats);
  return seats;
}

function requireMatch(matchId: string): MockCatalogMatch {
  const match = getCatalogMatch(matchId);
  if (!match) {
    throw new Error(
      `DEMO mock Ticketpro: unknown matchId "${matchId}". ${MOCK_CATALOG.disclaimer}`,
    );
  }
  return match;
}

/**
 * In-memory DEMO adapter.
 * Labels availability and pricing only — never claims a purchase completed.
 */
export const mockTicketproAdapter: TicketingPort = {
  provider: MOCK_TICKETPRO_PROVIDER,
  isDemo: true,

  async listMatches() {
    const fail = getDemoFailMode();
    if (fail === "network") {
      throw new DemoTicketingError(
        "demo_network",
        "DEMO mock Ticketpro: simulated network failure. Not a live Ticketpro outage.",
      );
    }
    if (fail === "list") {
      throw new DemoTicketingError(
        "demo_list_failed",
        "DEMO mock Ticketpro: listMatches forced failure for UI state demos.",
      );
    }
    if (fail === "empty") {
      return [];
    }
    return listDemoMatches();
  },

  async getSeatMap(matchId) {
    const fail = getDemoFailMode();
    if (fail === "network") {
      throw new DemoTicketingError(
        "demo_network",
        "DEMO mock Ticketpro: simulated network failure. Not a live Ticketpro outage.",
      );
    }
    if (fail === "seats") {
      throw new DemoTicketingError(
        "demo_seats_failed",
        "DEMO mock Ticketpro: getSeatMap forced failure for UI state demos.",
      );
    }
    requireMatch(matchId);
    return seatsForMatch(matchId).map((seat) => ({ ...seat }));
  },

  async getAvailability(matchId, seatIds): Promise<AvailabilitySnapshot> {
    requireMatch(matchId);
    const seats = seatsForMatch(matchId);
    const byId = new Map(seats.map((seat) => [seat.id, seat]));
    const bySeatId: Record<SeatId, boolean> = {};

    for (const seatId of seatIds) {
      const seat = byId.get(seatId);
      bySeatId[seatId] = seat?.status === "available";
    }

    return {
      matchId,
      isDemo: true,
      label: DEMO_LABEL,
      bySeatId,
    };
  },

  async getPricing(matchId, seatIds) {
    const match = requireMatch(matchId);
    const seats = seatsForMatch(matchId);
    const byId = new Map(seats.map((seat) => [seat.id, seat]));
    const result: Record<SeatId, SeatPriceQuote> = {};

    for (const seatId of seatIds) {
      const seat = byId.get(seatId);
      if (!seat) {
        continue;
      }
      const tier = tierForSection(seat.stand);
      result[seatId] = {
        seatId,
        currency: "BYN",
        amount: seat.priceByn,
        isDemo: true,
        label: DEMO_LABEL,
        tierLabel: `${DEMO_LABEL} · ${tier.label} · ${match.demand}`,
      };
    }

    return result;
  },
};

/** Clears per-match seat cache — for tests only. */
export function resetMockTicketproCache(): void {
  seatCache.clear();
}
