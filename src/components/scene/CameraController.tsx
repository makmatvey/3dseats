"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { MathUtils, PerspectiveCamera, Vector3 } from "three";
import { usePrefersReducedMotion } from "@/lib/a11y";
import {
  CAMERA_FOV,
  CAMERA_LIMITS,
  easeInOutCubic,
  flyDurationSeconds,
  lerp,
} from "@/lib/camera/easing";
import { resolvePoseFov } from "@/lib/camera/presets";
import { useViewerStore } from "@/lib/store/viewerStore";

type CameraControllerProps = {
  controls: OrbitControlsImpl | null;
};

type FlightState = {
  active: boolean;
  elapsed: number;
  duration: number;
  fromPos: Vector3;
  toPos: Vector3;
  fromTarget: Vector3;
  toTarget: Vector3;
  fromFov: number;
  toFov: number;
};

/**
 * Eased fly-to between overview / seat poses with FOV blend.
 * Snaps instantly when the user prefers reduced motion.
 */
export function CameraController({ controls }: CameraControllerProps) {
  const { camera } = useThree();
  const pose = useViewerStore((state) => state.cameraPose);
  const cameraMode = useViewerStore((state) => state.cameraMode);
  const isTransitioning = useViewerStore((state) => state.isTransitioning);
  const setTransitioning = useViewerStore((state) => state.setTransitioning);
  const reduceMotion = usePrefersReducedMotion();

  const animatedTarget = useRef(new Vector3(...pose.target));
  const flight = useRef<FlightState>({
    active: false,
    elapsed: 0,
    duration: 1,
    fromPos: new Vector3(),
    toPos: new Vector3(...pose.position),
    fromTarget: new Vector3(),
    toTarget: new Vector3(...pose.target),
    fromFov: CAMERA_FOV.overview,
    toFov: resolvePoseFov(pose, cameraMode),
  });

  useEffect(() => {
    if (!controls) {
      return;
    }
    controls.enabled = !isTransitioning;
  }, [controls, isTransitioning]);

  useEffect(() => {
    if (!isTransitioning) {
      flight.current.active = false;
      return;
    }

    const perspective =
      camera instanceof PerspectiveCamera ? camera : null;
    const fromFov = perspective?.fov ?? resolvePoseFov(pose, cameraMode);
    const toFov = resolvePoseFov(pose, cameraMode);

    flight.current = {
      active: true,
      elapsed: 0,
      duration: reduceMotion ? 0 : flyDurationSeconds(cameraMode),
      fromPos: camera.position.clone(),
      toPos: new Vector3(...pose.position),
      fromTarget: animatedTarget.current.clone(),
      toTarget: new Vector3(...pose.target),
      fromFov,
      toFov,
    };
  }, [isTransitioning, pose, cameraMode, camera, reduceMotion]);

  useFrame((_, delta) => {
    const perspective =
      camera instanceof PerspectiveCamera ? camera : null;
    const f = flight.current;

    if (isTransitioning && f.active) {
      if (controls) {
        controls.enabled = false;
      }

      if (reduceMotion || f.duration <= 0) {
        camera.position.copy(f.toPos);
        animatedTarget.current.copy(f.toTarget);
        camera.lookAt(animatedTarget.current);
        if (perspective) {
          perspective.fov = f.toFov;
          perspective.updateProjectionMatrix();
        }
        if (controls) {
          controls.target.copy(f.toTarget);
          controls.update();
          controls.enabled = true;
        }
        f.active = false;
        setTransitioning(false);
        return;
      }

      f.elapsed += delta;
      const raw = Math.min(1, f.elapsed / f.duration);
      const t = easeInOutCubic(raw);

      camera.position.lerpVectors(f.fromPos, f.toPos, t);
      animatedTarget.current.lerpVectors(f.fromTarget, f.toTarget, t);
      camera.lookAt(animatedTarget.current);

      if (perspective) {
        perspective.fov = lerp(f.fromFov, f.toFov, t);
        perspective.updateProjectionMatrix();
      }

      if (controls) {
        controls.target.copy(animatedTarget.current);
        controls.update();
      }

      const posDist = camera.position.distanceTo(f.toPos);
      const tgtDist = animatedTarget.current.distanceTo(f.toTarget);
      const fovDone =
        !perspective ||
        Math.abs(perspective.fov - f.toFov) < CAMERA_LIMITS.arriveFov;

      if (
        raw >= 1 ||
        (posDist < CAMERA_LIMITS.arrivePosition &&
          tgtDist < CAMERA_LIMITS.arriveTarget &&
          fovDone)
      ) {
        camera.position.copy(f.toPos);
        animatedTarget.current.copy(f.toTarget);
        camera.lookAt(animatedTarget.current);
        if (perspective) {
          perspective.fov = f.toFov;
          perspective.updateProjectionMatrix();
        }
        if (controls) {
          controls.target.copy(f.toTarget);
          controls.update();
          controls.enabled = true;
        }
        f.active = false;
        setTransitioning(false);
      }
      return;
    }

    const maxY =
      cameraMode === "seat"
        ? CAMERA_LIMITS.maxYSeat
        : CAMERA_LIMITS.maxYOverview;
    camera.position.y = MathUtils.clamp(
      camera.position.y,
      CAMERA_LIMITS.minY,
      maxY,
    );
  });

  return null;
}
