import {
  forceEstimateArena,
  resolveOfficialGlbUrl,
  resolveOfficialSeatsUrl,
  type ArenaManifest,
  DEFAULT_ARENA_MANIFEST,
} from "./paths";

export type ArenaAssetSource = "official" | "estimate";

export type OfficialAssetProbe = {
  source: ArenaAssetSource;
  glbUrl: string | null;
  seatsUrl: string | null;
  manifest: ArenaManifest | null;
};

async function urlExists(url: string): Promise<boolean> {
  try {
    const head = await fetch(url, { method: "HEAD", cache: "no-store" });
    if (head.ok) {
      return true;
    }
    // Some static hosts omit HEAD — fall back to a ranged GET.
    if (head.status === 405 || head.status === 501) {
      const get = await fetch(url, {
        method: "GET",
        headers: { Range: "bytes=0-0" },
        cache: "no-store",
      });
      return get.ok || get.status === 206;
    }
    return false;
  } catch {
    return false;
  }
}

async function loadManifest(): Promise<ArenaManifest | null> {
  try {
    const response = await fetch(DEFAULT_ARENA_MANIFEST, { cache: "no-store" });
    if (!response.ok) {
      return null;
    }
    return (await response.json()) as ArenaManifest;
  } catch {
    return null;
  }
}

/**
 * Client-side probe: prefer official GLB when the file is present under public/.
 * Defaults to estimate — never invent a model.
 */
export async function probeOfficialAssets(): Promise<OfficialAssetProbe> {
  if (forceEstimateArena()) {
    return {
      source: "estimate",
      glbUrl: null,
      seatsUrl: null,
      manifest: null,
    };
  }

  const manifest = await loadManifest();
  const glbUrl = manifest?.glb
    ? manifest.glb.startsWith("/")
      ? manifest.glb
      : `/${manifest.glb}`
    : resolveOfficialGlbUrl();
  const seatsCandidate = manifest?.seats
    ? manifest.seats.startsWith("/")
      ? manifest.seats
      : `/${manifest.seats}`
    : resolveOfficialSeatsUrl();

  const hasGlb = await urlExists(glbUrl);
  const hasSeats = await urlExists(seatsCandidate);

  return {
    source: hasGlb ? "official" : "estimate",
    glbUrl: hasGlb ? glbUrl : null,
    seatsUrl: hasSeats ? seatsCandidate : null,
    manifest,
  };
}
