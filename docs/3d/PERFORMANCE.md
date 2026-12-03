# 3D performance budgets

Updated: 2026-12-03 (Europe/Minsk).

Playable FPS on mid-range phones beats cinematic lighting. Seat **positions**,
**eye poses**, and pick accuracy stay fixed — only lighting / tessellation /
shadow casters scale with `detectQuality()`.

## Entry points

| Path | Role |
| --- | --- |
| `src/lib/graphics/quality.ts` | Tiers, budgets, Canvas gates |
| `src/lib/graphics/materials.ts` | Shared material recipes |
| `src/components/scene/ArenaCanvas.tsx` | Lights, DPR, env / contact shadows |
| `src/components/scene/SeatInstances.tsx` | Single `InstancedMesh` for all seats |
| `src/components/scene/ArenaPlaceholder.tsx` | Shared materials + curve segments |
| `src/components/scene/HockeyPlayStub.tsx` | Capped stub players, shared mats |

## Soft budgets (`PERFORMANCE_BUDGETS`)

| Budget | Value | Notes |
| --- | --- | --- |
| Instanced seats | ≤ 480 | Denser estimate map is ~432 (A–D × 3 blocks); keep one draw call |
| Shadow-casting directionals | 1 | No extra spot/point shadow lights |
| Shadow map | ≤ 1024 | Medium uses 512 |
| DPR high | ≤ 1.75 | Never unbounded `devicePixelRatio` |
| Stub players (high) | ≤ 8 | Decorative only |
| Target FPS | 30 mobile / 60 desktop | Guidance, not enforced in code |

## Quality tiers

| Tier | Shadows | ContactShadows | Environment | Hemisphere | Seat cast | Curve segs |
| --- | --- | --- | --- | --- | --- | --- |
| `low` | off | off | off | off | off | 24 |
| `medium` | on (512) | off | off | on | off | 48 |
| `high` | on (1024) | on | city HDR | on | on | 72 |

Detection: `deviceMemory`, `hardwareConcurrency`, DPR, `saveData`, coarse pointer
(`detectQuality()`).

## Rules of thumb

1. **Seats stay instanced** — never one React mesh per seat.
2. **Reuse materials** from `ARENA_MATERIAL`; dispose GPU materials on unmount.
3. **Gate expensive passes** — ContactShadows + Environment are high-only.
4. **Do not allocate** vectors/matrices inside `useFrame` without pooling.
5. **Do not change** seat world positions / `eyePosition` / `lookAt` for FPS wins.

## Checklist

- [ ] Seat count still a single `InstancedMesh`
- [ ] Quality tier still gates shadows / env / stubs
- [ ] Overview → seat fly-to still works
- [ ] `npm test` and `npm run build` green
