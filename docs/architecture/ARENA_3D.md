# Arena 3D notes (estimate)

Updated: 2026-12-03 (Europe/Minsk).

## Status

Default meshes are **estimate placeholders** aligned to RESEARCH (ice **60×26 m**, stands **A–D**).  
Runtime probes `public/models/arena/` and loads an official GLB when present (`ArenaGeometry`).  
Surveyed seat coordinates remain optional via `seats.json`. Pipeline: [`../3d/ARENA_MODEL.md`](../3d/ARENA_MODEL.md).

## Scene composition

| Piece | Implementation |
| --- | --- |
| Asset switch | `probeOfficialAssets` → official GLB **or** estimate |
| Ice + lines | 60×26 m pad, center/blue lines, faceoff ring |
| Boards / glass | Opaque board walls + translucent glass stubs |
| Stands | Three-tier elliptical decks, A–D markers, aisle marks |
| Railings | Ellipse rails on bowl edges |
| Scoreboards / cube | End stubs + media cube stub |
| Seats | Sparse instanced sample (~432), not full 15,086 |
| Play stub | Looping estimate vignette: skaters, puck rushes, dual goalies + nets (`HockeyPlayStub`); quality-scaled; estimate mode only |

Entry: `src/components/scene/ArenaCanvas.tsx`.

## Camera

Implemented in `CameraController` + `src/lib/camera/presets.ts`, driven by `viewerStore`:

1. **Overview** — damped orbit around ice center (mouse + touch).
2. **Fly-to seat** — exponential lerp to `seat.eyePosition` / `seat.lookAt`; OrbitControls disabled until arrival.
3. **Seat look** — after arrival, orbit remains enabled with distance clamps near the seat for 360 look.
4. **Return to seat** — re-flies to the canonical eye pose.
5. Panel selection does **not** auto-fly; 3D click does (`selectSeat(..., { fly: true })`).

## Quality

`detectQuality()` in `src/lib/graphics/quality.ts` picks `low | medium | high` from deviceMemory / cores / DPR / save-data. Low disables shadows, HDR env, and reduces skater count.

## Related docs

- [`../3d/README.md`](../3d/README.md) — file map
- [`../data/README.md`](../data/README.md) — seat field meanings
