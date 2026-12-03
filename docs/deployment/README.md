# Deployment

Updated: 2026-12-03 (Europe/Minsk).

## Reality check

There is **no club production host** yet (no official Dinamo CDN cutover). Preview hosting on **Vercel** (or any Next.js-capable host) is supported as a documentation + config path so stakeholders can click a URL.

Do **not** claim live Ticketpro bookings, payments, or an official arena GLB just because a preview URL exists. Ticketing stays **DEMO mock** until official API access exists.

## Runtime

| Item | Value |
| --- | --- |
| Framework | Next.js 15 App Router (`npm run build` / `npm run start`) |
| Node.js | **22** (see `package.json` `engines`, CI, and local docs) |
| Config | `next.config.ts` — `reactStrictMode`, `transpilePackages: ["three"]`, next-intl plugin, CSP `frame-ancestors` from embed allowlist |

Local equivalent:

```bash
npm ci
npm run build
npm run start
```

## Vercel preview (recommended path)

### One-time project setup

1. Import the GitHub repo `makmatvey/3dseats` into Vercel (Framework Preset: **Next.js**).
2. Set **Node.js Version** to **22.x** in Project Settings → General (also pinned via `package.json` `engines`).
3. Root directory: repository root (no monorepo subfolder).
4. Install / build commands can stay default (`npm install` or `npm ci`, `next build`). Optional root `vercel.json` only names the framework — **no secrets**.
5. Attach the `main` branch for Production; enable Preview deployments for other branches / PRs if desired.

### Environment variables (from `.env.example`)

Configure these in Vercel → Project → Settings → Environment Variables. Prefer **Preview** + **Production** scopes as noted. All values below are public / non-secret unless marked otherwise.

| Variable | Preview suggestion | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://<deployment>` | Canonical / Open Graph origin (no path). Falls back to `VERCEL_URL`, then localhost. |
| `NEXT_PUBLIC_TICKETING_MODE` | `mock` | **Required.** Only `mock` is implemented; other values throw at runtime. |
| `NEXT_PUBLIC_FORCE_ESTIMATE_ARENA` | `true` on Preview | Keeps estimate mesh even if a GLB is later dropped under `public/models/arena/`. Use `false` only when intentionally probing the official file path. |
| `NEXT_PUBLIC_ARENA_MODEL_URL` | leave unset | Optional override; default probe is `/models/arena/minsk-arena.glb`. |
| `NEXT_PUBLIC_ARENA_SEATS_URL` | leave unset | Optional seats JSON override. |
| `NEXT_PUBLIC_EMBED_ENABLED` | `true` | Enables `/{locale}/embed` and `?embed=1`. `false` → embed route 404. |
| `NEXT_PUBLIC_EMBED_ALLOWED_ORIGINS` | see embed section | Comma-separated origins for CSP `frame-ancestors` (**build-time**). Empty → `frame-ancestors 'none'` (not iframeable). |
| `NEXT_PUBLIC_EMBED_DEFAULT_LOCALE` | `ru` | Documented default for club snippets; routing still uses `/ru` \| `/be` \| `/en`. |
| `TICKETPRO_BASE_URL` | **leave unset** | Placeholder only — do not invent a live Ticketpro URL. |
| `TICKETPRO_API_KEY` | **leave unset** | Never put real keys in git or Preview for a closed API. |
| `TICKETPRO_EVENT_ID` | **leave unset** | Placeholder only. |

`NEXT_PUBLIC_*` values are inlined at **build** time. After changing them in Vercel, trigger a **redeploy**.

### After first deploy

- App: `https://<deployment>/ru`
- Embed shell: `https://<deployment>/ru/embed` (or `/ru?embed=1`)
- Smoke: match list loads as DEMO, estimate arena renders, seat panel works, no purchase UI claiming live tickets

## Embed notes (preview ↔ club site)

Full club-facing guide: [`../integrations/DINAMO_EMBED.md`](../integrations/DINAMO_EMBED.md). Sample iframe: [`../integrations/samples/hcdinamo-embed.html`](../integrations/samples/hcdinamo-embed.html).

For a **Vercel Preview** URL to be iframeable from a parent page:

1. Set `NEXT_PUBLIC_EMBED_ALLOWED_ORIGINS` to every parent origin that will embed the viewer, e.g.  
   `https://hcdinamo.by,https://www.hcdinamo.by`  
   For local HTML samples, also include `http://127.0.0.1:<port>` on Preview builds only.
2. Redeploy so CSP `Content-Security-Policy: frame-ancestors …` rebuilds (`next.config.ts` → `buildFrameAncestorsCsp()`).
3. Parent site CSP must allow `frame-src` / `child-src` to the Vercel host.
4. Prefer `https://<host>/ru/embed` for club pages; keep DEMO / estimate banners visible — no silent “live tickets”.

Production club cutover still needs an agreed HTTPS host and club CSP; Preview does not replace that agreement.

## Other hosts (same rules)

Any Node 22 host that can run `next build` + `next start` (or a Next.js adapter) works the same: copy env from `.env.example`, never invent Ticketpro credentials, set embed allowlist before expecting iframes.

## CI

GitHub Actions: [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml) on push/PR to `main`.

Node 22 → `npm ci` → lint → `tsc --noEmit` → test → build. Mock/embed env is applied on the **build** step only (so unit tests keep default env). **No repository secrets.**

Do not claim CI is green until the workflow run on GitHub succeeds.

## Out of scope for this doc

- Inventing Ticketpro endpoints or storing API keys
- Claiming official Minsk Arena geometry is shipped
- Automatic production promote to hcdinamo.by
