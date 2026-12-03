---
name: arena-3d
description: >-
  Arena 3D reconstruction and estimate placeholders for Minsk Arena in 3dseats.
  Use when editing ArenaPlaceholder, seat generation, GLB loading, arena
  geometry, or labeling estimate vs official assets.
---

# Arena 3D (estimates)

## Hard constraints

- Official Minsk Arena model / surveyed seat map is the **target**, not in-repo yet.
- Until official assets land, every procedural mesh is an **estimate placeholder**.
- Label estimates in UI copy, docs, and comments — never present placeholders as surveyed truth.
- Prefer swapping the mesh pipeline over rewriting seat/camera contracts when the official GLB arrives.

## Scene map (current)

| Piece | Source |
| --- | --- |
| Ice, boards, glass, stands, rails, scoreboard stubs | `ArenaPlaceholder` |
| Seats | `generatePlaceholderSeats` → `SeatInstances` (instanced) |
| Play stub | `HockeyPlayStub` |
| Notes | `docs/architecture/ARENA_3D.md` |

## Reconstruction workflow

1. Keep world units consistent with seat `position` / `eyePosition` / `lookAt`.
2. Ice center ≈ origin; vertical axis is up.
3. When adding geometry, mark it estimate in the nearest user-visible string or doc note.
4. Do not hardcode fake “official” section IDs from Ticketpro — use placeholder sector labels.
5. When an official GLB lands: load via a dedicated loader, keep the ticketing port and seat id contract stable, remap coordinates once.

## Do not

- Invent surveyed coordinates or claim millimeter accuracy.
- Brand scoreboards with unlicensed artwork.
- Block product work waiting for the GLB — ship labeled estimates.
