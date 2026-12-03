/**
 * Shared arena material recipes — reuse these props / instances so the
 * estimate scene does not allocate a unique MeshStandardMaterial per mesh.
 * All values are estimate styling, not surveyed finishes.
 */

export const ARENA_MATERIAL = {
  ice: {
    color: "#e8f3fc",
    roughness: 0.18,
    metalness: 0.08,
    emissive: "#8eb8d8",
    emissiveIntensity: 0.04,
  },
  centerLine: { color: "#c8102e", roughness: 0.55, metalness: 0 },
  blueLine: { color: "#1a56b0", roughness: 0.55, metalness: 0 },
  goalLine: { color: "#c8102e", roughness: 0.55, metalness: 0 },
  faceoff: { color: "#b0102a", roughness: 0.5, metalness: 0 },
  crease: {
    color: "#6fa8e8",
    roughness: 0.35,
    metalness: 0.05,
    transparent: true,
    opacity: 0.55,
  },
  board: { color: "#f4f7fb", roughness: 0.48, metalness: 0.06 },
  kickPlate: { color: "#e8b923", roughness: 0.55, metalness: 0.08 },
  glass: {
    color: "#c5ddf2",
    roughness: 0.06,
    metalness: 0.18,
    transparent: true,
    opacity: 0.18,
  },
  glassPost: { color: "#9aa8bd", roughness: 0.35, metalness: 0.45 },
  lowerDeck: { color: "#0c274f", roughness: 0.86, metalness: 0.02 },
  midDeck: { color: "#14345f", roughness: 0.88, metalness: 0.02 },
  upperDeck: { color: "#1a3d6c", roughness: 0.9, metalness: 0.02 },
  fascia: { color: "#081a36", roughness: 0.82, metalness: 0.04 },
  aisle: { color: "#050f20", roughness: 1, metalness: 0 },
  tunnel: { color: "#030912", roughness: 1, metalness: 0 },
  railLight: { color: "#b0becf", roughness: 0.32, metalness: 0.48 },
  railMid: { color: "#9aabbf", roughness: 0.34, metalness: 0.45 },
  railOuter: { color: "#8799af", roughness: 0.36, metalness: 0.42 },
  standMark: { color: "#c8102e", roughness: 0.55, metalness: 0.05 },
  scoreboardBody: { color: "#07111f", roughness: 0.65, metalness: 0.08 },
  scoreboardScreen: {
    color: "#102848",
    roughness: 0.28,
    metalness: 0.05,
    emissive: "#c8102e",
    emissiveIntensity: 0.22,
  },
  scoreboardPole: { color: "#1c2f4a", roughness: 0.75, metalness: 0.12 },
  jumbotronFrame: { color: "#050d18", roughness: 0.55, metalness: 0.15 },
  jumbotronScreen: {
    color: "#0d2240",
    roughness: 0.25,
    metalness: 0.05,
    emissive: "#1d6fd0",
    emissiveIntensity: 0.35,
  },
  seatPad: { color: "#e8eef7", roughness: 0.55, metalness: 0.08 },
  /** Dinamo-ish home navy */
  skaterHome: { color: "#0a2f6b", roughness: 0.55, metalness: 0.04 },
  /** Away / contrast red */
  skaterAway: { color: "#c8102e", roughness: 0.55, metalness: 0.04 },
  skaterTrim: { color: "#f2f5fa", roughness: 0.5, metalness: 0.05 },
  skaterPants: { color: "#081830", roughness: 0.7, metalness: 0 },
  skaterHelmet: { color: "#0a1a30", roughness: 0.35, metalness: 0.2 },
  skaterStick: { color: "#c4a574", roughness: 0.55, metalness: 0.05 },
  puck: { color: "#111827", roughness: 0.4, metalness: 0.25 },
} as const;

export type ArenaMaterialKey = keyof typeof ARENA_MATERIAL;
