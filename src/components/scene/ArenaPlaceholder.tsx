"use client";

import { useEffect, useMemo } from "react";
import { MeshStandardMaterial } from "three";
import { ARENA_MATERIAL } from "@/lib/graphics/materials";

type ArenaPlaceholderProps = {
  /** Curve / ring tessellation from qualitySettings().curveSegments */
  curveSegments?: number;
  castShadow?: boolean;
  receiveShadow?: boolean;
};

function useSharedMaterials() {
  const mats = useMemo(
    () => ({
      ice: new MeshStandardMaterial(ARENA_MATERIAL.ice),
      centerLine: new MeshStandardMaterial(ARENA_MATERIAL.centerLine),
      blueLine: new MeshStandardMaterial(ARENA_MATERIAL.blueLine),
      faceoff: new MeshStandardMaterial(ARENA_MATERIAL.faceoff),
      board: new MeshStandardMaterial(ARENA_MATERIAL.board),
      glass: new MeshStandardMaterial(ARENA_MATERIAL.glass),
      lowerDeck: new MeshStandardMaterial(ARENA_MATERIAL.lowerDeck),
      upperDeck: new MeshStandardMaterial(ARENA_MATERIAL.upperDeck),
      aisle: new MeshStandardMaterial(ARENA_MATERIAL.aisle),
      railLight: new MeshStandardMaterial(ARENA_MATERIAL.railLight),
      railMid: new MeshStandardMaterial(ARENA_MATERIAL.railMid),
      railOuter: new MeshStandardMaterial(ARENA_MATERIAL.railOuter),
      scoreboardBody: new MeshStandardMaterial(ARENA_MATERIAL.scoreboardBody),
      scoreboardScreen: new MeshStandardMaterial(
        ARENA_MATERIAL.scoreboardScreen,
      ),
      scoreboardPole: new MeshStandardMaterial(ARENA_MATERIAL.scoreboardPole),
    }),
    [],
  );

  useEffect(() => {
    return () => {
      for (const material of Object.values(mats)) {
        material.dispose();
      }
    };
  }, [mats]);

  return mats;
}

function BoardWall({
  position,
  size,
  material,
  castShadow,
  receiveShadow,
}: {
  position: [number, number, number];
  size: [number, number, number];
  material: MeshStandardMaterial;
  castShadow: boolean;
  receiveShadow: boolean;
}) {
  return (
    <mesh
      position={position}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
      material={material}
    >
      <boxGeometry args={size} />
    </mesh>
  );
}

function RailingArc({
  radius,
  y,
  material,
  tubularSegments,
}: {
  radius: number;
  y: number;
  material: MeshStandardMaterial;
  tubularSegments: number;
}) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} material={material}>
      <torusGeometry args={[radius, 0.04, 6, tubularSegments]} />
    </mesh>
  );
}

function ScoreboardStub({
  position,
  body,
  screen,
  pole,
  castShadow,
}: {
  position: [number, number, number];
  body: MeshStandardMaterial;
  screen: MeshStandardMaterial;
  pole: MeshStandardMaterial;
  castShadow: boolean;
}) {
  return (
    <group position={position}>
      <mesh castShadow={castShadow} material={body}>
        <boxGeometry args={[4.2, 1.4, 0.35]} />
      </mesh>
      <mesh position={[0, 0, 0.2]} material={screen}>
        <boxGeometry args={[3.6, 0.9, 0.05]} />
      </mesh>
      <mesh position={[0, -1.2, 0]} material={pole}>
        <boxGeometry args={[0.12, 1.6, 0.12]} />
      </mesh>
    </group>
  );
}

/**
 * Estimate-only arena massing for Minsk Arena until an official GLB exists.
 * Dimensions are approximate and must not be treated as surveyed.
 */
