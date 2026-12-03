# 3D Seats — HC Dinamo Minsk

Local-first foundation for a production-oriented 3D seat viewer aimed at HC Dinamo Minsk / Minsk Arena.

**Status:** early product scaffold on Matvey’s machine. Working local shell with **estimate** arena geometry, mock Ticketpro, seat panel + camera fly-to-seat, and RU/BE/EN. Not a finished product. No official arena GLB, no real bookings/payments. CI workflow exists on `main` — only claim green when Actions passes.

## What works now

- Next.js 15 App Router + TypeScript (strict) + Tailwind CSS 4
- Three.js / React Three Fiber / Drei canvas with labeled **estimate** ice, boards, stands, scoreboard stubs
- Instanced procedural seats, section/row filters, Zustand selection
- Camera: overview orbit, fly-to seat eye height, seat look, return-to-seat
- Decorative hockey play stub + adaptive quality hints (`low` / `medium` / `high`)
- Match select fed by a **mock** Ticketpro adapter only
- Locale switcher: Russian (default), Belarusian, English (`next-intl`)
- Vitest smoke tests for mock availability + seat selection
- Apache-2.0 `LICENSE`

## What is intentionally not done

- Official Minsk Arena GLB / surveyed seat map
- Real Ticketpro API (closed — adapter port only; do not invent endpoints)
- Checkout, holds, payments, or “purchase completed” flows
- Embed package for hcdinamo.by
- Playwright e2e
- Hosted production deploy for the club site (CI lint/typecheck/test/build is wired; no prod host yet)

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
| Tests | Vitest |

## Docs map

Start at [`docs/README.md`](docs/README.md).

| Doc | Topic |
| --- | --- |
| [`docs/PROJECT_STATUS.md`](docs/PROJECT_STATUS.md) | Honest current status |
| [`docs/architecture/`](docs/architecture/) | Runtime shape + arena 3D notes |
| [`docs/data/`](docs/data/) | Seat / match / ticketing shapes |
| [`docs/3d/`](docs/3d/) | Scene, camera, quality pointers |
| [`docs/development/`](docs/development/) | Local setup and checks |
| [`docs/deployment/`](docs/deployment/) | Deploy reality (none production yet) |
| [`docs/integrations/`](docs/integrations/) | Ticketpro / external adapters (ticketing stream) |
| [`docs/business/`](docs/business/) | Commercial RU materials (overview, proposal, roadmap, pitch) |
| [`docs/research/RESEARCH.md`](docs/research/RESEARCH.md) | Research notes |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | How to contribute |
| [`CHANGELOG.md`](CHANGELOG.md) | Release notes |
| [`SECURITY.md`](SECURITY.md) | Vulnerability reporting |
| [`AGENT_WORKFLOW.md`](AGENT_WORKFLOW.md) | Agent roles / validation checklist |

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
npm run lint
npm run build
```

Only `NEXT_PUBLIC_TICKETING_MODE=mock` is supported. See `.env.example`.

## Brand / assets

UI uses text brand treatment inspired by Dinamo deep blue / white / red. No copyrighted club logos or official arena assets are bundled. Replace estimate geometry when the official model is available.

## License

Apache-2.0. See [`LICENSE`](LICENSE).
