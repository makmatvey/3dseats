# Arena model pipeline

Updated: 2026-12-03 (Europe/Minsk).  
Ground truth for public facts: [`../research/RESEARCH.md`](../research/RESEARCH.md).

## Status

| Item | State |
| --- | --- |
| Official Minsk-Arena GLB/CAD | **Missing** — not in repo |
| Runtime geometry | **Estimate** placeholder until a licensed file is present |
| Ice size target | **60 × 26 m** (Dinamo hockey default since 2021/22 — Official) |
| Stands | **A–D** (Official / Verified); three tiers = Estimate |

The viewer probes `public/models/arena/` at runtime. If `minsk-arena.glb` (or the URL in `manifest.json` / `NEXT_PUBLIC_ARENA_MODEL_URL`) exists, it loads that mesh. Otherwise it keeps the labeled estimate.

## Folder conventions (`public/models/`)

```text
public/models/
  README.md                 ← human reminder (tracked)
  arena/
    .gitkeep
    manifest.example.json   ← copy to manifest.json when assets arrive
    minsk-arena.glb         ← OFFICIAL (gitignored binary; not shipped until licensed)
    seats.json              ← optional official seat coords (see SEAT_COORDINATES.md)
    source/                 ← optional CAD/FBX originals (local only, do not commit secrets)
```

Do **not** commit copyrighted club logos or unlicensed third-party meshes.

## Import steps (when the club / arena provides assets)

1. **License** — written commercial embed rights for hcdinamo.by / 3dseats.
2. **Normalize** — export GLB, Y-up, meters, ice center at origin, +X along ice length, +Z along width (document deviations in `manifest.json`).
3. **Optimize** — Draco mesh compression optional; keep under a mobile budget (prefer &lt;25 MB gzipped; LOD later).
4. **Place files**
   - `public/models/arena/minsk-arena.glb`
   - `public/models/arena/manifest.json` (from the example)
   - optional `public/models/arena/seats.json`
5. **Verify locally**
   - `npm run dev` → badge should read `OFFICIAL MODEL`
   - Overview camera frames the bowl; seats still come from mock/estimate until `seats.json` exists
6. **Force estimate** (debug): `NEXT_PUBLIC_FORCE_ESTIMATE_ARENA=true`

CAD/DWG/IFC are **source** formats — convert offline (Blender / CAD pipeline) to GLB before drop-in. Do not load DWG in the browser.

## Code hooks

| Module | Role |
| --- | --- |
| `src/lib/arena/paths.ts` | URL conventions + env overrides |
| `src/lib/arena/probeOfficialAssets.ts` | HEAD/GET probe → `official` \| `estimate` |
| `src/components/scene/ArenaGeometry.tsx` | Switch GLB vs placeholder |
| `src/components/scene/OfficialArenaModel.tsx` | `useGLTF` loader |
| `src/components/scene/ArenaPlaceholder.tsx` | Estimate massing (60×26, A–D) |

## Verified vs estimate (quick)

| Parameter | Product value | Confidence |
| --- | --- | --- |
| Capacity (hockey seated) | 15,086 | Verified (docs) — **not** fully instanced |
| Ice | 60×26 m | Official target; scene labeled Estimate until surveyed |
| Stands A–D | Filter / labels | Official names; azimuth mapping Estimate |
| Bowl radii / risers | Procedural stepped tiers (3 rings/tier) + fascia + apron | Estimate |
| Ice markings / creases | Procedural IIHF-ish layout | Estimate |
| Boards / glass / kick plate | Procedural | Estimate |
| Vomitory tunnels | Decorative stubs at A–D | Estimate |
| Jumbotron / end scoreboards | Stubs (no licensed art) | Estimate |
| Nested Ticketpro sectors | Not modeled | Missing |

## Performance notes

- Estimate seats are a **denser sample** (~432 across A1–D3 blocks, ≤480 budget), not 15,086 instances.
- Official GLB should avoid dense per-seat meshes; prefer bowl shell + instanced or data-driven seats.
- Adaptive quality still gates shadows / HDR / skater count (`src/lib/graphics/quality.ts`).
