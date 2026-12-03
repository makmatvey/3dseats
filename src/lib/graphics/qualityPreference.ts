import {
  detectQuality,
  type QualityLevel,
} from "@/lib/graphics/quality";

export const QUALITY_STORAGE_KEY = "3dseats.quality";

const LEVELS: readonly QualityLevel[] = ["low", "medium", "high"];

export function isQualityLevel(value: unknown): value is QualityLevel {
  return typeof value === "string" && (LEVELS as readonly string[]).includes(value);
}

/** Read a user override from sessionStorage (null when unset / SSR). */
export function readStoredQuality(
  storage: Pick<Storage, "getItem"> | null = typeof window === "undefined"
    ? null
    : window.sessionStorage,
): QualityLevel | null {
  if (!storage) {
    return null;
  }
  try {
    const raw = storage.getItem(QUALITY_STORAGE_KEY);
    return isQualityLevel(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function writeStoredQuality(
  level: QualityLevel,
  storage: Pick<Storage, "setItem"> | null = typeof window === "undefined"
    ? null
    : window.sessionStorage,
): void {
  if (!storage) {
    return;
  }
  try {
    storage.setItem(QUALITY_STORAGE_KEY, level);
  } catch {
    // Private mode / quota — ignore; auto-detect still works.
  }
}

/** Prefer explicit user choice, then device heuristic. */
export function resolveInitialQuality(
  storage: Pick<Storage, "getItem"> | null = typeof window === "undefined"
    ? null
    : window.sessionStorage,
): QualityLevel {
  return readStoredQuality(storage) ?? detectQuality();
}
