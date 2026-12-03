---
name: ticketpro-mock-discipline
description: >-
  Ticketpro mock adapter discipline for 3dseats. Use when editing ticketing
  port, mockTicketpro, availability, seat selection checkout UI, or any
  booking/payment copy.
---

# Ticketpro mock discipline

## Facts

- Ticketpro API is **closed**. There is no real integration in this repo.
- Only `provider: "mock-ticketpro"` exists today (`src/lib/ticketing/`).
- Port: `TicketingPort` in `port.ts` — keep it replaceable.
- Adapter: `mockTicketproAdapter` — in-memory availability only.

## Rules

1. **Never invent** production Ticketpro base URLs, auth schemes, or purchase endpoints.
2. **Never claim** a real booking or payment completed — mock labels availability only.
3. Keep UI banners/strings clear that ticketing is mock (`mockBanner` i18n keys).
4. New ticketing features go through the port first; mock implements them last.
5. When real access arrives: new adapter file, same port shape, swap at composition root — do not sprinkle Ticketpro SDKs into scene components.

## Safe mock work

- Expand `MOCK_MATCHES`, placeholder seats, availability heuristics.
- Add port methods with mock implementations and tests under `tests/`.
- Document the contract gap in architecture docs without fake OpenAPI.

## Forbidden

- “Temporary” real-looking API clients or `.env` secrets for Ticketpro.
- Checkout flows that say “оплачено” / “paid” against the mock.
- Scraping or reverse-engineering Ticketpro as a substitute for access.
