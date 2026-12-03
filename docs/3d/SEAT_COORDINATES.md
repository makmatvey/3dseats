# Seat coordinates

Updated: 2026-12-03 (Europe/Minsk).  
Companion to [`ARENA_MODEL.md`](./ARENA_MODEL.md). Research: [`../research/RESEARCH.md`](../research/RESEARCH.md).

## Goals

1. Keep interactive selection working **before** official CAD arrives.
2. Accept a drop-in `seats.json` that matches Ticketpro stand/sector/row/seat IDs when the club provides them.
3. Never claim procedural IDs are official Ticketpro inventory.

## Current estimate map

| Property | Value | Notes |
| --- | --- | --- |
| Generator | `src/lib/seats/generatePlaceholderSeats.ts` | Procedural |
| Sample size | ~432 seats | ≤480 instanced budget (`PERFORMANCE.md`); capacity 15,086 documented only |
| Layout | 4 stands × 3 estimate blocks × 3 tiers × 3 rows × 4 seats | Denser Wave-5 sample; still not full inventory |
| Ice reference | 60 × 26 m | Elliptical bowl around Official ice size |
| Stands | A, B, C, D | Official letters; which compass side is which = **Estimate** |
| `section` field | Estimate blocks `A1`–`D3` | Filter keys only — **not** Ticketpro sector letters (A–M / A–N remain Unverified) |
| `stand` field | A–D | Always the Official stand letter for pricing / DEMO rules |
| Tiers | 1–3 | Secondary “three-tier” description → Estimate |
| Units | meters, Y-up | Same as arena GLB convention |

Resolver: `src/lib/seats/resolveSeatMap.ts`  
→ prefers `public/models/arena/seats.json` when present, else the estimate generator.

Mock Ticketpro still wraps the estimate sample with DEMO availability/pricing (`src/lib/ticketing/mockTicketpro.ts`).

## Official `seats.json` schema

Place at `public/models/arena/seats.json` (or path in `manifest.json` / `NEXT_PUBLIC_ARENA_SEATS_URL`).

```json
{
  "schemaVersion": 1,
  "label": "Minsk Arena hockey — club provided",
  "coordinateSpace": "meters-y-up-ice-center",
  "icePreset": "canadian",
  "seats": [
    {
      "id": "A-12-7",
      "stand": "A",
      "section": "A-F",
      "row": "12",
      "number": 7,
      "tier": 1,
      "position": [12.4, 3.1, -18.2],
      "eyePosition": [12.5, 4.3, -18.0],
      "lookAt": [0, 0.4, 0],
      "facingAngle": 1.57,
      "priceByn": 0,
      "status": "available"
    }
  ]
}
```

### Field rules

| Field | Required | Notes |
| --- | --- | --- |
| `id` | yes | Stable string; prefer Ticketpro seat key when known |
| `stand` | yes | `A`–`D` |
| `section` | no | Nested sector code; falls back to `stand` in UI filters |
| `row`, `number` | yes | As sold to fans |
| `position` | yes | Seat pad center `[x,y,z]` meters |
| `eyePosition` | yes | Camera fly-to |
| `lookAt` | no | Defaults to ice center |
| `facingAngle` | no | Radians; used for instance orientation |
| `tier` | no | 1–3 |
| `status` / `priceByn` | no | Prefer live adapter over baking inventory |

## Import checklist (club data)

1. Export seat table from arena CAD / Ticketpro partner feed (not scraped).
2. Transform into the JSON schema above; validate stand ∈ {A,B,C,D}.
3. Spot-check ≥4 seats (one per stand) against the hall plan visually.
4. Drop `seats.json` next to the GLB; reload — badge may still say OFFICIAL MODEL while seats source is `official-json`.
5. Keep estimate generator for CI/dev when the JSON is absent.

## What we do **not** do

- Invent nested sector letters as Official.
- Instance all 15,086 seats without LOD / culling.
- Scrape Ticketpro widget coordinates.
