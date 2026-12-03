"use client";

import { useEffect, useMemo } from "react";
import { DoubleSide, MeshStandardMaterial } from "three";
import { ICE_LENGTH_M, ICE_WIDTH_M } from "@/lib/arena/constants";
import { ARENA_MATERIAL } from "@/lib/graphics/materials";

type ArenaPlaceholderProps = {
  curveSegments?: number;
  castShadow?: boolean;
  receiveShadow?: boolean;
};

/** Elliptical Z squash so the bowl matches the 60x26 ice footprint. */
const BOWL_Z_SCALE = 0.7;

function useSharedMaterials() {
  const mats = useMemo(
    () => ({
      ice: new MeshStandardMaterial(ARENA_MATERIAL.ice),
      centerLine: new MeshStandardMaterial(ARENA_MATERIAL.centerLine),
      blueLine: new MeshStandardMaterial(ARENA_MATERIAL.blueLine),
      goalLine: new MeshStandardMaterial(ARENA_MATERIAL.goalLine),
      faceoff: new MeshStandardMaterial(ARENA_MATERIAL.faceoff),
      crease: new MeshStandardMaterial(ARENA_MATERIAL.crease),
      board: new MeshStandardMaterial(ARENA_MATERIAL.board),
      kickPlate: new MeshStandardMaterial(ARENA_MATERIAL.kickPlate),
      glass: new MeshStandardMaterial(ARENA_MATERIAL.glass),
      glassPost: new MeshStandardMaterial(ARENA_MATERIAL.glassPost),
      lowerDeck: new MeshStandardMaterial(ARENA_MATERIAL.lowerDeck),
      midDeck: new MeshStandardMaterial(ARENA_MATERIAL.midDeck),
      upperDeck: new MeshStandardMaterial(ARENA_MATERIAL.upperDeck),
      fascia: new MeshStandardMaterial({
        ...ARENA_MATERIAL.fascia,
        side: DoubleSide,
      }),
      boardShell: new MeshStandardMaterial({
        ...ARENA_MATERIAL.board,
        side: DoubleSide,
      }),
      aisle: new MeshStandardMaterial(ARENA_MATERIAL.aisle),
      tunnel: new MeshStandardMaterial(ARENA_MATERIAL.tunnel),
      railLight: new MeshStandardMaterial(ARENA_MATERIAL.railLight),
      railMid: new MeshStandardMaterial(ARENA_MATERIAL.railMid),
      railOuter: new MeshStandardMaterial(ARENA_MATERIAL.railOuter),
      standMark: new MeshStandardMaterial(ARENA_MATERIAL.standMark),
      scoreboardBody: new MeshStandardMaterial(ARENA_MATERIAL.scoreboardBody),
      scoreboardScreen: new MeshStandardMaterial(ARENA_MATERIAL.scoreboardScreen),
      scoreboardPole: new MeshStandardMaterial(ARENA_MATERIAL.scoreboardPole),
      jumbotronFrame: new MeshStandardMaterial(ARENA_MATERIAL.jumbotronFrame),
      jumbotronScreen: new MeshStandardMaterial(ARENA_MATERIAL.jumbotronScreen),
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

type SharedMats = ReturnType<typeof useSharedMaterials>;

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
      <torusGeometry args={[b, 0.045, 6, tubularSegments]} />
    </mesh>
  );
}

/** One bowl tier: stepped seat rings + outer fascia (estimate massing). */
function BowlTier({
  innerR,
  outerR,
  deckY,
  fasciaH,
  steps = 3,
  deck,
  fascia,
  segments,
  castShadow,
  receiveShadow,
}: {
  innerR: number;
  outerR: number;
  deckY: number;
  fasciaH: number;
  steps?: number;
  deck: MeshStandardMaterial;
  fascia: MeshStandardMaterial;
  segments: number;
  castShadow: boolean;
  receiveShadow: boolean;
}) {
  const span = outerR - innerR;
  const stepDepth = span / steps;
  const stepRise = 0.42;

  return (
    <group>
      {Array.from({ length: steps }, (_, index) => {
        const r0 = innerR + index * stepDepth;
        const r1 = r0 + stepDepth;
        const y = deckY + index * stepRise;
        return (
          <group key={index}>
            <mesh
              rotation={[-Math.PI / 2, 0, 0]}
              position={[0, y, 0]}
              scale={[1, 1, BOWL_Z_SCALE]}
              receiveShadow={receiveShadow}
              material={deck}
            >
              <ringGeometry args={[r0, r1, segments]} />
            </mesh>
            <mesh
              position={[0, y + stepRise / 2, 0]}
              scale={[1, 1, BOWL_Z_SCALE]}
              material={fascia}
            >
              <cylinderGeometry args={[r0, r0, stepRise, segments, 1, true]} />
            </mesh>
          </group>
        );
      })}
      <mesh
        position={[0, deckY + fasciaH / 2, 0]}
        scale={[1, 1, BOWL_Z_SCALE]}
        castShadow={castShadow}
        material={fascia}
      >
        <cylinderGeometry args={[outerR, outerR, fasciaH, segments, 1, true]} />
      </mesh>
    </group>
  );
}

function EndScoreboard({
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
        <boxGeometry args={[6.2, 1.9, 0.45]} />
      </mesh>
      <mesh position={[0, 0.05, 0.24]} material={screen}>
        <boxGeometry args={[5.4, 1.25, 0.06]} />
      </mesh>
      <mesh position={[-1.6, -1.55, 0]} material={pole}>
        <boxGeometry args={[0.12, 1.7, 0.12]} />
      </mesh>
      <mesh position={[1.6, -1.55, 0]} material={pole}>
        <boxGeometry args={[0.12, 1.7, 0.12]} />
      </mesh>
    </group>
  );
}

/** Center-hung jumbotron stub — four screens, no licensed artwork. */
function Jumbotron({
  frame,
  screen,
  castShadow,
}: {
  frame: MeshStandardMaterial;
  screen: MeshStandardMaterial;
  castShadow: boolean;
}) {
  const faces: Array<{ pos: [number, number, number]; rot: [number, number, number] }> = [
    { pos: [0, 0, 2.05], rot: [0, 0, 0] },
    { pos: [0, 0, -2.05], rot: [0, Math.PI, 0] },
    { pos: [2.05, 0, 0], rot: [0, Math.PI / 2, 0] },
    { pos: [-2.05, 0, 0], rot: [0, -Math.PI / 2, 0] },
  ];
  return (
    <group position={[0, 15.2, 0]}>
      <mesh castShadow={castShadow} material={frame}>
        <boxGeometry args={[3.9, 3.2, 3.9]} />
      </mesh>
      {faces.map((face, index) => (
        <mesh key={index} position={face.pos} rotation={face.rot} material={screen}>
          <boxGeometry args={[3.2, 2.4, 0.08]} />
        </mesh>
      ))}
      <mesh position={[0, 2.4, 0]} material={frame}>
        <boxGeometry args={[0.35, 2.2, 0.35]} />
      </mesh>
      <mesh position={[0, 3.6, 0]} material={frame}>
        <boxGeometry args={[8, 0.18, 0.18]} />
      </mesh>
      <mesh position={[0, 3.6, 0]} rotation={[0, Math.PI / 2, 0]} material={frame}>
        <boxGeometry args={[8, 0.18, 0.18]} />
      </mesh>
    </group>
  );
}

function IceMarkings({
  iceW,
  iceD,
  mats,
  ringSegments,
}: {
  iceW: number;
  iceD: number;
  mats: SharedMats;
  ringSegments: number;
}) {
  const blueLineX = iceW * 0.22;
  const goalLineX = iceW / 2 - 2.2;
  const faceoffDots: Array<[number, number]> = [
    [0, 0],
    [iceW * 0.28, iceD * 0.28],
    [iceW * 0.28, -iceD * 0.28],
    [-iceW * 0.28, iceD * 0.28],
    [-iceW * 0.28, -iceD * 0.28],
  ];

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} material={mats.centerLine}>
        <planeGeometry args={[0.16, iceD * 0.94]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-blueLineX, 0.012, 0]} material={mats.blueLine}>
        <planeGeometry args={[0.14, iceD * 0.92]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[blueLineX, 0.012, 0]} material={mats.blueLine}>
        <planeGeometry args={[0.14, iceD * 0.92]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-goalLineX, 0.012, 0]} material={mats.goalLine}>
        <planeGeometry args={[0.1, iceD * 0.88]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[goalLineX, 0.012, 0]} material={mats.goalLine}>
        <planeGeometry args={[0.1, iceD * 0.88]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, 0]} material={mats.faceoff}>
        <ringGeometry args={[4.4, 4.55, ringSegments]} />
      </mesh>
      {faceoffDots.map(([x, z], index) => (
        <group key={index} position={[x, 0, z]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]} material={mats.faceoff}>
            <ringGeometry args={[1.35, 1.5, ringSegments]} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.016, 0]} material={mats.faceoff}>
            <circleGeometry args={[0.18, Math.max(10, ringSegments / 3)]} />
          </mesh>
        </group>
      ))}
      {([-1, 1] as const).map((side) => (
        <mesh
          key={side}
          rotation={[-Math.PI / 2, 0, side === 1 ? Math.PI / 2 : -Math.PI / 2]}
          position={[side * (iceW / 2 - 3.1), 0.013, 0]}
          material={mats.crease}
        >
          <circleGeometry args={[1.85, ringSegments, 0, Math.PI]} />
        </mesh>
      ))}
    </group>
  );
}

