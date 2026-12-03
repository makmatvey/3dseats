# 3D Seats — HC Dinamo Minsk

Local-first foundation for a production-oriented 3D seat viewer aimed at HC Dinamo Minsk / Minsk Arena.

**Status:** integrated demo-ready scaffold on GitHub `main` — **not** a finished club product. Arena geometry is still an **estimate**. Ticketing is **DEMO mock Ticketpro** only (closed API). No real bookings, payments, official GLB, or hcdinamo.by production cutover. CI exists — claim green only when Actions passes.

## What works now

- Next.js 15 App Router + TypeScript (strict) + Tailwind CSS 4 + Node **22** (`engines`)
- Estimate arena (R3F): ice 60×26 m, boards/glass, three-tier stands A–D, denser procedural seats (~432, ≤480 instance budget)
- Camera fly-to seat with easing / FOV blend, overview orbit, return-to-seat; reduced-motion snap
- Seat panel + booking strip; keyboard / ARIA seat grid helpers
- DEMO match calendar, pricing, availability; honest loading / empty / error / offline UI states
- Embed path: `/{locale}/embed` and `?embed=1` (CSP `frame-ancestors` from env)
- Locale-aware metadata + basic Open Graph / hreflang (RU / BE / EN)
- Vitest unit suite + Playwright Chromium smoke (`npm run test:e2e`)
- GitHub Actions CI + Vercel preview docs (`docs/deployment/`)
- Apache-2.0 `LICENSE`

## Demo screenshots

Walkthrough captures live in **Project Context** (not bundled in git — avoid shipping large binaries / club-looking assets by accident):

| Step | File (Context) |
| --- | --- |
| Overview + match | `media/demo/01-overview-match.png` |
| Match selected | `media/demo/02-match-selected.png` |
| Seat selected | `media/demo/03-seat-selected.png` |
| View from seat | `media/demo/04-view-from-seat.png` |
| Seat view settled | `media/demo/05-seat-view-settled.png` |

Absolute store path on this machine:  
`C:\Users\DESKTOP\AppData\Local\Cursor\AgentStores\cursor_agent_stores\bc-2d11700b-ef9e-492c-b926-02df324b2041\files\media\demo\`

## What is intentionally not done

- Official Minsk Arena GLB / surveyed full seat map (hooks under `public/models/arena/` only)
- Real Ticketpro API, holds, checkout, payments, or live inventory
- Club production host / CSP cutover on hcdinamo.by (iframe path documented; Preview ≠ production)
- Official club logos or branded OG images
- Full visual / WebGL e2e (Playwright smoke asserts panel UI, not pixels)
- Claiming CI green without a passing Actions run

## Stack

See [`docs/architecture/SYSTEM_ARCHITECTURE.md`](docs/architecture/SYSTEM_ARCHITECTURE.md).

| Layer | Choice |
| --- | --- |
| App | Next.js 15 App Router, TypeScript |
| UI | React 19, Tailwind CSS 4 |
| 3D | three, @react-three/fiber, @react-three/drei |
| State | Zustand |
| i18n | next-intl (`ru` / `be` / `en`) |
| Tickets | Port + mock Ticketpro only |
| Tests | Vitest + Playwright (Chromium smoke) |

## Docs map

Start at [`docs/README.md`](docs/README.md) · status: [`docs/PROJECT_STATUS.md`](docs/PROJECT_STATUS.md).

| Doc | Topic |
| --- | --- |
| [`docs/architecture/`](docs/architecture/) | Runtime shape + arena notes |
| [`docs/3d/`](docs/3d/) | Arena model, camera, performance |
| [`docs/data/`](docs/data/) | Seat / match / ticketing shapes |
| [`docs/development/`](docs/development/) | Local setup |
| [`docs/deployment/`](docs/deployment/) | Vercel preview, Node 22, env + embed |
| [`docs/integrations/`](docs/integrations/) | Ticketpro DEMO + Dinamo embed |
| [`docs/business/`](docs/business/) | Commercial RU materials |
| [`docs/research/RESEARCH.md`](docs/research/RESEARCH.md) | Research notes |

## Setup

Requirements: **Node.js 22+**.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000/ru](http://localhost:3000/ru) (middleware redirects `/` to the default locale). Embed: `/ru/embed`.

```bash
npm run test
npm run lint
npm run build
npx playwright install chromium   # once
npm run test:e2e
```

Only `NEXT_PUBLIC_TICKETING_MODE=mock` is supported. Optional DEMO failure injection: `NEXT_PUBLIC_TICKETING_DEMO_FAIL` (see `.env.example` / ticketing docs). Set `NEXT_PUBLIC_SITE_URL` for canonical / OG origins on Preview.

## Brand / assets

UI uses text brand treatment inspired by Dinamo deep blue / white / red. No copyrighted club logos or official arena assets are bundled. Replace estimate geometry when the official model is available.

## License

Apache-2.0. See [`LICENSE`](LICENSE).
