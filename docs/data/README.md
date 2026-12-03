# Data shapes (stub)

Updated: 2026-12-03 (Europe/Minsk).

Source of truth is TypeScript under `src/lib/**`. This page summarizes what the viewer consumes today. No production Ticketpro payloads are documented here.

## Matches

`MatchSummary` (`src/lib/matches/types.ts`):

| Field | Notes |
| --- | --- |
| `id` | Match id string |
| `homeTeam` / `awayTeam` | Display names |
| `startsAt` | ISO timestamp string |
| `venue` | e.g. Minsk Arena |

Mock fixtures: `src/lib/matches/mockMatches.ts`, also surfaced via `TicketingPort.listMatches()`.

## Seats

`Seat` (`src/lib/seats/types.ts`):

| Field | Notes |
| --- | --- |
| `id` | Stable seat id |
| `section` / `row` / `number` | Human labels; sections currently `A`–`D` in the placeholder generator |
| `position` | World-space seat pad (estimate) |
| `eyePosition` | Camera eye for view-from-seat |
| `lookAt` | Look target (typically ice center) |
| `facingAngle` | Horizontal facing toward ice (radians) |
| `priceByn` | Display price in BYN (mock) |
| `status` | `available` \| `held` \| `sold` \| `blocked` |

Procedural map: `generatePlaceholderSeats()` in `src/lib/seats/generatePlaceholderSeats.ts`. Replace with surveyed coordinates when available.

## Ticketing port

`TicketingPort` (`src/lib/ticketing/port.ts`):

- `provider: "mock-ticketpro"`
- `listMatches()`
- `getSeatMap(matchId)`
- `getAvailability(matchId, seatIds)` → `Record<SeatId, boolean>`

Env: `NEXT_PUBLIC_TICKETING_MODE=mock` only. Adapter docs for a future real provider: `docs/integrations/` (ticketing stream).

## Client selection state

Zustand `viewerStore` holds `matchId`, `seats`, `selectedSeatId`, section/row filters, camera mode/pose, and transition flags. Selection is client-side only — nothing persists to a backend.
