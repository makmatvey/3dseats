import type { Seat } from "@/lib/seats/types";

export type CameraPose = {
  position: [number, number, number];
  target: [number, number, number];
};

/** Overview framing for ~60×26 m ice + bowl (meters). */
export const OVERVIEW_CAMERA: CameraPose = {
  position: [0, 48, 62],
  target: [0, 0.5, 0],
};

export const ICE_LOOK_TARGET: [number, number, number] = [0, 0.4, 0];

/** Eye-height seat view looking toward the ice. */
export function seatViewCamera(seat: Seat): CameraPose {
  return {
    position: [...seat.eyePosition],
    target: [...seat.lookAt],
  };
}

export function distanceBetween(
  a: [number, number, number],
  b: [number, number, number],
): number {
  const dx = a[0] - b[0];
  const dy = a[1] - b[1];
  const dz = a[2] - b[2];
  return Math.hypot(dx, dy, dz);
}
