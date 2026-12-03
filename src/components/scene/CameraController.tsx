"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Vector3 } from "three";
import { useViewerStore } from "@/lib/store/viewerStore";

/**
 * Smooth camera lerp stub. Replace with pathed transitions later.
 */
export function CameraController() {
  const { camera } = useThree();
  const pose = useViewerStore((state) => state.cameraPose);
  const desiredPosition = useRef(new Vector3(...pose.position));
  const desiredTarget = useRef(new Vector3(...pose.target));
  const animatedTarget = useRef(new Vector3(...pose.target));

  useFrame((_, delta) => {
    desiredPosition.current.set(...pose.position);
    desiredTarget.current.set(...pose.target);

    const alpha = 1 - Math.exp(-4 * delta);
    camera.position.lerp(desiredPosition.current, alpha);
    animatedTarget.current.lerp(desiredTarget.current, alpha);
    camera.lookAt(animatedTarget.current);
  });

  return null;
}
