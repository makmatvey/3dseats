export type SeatGridItem = {
  id: string;
  available: boolean;
};

/**
 * Roving focus for the seat number grid.
 * Returns the next focusable (available) index, or the current index.
 */
export function nextFocusableSeatIndex(
  items: SeatGridItem[],
  currentIndex: number,
  key: string,
  columns: number,
): number {
  if (items.length === 0) {
    return -1;
  }

  const available = items
    .map((item, index) => (item.available ? index : -1))
    .filter((index) => index >= 0);

  if (available.length === 0) {
    return -1;
  }

  const fallback = available[0]!;
  const start =
    currentIndex >= 0 && items[currentIndex]?.available
      ? currentIndex
      : fallback;

  const posInAvailable = available.indexOf(start);
  const from = posInAvailable >= 0 ? posInAvailable : 0;

  switch (key) {
    case "ArrowRight":
    case "ArrowDown": {
      const step = key === "ArrowDown" ? columns : 1;
      if (key === "ArrowDown") {
        const target = start + step;
        const next = available.find((index) => index >= target);
        return next ?? available[available.length - 1]!;
      }
      return available[Math.min(from + 1, available.length - 1)]!;
    }
    case "ArrowLeft":
    case "ArrowUp": {
      if (key === "ArrowUp") {
        const target = start - columns;
        const prev = [...available].reverse().find((index) => index <= target);
        return prev ?? available[0]!;
      }
      return available[Math.max(from - 1, 0)]!;
    }
    case "Home":
      return available[0]!;
    case "End":
      return available[available.length - 1]!;
    default:
      return start;
  }
}
