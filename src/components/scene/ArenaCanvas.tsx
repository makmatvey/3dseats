"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { useTranslations } from "next-intl";
import { TOUCH } from "three";
import { ArenaGeometry } from "./ArenaGeometry";
import { CameraController } from "./CameraController";
import { HockeyPlayStub } from "./HockeyPlayStub";
import { SeatInstances } from "./SeatInstances";
import { CanvasHud } from "@/components/ui/CanvasHud";
import { usePrefersReducedMotion } from "@/lib/a11y";
import { CAMERA_FOV, detectCoarsePointer, orbitTune } from "@/lib/camera/easing";
import { OVERVIEW_CAMERA, distanceBetween } from "@/lib/camera/presets";
import {
  qualitySettings,
  type QualityLevel,
  type QualitySettings,
} from "@/lib/graphics/quality";
import {
  resolveInitialQuality,
  writeStoredQuality,
} from "@/lib/graphics/qualityPreference";
import {
  probeOfficialAssets,
  type ArenaAssetSource,
} from "@/lib/arena/probeOfficialAssets";
import { useViewerStore } from "@/lib/store/viewerStore";

export function ArenaCanvas() {
  const tShell = useTranslations("shell");
  const tCamera = useTranslations("camera");
  const seats = useViewerStore((state) => state.seats);
  const cameraMode = useViewerStore((state) => state.cameraMode);
  const isTransitioning = useViewerStore((state) => state.isTransitioning);
  const selectedSeatId = useViewerStore((state) => state.selectedSeatId);
  const reduceMotion = usePrefersReducedMotion();

  const [controls, setControls] = useState<OrbitControlsImpl | null>(null);
  const [quality, setQuality] = useState<QualitySettings>(() =>
    qualitySettings("medium"),
  );
  const [assetSource, setAssetSource] = useState<ArenaAssetSource>("estimate");
  const [glbUrl, setGlbUrl] = useState<string | null>(null);
  const [coarsePointer, setCoarsePointer] = useState(false);

  useEffect(() => {
    setQuality(qualitySettings(resolveInitialQuality()));
    setCoarsePointer(detectCoarsePointer());
  }, []);

  const handleQualityChange = useCallback((level: QualityLevel) => {
    writeStoredQuality(level);
    setQuality(qualitySettings(level));
  }, []);

  const orbit = useMemo(() => orbitTune(coarsePointer), [coarsePointer]);

  useEffect(() => {
    let cancelled = false;
    void probeOfficialAssets().then((probe) => {
      if (cancelled) {
        return;
      }
      setAssetSource(probe.source);
      setGlbUrl(probe.glbUrl);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const selectedSeat = useMemo(
    () => seats.find((seat) => seat.id === selectedSeatId) ?? null,
    [seats, selectedSeatId],
  );

  const seatOrbitDistance = selectedSeat
    ? distanceBetween(selectedSeat.eyePosition, selectedSeat.lookAt)
    : 36;

  return (
    <div
      className="relative h-full w-full touch-none overflow-hidden bg-[radial-gradient(ellipse_at_center,#14305f_0%,#071428_55%,#040b18_100%)]"
      role="region"
      aria-label={tShell("canvasLabel")}
      aria-busy={isTransitioning}
    >
      <span className="sr-only" aria-live="polite">
        {isTransitioning ? tCamera("transition") : null}
      </span>
      <Canvas
        shadows={quality.shadows}
        dpr={quality.dpr}
        camera={{
          position: OVERVIEW_CAMERA.position,
          fov: CAMERA_FOV.overview,
          near: 0.1,
          far: 400,
        }}
        gl={{
          antialias: quality.antialias,
          alpha: false,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor("#071428");
        }}
      >
        <color attach="background" args={["#071428"]} />
        <fog attach="fog" args={["#071428", 70, 175]} />
        <ambientLight intensity={quality.hemisphereLight ? 0.32 : 0.48} />
        <directionalLight
          castShadow={quality.shadows}
          intensity={1.05}
          position={[18, 36, 16]}
          shadow-mapSize={[quality.shadowMapSize, quality.shadowMapSize]}
          shadow-camera-far={80}
          shadow-camera-left={-35}
          shadow-camera-right={35}
          shadow-camera-top={35}
          shadow-camera-bottom={-35}
        />
        {quality.hemisphereLight ? (
          <hemisphereLight args={["#a8c0e0", "#071428", 0.42]} />
        ) : null}
        {/* Arena house lights — atmosphere over ice (no extra shadow maps). */}
        {quality.level !== "low" ? (
          <>
            <spotLight
              position={[0, 30, 0]}
              angle={0.58}
              penumbra={0.5}
              intensity={1.55}
              color="#eaf2ff"
              castShadow={false}
            />
            <spotLight
              position={[16, 22, 10]}
              angle={0.38}
              penumbra={0.55}
              intensity={0.55}
              color="#c8102e"
              castShadow={false}
            />
            <spotLight
              position={[-16, 22, -10]}
              angle={0.38}
              penumbra={0.55}
              intensity={0.5}
              color="#3d7ec9"
              castShadow={false}
            />
            <pointLight position={[0, 12, 0]} intensity={0.35} color="#9ec0e8" distance={55} />
          </>
        ) : null}

        <ArenaGeometry
          source={assetSource}
          glbUrl={glbUrl}
          curveSegments={quality.curveSegments}
          castShadow={quality.shadows}
          receiveShadow={quality.shadows}
        />
        {assetSource === "estimate" ? (
          <HockeyPlayStub
            playerCount={quality.playerCount}
            castShadow={quality.stubCastShadow}
            qualityLevel={quality.level}
            reduceMotion={reduceMotion}
          />
        ) : null}
        {seats.length > 0 ? (
          <SeatInstances seats={seats} castShadow={quality.seatCastShadow} />
        ) : null}

        {quality.contactShadows ? (
          <ContactShadows
            opacity={0.28}
            scale={110}
            blur={2.2}
            far={40}
            resolution={256}
            color="#02060f"
          />
        ) : null}

        {quality.environment ? (
          <Environment preset="city" environmentIntensity={0.28} />
        ) : null}

        <CameraController controls={controls} />
        <OrbitControls
          ref={(value) => setControls(value)}
          makeDefault
          enablePan={false}
          enableZoom={!isTransitioning}
          enableRotate={!isTransitioning}
          enableDamping={!reduceMotion}
          dampingFactor={reduceMotion ? 0 : orbit.dampingFactor}
          rotateSpeed={
            cameraMode === "seat" ? orbit.rotateSpeed * 1.08 : orbit.rotateSpeed
          }
          zoomSpeed={orbit.zoomSpeed}
          // Mobile: one finger = 360 look/orbit, two fingers = dolly.
          touches={{
            ONE: TOUCH.ROTATE,
            TWO: TOUCH.DOLLY_PAN,
          }}
          maxPolarAngle={
            cameraMode === "overview" ? Math.PI * 0.48 : Math.PI * 0.78
          }
          minPolarAngle={cameraMode === "seat" ? 0.12 : 0.08}
          minDistance={
            cameraMode === "seat"
              ? Math.max(5.5, seatOrbitDistance * 0.7)
              : coarsePointer
                ? 16
                : 18
          }
          maxDistance={
            cameraMode === "seat"
              ? Math.max(14, seatOrbitDistance * 1.5)
              : coarsePointer
                ? 95
                : 110
          }
        />
      </Canvas>

      <CanvasHud
        assetSource={assetSource}
        quality={quality.level}
        onQualityChange={handleQualityChange}
        reduceMotion={reduceMotion}
        cameraMode={cameraMode}
      />
    </div>
  );
}
