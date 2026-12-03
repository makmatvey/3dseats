export type SeatStatus = "available" | "held" | "sold" | "blocked";

export type SeatId = string;

export type Seat = {
  id: SeatId;
  section: string;
  row: string;
  number: number;
  /** World-space position for the placeholder arena. */
  position: [number, number, number];
  /** Approximate look-at for view-from-seat camera stub. */
  lookAt: [number, number, number];
  priceByn: number;
  status: SeatStatus;
};

export type SeatSelection = {
  seatId: SeatId;
  selectedAt: string;
};
