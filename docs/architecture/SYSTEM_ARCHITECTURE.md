# System architecture (brief)

Updated: 2026-12-03 (Europe/Minsk).

## Goal

Production-oriented 3D seat viewing for HC Dinamo Minsk, embeddable on the club site later. Ticketing stays behind a replaceable port until Ticketpro access exists.

## Runtime shape

```
Browser
  └─ Next.js App Router ([locale] = ru | be | en)
       ├─ UI shell (match select, seat panel, locale)
       ├─ Zustand viewer store
       ├─ R3F Canvas (client-only)
       │    ├─ Estimate arena placeholder
       │    ├─ Instanced seats (+ section/row filters)
       │    ├─ Camera controller (overview / fly-to / seat look)
       │    ├─ Hockey play stub (decorative)
       │    └─ Quality heuristics
       └─ TicketingPort → mockTicketproAdapter (only)
```

## Modules (match the repo)

| Path | Responsibility |
| --- | --- |
| `src/app`, `src/middleware.ts` | App Router, next-intl middleware |
| `src/components/ui` | Product chrome: shell, match select, seat panel, locale |
| `src/components/scene` | WebGL canvas, estimate arena, seats, camera, play stub |
| `src/lib/seats` | Seat types + procedural estimate generator |
| `src/lib/camera` | Overview / seat-view poses |
| `src/lib/graphics` | Adaptive quality (`low` / `medium` / `high`) |
| `src/lib/matches` | Match summary types + mock fixtures |
| `src/lib/ticketing` | Port interface + mock adapter factory |
| `src/lib/store` | Client selection / camera state (Zustand) |
| `src/i18n` | next-intl routing + RU/BE/EN messages |
| `tests/` | Vitest smoke (mock + selection) |

## Ticketing boundary

`TicketingPort` (`src/lib/ticketing/port.ts`) exposes:

- `listMatches()`
- `getSeatMap(matchId)`
- `getAvailability(matchId, seatIds)`

There is **no** purchase / hold method on purpose. `getTicketingAdapter()` accepts only `NEXT_PUBLIC_TICKETING_MODE=mock` and throws for any other mode.

Detailed adapter notes belong under `docs/integrations/` (ticketing stream).

## Arena geometry

Official surveyed / club-provided model is the target. Current meshes are labeled estimates. Seat world positions are procedural around a rink-sized pad (`generatePlaceholderSeats`) and must be replaced with real coordinates. See `architecture/ARENA_3D.md` and `docs/3d/`.

## i18n & embed

Default locale `ru`, also `be` and `en`, always-prefixed via middleware. Future embed can mount the same viewer route or a dedicated embed layout without changing the ticketing port. Embed packaging is **not** implemented yet.

## Testing & quality gates

- Unit / logic: Vitest (`npm run test`)
- Lint: ESLint (`npm run lint`)
- Production compile: `npm run build`
- GitHub Actions: `.github/workflows/ci.yml` (lint, `tsc --noEmit`, test, build) — claim green only when the run passes
