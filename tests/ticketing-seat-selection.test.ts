import { beforeEach, describe, expect, it } from "vitest";
import { generatePlaceholderSeats } from "@/lib/seats/generatePlaceholderSeats";
import { getTicketingAdapter, mockTicketproAdapter } from "@/lib/ticketing";
import { useViewerStore } from "@/lib/store/viewerStore";

describe("mock Ticketpro + seat selection", () => {
  beforeEach(() => {
    useViewerStore.setState({
      matchId: null,
      seats: [],
      selectedSeatId: null,
      cameraMode: "overview",
    });
  });

  it("exposes only the mock adapter", () => {
    const adapter = getTicketingAdapter();
    expect(adapter.provider).toBe("mock-ticketpro");
    expect(adapter).toBe(mockTicketproAdapter);
  });

  it("returns availability without inventing a purchase", async () => {
    const seats = await mockTicketproAdapter.getSeatMap("mock-2026-12-10");
    expect(seats.length).toBeGreaterThan(10);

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
    expect(useViewerStore.getState().cameraMode).toBe("seat");

    useViewerStore.getState().clearSelection();
    expect(useViewerStore.getState().selectedSeatId).toBeNull();
    expect(useViewerStore.getState().cameraMode).toBe("overview");
  });
});
