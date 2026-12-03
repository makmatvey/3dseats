export type SeatStatus = "available" | "held" | "sold" | "blocked";

export type SeatId = string;

export type Seat = {
  id: SeatId;
  /**
   * UI / filter key. Estimate maps use stand blocks (A1–A3 … D1–D3).
   * Official Ticketpro nested sector codes stay TBD until club data arrives.
   */
  section: string;
  /** Stand letter A–D (Official naming for the four tribunes). */
  stand: string;
  row: string;
  number: number;
  /** Bowl tier 1=lower … 3=upper when known (Estimate unless official JSON). */
  tier?: 1 | 2 | 3;
  /** World-space seat pad position (meters). */
  position: [number, number, number];
  /** Eye-height camera position for view-from-seat. */
  eyePosition: [number, number, number];
  /** Look-at for view-from-seat (typically ice center). */
  lookAt: [number, number, number];
  /** Horizontal facing toward ice (radians). */
  facingAngle: number;
  priceByn: number;
  status: SeatStatus;
};

export type SeatSelection = {
  seatId: SeatId;
  selectedAt: string;
};

/** @deprecated Prefer stand A–D + estimate blocks (A1…). Kept for stand-level helpers. */
export const SECTION_IDS = ["A", "B", "C", "D"] as const;
export type SectionId = (typeof SECTION_IDS)[number];
