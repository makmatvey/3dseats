# Ticketpro integration (DEMO / contract)

**Status:** DEMO mock only. There is **no** live Ticketpro API in this repo.

Do not invent production base URLs, auth headers, webhook shapes, or checkout endpoints. When the club grants official access, implement a second adapter behind the same port and keep the mock for local/dev.

## DEMO labeling

| Surface | Marker |
| --- | --- |
| Adapter | `provider: "mock-ticketpro"`, `isDemo: true` |
| Matches | `[DEMO]` in away team; venue includes `DEMO ticketing` |
| Availability / pricing | `label: "DEMO"`, `isDemo: true` |
| Env | `NEXT_PUBLIC_TICKETING_MODE=mock` (only supported value) |
| Catalog | `src/data/ticketpro-mock/catalog.json` disclaimer |

UI copy should treat all mock responses as non-binding. No purchase, hold, or payment is completed through this layer.

## Port contract (`TicketingPort`)

Location: `src/lib/ticketing/port.ts`

| Method | Returns | Notes |
| --- | --- | --- |
| `listMatches()` | `DemoMatchSummary[]` | Fixture schedule; each row `isDemo: true` |
| `getSeatMap(matchId)` | `Seat[]` | Geometry from placeholder generator; status + `priceByn` from DEMO rules |
| `getAvailability(matchId, seatIds)` | `AvailabilitySnapshot` | `bySeatId[id] === true` only when status is `available` |
| `getPricing(matchId, seatIds)` | `Record<SeatId, SeatPriceQuote>` | BYN DEMO quotes; missing seats omitted |

**Explicitly out of scope (not on the port):**

- Seat hold / soft lock
- Cart / checkout / payment
- Order create / cancel / refund
- Live inventory sync / webhooks
- Real Ticketpro authentication

Factory: `getTicketingAdapter()` — throws if `NEXT_PUBLIC_TICKETING_MODE` is anything other than `mock`.

## Mock behavior (realistic DEMO)

- **Demand:** per-match `low` / `medium` / `high` drives sold/held ratios (deterministic hash, no `Math.random`).
- **Statuses:** `available`, `held`, `sold`, `blocked` (blocked pads for DEMO cutouts).
- **Pricing:** section tiers (center B highest, end D lowest), row step, upper-row discount, match `priceMultiplier`.
- **Cache:** in-memory per `matchId` for stable maps within a process; `resetMockTicketproCache()` for tests.

Catalog source of truth: `src/data/ticketpro-mock/catalog.json`.

The match list is a **fictional DEMO calendar** (KHL-style opponents, Minsk Arena kickoffs) for UI demos only — not an official HC Dinamo Minsk schedule and not live Ticketpro events. Every away team is prefixed with `[DEMO]`; venues and `competition` stay DEMO-labeled.

## Env (ticketing only)

See `.env.example`:

```bash
NEXT_PUBLIC_TICKETING_MODE=mock
# Optional DEMO UI failure injection (not live Ticketpro):
# NEXT_PUBLIC_TICKETING_DEMO_FAIL=off|list|seats|empty|network
# TICKETPRO_BASE_URL=   # leave unset — do not invent
# TICKETPRO_API_KEY=    # leave unset — do not invent
# TICKETPRO_EVENT_ID=   # leave unset until club provides real ids
```

`NEXT_PUBLIC_TICKETING_DEMO_FAIL` only drives honest DEMO loading/empty/error/offline UI states. It never completes a purchase.

## What the club must provide (for a future real adapter)

Until these exist, keep `NEXT_PUBLIC_TICKETING_MODE=mock`.

1. **Official API access** — base URL, auth method (API key / OAuth / mTLS), environments (sandbox + prod), rate limits.
2. **Event / match identifiers** — stable ids mapping HC Dinamo Minsk games to Ticketpro events; timezone rules.
3. **Seat map contract** — section / row / seat numbering that matches the arena model; blocked and accessibility seats.
4. **Availability semantics** — meaning of held vs sold; TTL for holds; how often to poll or whether push/webhooks exist.
5. **Pricing rules** — currency (expect BYN), category/tier codes, dynamic vs fixed tariffs, taxes/fees.
6. **Checkout ownership** — whether 3D seats only deep-links into Ticketpro checkout, or a server-side reserve API is allowed.
7. **Legal / branding** — required DEMO vs production disclosures; who shows sold-out / age limits.
8. **Embed constraints** — iframe / CSP / cookie rules if the viewer sits on the club site.

## Swap path (when access lands)

1. Add `src/lib/ticketing/ticketproAdapter.ts` implementing `TicketingPort` (still **no** invented endpoints — use club docs only).
2. Extend `getTicketingAdapter()` with an explicit mode (e.g. `ticketpro`) after review.
3. Keep the mock catalog and DEMO labels for local development and CI.
4. Never claim a purchase succeeded unless the official API confirms it.

## Related paths

- Port + mock: `src/lib/ticketing/**`
- DEMO catalog: `src/data/ticketpro-mock/**`
- Tests: `tests/ticketing-mock-adapter.test.ts`