function RinkBoards({
  iceW,
  iceD,
  mats,
  castShadow,
  receiveShadow,
  cornerSegments,
}: {
  iceW: number;
  iceD: number;
  mats: SharedMats;
  castShadow: boolean;
  receiveShadow: boolean;
  cornerSegments: number;
}) {
  const boardH = 1.15;
  const kickH = 0.22;
  const glassH = 1.05;
  const thickness = 0.32;
  const halfL = iceW / 2;
  const halfW = iceD / 2;
  const cornerR = 1.4;

  return (
    <group>
      <BoardWall
        position={[0, boardH / 2, halfW + thickness / 2]}
        size={[iceW - cornerR * 2, boardH, thickness]}
        material={mats.board}
        castShadow={castShadow}
        receiveShadow={receiveShadow}
      />
      <BoardWall
        position={[0, boardH / 2, -halfW - thickness / 2]}
        size={[iceW - cornerR * 2, boardH, thickness]}
        material={mats.board}
        castShadow={castShadow}
        receiveShadow={receiveShadow}
      />
      <BoardWall
        position={[halfL + thickness / 2, boardH / 2, 0]}
        size={[thickness, boardH, iceD - cornerR * 2]}
        material={mats.board}
        castShadow={castShadow}
        receiveShadow={receiveShadow}
      />
      <BoardWall
        position={[-halfL - thickness / 2, boardH / 2, 0]}
        size={[thickness, boardH, iceD - cornerR * 2]}
        material={mats.board}
        castShadow={castShadow}
        receiveShadow={receiveShadow}
      />
      <BoardWall
        position={[0, kickH / 2, halfW + thickness / 2 + 0.01]}
        size={[iceW - cornerR * 2, kickH, 0.06]}
        material={mats.kickPlate}
        castShadow={false}
        receiveShadow={false}
      />
      <BoardWall
        position={[0, kickH / 2, -halfW - thickness / 2 - 0.01]}
        size={[iceW - cornerR * 2, kickH, 0.06]}
        material={mats.kickPlate}
        castShadow={false}
        receiveShadow={false}
      />
      <BoardWall
        position={[halfL + thickness / 2 + 0.01, kickH / 2, 0]}
        size={[0.06, kickH, iceD - cornerR * 2]}
        material={mats.kickPlate}
        castShadow={false}
        receiveShadow={false}
      />
      <BoardWall
        position={[-halfL - thickness / 2 - 0.01, kickH / 2, 0]}
        size={[0.06, kickH, iceD - cornerR * 2]}
        material={mats.kickPlate}
        castShadow={false}
        receiveShadow={false}
      />
      {(
        [
          [halfL - cornerR, halfW - cornerR, 0],
          [halfL - cornerR, -halfW + cornerR, Math.PI / 2],
          [-halfL + cornerR, -halfW + cornerR, Math.PI],
          [-halfL + cornerR, halfW - cornerR, -Math.PI / 2],
        ] as const
      ).map(([x, z, rot], index) => (
        <mesh
          key={index}
          position={[x, boardH / 2, z]}
          rotation={[0, rot, 0]}
          castShadow={castShadow}
          material={mats.boardShell}
        >
          <cylinderGeometry
            args={[
              cornerR + thickness / 2,
              cornerR + thickness / 2,
              boardH,
              cornerSegments,
              1,
              true,
              0,
              Math.PI / 2,
            ]}
          />
        </mesh>
      ))}
      <mesh position={[0, boardH + glassH / 2, halfW + 0.12]} material={mats.glass}>
        <boxGeometry args={[iceW - cornerR * 2, glassH, 0.05]} />
      </mesh>
      <mesh position={[0, boardH + glassH / 2, -halfW - 0.12]} material={mats.glass}>
        <boxGeometry args={[iceW - cornerR * 2, glassH, 0.05]} />
      </mesh>
      <mesh position={[halfL + 0.12, boardH + glassH / 2, 0]} material={mats.glass}>
        <boxGeometry args={[0.05, glassH, iceD - cornerR * 2]} />
      </mesh>
      <mesh position={[-halfL - 0.12, boardH + glassH / 2, 0]} material={mats.glass}>
        <boxGeometry args={[0.05, glassH, iceD - cornerR * 2]} />
      </mesh>
      {(
        [
          [halfL - 0.3, halfW - 0.3],
          [halfL - 0.3, -halfW + 0.3],
          [-halfL + 0.3, halfW - 0.3],
          [-halfL + 0.3, -halfW + 0.3],
        ] as const
      ).map(([x, z], index) => (
        <mesh key={index} position={[x, boardH + glassH / 2, z]} material={mats.glassPost}>
          <cylinderGeometry args={[0.05, 0.05, glassH, 6]} />
        </mesh>
      ))}
    </group>
  );
}

