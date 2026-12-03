"use client";

import { useEffect, useMemo } from "react";
import { MeshStandardMaterial } from "three";
import { ICE_LENGTH_M, ICE_WIDTH_M } from "@/lib/arena/constants";
import { ARENA_MATERIAL } from "@/lib/graphics/materials";

type ArenaPlaceholderProps = {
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
      midDeck: new MeshStandardMaterial(ARENA_MATERIAL.upperDeck),
      aisle: new MeshStandardMaterial(ARENA_MATERIAL.aisle),
      railLight: new MeshStandardMaterial(ARENA_MATERIAL.railLight),
      railMid: new MeshStandardMaterial(ARENA_MATERIAL.railMid),
      railOuter: new MeshStandardMaterial(ARENA_MATERIAL.railOuter),
      standMark: new MeshStandardMaterial(ARENA_MATERIAL.lowerDeck),
      cube: new MeshStandardMaterial(ARENA_MATERIAL.scoreboardBody),
      scoreboardBody: new MeshStandardMaterial(ARENA_MATERIAL.scoreboardBody),
      scoreboardScreen: new MeshStandardMaterial(ARENA_MATERIAL.scoreboardScreen),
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
    <mesh position={position} castShadow={castShadow} receiveShadow={receiveShadow} material={material}>
      <boxGeometry args={size} />
    </mesh>
  );
}

function RailingEllipse({
  a,
  b,
  y,
  material,
  tubularSegments,
}: {
  a: number;
  b: number;
  y: number;
  material: MeshStandardMaterial;
  tubularSegments: number;
}) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} scale={[a / b, 1, 1]} material={material}>
      <torusGeometry args={[b, 0.05, 6, tubularSegments]} />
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
        <boxGeometry args={[5.2, 1.6, 0.4]} />
      </mesh>
      <mesh position={[0, 0, 0.22]} material={screen}>
        <boxGeometry args={[4.4, 1.0, 0.05]} />
      </mesh>
      <mesh position={[0, -1.4, 0]} material={pole}>
        <boxGeometry args={[0.14, 1.8, 0.14]} />
      </mesh>
    </group>
  );
}

/** Estimate massing: RESEARCH ice 60x26 m, stands A-D, quality tessellation. */
export function ArenaPlaceholder({
  curveSegments = 72,
  castShadow = true,
  receiveShadow = true,
}: ArenaPlaceholderProps) {
  const iceW = ICE_LENGTH_M;
  const iceD = ICE_WIDTH_M;
  const mats = useSharedMaterials();
  const ringSegments = Math.max(24, Math.round(curveSegments * 0.67));
  const deckSegments = Math.max(36, curveSegments);
  const blueLineX = iceW * 0.22;

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow={receiveShadow} material={mats.ice}>
        <planeGeometry args={[iceW, iceD]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} material={mats.centerLine}>
        <planeGeometry args={[0.14, iceD * 0.92]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-blueLineX, 0.02, 0]} material={mats.blueLine}>
        <planeGeometry args={[0.12, iceD * 0.9]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[blueLineX, 0.02, 0]} material={mats.blueLine}>
        <planeGeometry args={[0.12, iceD * 0.9]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]} material={mats.faceoff}>
        <ringGeometry args={[1.45, 1.6, ringSegments]} />
      </mesh>
      <BoardWall position={[0, 0.6, iceD / 2 + 0.18]} size={[iceW + 0.7, 1.2, 0.35]} material={mats.board} castShadow={castShadow} receiveShadow={receiveShadow} />
      <BoardWall position={[0, 0.6, -iceD / 2 - 0.18]} size={[iceW + 0.7, 1.2, 0.35]} material={mats.board} castShadow={castShadow} receiveShadow={receiveShadow} />
      <BoardWall position={[iceW / 2 + 0.18, 0.6, 0]} size={[0.35, 1.2, iceD + 0.7]} material={mats.board} castShadow={castShadow} receiveShadow={receiveShadow} />
      <BoardWall position={[-iceW / 2 - 0.18, 0.6, 0]} size={[0.35, 1.2, iceD + 0.7]} material={mats.board} castShadow={castShadow} receiveShadow={receiveShadow} />
      <mesh position={[0, 1.55, iceD / 2 + 0.14]} material={mats.glass}>
        <boxGeometry args={[iceW + 0.5, 0.75, 0.06]} />
      </mesh>
      <mesh position={[0, 1.55, -iceD / 2 - 0.14]} material={mats.glass}>
        <boxGeometry args={[iceW + 0.5, 0.75, 0.06]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.16, 0]} scale={[1.0, 1, 0.7]} receiveShadow={receiveShadow} material={mats.lowerDeck}>
        <ringGeometry args={[18, 28, deckSegments]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 2.4, 0]} scale={[1.0, 1, 0.7]} receiveShadow={receiveShadow} material={mats.midDeck}>
        <ringGeometry args={[28, 36, deckSegments]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 4.5, 0]} scale={[1.0, 1, 0.7]} receiveShadow={receiveShadow} material={mats.upperDeck}>
        <ringGeometry args={[36, 43, deckSegments]} />
      </mesh>
      {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle) => (
        <mesh key={angle} rotation={[-Math.PI / 2, 0, angle]} position={[Math.cos(angle) * 30, 0.2, Math.sin(angle) * 21]} material={mats.aisle}>
          <planeGeometry args={[1.4, 10]} />
        </mesh>
      ))}
      <RailingEllipse a={19} b={14} y={1.35} material={mats.railLight} tubularSegments={curveSegments} />
      <RailingEllipse a={29} b={21} y={2.9} material={mats.railMid} tubularSegments={curveSegments} />
      <RailingEllipse a={37} b={27} y={4.9} material={mats.railOuter} tubularSegments={curveSegments} />
      {([[0, 0.22, -22], [34, 0.22, 0], [0, 0.22, 22], [-34, 0.22, 0]] as const).map((position, index) => (
        <mesh key={index} position={position} rotation={[-Math.PI / 2, 0, 0]} material={mats.standMark}>
          <circleGeometry args={[1.1, Math.max(16, ringSegments / 2)]} />
        </mesh>
      ))}
      <ScoreboardStub position={[0, 9.5, iceD / 2 + 3.5]} body={mats.scoreboardBody} screen={mats.scoreboardScreen} pole={mats.scoreboardPole} castShadow={castShadow} />
      <ScoreboardStub position={[0, 9.5, -iceD / 2 - 3.5]} body={mats.scoreboardBody} screen={mats.scoreboardScreen} pole={mats.scoreboardPole} castShadow={castShadow} />
      <mesh position={[0, 14, 0]} castShadow={castShadow} material={mats.cube}>
        <boxGeometry args={[6, 4, 6]} />
      </mesh>
    </group>
  );
}
