"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshStandardMaterial, type Group, type Mesh } from "three";
import {
  buildSkaterSpecs,
  goaliePose,
  netAnchor,
  puckPose,
  skaterPose,
  type SkaterSpec,
} from "@/lib/arena/hockeyLoop";
import { ARENA_MATERIAL } from "@/lib/graphics/materials";
import type { QualityLevel } from "@/lib/graphics/quality";

type HockeyPlayStubProps = {
  playerCount?: number;
  castShadow?: boolean;
  /** Drives mesh density — estimate decorative play only. */
  qualityLevel?: QualityLevel;
  /** Freeze skating loop for prefers-reduced-motion. */
  reduceMotion?: boolean;
};

type PlayerMats = {
  jersey: MeshStandardMaterial;
  trim: MeshStandardMaterial;
  accent: MeshStandardMaterial;
  pants: MeshStandardMaterial;
  helmet: MeshStandardMaterial;
  stick: MeshStandardMaterial;
};

/**
 * Readable hockey silhouette (estimate) — helmet, torso, legs, stick.
 * Not a scanned athlete mesh.
 */
function HockeySilhouette({
  mats,
  castShadow,
  lowDetail,
  goalie = false,
  phase = 0,
  reduceMotion = false,
}: {
  mats: PlayerMats;
  castShadow: boolean;
  lowDetail: boolean;
  goalie?: boolean;
  phase?: number;
  reduceMotion?: boolean;
}) {
  const leftLegRef = useRef<Mesh>(null);
  const rightLegRef = useRef<Mesh>(null);
  const stickRef = useRef<Mesh>(null);

  // Slightly oversized so silhouettes read from overview distance.
  const scale = goalie ? 1.5 : 1.4;
  const radial = lowDetail ? 5 : 8;

  useFrame(({ clock }) => {
    if (reduceMotion || goalie || lowDetail) {
      return;
    }
    const t = clock.getElapsedTime();
    const swing = Math.sin(t * 9 + phase) * 0.5;
    if (leftLegRef.current) {
      leftLegRef.current.rotation.x = swing;
    }
    if (rightLegRef.current) {
      rightLegRef.current.rotation.x = -swing;
    }
    if (stickRef.current) {
      stickRef.current.rotation.z = -0.55 + Math.sin(t * 4.5 + phase) * 0.12;
    }
  });

  if (lowDetail) {
    return (
      <group scale={scale}>
        <mesh position={[0, 0.55, 0]} castShadow={castShadow} material={mats.jersey}>
          <boxGeometry args={[0.42, 0.7, 0.32]} />
        </mesh>
        <mesh position={[0, 1.0, 0]} castShadow={castShadow} material={mats.helmet}>
          <boxGeometry args={[0.28, 0.22, 0.28]} />
        </mesh>
        <mesh position={[0.28, 0.45, 0.15]} rotation={[0.4, 0, -0.35]} material={mats.stick}>
          <boxGeometry args={[0.05, 0.95, 0.05]} />
        </mesh>
      </group>
    );
  }

  return (
    <group scale={scale}>
      <mesh position={[-0.12, 0.06, 0.02]} material={mats.pants}>
        <boxGeometry args={[0.14, 0.1, 0.28]} />
      </mesh>
      <mesh position={[0.12, 0.06, 0.02]} material={mats.pants}>
        <boxGeometry args={[0.14, 0.1, 0.28]} />
      </mesh>
      <mesh
        ref={leftLegRef}
        position={[-0.11, 0.32, 0]}
        castShadow={castShadow}
        material={mats.pants}
      >
        <capsuleGeometry args={[0.09, 0.28, 3, radial]} />
      </mesh>
      <mesh
        ref={rightLegRef}
        position={[0.11, 0.32, 0]}
        castShadow={castShadow}
        material={mats.pants}
      >
        <capsuleGeometry args={[0.09, 0.28, 3, radial]} />
      </mesh>
      <mesh position={[0, 0.72, 0]} castShadow={castShadow} material={mats.jersey}>
        <capsuleGeometry args={[0.2, 0.38, 4, radial]} />
      </mesh>
      <mesh position={[0, 0.88, 0]} material={mats.trim}>
        <boxGeometry args={[0.5, 0.08, 0.3]} />
      </mesh>
      <mesh position={[0, 0.78, 0]} material={mats.accent}>
        <boxGeometry args={[0.46, 0.05, 0.32]} />
      </mesh>
      <mesh
        position={[-0.28, 0.7, 0.02]}
        rotation={[0.15, 0, 0.45]}
        castShadow={castShadow}
        material={mats.jersey}
      >
        <capsuleGeometry args={[0.06, 0.28, 3, radial]} />
      </mesh>
      <mesh
        position={[0.28, 0.68, 0.06]}
        rotation={[0.55, 0, -0.55]}
        castShadow={castShadow}
        material={mats.jersey}
      >
        <capsuleGeometry args={[0.06, 0.28, 3, radial]} />
      </mesh>
      <mesh position={[0, 1.12, 0.02]} castShadow={castShadow} material={mats.helmet}>
        <sphereGeometry args={[0.16, radial, radial]} />
      </mesh>
      <mesh position={[0, 1.08, 0.14]} material={mats.trim}>
        <boxGeometry args={[0.18, 0.06, 0.04]} />
      </mesh>
      <mesh
        ref={stickRef}
        position={[0.38, 0.42, 0.22]}
        rotation={[0.55, 0.15, -0.55]}
        castShadow={castShadow}
        material={mats.stick}
      >
        <cylinderGeometry args={[0.025, 0.03, 1.15, 6]} />
      </mesh>
      <mesh position={[0.55, 0.05, 0.42]} rotation={[0, 0.4, 0.2]} material={mats.stick}>
        <boxGeometry args={[0.28, 0.04, 0.08]} />
      </mesh>
      {goalie ? (
        <mesh position={[0, 0.55, 0.28]} material={mats.trim}>
          <boxGeometry args={[0.55, 0.7, 0.08]} />
        </mesh>
      ) : null}
    </group>
  );
}

