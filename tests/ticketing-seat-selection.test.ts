import { beforeEach, describe, expect, it } from "vitest";
import { OVERVIEW_CAMERA } from "@/lib/camera/presets";
import {
  generatePlaceholderSeats,
  listRows,
  listSections,
} from "@/lib/seats/generatePlaceholderSeats";
import {
  getTicketingAdapter,
  mockTicketproAdapter,
  resetMockTicketproCache,
} from "@/lib/ticketing";
import { useViewerStore } from "@/lib/store/viewerStore";

describe("mock Ticketpro + seat selection", () => {
  beforeEach(() => {
    resetMockTicketproCache();
    useViewerStore.setState({
      matchId: null,
      seats: [],
      selectedSeatId: null,
      filterSection: null,
      filterRow: null,
      cameraMode: "overview",
      cameraPose: OVERVIEW_CAMERA,
      isTransitioning: false,
    });
  });

  it("exposes only the mock adapter", () => {
    const adapter = getTicketingAdapter();
    expect(adapter.provider).toBe("mock-ticketpro");
    expect(adapter.isDemo).toBe(true);
    expect(adapter).toBe(mockTicketproAdapter);
  });

  it("returns availability without inventing a purchase", async () => {
    const seats = await mockTicketproAdapter.getSeatMap("mock-2026-12-10");
    expect(seats.length).toBeGreaterThan(10);
    expect(seats[0]?.eyePosition).toBeDefined();

    const available = seats.find((seat) => seat.status === "available");
    const sold = seats.find((seat) => seat.status === "sold");
    expect(available).toBeDefined();
    expect(sold).toBeDefined();

    const availability = await mockTicketproAdapter.getAvailability(
      "mock-2026-12-10",
      [available!.id, sold!.id],
    );

    expect(availability.isDemo).toBe(true);
    expect(availability.label).toBe("DEMO");
    expect(availability.bySeatId[available!.id]).toBe(true);
    expect(availability.bySeatId[sold!.id]).toBe(false);
  });

  it("selects available seats and ignores sold ones", () => {
    const seats = generatePlaceholderSeats();
    const available = seats.find((seat) => seat.status === "available")!;
    const sold = seats.find((seat) => seat.status === "sold")!;

    useViewerStore.getState().setSeats(seats);
    useViewerStore.getState().selectSeat(sold.id);
    expect(useViewerStore.getState().selectedSeatId).toBeNull();

    useViewerStore.getState().selectSeat(available.id);
    expect(useViewerStore.getState().selectedSeatId).toBe(available.id);

    useViewerStore.getState().clearSelection();
    expect(useViewerStore.getState().selectedSeatId).toBeNull();
  });

  it("selects from the panel without forcing a camera fly", () => {
    const seats = generatePlaceholderSeats();
    const available = seats.find((seat) => seat.status === "available")!;

    useViewerStore.getState().setSeats(seats);
    useViewerStore.getState().selectSeat(available.id, { fly: false });
    expect(useViewerStore.getState().selectedSeatId).toBe(available.id);
    expect(useViewerStore.getState().cameraMode).toBe("overview");
    expect(useViewerStore.getState().filterSection).toBe(available.section);

    useViewerStore.getState().goSeatView();
    expect(useViewerStore.getState().cameraMode).toBe("seat");
    expect(useViewerStore.getState().isTransitioning).toBe(true);
  });

  it("flies to a seat when requested from the scene", () => {
    const seats = generatePlaceholderSeats();
    const available = seats.find((seat) => seat.status === "available")!;
    useViewerStore.getState().setSeats(seats);
    useViewerStore.getState().selectSeat(available.id, { fly: true });

    expect(useViewerStore.getState().cameraMode).toBe("seat");
    expect(useViewerStore.getState().isTransitioning).toBe(true);
    expect(useViewerStore.getState().cameraPose.position).toEqual(
      available.eyePosition,
    );
  });

  it("lists sections and rows for panel filters", () => {
    const seats = generatePlaceholderSeats();
    expect(listSections(seats)).toEqual([
      "A1",
      "A2",
      "A3",
      "B1",
      "B2",
      "B3",
      "C1",
      "C2",
      "C3",
      "D1",
      "D2",
      "D3",
    ]);
    expect(listRows(seats, "A1").length).toBeGreaterThan(3);
  });
});
