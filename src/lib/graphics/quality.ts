export type QualityLevel = "low" | "medium" | "high";

export type QualitySettings = {
  level: QualityLevel;
  dpr: [number, number];
  shadows: boolean;
  contactShadows: boolean;
  environment: boolean;
  antialias: boolean;
  playerCount: number;
  shadowMapSize: number;
};

/**
 * Cheap client heuristic — prefer playable FPS over fidelity on weak devices.
 */
export function detectQuality(): QualityLevel {
  if (typeof window === "undefined") {
    return "medium";
  }

  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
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
      };
    case "medium":
      return {
        level,
        dpr: [1, 1.5],
        shadows: true,
        contactShadows: true,
        environment: false,
        antialias: true,
        playerCount: 6,
        shadowMapSize: 1024,
      };
    default:
      return {
        level,
        dpr: [1, 1.75],
        shadows: true,
        contactShadows: true,
        environment: true,
        antialias: true,
        playerCount: 8,
        shadowMapSize: 1024,
      };
  }
}
