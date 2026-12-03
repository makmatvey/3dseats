# 3D scene (stub)

Updated: 2026-12-03 (Europe/Minsk).

All geometry is an **estimate** until an official Minsk Arena model lands. Deeper notes: [`../architecture/ARENA_3D.md`](../architecture/ARENA_3D.md). Performance budgets: [`PERFORMANCE.md`](./PERFORMANCE.md).

## Entry points

| File | Role |
| --- | --- |
| `src/components/scene/ArenaCanvas.tsx` | R3F canvas shell, lights, quality wiring |
| `src/components/scene/ArenaPlaceholder.tsx` | Ice, boards, stands, scoreboard stubs |
| `src/components/scene/SeatInstances.tsx` | Instanced seats + pick |
| `src/components/scene/CameraController.tsx` | Overview / fly-to / seat look |
| `src/components/scene/HockeyPlayStub.tsx` | Decorative skaters + puck |
| `src/lib/camera/presets.ts` | Overview and seat-view poses |
| `src/lib/graphics/quality.ts` | `low` / `medium` / `high` heuristics + budgets |
| `src/lib/graphics/materials.ts` | Shared arena material recipes |
| `src/lib/seats/generatePlaceholderSeats.ts` | Procedural seat positions / eye poses |

## Constraints

- Prefer playable FPS on mid-range phones over cinematic fidelity.
- Do not ship copyrighted club logos or unofficial “official” arena meshes.
- Panel seat picks must not force a camera fly; 3D picks may.
