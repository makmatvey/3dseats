# 3D Seats — HC Dinamo Minsk

Local-first foundation for a production-oriented 3D seat viewer aimed at HC Dinamo Minsk / Minsk Arena.

**Status:** local foundation + deepened estimate 3D viewer. Not a finished product; no official arena model or live Ticketpro.

## What works now

- Next.js App Router + TypeScript (strict) + Tailwind CSS
- Estimate arena: ice markings, boards/glass, stands, railings, scoreboard stubs
- Instanced seats; section/row/seat panel (no forced 3D navigation)
- Camera fly-to seat, free orbit/look, return-to-seat, overview
- Lightweight looping hockey stub; adaptive quality (low/medium/high)
- Match select via **mock** Ticketpro adapter (no real bookings/payments)
- Locale switcher: Russian (default), Belarusian, English (`next-intl`)
- Vitest smoke tests; Apache-2.0 `LICENSE`


## What is intentionally not done

- Official Minsk Arena GLB / surveyed seat map
- Real Ticketpro API (closed — adapter port only)
- Checkout, holds, payments, or “purchase completed” flows
- Embed package for hcdinamo.by
- Playwright e2e

## Stack

See `docs/architecture/SYSTEM_ARCHITECTURE.md` and project stack decision notes.

| Layer | Choice |
| --- | --- |
| App | Next.js 15 App Router, TypeScript |
| UI | React 19, Tailwind CSS 4 |
| 3D | three, @react-three/fiber, @react-three/drei |
| State | Zustand |
| i18n | next-intl (ru / be / en) |
| Tickets | Port + mock Ticketpro only |
| Tests | Vitest |

## Setup

Requirements: **Node.js 22+** (developed on Node 24).

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000/ru](http://localhost:3000/ru) (middleware redirects `/` to the default locale).

```bash
npm run test
npm run build
```

## Brand / assets

UI uses text brand treatment inspired by Dinamo deep blue / white / red. No copyrighted club logos or official arena assets are bundled. Replace estimate geometry when the official model is available.

## License

Apache-2.0. See `LICENSE`.
