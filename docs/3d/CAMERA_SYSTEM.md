# Camera system

Updated: 2026-12-03 (Europe/Minsk).

## Modes

| Mode | Entry | Settled behavior |
| --- | --- | --- |
| **Overview** | `goOverview()`, match change, clear+fly | Orbit around ice center; zoom clamped |
| **Seat** | `goSeatView()` / `returnToSeat()` / 3D seat click (`fly: true`) | Orbit for 360° look near the seat; panel pick does **not** auto-fly |
| **Flying** | Any mode change that sets `isTransitioning` | OrbitControls disabled; eased path + FOV blend |

Store: `src/lib/store/viewerStore.ts` (`cameraMode`, `cameraPose`, `isTransitioning`).

## Fly-to easing

Implemented in `src/components/scene/CameraController.tsx` using helpers from `src/lib/camera/easing.ts`:

1. Capture start position / look-at / FOV when a transition starts.
2. Advance `elapsed / duration` each frame.
3. Apply **ease-in-out cubic** to position, target, and FOV.
4. Durations: **~0.85 s** seat, **~1.15 s** overview (bowl readability).
5. Snap + re-enable OrbitControls when progress completes (or distance/FOV thresholds hit).

## FOV

| Mode | FOV |
| --- | --- |
| Overview | **42°** — flatter bowl framing |
| Seat | **56°** — slightly wider for natural “from seat” look |

Constants: `CAMERA_FOV` in `easing.ts`; poses may carry an optional `fov` override (`presets.ts`).

## 360° / return / overview UX

- After seat fly settles, OrbitControls stay on: drag / one-finger touch rotates (360 look).
- **Return to seat** re-flies to the canonical `seat.eyePosition` / `lookAt` (resets orbit wander).
- **Overview** flies back to `OVERVIEW_CAMERA` and restores overview FOV.
- Height clamps differ by mode (`CAMERA_LIMITS`) so seat look cannot leap to bird’s-eye by accident.

## Mobile orbit

`orbitTune(detectCoarsePointer())` in `ArenaCanvas`:

| | Desktop | Coarse / touch |
| --- | --- | --- |
| Rotate speed | 0.72 | 0.95 (seat ×1.08) |
| Zoom speed | 0.85 | 1.05 |
| Damping | 0.08 | 0.12 |
| Touches | 1 = rotate, 2 = dolly | same |

Pan stays **off** (prevents losing the ice).

## Files

| Path | Role |
| --- | --- |
| `src/lib/camera/easing.ts` | Ease, FOV, durations, orbit tune |
| `src/lib/camera/presets.ts` | Overview / seat poses |
| `src/components/scene/CameraController.tsx` | Flight + FOV blend |
| `src/components/scene/ArenaCanvas.tsx` | OrbitControls + mobile tune |
| `tests/camera-system.test.ts` | Pure helper coverage |

## Related

- Scene notes: [`../architecture/ARENA_3D.md`](../architecture/ARENA_3D.md)
- Seat eye poses: [`SEAT_COORDINATES.md`](./SEAT_COORDINATES.md)
