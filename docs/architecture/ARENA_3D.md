# Arena 3D notes (estimate)

Updated: 2026-12-03 (Europe/Minsk).

## Status

All arena meshes are **estimate placeholders**. Official Minsk Arena GLB / surveyed seat coordinates remain the target and are not in the repo.

## Scene composition

| Piece | Implementation |
| --- | --- |
| Ice + lines | Flat pad, center/blue lines, faceoff ring |
| Boards / glass | Opaque board walls + translucent glass stubs |
| Stands | Lower + upper ring decks, aisle marks |
| Railings | Torus rails on bowl edges |
| Scoreboards | Two end-board stubs (not branded artwork) |
| Seats | Instanced boxes from `generatePlaceholderSeats` |
| Play stub | Capsule skaters + puck loop (`HockeyPlayStub`) |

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
