"use client";

/**
 * Estimate-only arena massing for Minsk Arena until an official GLB exists.
 * Dimensions are approximate and must not be treated as surveyed.
 */
export function ArenaPlaceholder() {
  return (
    <group>
      {/* Ice pad — approx IIHF rink footprint */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <planeGeometry args={[30, 15]} />
        <meshStandardMaterial color="#dce9f5" roughness={0.35} metalness={0.05} />
      </mesh>

      {/* Boards */}
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[30.6, 1.1, 15.6]} />
        <meshStandardMaterial color="#f5f7fb" transparent opacity={0.18} />
      </mesh>

      {/* Lower bowl ring (estimate) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.2, 0]}>
        <ringGeometry args={[13.5, 19.5, 64]} />
        <meshStandardMaterial color="#0b2248" roughness={0.85} />
      </mesh>

      {/* Upper deck ring (estimate) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 2.4, 0]}>
        <ringGeometry args={[18.5, 23, 64]} />
        <meshStandardMaterial color="#132f5c" roughness={0.9} />
      </mesh>

      {/* Center ice mark — geometric, not a club logo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[1.6, 48]} />
        <meshStandardMaterial color="#b0102a" roughness={0.55} />
      </mesh>
    </group>
  );
}
