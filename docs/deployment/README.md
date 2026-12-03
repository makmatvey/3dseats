# Deployment (stub)

Updated: 2026-12-03 (Europe/Minsk).

## Reality check

There is **no production deployment** for this product yet. No hosting target, CDN, or embed package is wired. Do not claim a live Dinamo / Ticketpro integration.

## What would run

The app is a standard Next.js 15 App Router project:

```bash
npm run build
npm run start
```

`next.config.ts` enables `reactStrictMode`, transpiles `three`, and loads next-intl via `./src/i18n/request.ts`.

## Env for any future host

| Variable | Required today | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_TICKETING_MODE` | yes (mock) | Only `mock` works; other values throw |
| `TICKETPRO_BASE_URL` / `TICKETPRO_API_KEY` | no | Placeholders only — do not invent real endpoints |

## CI

GitHub Actions are **not** configured in this repository at the time of writing. Local gates: `npm run test`, `npm run lint`, `npm run build`.

## Future embed

Target experience: club site / HC Dinamo Minsk digital surface. Packaging (iframe, SDK, or shared route) is TBD and out of scope for the current scaffold.
