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
} from "@/lib/arena/hockeyLoop";
import { ARENA_MATERIAL } from "@/lib/graphics/materials";
import type { QualityLevel } from "@/lib/graphics/quality";

type HockeyPlayStubProps = {
  playerCount?: number;
  castShadow?: boolean;
  /** Drives mesh density — estimate decorative play only. */
  qualityLevel?: QualityLevel;
};

/**
 * Lightweight looping hockey vignette (estimate).
 * Not a simulation — skaters, puck rushes, and crease goalies for atmosphere.
 */
export function HockeyPlayStub({
  playerCount = 6,
  castShadow = false,
  qualityLevel = "medium",
}: HockeyPlayStubProps) {
  const skaterGroupRef = useRef<Group>(null);
  const goalieGroupRef = useRef<Group>(null);
  const puckRef = useRef<Mesh>(null);

  const lowDetail = qualityLevel === "low";
  const radial = lowDetail ? 5 : 8;
  const tube = lowDetail ? 4 : 6;

  const materials = useMemo(
    () => ({
      home: new MeshStandardMaterial(ARENA_MATERIAL.skaterHome),
      away: new MeshStandardMaterial(ARENA_MATERIAL.skaterAway),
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

  const skaters = useMemo(
    () => buildSkaterSpecs(playerCount),
    [playerCount],
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const skaterGroup = skaterGroupRef.current;
    if (skaterGroup) {
      skaters.forEach((skater, index) => {
        const child = skaterGroup.children[index] as Group | undefined;
        if (!child) {
          return;
        }
        const pose = skaterPose(t, skater);
        child.position.set(...pose.position);
        child.rotation.y = pose.yaw;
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
      puckRef.current.rotation.y = t * 4.5;
    }
  });

  return (
    <group name="estimate-hockey-loop">
      {/* Nets — static estimate frames at both ends */}
      {([1, -1] as const).map((side) => {
        const [nx, , nz] = netAnchor(side);
        return (
          <group key={side} position={[nx, 0, nz]} rotation={[0, side === 1 ? -Math.PI / 2 : Math.PI / 2, 0]}>
            <mesh position={[0, 0.7, 0]} material={materials.post} castShadow={castShadow}>
              <boxGeometry args={[0.08, 1.4, 0.08]} />
            </mesh>
            <mesh position={[0, 0.7, 1.1]} material={materials.post} castShadow={castShadow}>
              <boxGeometry args={[0.08, 1.4, 0.08]} />
            </mesh>
            <mesh position={[0, 1.4, 0.55]} material={materials.post} castShadow={castShadow}>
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
            {lowDetail ? (
              <mesh
                castShadow={castShadow}
                material={skater.home ? materials.home : materials.away}
                position={[0, 0, 0]}
              >
                <boxGeometry args={[0.4, 1.0, 0.35]} />
              </mesh>
            ) : (
              <mesh
                castShadow={castShadow}
                material={skater.home ? materials.home : materials.away}
              >
                <capsuleGeometry args={[0.22, 0.55, 4, radial]} />
              </mesh>
            )}
          </group>
        ))}
      </group>

      <group ref={goalieGroupRef}>
        {([1, -1] as const).map((side) => (
          <group key={side}>
            <mesh
              castShadow={castShadow}
              material={side === 1 ? materials.home : materials.away}
              scale={[1.15, 1.05, 1.25]}
            >
              {lowDetail ? (
                <boxGeometry args={[0.45, 1.05, 0.4]} />
              ) : (
                <capsuleGeometry args={[0.26, 0.5, 4, radial]} />
              )}
            </mesh>
          </group>
        ))}
      </group>

      <mesh ref={puckRef} castShadow={castShadow} material={materials.puck}>
        <cylinderGeometry args={[0.14, 0.14, 0.08, tube * 2]} />
      </mesh>
    </group>
  );
}