export function ArenaPlaceholder({
  curveSegments = 72,
  castShadow = true,
  receiveShadow = true,
}: ArenaPlaceholderProps) {
  const iceW = 30;
  const iceD = 15;
  const mats = useSharedMaterials();
  const ringSegments = Math.max(24, Math.round(curveSegments * 0.67));
  const deckSegments = Math.max(36, curveSegments);

  return (
    <group>
      {/* Ice pad — approx IIHF rink footprint */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.01, 0]}
        receiveShadow={receiveShadow}
        material={mats.ice}
      >
        <planeGeometry args={[iceW, iceD]} />
      </mesh>

      {/* Center line */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.02, 0]}
        material={mats.centerLine}
      >
        <planeGeometry args={[0.12, iceD * 0.92]} />
      </mesh>

      {/* Blue lines (estimate) */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[-7.2, 0.02, 0]}
        material={mats.blueLine}
      >
        <planeGeometry args={[0.1, iceD * 0.9]} />
      </mesh>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[7.2, 0.02, 0]}
        material={mats.blueLine}
      >
        <planeGeometry args={[0.1, iceD * 0.9]} />
      </mesh>

      {/* Faceoff circle — geometric, not a club logo */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.025, 0]}
        material={mats.faceoff}
      >
        <ringGeometry args={[1.45, 1.6, ringSegments]} />
      </mesh>

      {/* Boards */}
      <BoardWall
        position={[0, 0.6, iceD / 2 + 0.15]}
        size={[iceW + 0.6, 1.2, 0.3]}
        material={mats.board}
        castShadow={castShadow}
        receiveShadow={receiveShadow}
      />
      <BoardWall
        position={[0, 0.6, -iceD / 2 - 0.15]}
        size={[iceW + 0.6, 1.2, 0.3]}
        material={mats.board}
        castShadow={castShadow}
        receiveShadow={receiveShadow}
      />
      <BoardWall
        position={[iceW / 2 + 0.15, 0.6, 0]}
        size={[0.3, 1.2, iceD + 0.6]}
        material={mats.board}
        castShadow={castShadow}
        receiveShadow={receiveShadow}
      />
      <BoardWall
        position={[-iceW / 2 - 0.15, 0.6, 0]}
        size={[0.3, 1.2, iceD + 0.6]}
        material={mats.board}
        castShadow={castShadow}
        receiveShadow={receiveShadow}
      />

      {/* Glass stubs */}
      <mesh position={[0, 1.55, iceD / 2 + 0.12]} material={mats.glass}>
        <boxGeometry args={[iceW + 0.4, 0.7, 0.06]} />
      </mesh>
      <mesh position={[0, 1.55, -iceD / 2 - 0.12]} material={mats.glass}>
        <boxGeometry args={[iceW + 0.4, 0.7, 0.06]} />
      </mesh>

      {/* Lower bowl deck */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.15, 0]}
        receiveShadow={receiveShadow}
        material={mats.lowerDeck}
      >
        <ringGeometry args={[13.4, 20.2, deckSegments]} />
      </mesh>

      {/* Upper deck */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 2.55, 0]}
        receiveShadow={receiveShadow}
        material={mats.upperDeck}
      >
        <ringGeometry args={[19.4, 23.4, deckSegments]} />
      </mesh>

      {/* Simple aisle gaps as darker wedges on lower deck */}
      {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle) => (
        <mesh
          key={angle}
          rotation={[-Math.PI / 2, 0, angle]}
          position={[
            Math.cos(angle) * 16.5,
            0.18,
            Math.sin(angle) * 16.5,
          ]}
          material={mats.aisle}
        >
          <planeGeometry args={[1.1, 6.2]} />
        </mesh>
      ))}

      <RailingArc
        radius={13.55}
        y={1.25}
        material={mats.railLight}
        tubularSegments={curveSegments}
      />
      <RailingArc
        radius={20.15}
        y={2.7}
        material={mats.railMid}
        tubularSegments={curveSegments}
      />
      <RailingArc
        radius={23.25}
        y={3.35}
        material={mats.railOuter}
        tubularSegments={curveSegments}
      />

      <ScoreboardStub
        position={[0, 6.2, 9.2]}
        body={mats.scoreboardBody}
        screen={mats.scoreboardScreen}
        pole={mats.scoreboardPole}
        castShadow={castShadow}
      />
      <ScoreboardStub
        position={[0, 6.2, -9.2]}
        body={mats.scoreboardBody}
        screen={mats.scoreboardScreen}
        pole={mats.scoreboardPole}
        castShadow={castShadow}
      />
    </group>
  );
}
