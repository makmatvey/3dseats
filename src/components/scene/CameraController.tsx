"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { MathUtils, Vector3 } from "three";
import { useViewerStore } from "@/lib/store/viewerStore";

const ARRIVE_POS = 0.08;
const ARRIVE_TARGET = 0.08;

type CameraControllerProps = {
  controls: OrbitControlsImpl | null;
};

/**
 * Smooth fly-to between poses; hands off to OrbitControls when settled.
 */
export function CameraController({ controls }: CameraControllerProps) {
  const { camera } = useThree();
  const pose = useViewerStore((state) => state.cameraPose);
  const isTransitioning = useViewerStore((state) => state.isTransitioning);
  const setTransitioning = useViewerStore((state) => state.setTransitioning);

  const desiredPosition = useRef(new Vector3(...pose.position));
  const desiredTarget = useRef(new Vector3(...pose.target));
  const animatedTarget = useRef(new Vector3(...pose.target));

  useEffect(() => {
    desiredPosition.current.set(...pose.position);
    desiredTarget.current.set(...pose.target);
  }, [pose]);

  useEffect(() => {
    if (!controls) {
      return;
    }
    controls.enabled = !isTransitioning;
  }, [controls, isTransitioning]);

  useFrame((_, delta) => {
    const alpha = 1 - Math.exp(-5.2 * delta);

    if (isTransitioning) {
      if (controls) {
        controls.enabled = false;
      }

      camera.position.lerp(desiredPosition.current, alpha);
      animatedTarget.current.lerp(desiredTarget.current, alpha);
      camera.lookAt(animatedTarget.current);

      if (controls) {
        controls.target.copy(animatedTarget.current);
        controls.update();
      }

      const posDist = camera.position.distanceTo(desiredPosition.current);
      const tgtDist = animatedTarget.current.distanceTo(desiredTarget.current);

      if (posDist < ARRIVE_POS && tgtDist < ARRIVE_TARGET) {
        camera.position.copy(desiredPosition.current);
        animatedTarget.current.copy(desiredTarget.current);
        camera.lookAt(animatedTarget.current);
        if (controls) {
          controls.target.copy(desiredTarget.current);
          controls.update();
          controls.enabled = true;
        }
        setTransitioning(false);
      }
      return;
    }

    camera.position.y = MathUtils.clamp(camera.position.y, 0.9, 42);
  });

  return null;
}
