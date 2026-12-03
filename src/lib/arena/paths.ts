/**
 * Folder conventions for official arena assets under `public/models/`.
 * See docs/3d/ARENA_MODEL.md.
 */

export const ARENA_MODEL_DIR = "/models/arena";

/** Default official GLB path — absent until the club delivers a licensed model. */
export const DEFAULT_OFFICIAL_ARENA_GLB = `${ARENA_MODEL_DIR}/minsk-arena.glb`;

/** Optional sidecar describing units, up-axis, and seat map path. */
export const DEFAULT_ARENA_MANIFEST = `${ARENA_MODEL_DIR}/manifest.json`;

/** Optional official seat coordinates (JSON) — see docs/3d/SEAT_COORDINATES.md. */
export const DEFAULT_OFFICIAL_SEATS_JSON = `${ARENA_MODEL_DIR}/seats.json`;

export type ArenaManifest = {
  schemaVersion: 1;
  label: string;
  license: string;
  source: string;
  units: "meters";
  upAxis: "Y" | "Z";
  icePreset?: "canadian" | "finnish" | "european";
  glb: string;
  seats?: string;
  notes?: string;
};

export function resolveOfficialGlbUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_ARENA_MODEL_URL?.trim();
  return fromEnv && fromEnv.length > 0 ? fromEnv : DEFAULT_OFFICIAL_ARENA_GLB;
}

export function resolveOfficialSeatsUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_ARENA_SEATS_URL?.trim();
  return fromEnv && fromEnv.length > 0 ? fromEnv : DEFAULT_OFFICIAL_SEATS_JSON;
}

export function forceEstimateArena(): boolean {
  return process.env.NEXT_PUBLIC_FORCE_ESTIMATE_ARENA === "true";
}
