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
| Ice + lines | 60×26 m pad, center/blue/goal lines, faceoff circles, creases |
| Boards / glass | Kick plates, rounded corners, 4-side glass + posts |
| Stands | Three-tier stepped bowl (3 seat rings/tier + fascia + apron), A–D markers, aisle marks, vomitory stubs |
| Railings | Ellipse rails on bowl edges |
| Scoreboards / cube | End boards + center jumbotron (4 screens, no licensed art) |
| Lighting | Ambient + key directional + house spots (medium/high) |
| Seats | Denser estimate sample (~432, A1–D3 blocks), ≤480 budget; not full 15,086 |
| Play stub | Looping estimate vignette: readable silhouettes (jersey/helmet/stick), puck, dual goalies + nets; quality-scaled; `prefers-reduced-motion` freezes loop; estimate mode only |

Entry: `src/components/scene/ArenaCanvas.tsx`.

## Camera

See [`../3d/CAMERA_SYSTEM.md`](../3d/CAMERA_SYSTEM.md). Summary:

1. **Overview** — damped orbit; FOV 42°; mobile-tuned speeds when coarse pointer.
2. **Fly-to seat / overview** — ease-in-out cubic path + FOV blend; OrbitControls off until arrival.
3. **Seat 360 look** — orbit enabled after settle (FOV 56°); return-to-seat resets pose.
4. Panel selection does **not** auto-fly; 3D click does (`selectSeat(..., { fly: true })`).

## Quality

`detectQuality()` in `src/lib/graphics/quality.ts` picks `low | medium | high` from deviceMemory / cores / DPR / save-data. Low disables shadows, HDR env, and reduces skater count.

## Related docs

- [`../3d/README.md`](../3d/README.md) — file map
- [`../data/README.md`](../data/README.md) — seat field meanings
