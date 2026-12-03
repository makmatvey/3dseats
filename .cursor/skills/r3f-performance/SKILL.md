---
name: r3f-performance
description: >-
  React Three Fiber performance practices for the 3dseats arena canvas.
  Use when editing ArenaCanvas, SeatInstances, lights, shadows, DPR, quality
  tiers, or diagnosing low FPS / mobile WebGL issues.
---

# R3F performance (3dseats)

## Quality gate

- Use `detectQuality()` / `qualitySettings()` in `src/lib/graphics/quality.ts`.
- Levels: `low | medium | high` from deviceMemory, cores, DPR, save-data, coarse pointer.
- Wire Canvas props from `quality`: `dpr`, shadows, antialias, env, playerCount, shadowMapSize.

## Prefer

- **InstancedMesh** for seats (`SeatInstances`) — never one mesh per seat.
- Cap DPR (`[1, 1]` low → `[1, 1.75]` high); do not use unbounded `window.devicePixelRatio`.
- Disable HDR `Environment` and heavy shadows on low tier.
- Keep `frameloop` demand-friendly when the camera is idle if you add that later; avoid per-frame React state.
- Read Zustand with selectors; do not subscribe the whole canvas tree to unrelated UI state.
- Reuse geometries/materials; dispose on unmount when creating GPU resources manually.

## Avoid

- Per-seat React components or layout thrashing inside `useFrame`.
- Allocating new vectors/matrices every frame without pooling.
- High-res shadow maps on mobile; contact shadows + full env on low devices.
- Loading large textures without compression / size budgets.

## Checklist before merging scene changes

1. Seat count still instanced.
2. Quality tier still gates the expensive paths.
3. Touch orbit remains usable (no UI stealing the canvas — see UI-vs-3D rule).
4. Smoke the overview → seat fly-to path on a throttled CPU profile if possible.
