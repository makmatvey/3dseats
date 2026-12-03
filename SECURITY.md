# Security policy

## Supported versions

This repository is a pre-release scaffold (`0.1.0`). There is no production ticketing, payment, or authenticated user surface yet. Security fixes target the default branch tip (`main` / local `master`).

## What this project does **not** handle today

- Real Ticketpro credentials or live booking
- Payment card data
- User accounts / sessions beyond locale routing
- Production secrets in the repo (see `.env.example` — mock mode only)

Do not commit API keys, tokens, or club-private assets. Optional future Ticketpro env placeholders in `.env.example` must stay unset and unused until official access exists.

## Reporting a vulnerability

Please report security issues **privately** to the maintainer:

- Matvey Makushenko — `matvey.myown@gmail.com`

Include:

1. Description and impact
2. Steps to reproduce (or a proof-of-concept that does not harm third parties)
3. Affected commit SHA or branch if known

You should receive an acknowledgement when the report is seen. Please allow reasonable time for a fix before public disclosure.

Do **not** open a public GitHub issue for unfixed vulnerabilities that could be exploited.

## WebGL / client notes

The 3D viewer runs entirely in the browser. Treat untrusted model files and remote textures carefully if/when official assets are loaded from CDNs. Prefer known-good club-provided assets over arbitrary user uploads.
