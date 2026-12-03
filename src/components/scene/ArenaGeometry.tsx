"use client";

import { Suspense } from "react";
import type { ArenaAssetSource } from "@/lib/arena/probeOfficialAssets";
import { ArenaPlaceholder } from "./ArenaPlaceholder";
import { OfficialArenaModel } from "./OfficialArenaModel";

type ArenaGeometryProps = {
  source: ArenaAssetSource;
  glbUrl: string | null;
  curveSegments?: number;
  castShadow?: boolean;
  receiveShadow?: boolean;
};

/**
 * Official GLB when present; otherwise the labeled estimate placeholder.
 */
export function ArenaGeometry({
  source,
  glbUrl,
  curveSegments,
  castShadow,
  receiveShadow,
}: ArenaGeometryProps) {
  const estimate = (
    <ArenaPlaceholder
      curveSegments={curveSegments}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
    />
  );

  if (source === "official" && glbUrl) {
    return <Suspense fallback={estimate}><OfficialArenaModel url={glbUrl} /></Suspense>;
  }

  return estimate;
}
