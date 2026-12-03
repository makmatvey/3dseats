# Changelog

All notable changes to this project are documented in this file.

Format inspired by [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versioning follows [SemVer](https://semver.org/) once a public release exists. Current package version: `0.1.0` (pre-release scaffold).

## [Unreleased]

### Added

- Systems / UI polish (DSE-36): stronger Dinamo visual tokens + motion, canvas Quality toggle (session override), embed DEMO badge, shell nav, dedicated `/{locale}/seats` flow shell (reuses panels), HUD chrome with reduced-motion chip; `PROJECT_STATUS` updated.
- README / `docs/PROJECT_STATUS.md` refresh for current `main` (e2e, a11y, denser seats, SEO, DEMO error states, Context `media/demo` screenshots) with honest limitations.
- Deployment docs for Vercel preview (Node 22, `.env.example` map, embed/CSP notes) plus optional `vercel.json` / `engines.node` pin — no secrets.
- GitHub Actions CI (`.github/workflows/ci.yml`): install, lint, TypeScript `--noEmit`, Vitest, Next.js build on push/PR to `main` (no secrets).
- Repository documentation pack: README status map, `CONTRIBUTING.md`, `CHANGELOG.md`, `SECURITY.md`, `docs/` index and architecture / data / 3d / development / deployment stubs, optional GitHub PR and issue templates.
- Commercial RU pack under `docs/business/` (product overview, business proposal, implementation roadmap, pitch deck) — copied from verified Project store materials without rewriting content.
- Research notes at `docs/research/RESEARCH.md` (copied from Project store).
- README index links for business + research.
- Next.js 15 App Router foundation with TypeScript, Tailwind CSS 4, next-intl (`ru` / `be` / `en`).
- Estimate arena scene (R3F): ice, boards/glass stubs, stands, instanced seats, camera overview + fly-to-seat, quality hints, decorative play stub.
- Replaceable `TicketingPort` with **mock** Ticketpro adapter only (`NEXT_PUBLIC_TICKETING_MODE=mock`).
- Vitest smoke coverage for mock availability and seat selection store behavior.
- Apache-2.0 `LICENSE`.

### Known gaps (not defects to “fix” in docs alone)

- No official Minsk Arena GLB / surveyed seat coordinates.
- No real Ticketpro integration, holds, checkout, or payments.
- No Playwright e2e yet (unit/CI gates only).
- No production hosting / embed package for hcdinamo.by.

## [0.1.0] - 2026-12-03

### Added

- Initial public repository with Apache-2.0 license blob, then local scaffold of the viewer foundation on Matvey’s machine.
