"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshStandardMaterial, type Group, type Mesh } from "three";
import { ARENA_MATERIAL } from "@/lib/graphics/materials";

type HockeyPlayStubProps = {
  playerCount?: number;
  castShadow?: boolean;
};

type Skater = {
  phase: number;
  lane: number;
  home: boolean;
  speed: number;
};

/**
 * Lightweight looping skaters + puck. Decorative only — not a simulation.
 */
export function HockeyPlayStub({
  playerCount = 6,
  castShadow = false,
}: HockeyPlayStubProps) {
  const groupRef = useRef<Group>(null);
  const puckRef = useRef<Mesh>(null);

  const materials = useMemo(
    () => ({
      home: new MeshStandardMaterial(ARENA_MATERIAL.skaterHome),
      away: new MeshStandardMaterial(ARENA_MATERIAL.skaterAway),
      puck: new MeshStandardMaterial(ARENA_MATERIAL.puck),
    }),
    [],
  );

  useEffect(() => {
    return () => {
      materials.home.dispose();
      materials.away.dispose();
      materials.puck.dispose();
    };
  }, [materials]);

  const skaters = useMemo<Skater[]>(() => {
    const count = Math.max(2, Math.min(playerCount, 10));
    return Array.from({ length: count }, (_, index) => ({
      phase: (index / count) * Math.PI * 2,
      lane: index % 2 === 0 ? 1 : -1,
      home: index < count / 2,
      speed: 0.55 + (index % 3) * 0.08,
    }));
  }, [playerCount]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const group = groupRef.current;
    if (!group) {
      return;
    }

    skaters.forEach((skater, index) => {
      const child = group.children[index] as Mesh | undefined;
      if (!child) {
        return;
      }
      const angle = t * skater.speed + skater.phase;
      const rx = 9.5;
      const rz = 4.2 + skater.lane * 1.1;
      const x = Math.cos(angle) * rx;
      const z = Math.sin(angle) * rz;
      child.position.set(x, 0.55, z);
      child.rotation.y = -angle + Math.PI / 2;
    });

    if (puckRef.current) {
      const px = Math.cos(t * 1.15) * 7.5;
      const pz = Math.sin(t * 1.55) * 3.4;
      puckRef.current.position.set(px, 0.12, pz);
    }
  });

  return (
    <group>
      <group ref={groupRef}>
        {skaters.map((skater, index) => (
          <mesh
            key={index}
            castShadow={castShadow}
            material={skater.home ? materials.home : materials.away}
          >
            <capsuleGeometry args={[0.22, 0.55, 4, 8]} />
          </mesh>
        ))}
      </group>
      <mesh ref={puckRef} castShadow={castShadow} material={materials.puck}>
        <cylinderGeometry args={[0.14, 0.14, 0.08, 12]} />
      </mesh>
    </group>
  );
}
