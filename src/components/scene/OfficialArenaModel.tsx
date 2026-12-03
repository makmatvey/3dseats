"use client";

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import type { Group } from "three";

type OfficialArenaModelProps = {
  url: string;
};

/**
 * Loads a club-provided GLB from `public/models/…`.
 * Caller must only mount this after probeOfficialAssets() confirms the file exists.
 */
export function OfficialArenaModel({ url }: OfficialArenaModelProps) {
  const gltf = useGLTF(url);
  const scene = useMemo(() => {
    const root = gltf.scene.clone(true) as Group;
    root.traverse((obj) => {
      obj.castShadow = true;
      obj.receiveShadow = true;
    });
    return root;
  }, [gltf.scene]);

  return <primitive object={scene} />;
}

export function preloadOfficialArena(url: string) {
  useGLTF.preload(url);
}
