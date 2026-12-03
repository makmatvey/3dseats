export type QualityLevel = "low" | "medium" | "high";

export type QualitySettings = {
  level: QualityLevel;
  /** Cap device pixel ratio range for the Canvas. */
  dpr: [number, number];
  shadows: boolean;
  /** Expensive contact soft-shadow pass — high tier only. */
  contactShadows: boolean;
  /** HDR Environment map — high tier only. */
  environment: boolean;
  antialias: boolean;
  /** Decorative skaters on ice. */
  playerCount: number;
  shadowMapSize: number;
  /** Hemisphere fill light (extra shader cost). */
  hemisphereLight: boolean;
  /** Instanced seats casting into the shadow map. */
  seatCastShadow: boolean;
  /** Stub players / puck casting shadows. */
  stubCastShadow: boolean;
  /** Torus / ring tessellation multiplier target. */
  curveSegments: number;
};

/**
 * Soft budgets for the estimate arena. Keep seat positions/eye poses intact —
 * only drop lighting fidelity and draw cost.
 */
export const PERFORMANCE_BUDGETS = {
  /** Single InstancedMesh; denser estimate map targets ≤ this (currently ~432). */
  maxSeatsInstanced: 480,
  maxDirectionalLightsWithShadows: 1,
  maxShadowMapSize: 1024,
  maxDprHigh: 1.75,
  maxPlayerStubsHigh: 8,
  targetFpsMobile: 30,
  targetFpsDesktop: 60,
} as const;

/**
 * Cheap client heuristic — prefer playable FPS over fidelity on weak devices.
 */
export function detectQuality(): QualityLevel {
  if (typeof window === "undefined") {
    return "medium";
  }

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const cores = nav.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory;
  const dpr = window.devicePixelRatio || 1;
  const saveData = nav.connection?.saveData === true;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;

  if (saveData || (memory !== undefined && memory <= 2) || cores <= 2) {
    return "low";
  }

  if (
    (memory !== undefined && memory <= 4) ||
    cores <= 4 ||
    dpr >= 2.5 ||
    (coarsePointer && cores <= 6)
  ) {
    return "medium";
  }

  return "high";
}

export function qualitySettings(level: QualityLevel): QualitySettings {
  switch (level) {
    case "low":
      return {
        level,
        dpr: [1, 1],
        shadows: false,
        contactShadows: false,
        environment: false,
        antialias: false,
        playerCount: 4,
        shadowMapSize: 512,
        hemisphereLight: false,
        seatCastShadow: false,
        stubCastShadow: false,
        curveSegments: 24,
      };
    case "medium":
      return {
        level,
        dpr: [1, 1.5],
        shadows: true,
        // ContactShadows is a full-screen pass — keep off until high.
        contactShadows: false,
        environment: false,
        antialias: true,
        playerCount: 5,
        shadowMapSize: 512,
        hemisphereLight: true,
        seatCastShadow: false,
        stubCastShadow: false,
        curveSegments: 48,
      };
    default:
      return {
        level,
        dpr: [1, PERFORMANCE_BUDGETS.maxDprHigh],
        shadows: true,
        contactShadows: true,
        environment: true,
        antialias: true,
        playerCount: PERFORMANCE_BUDGETS.maxPlayerStubsHigh,
        shadowMapSize: PERFORMANCE_BUDGETS.maxShadowMapSize,
        hemisphereLight: true,
        seatCastShadow: true,
        stubCastShadow: true,
        curveSegments: 72,
      };
  }
}