/** Decorative vomitory openings at A-D midpoints. */
function StandTunnels({ mats }: { mats: SharedMats }) {
  const openings: Array<{
    position: [number, number, number];
    rotation: [number, number, number];
  }> = [
    { position: [0, 1.1, -24.5], rotation: [0, 0, 0] },
    { position: [34, 1.1, 0], rotation: [0, Math.PI / 2, 0] },
    { position: [0, 1.1, 24.5], rotation: [0, 0, 0] },
    { position: [-34, 1.1, 0], rotation: [0, Math.PI / 2, 0] },
  ];
  return (
    <group>
      {openings.map((opening, index) => (
        <group key={index} position={opening.position} rotation={opening.rotation}>
          <mesh material={mats.tunnel}>
            <boxGeometry args={[3.2, 2.4, 4.5]} />
          </mesh>
          <mesh position={[0, 1.35, 0]} material={mats.fascia}>
            <boxGeometry args={[3.6, 0.25, 4.7]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Estimate massing for Minsk Arena bowl.
 * RESEARCH ice 60x26 m, stands A-D, three tiers — not surveyed CAD.
 */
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
  const cornerSegments = Math.max(6, Math.round(curveSegments / 10));

  return (
    <group name="estimate-arena-bowl">
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.01, 0]}
        receiveShadow={receiveShadow}
        material={mats.ice}
      >
        <planeGeometry args={[iceW, iceD]} />
      </mesh>
      <IceMarkings iceW={iceW} iceD={iceD} mats={mats} ringSegments={ringSegments} />
      <RinkBoards
        iceW={iceW}
        iceD={iceD}
        mats={mats}
        castShadow={castShadow}
        receiveShadow={receiveShadow}
        cornerSegments={cornerSegments}
      />
      {/* Concrete apron between boards and lower bowl */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.05, 0]}
        scale={[1, 1, BOWL_Z_SCALE]}
        receiveShadow={receiveShadow}
        material={mats.aisle}
      >
        <ringGeometry args={[14.2, 17.4, deckSegments]} />
      </mesh>
      <BowlTier
        innerR={17.5}
        outerR={27.5}
        deckY={0.2}
        fasciaH={2.55}
        steps={3}
        deck={mats.lowerDeck}
        fascia={mats.fascia}
        segments={deckSegments}
        castShadow={castShadow}
        receiveShadow={receiveShadow}
      />
      <BowlTier
        innerR={27.8}
        outerR={35.5}
        deckY={2.55}
        fasciaH={2.55}
        steps={3}
        deck={mats.midDeck}
        fascia={mats.fascia}
        segments={deckSegments}
        castShadow={castShadow}
        receiveShadow={receiveShadow}
      />
      <BowlTier
        innerR={35.8}
        outerR={43}
        deckY={4.9}
        fasciaH={2.65}
        steps={3}
        deck={mats.upperDeck}
        fascia={mats.fascia}
        segments={deckSegments}
        castShadow={castShadow}
        receiveShadow={receiveShadow}
      />
      {/* Outer arena shell — reads as a building mass from overview */}
      <mesh
        position={[0, 3.8, 0]}
        scale={[1, 1, BOWL_Z_SCALE]}
        castShadow={castShadow}
        material={mats.fascia}
      >
        <cylinderGeometry args={[44.2, 44.2, 8.2, deckSegments, 1, true]} />
      </mesh>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 8.0, 0]}
        scale={[1, 1, BOWL_Z_SCALE]}
        material={mats.upperDeck}
      >
        <ringGeometry args={[43, 45.5, deckSegments]} />
      </mesh>
      {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle) => (
        <mesh
          key={angle}
          rotation={[-Math.PI / 2, 0, angle]}
          position={[Math.cos(angle) * 30, 0.35, Math.sin(angle) * 21]}
          material={mats.aisle}
        >
          <planeGeometry args={[1.5, 11]} />
        </mesh>
      ))}
      {(
        [
          [0, 0.4, -22],
          [34, 0.4, 0],
          [0, 0.4, 22],
          [-34, 0.4, 0],
        ] as const
      ).map((position, index) => (
        <mesh key={index} position={position} rotation={[-Math.PI / 2, 0, 0]} material={mats.standMark}>
          <circleGeometry args={[1.15, Math.max(16, ringSegments / 2)]} />
        </mesh>
      ))}
      <StandTunnels mats={mats} />
      <RailingEllipse a={18.2} b={13.2} y={1.55} material={mats.railLight} tubularSegments={curveSegments} />
      <RailingEllipse a={28.2} b={20.4} y={3.9} material={mats.railMid} tubularSegments={curveSegments} />
      <RailingEllipse a={36.5} b={26.4} y={6.25} material={mats.railOuter} tubularSegments={curveSegments} />
      <EndScoreboard
        position={[0, 9.8, iceD / 2 + 4.2]}
        body={mats.scoreboardBody}
        screen={mats.scoreboardScreen}
        pole={mats.scoreboardPole}
        castShadow={castShadow}
      />
      <EndScoreboard
        position={[0, 9.8, -iceD / 2 - 4.2]}
        body={mats.scoreboardBody}
        screen={mats.scoreboardScreen}
        pole={mats.scoreboardPole}
        castShadow={castShadow}
      />
      <Jumbotron frame={mats.jumbotronFrame} screen={mats.jumbotronScreen} castShadow={castShadow} />
    </group>
  );
}
