"use client";

import { create } from "zustand";
import {
  OVERVIEW_CAMERA,
  seatViewCamera,
  type CameraPose,
} from "@/lib/camera/presets";
import type { MatchId } from "@/lib/matches/types";
import type { Seat, SeatId } from "@/lib/seats/types";

export type CameraMode = "overview" | "seat";

export type SelectSeatOptions = {
  /** Fly camera to seat eye height. Default false (panel picks stay put). */
  fly?: boolean;
};

type ViewerState = {
  matchId: MatchId | null;
  seats: Seat[];
  selectedSeatId: SeatId | null;
  filterSection: string | null;
  filterRow: string | null;
  cameraMode: CameraMode;
  cameraPose: CameraPose;
  isTransitioning: boolean;
  setMatchId: (matchId: MatchId) => void;
  setSeats: (seats: Seat[]) => void;
  setFilterSection: (section: string | null) => void;
  setFilterRow: (row: string | null) => void;
  selectSeat: (seatId: SeatId | null, options?: SelectSeatOptions) => void;
  clearSelection: () => void;
  goOverview: () => void;
  goSeatView: () => void;
  returnToSeat: () => void;
  setTransitioning: (value: boolean) => void;
};

export const useViewerStore = create<ViewerState>((set, get) => ({
  matchId: null,
  seats: [],
  selectedSeatId: null,
  filterSection: null,
  filterRow: null,
  cameraMode: "overview",
  cameraPose: OVERVIEW_CAMERA,
  isTransitioning: false,

  setMatchId(matchId) {
    set({
      matchId,
      selectedSeatId: null,
      filterSection: null,
      filterRow: null,
      cameraMode: "overview",
      cameraPose: OVERVIEW_CAMERA,
      isTransitioning: true,
    });
  },

  setSeats(seats) {
    set({ seats });
  },

  setFilterSection(section) {
    set({
      filterSection: section,
      filterRow: null,
    });
  },

  setFilterRow(row) {
    set({ filterRow: row });
  },

  selectSeat(seatId, options) {
    const fly = options?.fly === true;

    if (!seatId) {
      if (fly) {
        set({
          selectedSeatId: null,
          cameraMode: "overview",
          cameraPose: OVERVIEW_CAMERA,
          isTransitioning: true,
        });
        return;
      }
      set({ selectedSeatId: null });
      return;
    }

    const seat = get().seats.find((item) => item.id === seatId);
    if (!seat || seat.status !== "available") {
      return;
    }

    if (fly) {
      set({
        selectedSeatId: seatId,
        filterSection: seat.section,
        filterRow: seat.row,
        cameraMode: "seat",
        cameraPose: seatViewCamera(seat),
        isTransitioning: true,
      });
      return;
    }

    set({
      selectedSeatId: seatId,
      filterSection: seat.section,
      filterRow: seat.row,
    });
  },

  clearSelection() {
    set({
      selectedSeatId: null,
      filterSection: null,
      filterRow: null,
    });
  },

  goOverview() {
    set({
      cameraMode: "overview",
      cameraPose: OVERVIEW_CAMERA,
      isTransitioning: true,
    });
  },

  goSeatView() {
    const { selectedSeatId, seats } = get();
    const seat = seats.find((item) => item.id === selectedSeatId);
    if (!seat) {
      return;
    }

    set({
      cameraMode: "seat",
      cameraPose: seatViewCamera(seat),
      isTransitioning: true,
    });
  },

  returnToSeat() {
    get().goSeatView();
  },

  setTransitioning(value) {
    set({ isTransitioning: value });
  },
}));
