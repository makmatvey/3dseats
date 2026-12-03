/**
 * Shared arena material recipes — reuse these props / instances so the
 * estimate scene does not allocate a unique MeshStandardMaterial per mesh.
 */

export const ARENA_MATERIAL = {
  ice: { color: "#dce9f5", roughness: 0.28, metalness: 0.04 },
  centerLine: { color: "#c8102e", roughness: 0.6, metalness: 0 },
  blueLine: { color: "#1d4f9c", roughness: 0.6, metalness: 0 },
  faceoff: { color: "#b0102a", roughness: 0.55, metalness: 0 },
  board: { color: "#f2f5fa", roughness: 0.55, metalness: 0.05 },
  glass: {
    color: "#b8d4ef",
    roughness: 0.1,
    metalness: 0.2,
    transparent: true,
    opacity: 0.22,
  },
  lowerDeck: { color: "#0b2248", roughness: 0.88, metalness: 0 },
  upperDeck: { color: "#132f5c", roughness: 0.9, metalness: 0 },
  aisle: { color: "#071428", roughness: 1, metalness: 0 },
  railLight: { color: "#9aa8bd", roughness: 0.4, metalness: 0.35 },
  railMid: { color: "#8e9bb0", roughness: 0.4, metalness: 0.35 },
  railOuter: { color: "#7f8ea5", roughness: 0.4, metalness: 0.35 },
  scoreboardBody: { color: "#0a1528", roughness: 0.7, metalness: 0 },
  scoreboardScreen: {
    color: "#1a3a6e",
    roughness: 0.35,
    metalness: 0,
    emissive: "#c8102e",
    emissiveIntensity: 0.15,
  },
  scoreboardPole: { color: "#243554", roughness: 0.8, metalness: 0 },
  seatPad: { color: "#e8eef7", roughness: 0.55, metalness: 0.08 },
  skaterHome: { color: "#0b2a5c", roughness: 0.65, metalness: 0 },
  skaterAway: { color: "#c8102e", roughness: 0.65, metalness: 0 },
  puck: { color: "#111827", roughness: 0.45, metalness: 0.2 },
} as const;

export type ArenaMaterialKey = keyof typeof ARENA_MATERIAL;
