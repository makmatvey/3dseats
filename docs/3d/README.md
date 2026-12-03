# 3D documentation

Updated: 2026-12-03 (Europe/Minsk).

All default geometry is an **estimate** until a licensed Minsk Arena model lands. Performance budgets: [`PERFORMANCE.md`](./PERFORMANCE.md).

| Doc | Purpose |
| --- | --- |
| [`ARENA_MODEL.md`](./ARENA_MODEL.md) | Official GLB/CAD import pipeline + `public/models/` conventions |
| [`SEAT_COORDINATES.md`](./SEAT_COORDINATES.md) | Estimate vs official seat JSON; schema |
| [`PERFORMANCE.md`](./PERFORMANCE.md) | Quality tiers / budgets |
| [`CAMERA_SYSTEM.md`](./CAMERA_SYSTEM.md) | Fly-to easing, FOV, 360 look, mobile orbit |
| [`../architecture/ARENA_3D.md`](../architecture/ARENA_3D.md) | Runtime scene composition |
| [`../research/RESEARCH.md`](../research/RESEARCH.md) | Public facts (capacity, ice 60x26, stands A-D) |

## Entry points

| File | Role |
| --- | --- |
| `src/components/scene/ArenaCanvas.tsx` | Canvas, quality, asset probe badge |
| `src/components/scene/ArenaGeometry.tsx` | Official GLB **or** estimate switch |
| `src/components/scene/OfficialArenaModel.tsx` | `useGLTF` loader |
| `src/components/scene/ArenaPlaceholder.tsx` | Estimate ice/boards/stands (60x26, A-D) |
| `src/components/scene/SeatInstances.tsx` | Instanced seats + pick |
| `src/components/scene/CameraController.tsx` | Overview / fly-to / seat look |
| `src/components/scene/HockeyPlayStub.tsx` | Estimate hockey loop (skaters, puck, goalies) |
| `src/lib/arena/hockeyLoop.ts` | Pure loop poses (testable, quality-scaled cast) |
| `src/lib/arena/*` | Constants, paths, probe |
| `src/lib/camera/presets.ts` | Overview and seat-view poses |
| `src/lib/camera/easing.ts` | Ease curves, FOV, orbit tune |
| `docs/3d/CAMERA_SYSTEM.md` | Camera UX reference |
| `src/lib/graphics/quality.ts` | `low` / `medium` / `high` heuristics + budgets |
| `src/lib/graphics/materials.ts` | Shared arena material recipes |
| `src/lib/seats/generatePlaceholderSeats.ts` | Sparse A-D estimate sample |
| `src/lib/seats/resolveSeatMap.ts` | Official JSON to seats fallback |

## Constraints

- Prefer playable FPS on mid-range phones over cinematic fidelity.
- Do not ship copyrighted club logos or unlicensed official meshes.
- Panel seat picks must not force a camera fly; 3D picks may.
