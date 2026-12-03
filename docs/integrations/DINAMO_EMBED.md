# Встраивание на hcdinamo.by / Embed for HC Dinamo

## Кратко для клуба (RU)

3D-просмотр мест можно показать на сайте клуба через **iframe**. Отдельный «SDK» пока не нужен.

- Рекомендуемый URL: `https://<host-3dseats>/ru/embed` (или `/be/embed`, `/en/embed`).
- Альтернатива: тот же viewer с `?embed=1` (например `/ru?embed=1`).
- В режиме embed убирается лишний chrome (переключатель языка, мобильная подсказка) — локаль задаётся путём URL.
- **Покупка билетов через этот iframe не выполняется.** Сейчас только DEMO / mock Ticketpro. Реальный Ticketpro подключается отдельно, когда клуб откроет доступ (см. `TICKETPRO_INTEGRATION.md`).
- Официальные логотипы, фото и 3D-модель арены в репозиторий не кладём — только материалы, которые клуб явно передаст.

Что нужно от клуба для продакшена:

1. HTTPS-хост 3D viewer и список разрешённых origin’ов (обычно `https://hcdinamo.by`, `https://www.hcdinamo.by`).
2. Страница на сайте клуба с iframe (CSP клуба: `frame-src` / `child-src` на хост viewer).
3. Позже — официальная геометрия арены и контракт Ticketpro (не придумываем API).

---

## Technical (EN)

### Entry points

| Mode | Path | Behavior |
| --- | --- | --- |
| Dedicated embed | `/{locale}/embed` | Always chrome-stripped if `NEXT_PUBLIC_EMBED_ENABLED` is on |
| Query | `/{locale}?embed=1` | Same shell when query parses as truthy |

Locales: `ru` (default for club), `be`, `en`. Parent site should pick locale; embed hides in-app `LocaleSwitcher`.

### Env (see `.env.example`)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_EMBED_ENABLED` | `true`/`1` (default) enables embed route + query; `false` → `/embed` → 404 |
| `NEXT_PUBLIC_EMBED_ALLOWED_ORIGINS` | Comma-separated origins for CSP `frame-ancestors` (build-time) |
| `NEXT_PUBLIC_EMBED_DEFAULT_LOCALE` | Documented default for club snippets (`ru`) — routing still uses path prefix |

Empty `NEXT_PUBLIC_EMBED_ALLOWED_ORIGINS` → `frame-ancestors 'none'` (not frameable). For local iframe tests set e.g. `http://127.0.0.1:5500` plus club origins for prod builds.

### Chrome stripping

`ViewerShell embed`:

- Hides locale switcher and mobile canvas hint
- Uses `h-dvh` / overflow clip for iframe viewport
- Keeps match/seat controls and **DEMO / estimate banners** (no silent “live tickets”)

### Sample HTML

See `docs/integrations/samples/hcdinamo-embed.html`. Minimal snippet:

```html
<iframe
  title="HC Dinamo Minsk — 3D seats"
  src="https://YOUR_3DSEATS_HOST/ru/embed"
  loading="lazy"
  referrerpolicy="strict-origin-when-cross-origin"
  allow="fullscreen"
  style="width:100%;height:min(80vh,720px);border:0;background:#040b18;"
></iframe>
```

Replace `YOUR_3DSEATS_HOST`. Do not point `src` at invented Ticketpro checkout URLs.

### Club site CSP (parent)

Allow the viewer host, for example:

```http
Content-Security-Policy: frame-src https://YOUR_3DSEATS_HOST;
```

Viewer responds with `frame-ancestors` listing only configured club origins.

### Out of scope

- Invented Ticketpro purchase / redirect URLs
- Copied club brand packs or arena GLB without license
- postMessage purchase API (add later only with a real contract)
