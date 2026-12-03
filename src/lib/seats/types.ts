export type SeatStatus = "available" | "held" | "sold" | "blocked";

export type SeatId = string;

export type Seat = {
  id: SeatId;
  section: string;
  row: string;
  number: number;
  /** World-space seat pad position (estimate). */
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

export const SECTION_IDS = ["A", "B", "C", "D"] as const;
export type SectionId = (typeof SECTION_IDS)[number];
