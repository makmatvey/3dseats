"use client";

import { create } from "zustand";
import { OVERVIEW_CAMERA, seatViewCamera, type CameraPose } from "@/lib/camera/presets";
import type { MatchId } from "@/lib/matches/types";
import type { Seat, SeatId } from "@/lib/seats/types";

type CameraMode = "overview" | "seat";

type ViewerState = {
  matchId: MatchId | null;
  seats: Seat[];
  selectedSeatId: SeatId | null;
  cameraMode: CameraMode;
  cameraPose: CameraPose;
  setMatchId: (matchId: MatchId) => void;
  setSeats: (seats: Seat[]) => void;
  selectSeat: (seatId: SeatId | null) => void;
  clearSelection: () => void;
  goOverview: () => void;
  goSeatView: () => void;
};

export const useViewerStore = create<ViewerState>((set, get) => ({
  matchId: null,
  seats: [],
  selectedSeatId: null,
  cameraMode: "overview",
  cameraPose: OVERVIEW_CAMERA,

  setMatchId(matchId) {
    set({
      matchId,
      selectedSeatId: null,
      cameraMode: "overview",
      cameraPose: OVERVIEW_CAMERA,
    });
  },

  setSeats(seats) {
    set({ seats });
  },

  selectSeat(seatId) {
    if (!seatId) {
      set({
        selectedSeatId: null,
        cameraMode: "overview",
        cameraPose: OVERVIEW_CAMERA,
      });
      return;
    }

    const seat = get().seats.find((item) => item.id === seatId);
    if (!seat || seat.status !== "available") {
      return;
    }

    set({
      selectedSeatId: seatId,
      cameraMode: "seat",
      cameraPose: seatViewCamera(seat.position, seat.lookAt),
    });
  },

  clearSelection() {
    set({
      selectedSeatId: null,
      cameraMode: "overview",
      cameraPose: OVERVIEW_CAMERA,
    });
  },

  goOverview() {
    set({
      cameraMode: "overview",
      cameraPose: OVERVIEW_CAMERA,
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
      cameraPose: seatViewCamera(seat.position, seat.lookAt),
    });
  },
}));
