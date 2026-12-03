import { describe, expect, it } from "vitest";
import { nextFocusableSeatIndex, type SeatGridItem } from "@/lib/a11y";
import { prefersReducedMotion } from "@/lib/a11y/prefersReducedMotion";

describe("a11y helpers", () => {
  const row: SeatGridItem[] = [
    { id: "1", available: true },
    { id: "2", available: false },
    { id: "3", available: true },
    { id: "4", available: true },
    { id: "5", available: false },
    { id: "6", available: true },
  ];

  it("moves seat-grid focus across available seats only", () => {
    expect(nextFocusableSeatIndex(row, 0, "ArrowRight", 3)).toBe(2);
    expect(nextFocusableSeatIndex(row, 2, "ArrowRight", 3)).toBe(3);
    expect(nextFocusableSeatIndex(row, 3, "ArrowLeft", 3)).toBe(2);
    expect(nextFocusableSeatIndex(row, 0, "End", 3)).toBe(5);
    expect(nextFocusableSeatIndex(row, 5, "Home", 3)).toBe(0);
  });

  it("skips sold seats when moving vertically in the grid", () => {
    expect(nextFocusableSeatIndex(row, 0, "ArrowDown", 3)).toBe(3);
    expect(nextFocusableSeatIndex(row, 3, "ArrowUp", 3)).toBe(0);
  });

  it("reports reduced motion as false outside the browser", () => {
    expect(prefersReducedMotion()).toBe(false);
  });
});