/**
 * Lightweight looping hockey vignette (estimate).
 * Not a simulation — skaters, puck rushes, and crease goalies for atmosphere.
 */
export function HockeyPlayStub({
  playerCount = 6,
  castShadow = false,
  qualityLevel = "medium",
  reduceMotion = false,
}: HockeyPlayStubProps) {
  const skaterGroupRef = useRef<Group>(null);
  const goalieGroupRef = useRef<Group>(null);
  const puckRef = useRef<Mesh>(null);
  const bobRefs = useRef<Array<Group | null>>([]);

  const lowDetail = qualityLevel === "low";
  const tube = lowDetail ? 4 : 6;

  const materials = useMemo(
    () => ({
      home: new MeshStandardMaterial(ARENA_MATERIAL.skaterHome),
      away: new MeshStandardMaterial(ARENA_MATERIAL.skaterAway),
      trim: new MeshStandardMaterial(ARENA_MATERIAL.skaterTrim),
      accent: new MeshStandardMaterial({
        color: ARENA_MATERIAL.kickPlate.color,
        roughness: 0.45,
        metalness: 0.08,
      }),
      pants: new MeshStandardMaterial(ARENA_MATERIAL.skaterPants),
      helmet: new MeshStandardMaterial(ARENA_MATERIAL.skaterHelmet),
      stick: new MeshStandardMaterial(ARENA_MATERIAL.skaterStick),
      puck: new MeshStandardMaterial(ARENA_MATERIAL.puck),
      net: new MeshStandardMaterial({
        color: "#d7dee8",
        roughness: 0.55,
        metalness: 0.15,
        transparent: true,
        opacity: 0.55,
      }),
      post: new MeshStandardMaterial({
        color: "#e8eef7",
        roughness: 0.4,
        metalness: 0.2,
      }),
    }),
    [],
  );

  useEffect(() => {
    return () => {
      for (const material of Object.values(materials)) {
        material.dispose();
      }
    };
  }, [materials]);

  const skaters = useMemo(() => buildSkaterSpecs(playerCount), [playerCount]);

  const homeMats: PlayerMats = {
    jersey: materials.home,
    trim: materials.trim,
    accent: materials.accent,
    pants: materials.pants,
    helmet: materials.helmet,
    stick: materials.stick,
  };
  const awayMats: PlayerMats = {
    jersey: materials.away,
    trim: materials.trim,
    accent: materials.accent,
    pants: materials.pants,
    helmet: materials.helmet,
    stick: materials.stick,
  };

  useFrame(({ clock }) => {
    const t = reduceMotion ? 0 : clock.getElapsedTime();
    const skaterGroup = skaterGroupRef.current;
    if (skaterGroup) {
      skaters.forEach((skater: SkaterSpec, index) => {
        const child = skaterGroup.children[index] as Group | undefined;
        if (!child) {
          return;
        }
        const pose = skaterPose(t, skater);
        const bob = reduceMotion ? 0 : Math.sin(t * 9 + skater.phase) * 0.04;
        child.position.set(pose.position[0], pose.position[1] + bob, pose.position[2]);
        child.rotation.y = pose.yaw;
        const silhouette = bobRefs.current[index];
        if (silhouette && !reduceMotion) {
          silhouette.rotation.z = Math.sin(t * 9 + skater.phase) * 0.1;
          silhouette.rotation.x = Math.sin(t * 4.5 + skater.phase) * 0.05;
        }
      });
    }

    const goalieGroup = goalieGroupRef.current;
    if (goalieGroup) {
      ([1, -1] as const).forEach((side, index) => {
        const child = goalieGroup.children[index] as Group | undefined;
        if (!child) {
          return;
        }
        const pose = goaliePose(t, side);
        child.position.set(...pose.position);
        child.rotation.y = pose.yaw;
      });
    }

    if (puckRef.current) {
      const pose = puckPose(t);
      puckRef.current.position.set(...pose);
      puckRef.current.rotation.y = reduceMotion ? 0 : t * 4.5;
    }
  });

  return (
    <group name="estimate-hockey-loop">
      {([1, -1] as const).map((side) => {
        const [nx, , nz] = netAnchor(side);
        return (
          <group
            key={side}
            position={[nx, 0, nz]}
            rotation={[0, side === 1 ? -Math.PI / 2 : Math.PI / 2, 0]}
          >
            <mesh position={[0, 0.7, 0]} material={materials.post} castShadow={castShadow}>
              <boxGeometry args={[0.08, 1.4, 0.08]} />
            </mesh>
            <mesh position={[0, 0.7, 1.1]} material={materials.post} castShadow={castShadow}>
              <boxGeometry args={[0.08, 1.4, 0.08]} />
            </mesh>
            <mesh position={[0, 1.4, 0.55]} material={materials.post} castShadow={castShadow}>
              <boxGeometry args={[0.08, 0.08, 1.2]} />
            </mesh>
            <mesh position={[0, 0.08, 0.55]} material={materials.post} castShadow={castShadow}>
              <boxGeometry args={[0.08, 0.08, 1.2]} />
            </mesh>
            {!lowDetail ? (
              <mesh position={[-0.25, 0.7, 0.55]} material={materials.net}>
                <boxGeometry args={[0.45, 1.3, 1.15]} />
              </mesh>
            ) : null}
          </group>
        );
      })}

      <group ref={skaterGroupRef}>
        {skaters.map((skater, index) => (
          <group key={index}>
            <group
              ref={(node) => {
                bobRefs.current[index] = node;
              }}
            >
              <HockeySilhouette
                mats={skater.home ? homeMats : awayMats}
                castShadow={castShadow}
                lowDetail={lowDetail}
                phase={skater.phase}
                reduceMotion={reduceMotion}
              />
            </group>
          </group>
        ))}
      </group>

      <group ref={goalieGroupRef}>
        {([1, -1] as const).map((side) => (
          <group key={side}>
            <HockeySilhouette
              mats={side === 1 ? homeMats : awayMats}
              castShadow={castShadow}
              lowDetail={lowDetail}
              goalie
              reduceMotion={reduceMotion}
            />
          </group>
        ))}
      </group>

      <mesh ref={puckRef} castShadow={castShadow} material={materials.puck}>
        <cylinderGeometry args={[0.14, 0.14, 0.08, tube * 2]} />
      </mesh>
    </group>
  );
}
