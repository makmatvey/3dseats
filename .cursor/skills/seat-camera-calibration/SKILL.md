---
name: seat-camera-calibration
description: >-
  Seat eye-camera calibration notes for 3dseats overview and seat views.
  Use when editing camera presets, CameraController, seat eyePosition/lookAt,
  orbit clamps, or fly-to-seat transitions.
---

# Seat camera calibration

## Modes

1. **Overview** — damped orbit around ice (`OVERVIEW_CAMERA` in `src/lib/camera/presets.ts`).
2. **Fly-to seat** — lerp to `seat.eyePosition` / `seat.lookAt`; disable OrbitControls until arrival.
3. **Seat look** — orbit enabled with distance clamps near the seat for 360° look.
4. **Return to seat** — re-fly to the canonical eye pose.

## Contracts

- `CameraPose = { position, target }` — both world-space tuples.
- `seatViewCamera(seat)` returns eye pose from seat fields; keep generation and camera in sync.
- Panel selection must **not** auto-fly; 3D seat click does (store + `CameraController`).
- `ICE_LOOK_TARGET` is the default look point toward the ice pad.

## Calibration tips

- Eye height: slightly above seat mesh top; avoid clipping into the bowl or glass.
- `lookAt` should hit the ice / play volume, not the opposite bowl rim unless intentional.
- When regenerating placeholder seats, re-check a corner, center-longside, and upper-ring sample.
- Orbit min/max distance in seat mode should scale with `distanceBetween(eye, lookAt)`.
- Touch: keep `TOUCH` rotate/dolly mapping consistent; do not fight `touch-none` on the canvas wrapper.

## When changing seats

1. Update `eyePosition` + `lookAt` together.
2. Verify overview still frames the whole bowl.
3. Verify fly-to does not pass through solid geometry unacceptably (estimate mesh OK).
4. Note estimate status if poses are procedural guesses.
