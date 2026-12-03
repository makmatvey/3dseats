# System architecture (brief)

## Goal

Production-oriented 3D seat viewing for HC Dinamo Minsk, embeddable on the club site later. Ticketing stays behind a replaceable port until Ticketpro access exists.

## Runtime shape

```
Browser
  └─ Next.js App Router ([locale])
       ├─ UI shell (match, seat panel, locale)
       ├─ Zustand viewer store
       ├─ R3F Canvas (client-only)
       │    ├─ Estimate arena placeholder
       │    ├─ Instanced seats
       │    └─ Camera lerp stub
       └─ TicketingPort → mockTicketproAdapter
```

## Modules

| Path | Responsibility |
| --- | --- |
| `src/components/ui` | Product chrome, locale, match/seat panels |
| `src/components/scene` | WebGL canvas, estimate arena, seats, camera, play stub |
| `src/lib/graphics` | Adaptive quality hints |
| `src/lib/seats` | Seat types + procedural estimate generator |
| `src/lib/camera` | Overview / seat-view poses |
| `src/lib/matches` | Match summary types + mock fixtures |
| `src/lib/ticketing` | Port interface + mock adapter factory |
| `src/lib/store` | Client selection / camera state (Zustand) |
| `src/i18n` | next-intl routing + RU/BE/EN messages |

## Ticketing boundary

`TicketingPort` exposes `listMatches`, `getSeatMap`, and `getAvailability` only. There is **no** purchase/hold method in the scaffold on purpose. `NEXT_PUBLIC_TICKETING_MODE=mock` is the sole supported mode.

## Arena geometry

Official surveyed / club-provided model is the target. Current meshes are labeled estimates. Seat world positions are procedural around a rink-sized pad and must be replaced with real coordinates.

## i18n & embed

Default locale `ru`, also `be` and `en`, always-prefixed. Future embed can mount the same viewer route or a dedicated embed layout without changing the ticketing port.
