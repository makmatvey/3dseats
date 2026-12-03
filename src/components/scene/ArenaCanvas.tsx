"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import { ArenaPlaceholder } from "./ArenaPlaceholder";
import { CameraController } from "./CameraController";
import { SeatInstances } from "./SeatInstances";
import { useViewerStore } from "@/lib/store/viewerStore";
import { OVERVIEW_CAMERA } from "@/lib/camera/presets";

export function ArenaCanvas() {
  const seats = useViewerStore((state) => state.seats);
  const cameraMode = useViewerStore((state) => state.cameraMode);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(ellipse_at_center,#14305f_0%,#071428_55%,#040b18_100%)]">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{
          position: OVERVIEW_CAMERA.position,
          fov: 42,
          near: 0.1,
          far: 200,
        }}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={["#071428"]} />
        <ambientLight intensity={0.45} />
        <directionalLight
          castShadow
          intensity={1.15}
          position={[12, 22, 10]}
          shadow-mapSize={[1024, 1024]}
        />
        <ArenaPlaceholder />
        {seats.length > 0 ? <SeatInstances seats={seats} /> : null}
        <ContactShadows
          opacity={0.35}
          scale={50}
          blur={2.4}
          far={20}
          resolution={512}
          color="#02060f"
        />
        <Environment preset="city" environmentIntensity={0.35} />
        <CameraController />
        <OrbitControls
          enablePan={false}
          enableZoom={cameraMode === "overview"}
          enableRotate={cameraMode === "overview"}
          maxPolarAngle={Math.PI * 0.48}
          minDistance={12}
          maxDistance={48}
          target={[0, 0, 0]}
        />
      </Canvas>

      <p className="pointer-events-none absolute bottom-3 left-3 rounded-sm bg-black/45 px-2 py-1 text-[11px] tracking-wide text-white/80">
        ESTIMATE GEOMETRY
      </p>
    </div>
  );
}
