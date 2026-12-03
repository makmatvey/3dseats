import catalogJson from "@/data/ticketpro-mock/catalog.json";
import type { DemoMatchSummary } from "./types";

export type PricingTier = {
  base: number;
  rowStep: number;
  label: string;
};

export type MockCatalogMatch = {
  id: string;
  homeTeam: string;
  awayTeam: string;
  startsAt: string;
  venue: string;
  demand: "low" | "medium" | "high";
  priceMultiplier: number;
};

export type MockCatalog = {
  provider: "mock-ticketpro";
  isDemo: true;
  disclaimer: string;
  currency: "BYN";
  matches: MockCatalogMatch[];
  pricingTiers: Record<string, PricingTier>;
  upperRowFrom: number;
  upperRowDiscount: number;
};

export const MOCK_CATALOG = catalogJson as MockCatalog;

export function listDemoMatches(): DemoMatchSummary[] {
  return MOCK_CATALOG.matches.map((match) => ({
    id: match.id,
    homeTeam: match.homeTeam,
    awayTeam: match.awayTeam,
    startsAt: match.startsAt,
    venue: match.venue,
    isDemo: true,
    demand: match.demand,
  }));
}

export function getCatalogMatch(matchId: string): MockCatalogMatch | undefined {
  return MOCK_CATALOG.matches.find((match) => match.id === matchId);
}
