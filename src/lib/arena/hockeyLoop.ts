import { ICE_LENGTH_M, ICE_WIDTH_M } from "./constants";

export type LoopVec3 = [number, number, number];

export type SkaterRole = "forward" | "defense";

export type SkaterSpec = {
  phase: number;
  lane: number;
  home: boolean;
  speed: number;
  role: SkaterRole;
};

/** Keep decorative motion inside the estimate ice pad with a board margin. */
export const PLAY_MARGIN_M = 1.6;

export function icePlayBounds(
  length = ICE_LENGTH_M,
  width = ICE_WIDTH_M,
): { halfL: number; halfW: number } {
  return {
    halfL: length / 2 - PLAY_MARGIN_M,
    halfW: width / 2 - PLAY_MARGIN_M,
  };
}

/**
 * Build a sparse skater cast. `playerCount` comes from qualitySettings().
 * Always leaves room for two goalies rendered separately.
 */
export function buildSkaterSpecs(playerCount: number): SkaterSpec[] {
  const count = Math.max(2, Math.min(playerCount, 10));
  return Array.from({ length: count }, (_, index) => ({
    phase: (index / count) * Math.PI * 2,
    lane: index % 2 === 0 ? 1 : -1,
    home: index < count / 2,
    speed: 0.48 + (index % 3) * 0.07,
    role: index % 3 === 0 ? "defense" : "forward",
  }));
}

/** Elliptical skate path; defense hugs a tighter radius. */
export function skaterPose(
  t: number,
  skater: SkaterSpec,
  length = ICE_LENGTH_M,
  width = ICE_WIDTH_M,
): { position: LoopVec3; yaw: number } {
  const { halfL, halfW } = icePlayBounds(length, width);
  const radiusScale = skater.role === "defense" ? 0.62 : 0.92;
  const rx = halfL * radiusScale;
  const rz = (halfW * 0.72 + skater.lane * 1.15) * radiusScale;
  const angle = t * skater.speed + skater.phase;
  const x = Math.cos(angle) * rx;
  const z = Math.sin(angle) * rz;
  // Face along the tangent of the ellipse.
  const tx = -Math.sin(angle) * rx;
  const tz = Math.cos(angle) * rz;
  const yaw = Math.atan2(tx, tz);
  // Root sits on ice; silhouette meshes carry body height.
  return { position: [x, 0, z], yaw };
}

/**
 * Seamless puck loop: circulate, then a soft “rush” toward alternating nets.
 * Period ~8s; no collisions / physics.
 */
export function puckPose(
  t: number,
  length = ICE_LENGTH_M,
  width = ICE_WIDTH_M,
): LoopVec3 {
  const { halfL, halfW } = icePlayBounds(length, width);
  const cycle = 8;
  const u = ((t % cycle) + cycle) % cycle;
  const rush = u > 5.2 && u < 6.6;
  const side = Math.floor(t / cycle) % 2 === 0 ? 1 : -1;

  if (rush) {
    const p = (u - 5.2) / 1.4;
    const ease = p * p * (3 - 2 * p);
    const x = (halfL * 0.35) * (1 - ease) + side * halfL * 0.92 * ease;
    const z = Math.sin(t * 2.2) * halfW * 0.18 * (1 - ease);
    return [x, 0.12, z];
  }

  const angle = t * 1.05;
  return [
    Math.cos(angle) * halfL * 0.55,
    0.12,
    Math.sin(angle * 1.35) * halfW * 0.55,
  ];
}

/** Goalie slides laterally in the crease, facing center ice. */
export function goaliePose(
  t: number,
  side: 1 | -1,
  length = ICE_LENGTH_M,
  width = ICE_WIDTH_M,
): { position: LoopVec3; yaw: number } {
  const { halfL, halfW } = icePlayBounds(length, width);
  const slide = Math.sin(t * 1.35 + (side === 1 ? 0 : 1.1)) * halfW * 0.28;
  return {
    position: [side * (halfL - 0.35), 0, slide],
    yaw: side === 1 ? -Math.PI / 2 : Math.PI / 2,
  };
}

export function netAnchor(
  side: 1 | -1,
  length = ICE_LENGTH_M,
): LoopVec3 {
  const { halfL } = icePlayBounds(length);
  return [side * halfL, 0, 0];
}
