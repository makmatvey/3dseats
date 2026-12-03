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

GitHub Actions workflow: `.github/workflows/ci.yml` (push/PR to `main`).

Runs Node 22 with `npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm run test`, `npm run build`. Uses public mock env defaults only — **no repository secrets**.

Do not claim CI is green until the workflow run on GitHub succeeds.

## Future embed

Target experience: club site / HC Dinamo Minsk digital surface. Packaging (iframe, SDK, or shared route) is TBD and out of scope for the current scaffold.
