/** Pure easing + camera timing helpers (unit-tested). */

export function clamp01(value: number): number {
  if (value <= 0) {
    return 0;
  }
  if (value >= 1) {
    return 1;
  }
  return value;
}

/** Smoothstep — soft ease in/out. */
export function smoothstep(t: number): number {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}

/** Cubic ease-in-out for fly-to / overview transitions. */
export function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Nominal fly duration (seconds). Longer for overview so the bowl reads clearly. */
export function flyDurationSeconds(mode: "overview" | "seat"): number {
  return mode === "overview" ? 1.15 : 0.85;
}

export const CAMERA_FOV = {
  overview: 42,
  seat: 56,
} as const;

export const CAMERA_LIMITS = {
  minY: 0.95,
  maxYOverview: 70,
  maxYSeat: 28,
  arrivePosition: 0.06,
  arriveTarget: 0.06,
  arriveFov: 0.15,
} as const;

export type OrbitTune = {
  rotateSpeed: number;
  zoomSpeed: number;
  dampingFactor: number;
  /** One-finger gesture — always rotate for seat look / overview. */
  touchRotate: boolean;
};

/** Mobile / coarse pointer gets slightly snappier orbit. */
export function orbitTune(isCoarsePointer: boolean): OrbitTune {
  if (isCoarsePointer) {
    return {
      rotateSpeed: 0.95,
      zoomSpeed: 1.05,
      dampingFactor: 0.12,
      touchRotate: true,
    };
  }
  return {
    rotateSpeed: 0.72,
    zoomSpeed: 0.85,
    dampingFactor: 0.08,
    touchRotate: true,
  };
}

export function detectCoarsePointer(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia("(pointer: coarse)").matches;
}
