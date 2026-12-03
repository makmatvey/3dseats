import { describe, expect, it } from "vitest";
import {
  QUALITY_STORAGE_KEY,
  isQualityLevel,
  readStoredQuality,
  resolveInitialQuality,
  writeStoredQuality,
} from "@/lib/graphics/qualityPreference";

function memoryStorage(initial: Record<string, string> = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem(key: string) {
      return map.has(key) ? map.get(key)! : null;
    },
    setItem(key: string, value: string) {
      map.set(key, value);
    },
  };
}

describe("quality preference", () => {
  it("accepts only low|medium|high", () => {
    expect(isQualityLevel("high")).toBe(true);
    expect(isQualityLevel("ultra")).toBe(false);
    expect(isQualityLevel(null)).toBe(false);
  });

  it("round-trips through storage", () => {
    const storage = memoryStorage();
    writeStoredQuality("low", storage);
    expect(storage.getItem(QUALITY_STORAGE_KEY)).toBe("low");
    expect(readStoredQuality(storage)).toBe("low");
  });

  it("prefers stored override over auto-detect", () => {
    const storage = memoryStorage({ [QUALITY_STORAGE_KEY]: "high" });
    expect(resolveInitialQuality(storage)).toBe("high");
  });

  it("ignores corrupt storage values", () => {
    const storage = memoryStorage({ [QUALITY_STORAGE_KEY]: "potato" });
    expect(readStoredQuality(storage)).toBeNull();
  });
});
