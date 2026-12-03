# 3D Seats — HC Dinamo Minsk

Local-first foundation for a production-oriented 3D seat viewer aimed at HC Dinamo Minsk / Minsk Arena.

**Status:** scaffold. Working local shell with estimate arena geometry, mock Ticketpro, and RU/BE/EN. Not a finished product.

## What works now

- Next.js App Router + TypeScript (strict) + Tailwind CSS
- Three.js / React Three Fiber / Drei canvas with **estimate** ice + stands placeholder
- Procedural seat instances, selection via Zustand, camera lerp stub
- Match select stub fed by a **mock** Ticketpro adapter (no real bookings/payments)
- Locale switcher: Russian (default), Belarusian, English (`next-intl`)
- Vitest smoke tests for mock availability + seat selection
- Apache-2.0 `LICENSE`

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
