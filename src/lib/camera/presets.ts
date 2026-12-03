export type CameraPose = {
  position: [number, number, number];
  target: [number, number, number];
};

export const OVERVIEW_CAMERA: CameraPose = {
  position: [0, 22, 28],
  target: [0, 0, 0],
};

export function seatViewCamera(
  seatPosition: [number, number, number],
  lookAt: [number, number, number],
): CameraPose {
  const [sx, sy, sz] = seatPosition;
  const lift = 0.85;
  const back = 0.35;
  const length = Math.hypot(sx, sz) || 1;

  return {
    position: [
      sx + (sx / length) * back,
      sy + lift,
      sz + (sz / length) * back,
    ],
    target: lookAt,
  };
}
