import type { Seat } from "@/lib/seats/types";

export type SectionStats = {
  section: string;
  total: number;
  available: number;
  minPriceByn: number | null;
};

/** Availability + min DEMO price for one estimate section (A1…). */
export function sectionStats(seats: Seat[], section: string): SectionStats {
  const inSection = seats.filter((seat) => seat.section === section);
  const availableSeats = inSection.filter((seat) => seat.status === "available");
  const minPriceByn =
    availableSeats.length === 0
      ? null
      : Math.min(...availableSeats.map((seat) => seat.priceByn));

  return {
    section,
    total: inSection.length,
    available: availableSeats.length,
    minPriceByn,
  };
}

export function allSectionStats(seats: Seat[], sections: string[]): SectionStats[] {
  return sections.map((section) => sectionStats(seats, section));
}
