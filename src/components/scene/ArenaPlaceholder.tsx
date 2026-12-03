"use client";

function BoardWall({
  position,
  size,
}: {
  position: [number, number, number];
  size: [number, number, number];
}) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color="#f2f5fa" roughness={0.55} metalness={0.05} />
    </mesh>
  );
}

function RailingArc({
  radius,
  y,
  color,
}: {
  radius: number;
  y: number;
  color: string;
}) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]}>
      <torusGeometry args={[radius, 0.04, 6, 72]} />
      <meshStandardMaterial color={color} roughness={0.4} metalness={0.35} />
    </mesh>
  );
}

function ScoreboardStub({
  position,
}: {
  position: [number, number, number];
}) {
  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[4.2, 1.4, 0.35]} />
        <meshStandardMaterial color="#0a1528" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0, 0.2]}>
        <boxGeometry args={[3.6, 0.9, 0.05]} />
        <meshStandardMaterial
          color="#1a3a6e"
          emissive="#c8102e"
          emissiveIntensity={0.15}
          roughness={0.35}
        />
      </mesh>
      <mesh position={[0, -1.2, 0]}>
        <boxGeometry args={[0.12, 1.6, 0.12]} />
        <meshStandardMaterial color="#243554" roughness={0.8} />
      </mesh>
    </group>
  );
}

/**
 * Estimate-only arena massing for Minsk Arena until an official GLB exists.
 * Dimensions are approximate and must not be treated as surveyed.
 */
export function ArenaPlaceholder() {
  const iceW = 30;
  const iceD = 15;

  return (
    <group>
      {/* Ice pad — approx IIHF rink footprint */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.01, 0]}
        receiveShadow
      >
        <planeGeometry args={[iceW, iceD]} />
        <meshStandardMaterial
          color="#dce9f5"
          roughness={0.28}
          metalness={0.04}
        />
      </mesh>

      {/* Center line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <planeGeometry args={[0.12, iceD * 0.92]} />
        <meshStandardMaterial color="#c8102e" roughness={0.6} />
      </mesh>

      {/* Blue lines (estimate) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-7.2, 0.02, 0]}>
        <planeGeometry args={[0.1, iceD * 0.9]} />
        <meshStandardMaterial color="#1d4f9c" roughness={0.6} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[7.2, 0.02, 0]}>
        <planeGeometry args={[0.1, iceD * 0.9]} />
        <meshStandardMaterial color="#1d4f9c" roughness={0.6} />
      </mesh>

      {/* Faceoff circle — geometric, not a club logo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
        <ringGeometry args={[1.45, 1.6, 48]} />
        <meshStandardMaterial color="#b0102a" roughness={0.55} />
      </mesh>

      {/* Boards */}
      <BoardWall position={[0, 0.6, iceD / 2 + 0.15]} size={[iceW + 0.6, 1.2, 0.3]} />
      <BoardWall position={[0, 0.6, -iceD / 2 - 0.15]} size={[iceW + 0.6, 1.2, 0.3]} />
      <BoardWall position={[iceW / 2 + 0.15, 0.6, 0]} size={[0.3, 1.2, iceD + 0.6]} />
      <BoardWall position={[-iceW / 2 - 0.15, 0.6, 0]} size={[0.3, 1.2, iceD + 0.6]} />

      {/* Glass stubs */}
      <mesh position={[0, 1.55, iceD / 2 + 0.12]}>
        <boxGeometry args={[iceW + 0.4, 0.7, 0.06]} />
        <meshStandardMaterial
          color="#b8d4ef"
          transparent
          opacity={0.22}
          roughness={0.1}
          metalness={0.2}
        />
      </mesh>
      <mesh position={[0, 1.55, -iceD / 2 - 0.12]}>
        <boxGeometry args={[iceW + 0.4, 0.7, 0.06]} />
        <meshStandardMaterial
          color="#b8d4ef"
          transparent
          opacity={0.22}
          roughness={0.1}
          metalness={0.2}
        />
      </mesh>

      {/* Lower bowl deck */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.15, 0]} receiveShadow>
        <ringGeometry args={[13.4, 20.2, 72]} />
        <meshStandardMaterial color="#0b2248" roughness={0.88} />
      </mesh>

      {/* Upper deck */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 2.55, 0]} receiveShadow>
        <ringGeometry args={[19.4, 23.4, 72]} />
        <meshStandardMaterial color="#132f5c" roughness={0.9} />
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
        >
          <planeGeometry args={[1.1, 6.2]} />
          <meshStandardMaterial color="#071428" roughness={1} />
        </mesh>
      ))}

      <RailingArc radius={13.55} y={1.25} color="#9aa8bd" />
      <RailingArc radius={20.15} y={2.7} color="#8e9bb0" />
      <RailingArc radius={23.25} y={3.35} color="#7f8ea5" />

      <ScoreboardStub position={[0, 6.2, 9.2]} />
      <ScoreboardStub position={[0, 6.2, -9.2]} />
    </group>
  );
}
