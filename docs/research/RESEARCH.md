# Research: HC Dinamo Minsk 3D seat-viewing platform

**Research date:** 2026-12-03 (Europe/Minsk)  
**Scope:** public sources only. No auth bypass, no private API scraping, no invented Ticketpro integration.

---

## Краткое резюме (RU)

Для 3D-просмотра мест клуба «Динамо-Минск» опорная площадка — **МКСК «Минск-Арена»** (пр. Победителей, 111): ~**15 086** сидячих мест на хоккее, **4 трибуны A–D**, **3 яруса**, VIP-ложи. Билеты официально идут через **Ticketpro** (+ кассы арены / фаншоп); публичного открытого API Ticketpro для стороннего продукта **нет** — нужна партнёрская договорённость, до неё только **помеченные моки**. Готовой публичной официальной 3D/CAD-модели арены **не найдено**; есть 2D-схемы секторов (вторичные источники), фото/панорамы Commons и сторонние 360°-туры. Следующий шаг для продакшн-геометрии — запрос официальной модели/плана мест у клуба и/или «Минск-Арены».

---

## 1. Source confidence legend

| Tag | Meaning |
| --- | --- |
| **Verified** | Confirmed from official or high-trust primary source, or consistent across multiple strong sources |
| **Official** | Stated by club / arena / Ticketpro / Belarus state tourism pages |
| **Estimate** | Reasonable engineering estimate for placeholders; must be labeled in product |
| **Unverified** | Secondary blogs/forums; useful as lead, not as geometry truth |
| **Missing** | Needed for production; not publicly available |
| **Question** | Ask club / arena / Ticketpro |

---

## 2. Brand & club identity

### Verified / Official

| Fact | Confidence | Sources |
| --- | --- | --- |
| Club: ЗАО «Хоккейный клуб „Динамо-Минск“», address пр. Победителей, 111, офис 0149; `office@hcdinamo.by`; УНП 190475680 | Official | Ticketpro event organizer block (e.g. [Dinamo vs Dinamo Moskva event](https://ticketpro.by/ru/event/bilety-na-dinamo-minsk-vs-dinamo-moskva-4-dekabrya-2026)) |
| Nickname: «Зубры» / Bisons | Verified | Club materials / Wikipedia |
| Home arena: Minsk-Arena | Verified | Wikipedia; arena & Ticketpro listings |
| League: KHL | Verified | Wikipedia |
| Site: [hcdinamo.by](https://hcdinamo.by/) | Official | Club |
| 2019 rebrand (Quberten): primary mark = letter «D»; bison as alternate; palette black + «fiery blue» + white | Official / Verified | [Club rebrand article](https://hcdinamo.by/news/sobytiya/vse-o-rebrendinge-minskogo-dinamo/) (2019-09-03); [Quberten case](https://quberten.com/HC-Dinamo-Minsk-redesign) |

### Estimates (UI tokens — confirm with club brand book)

| Item | Value | Confidence | Notes |
| --- | --- | --- | --- |
| Fiery blue | `#5BB2E8` / Wikipedia infobox `#61b2e9` | Estimate | Close but not identical across secondary sources; **ask club for official hex/CMYK** |
| Black | `#000000` / dark `#121921` (Wikipedia color boxes) | Estimate | Use brand book, not Wikipedia |
| White | `#FFFFFF` | Estimate | — |

### Missing

- Official brand book / SVG logo pack / usage rules for digital embed
- Confirmed hex tokens for web UI (RU/BE/EN)

### Questions for club

1. Official digital brand tokens (hex/RGB) and logo SVG pack for product embed?
2. Approved Russian/Belarusian/English product naming for the seat viewer?

---

## 3. Ticketing journey (fan path)

### Verified / Official (club + Ticketpro)

**Where to buy (club tickets page copy, 2026 season materials):**

1. [ticketpro.by](https://ticketpro.by/)
2. Ticketpro retail points
3. Minsk-Arena box offices
4. HC Dinamo Minsk fanshop — пр. Победителей 84, 2nd floor (Arena City)

**Legal-entity requests:** `bn@ticketpro.by` (not a booking guarantee).  
**Fan support (club):** +375 29 366-22-82, `users@hcdinamo.by`.  
**Ticketpro info line (site):** +375 29 693-59-35.

**Match pricing categories (club, season 2026/27):**

| Category | Definition |
| --- | --- |
| Будни (weekdays) | Mon–Thu |
| Уикенд (weekend) | Fri–Sun + holidays / pre-holidays |
| ТОП | Season opener; weekday matches may be uplifted toward TOP under demand |

Club reserves the right to raise prices within categories during the season. New full-season season tickets were constrained for 2026/27 (high occupancy by renewals; ≥30% of sellable seats reserved for single-match sales — per club news).

**Published price bands (club tables, BYN) — Official club pages:**

| Price band label (club UI) | Weekdays | Weekend |
| --- | --- | --- |
| Premium (кат. 1) | 200 | 250 |
| Lower center (кат. 2–4) | 100 / 65 / 60 | 125 / 85 / 75 |
| Behind goals (кат. 7–11) | 35 / 30 / 30 / 25 | 40 / 40 / 40 / 35 |
| Balconies (кат. 5–12) | 40 / 25 / 25 / 20 | 50 / 35 / 30 / 25 |

Sources: [weekdays.php](https://hcdinamo.by/tickets/weekdays.php), [weekend.php](https://hcdinamo.by/tickets/weekend.php), [tickets hub](https://hcdinamo.by/tickets/), [season program news](https://www.hcdinamo.by/news/sobytiya/minskoe-dinamo-predstavlyaet-biletnuyu-i-abonementnuyu-programmy-na-sezon-2026-27/) (2026-08-17).

**Live Ticketpro listing example (2026-12-03):**  
«Динамо-Минск vs Динамо Москва», 4 Dec 2026, 19:20, МКСК Минск-Арена — listed **from 25 to 650 BYN** on Ticketpro event page. Organizer = club.  
URL: https://ticketpro.by/ru/event/bilety-na-dinamo-minsk-vs-dinamo-moskva-4-dekabrya-2026

**Typical digital journey (observed publicly):**

1. Discover match on [hcdinamo.by/tickets/](https://hcdinamo.by/tickets/) schedule  
2. Purchase on Ticketpro event page → interactive **hall plan / seat picker** (Ticketpro UI)  
3. Or buy at arena / Ticketpro points / fanshop  
4. Entry: electronic ticket / QR (arena materials describe electronic access control)

### Ticketpro product surface (Official marketing + public frontend)

| Fact | Confidence | Source |
| --- | --- | --- |
| Ticketpro is official ticket partner of HC Dinamo-Minsk | Official | [ticketpro.by about](https://www.ticketpro.by/o-nas/) (cited via public search; page may 404 on some paths — confirm live) |
| Organizer offer includes **widget on organizer site** so buyers stay on club domain | Official (marketing) | Ticketpro «Организаторам» materials / BeSmart ticket platform description |
| Ticketpro site is Next.js; public env strings reference widget + booking hosts | Verified (public HTML) | Observed in ticketpro.by page payload 2026-12-03 |
| Public hostnames seen in frontend config | Verified (public HTML only) | `widget.ticketpro.by`, `legacy-widget.ticketpro.by/.../site/v2/`, `pos.ticketpro.by/.../booking-service/`, `cdn.ticketpro.by` |
| Documented **open** third-party seat inventory API for independent apps | **Missing / closed** | Project constraint + no public docs |

**Hard rule for product:** treat Ticketpro as **closed**. Do **not** call, scrape, or reverse those endpoints. Ship a **replaceable adapter + clearly labeled mocks** until a written commercial/tech agreement exists.

BeSmart (system vendor for Ticketpro) publicly describes an API for **distributors** and embeddable widgets — commercial B2B capability, **not** a free public API: https://besmart.by/projects/ticket/

### Arena’s own sales channel

- [minskarena.by](https://www.minskarena.by/) «купить» → `https://saleframe.minskarena.by/?oid=1` (Arena), oid=2 velodrome, oid=4 skating stadium  
- Fan cabinet: `https://cabinet.minskarena.by`  

**Unverified:** whether saleframe is Ticketpro-powered or a separate stack for arena-owned inventory (concerts/recreation vs KHL club inventory).

### Embed possibilities on Dinamo site

| Option | Status | Notes |
| --- | --- | --- |
| Deep-link to Ticketpro event URLs | Works today | Current club tickets page pattern |
| Ticketpro organizer widget on hcdinamo.by | Commercially offered by Ticketpro | Needs club+Ticketpro setup; not reverse-engineered |
| Custom 3dseats embed (iframe / web component) on hcdinamo.by | Product target | Needs club web team + CSP/consent; seat inventory still mock until API |
| Direct Ticketpro inventory API in 3dseats | **Blocked** | Closed; partnership required |

### Questions for Ticketpro / club

1. Written access for read-only seat availability + price categories (OAuth/partner key)?  
2. Is Dinamo already using (or open to) Ticketpro widget on hcdinamo.by?  
3. Event/hall/seat ID schema for Minsk-Arena hockey configuration?  
4. Rules for deep-link vs in-page checkout after 3D seat preview?  
5. Sandbox with synthetic inventory for integration tests?

---

## 4. Arena: location, capacity, ice, structure

### Verified / Official

| Fact | Confidence | Sources |
| --- | --- | --- |
| Full name: МКСК «Минск-Арена» | Official | minskarena.by; Belarus.by |
| Address: Minsk, пр. Победителей, 111 | Official | Multiple |
| Coordinates ≈ 53.9365°N, 27.4829°E | Verified | Wikipedia |
| Opened officially 30 Jan 2010 (KHL All-Star); first Dinamo match earlier Jan 2010 | Verified | Wikipedia |
| Hockey capacity **15,086** seated | Verified | EN/RU Wikipedia; secondary KHL arena pages |
| Main arena floor area cited ~72,579 m² | Verified | EN Wikipedia |
| Complex also: velodrome (~2,000), indoor speed skating (~3,000), multilevel parking (~1,080) | Verified | Wikipedia; Belarus.by; archive arena about |
| Contacts: +375 17 279 04 11; `info@minskarena.by` | Official | minskarena.by |
| Architects (complex): Belgosproekt team (Kutsko et al.); general contractor Minskpromstroy | Verified | Wikipedia |
| 2014 IIHF World Championship venue | Verified | Wikipedia |

### Stands / sectors (layout)

| Fact | Confidence | Sources |
| --- | --- | --- |
| 4 stands: **A, B, C, D** with **4 separate entrances** | Official / Verified | Belarus.by; [archived minskarena node/1](https://web.archive.org/web/20220331100215/http://www.minskarena.by/node/1) |
| Circulation between stands via corridors | Official | Same |
| Stands described as **three-tier** | Unverified→secondary | Fan/guide sites (e.g. alvin-almazov); consistent across secondary RU sources |
| Sectors lettered Latin: stands A/B → A–M (12); C/D → A–N (13) | Unverified | Secondary guides / Q&A; **must confirm on Ticketpro hall plan or official drawing** |
| 42 glazed VIP boxes, up to ~700 guests; government/presidential boxes on stand A (state tourism text) | Official (Belarus.by / archive) | Belarus.by RU/EN arena articles; archive |
| Lower-tier bleachers (blitters) can retract for concerts | Official | Archive / Belarus.by |
| Fan sector (Zubry) often described as lower tier behind goals on stand **C**, sector **B** | Unverified | Secondary guides |
| Accessibility: secondary sources claim 200+ accessible seats + separate entry | Unverified | Secondary guides |

### Ice dimensions (important history)

| Period | Size | Confidence | Source |
| --- | --- | --- | --- |
| Design / early ops | 60×30 m (IIHF European) | Official historical | Belarus.by / archive |
| ~2019–2021 | 60×28 m («Finnish») | Official | [Club news 2019](https://hcdinamo.by/news/sobytiya/dinamo-budet-igrat-na-finskoy-ploshchadke/) |
| From 2021/22 | **60×26 m** («Canadian») default for Dinamo | Official | [Club upgrade news 2021-09-02](https://hcdinamo.by/news/sobytiya/obnovlenie-minsk-areny-kanadskaya-ploshchadka-plavayushchie-borta-s-ekranami-i-bolshoy-mediakub/); [hockey.by interview](https://hockey.by/news/intervyu/news153535.html); [facts 2023](https://hcdinamo.by/news/sobytiya/fakty-o-minsk-arene-kotorye-vy-mogli-ne-znat/) |
| Board system supports 60×30 / 60×28 / 60×26 | Official | Same |

**Product implication:** 3D ice should default to **60×26** for current hockey mode, with optional presets — and label until club/arena confirms current match configuration.

Also upgraded (2021): floating boards, taller acrylic, LED boards, larger media cube (4K claimed in club materials).

### Estimates (for procedural placeholders only)

| Parameter | Estimate | Rationale |
| --- | --- | --- |
| Seat count for mock | ~15,086 | Match published capacity; do not invent per-seat IDs as official |
| Bowl: 4 quadrants × 3 tiers | Estimate | Align with public stand description; row counts unknown |
| Sightline / riser geometry | Estimate | No public CAD; procedural only |
| Media cube size/position | Estimate | Use photos for relative placement |

### Missing (geometry)

- Official seat map with stand → sector → row → seat numbering matching Ticketpro  
- Row depths, aisle widths, seat pitch, rail heights  
- Exact VIP box footprint and camera restrictions  
- Current retractable lower-tier configuration for hockey  
- Official GLB/FBX/IFC/DWG

---

## 5. Public seat maps & interactive plans

| Asset | Where | Confidence | Use |
| --- | --- | --- | --- |
| Ticketpro interactive hall plan | After «Купить билет» on event pages / `widget.ticketpro.by/event/{id}` | Official UI | Visual reference for sector topology **only** — do not scrape availability |
| Club price category tables (not a geometric map) | hcdinamo.by tickets weekdays/weekend | Official | Map UI price bands → mock categories |
| Secondary illustrated schemes | e.g. alvin-almazov, pwcalc galleries | Unverified | Orientation only |
| Arena saleframe | saleframe.minskarena.by | Official channel | May differ from KHL club inventory |

**No verified public downloadable official CAD/SVG seat map** found on 2026-12-03.

---

## 6. Photos, panoramas, video useful for 3D

### Wikimedia Commons (Category: Minsk-Arena)

Useful public files (check license per file):

- [Minsk Arena Interior.JPG](https://commons.wikimedia.org/wiki/File:Minsk_Arena_Interior.JPG) — interior (concert config)  
- [Панорама Минск-Арены.JPG](https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B0%D0%BD%D0%BE%D1%80%D0%B0%D0%BC%D0%B0_%D0%9C%D0%B8%D0%BD%D1%81%D0%BA-%D0%90%D1%80%D0%B5%D0%BD%D1%8B.JPG)  
- [Minsk Arena panorama](https://commons.wikimedia.org/wiki/File:Minsk_Arena_panorama_(5559492975).jpg)  
- Exterior sets «Минск-Арена 🇧🇾», JESC 2018 interiors, hockey/event stills  
- Category: https://commons.wikimedia.org/wiki/Category:Minsk-Arena  

### 360° / VR (third-party — license unknown / often non-commercial)

- TrueVirtualTours — MFSK Minsk Arena (Tribune A/C, Arena, etc.): https://truevirtualtours.com/tour/mfsk-minsk-arena (dated 2016)  
- 360Cities panoramas (e.g. exterior/early interior) — typically **non-commercial**  

**Caution:** concert/JESC photos show stage/floor configs that are **not** hockey seating. Prefer hockey-match stills for bowl fill and dasherboard look.

### Missing visual assets

- Official club/arena photo pack with seat-level views by sector  
- Licensed HDRIs / photogrammetry  
- Current (post-2021 boards + media cube) reference set authorized for product use  

---

## 7. Official 3D / CAD assets — what to request

**Public finding:** no downloadable official Minsk-Arena 3D model for commercial product use located on 2026-12-03. Academic note on interactive visualization at BNTU exists (title only; not an asset grant): https://rep.bntu.by/items/9d58691f-edd0-4eb3-bf3f-9244b82f832c

### Concrete asks (club and/or МКСК «Минск-Арена»)

1. **Authoritative 3D model** of the main arena bowl in GLB/glTF (preferred for web) or FBX/OBJ + materials; LOD if available.  
2. **2D seating plan** (PDF/SVG/DWG) with Ticketpro-aligned IDs: stand, sector, row, seat, price category, accessible seats, VIP.  
3. **Ice/boards configuration** currently used for Dinamo home games (confirm 60×26) + media cube dimensions/height.  
4. **Photogrammetry / 360 capture day** permission inside empty arena (or existing marketing assets license).  
5. **Brand kit** for embed UI.  
6. **Technical contact** who owns arena drawings (arena engineering vs club marketing).  
7. **License** for commercial use in ticketing/seat-preview product embedded on hcdinamo.by.  

Until received: keep procedural geometry labeled **estimate** (project preference).

---

## 8. Access notes from this research run (2026-12-03)

| Source | Result |
| --- | --- |
| https://ticketpro.by/ | Reachable; rich Next.js HTML |
| https://www.minskarena.by/ | Reachable; SPA-like shell + saleframe links |
| https://hcdinamo.by/ | Unstable/unreachable from this agent environment (timeouts/empty); content recovered via public search snippets + known article URLs — **re-verify live in browser on Matvey’s machine** |
| Wikipedia / Commons | Reachable |
| Belarus.by arena page | Intermittent 500 via some fetchers; content corroborated via archive + RU mirrors |

---

## 9. Implications for 3dseats

1. **Geometry:** official model still the goal; public facts support 4-stand / multi-tier bowl + 60×26 ice default.  
2. **Ticketing:** mock adapter only; UI can mirror club categories (Premium / lower center / behind goals / balconies) as **mock labels**.  
3. **Embed:** design for hcdinamo.by embed + deep-link fallback to Ticketpro.  
4. **Brand:** black / fiery blue / white + «D» / bison — confirm hex with club.  
5. **i18n:** RU default, BE, EN — matches club/arena multilingual presence.

---

## 10. Open questions checklist

### For club (HC Dinamo Minsk)

- [ ] Official brand tokens + logo SVG  
- [ ] Permission / owner for arena 3D assets  
- [ ] Mapping of Ticketpro seats ↔ club price categories 1–12  
- [ ] Preferred CTA after seat preview (Ticketpro checkout vs club flow)  
- [ ] Season-ticket vs single-match inventory rules for preview  

### For МКСК «Минск-Арена»

- [ ] CAD/BIM/GLB availability and license  
- [ ] Current hockey seating config (blitters extended?)  
- [ ] Photo/360 shoot access  

### For Ticketpro

- [ ] Partner API / sandbox  
- [ ] Widget embed on hcdinamo.by  
- [ ] Stable event + seat identifiers for Minsk-Arena hockey  

---

## 11. Source index (URLs)

**Primary / official**

- https://hcdinamo.by/  
- https://hcdinamo.by/tickets/  
- https://hcdinamo.by/tickets/weekdays.php  
- https://hcdinamo.by/tickets/weekend.php  
- https://www.hcdinamo.by/news/sobytiya/minskoe-dinamo-predstavlyaet-biletnuyu-i-abonementnuyu-programmy-na-sezon-2026-27/  
- https://hcdinamo.by/news/sobytiya/vse-o-rebrendinge-minskogo-dinamo/  
- https://hcdinamo.by/news/sobytiya/obnovlenie-minsk-areny-kanadskaya-ploshchadka-plavayushchie-borta-s-ekranami-i-bolshoy-mediakub/  
- https://hcdinamo.by/news/sobytiya/fakty-o-minsk-arene-kotorye-vy-mogli-ne-znat/  
- https://ticketpro.by/  
- https://ticketpro.by/ru/event/bilety-na-dinamo-minsk-vs-dinamo-moskva-4-dekabrya-2026  
- https://widget.ticketpro.by/ (public widget host)  
- https://www.minskarena.by/  
- https://www.minskarena.by/object.html  
- https://saleframe.minskarena.by/?oid=1  
- https://web.archive.org/web/20220331100215/http://www.minskarena.by/node/1  

**Reference / secondary**

- https://en.wikipedia.org/wiki/Minsk-Arena  
- https://ru.wikipedia.org/wiki/Минск-Арена  
- https://en.wikipedia.org/wiki/HC_Dinamo_Minsk  
- https://commons.wikimedia.org/wiki/Category:Minsk-Arena  
- https://www.belarus.by/en/about-belarus/architecture/minsk-arena  
- https://www.belarus.by/ru/about-belarus/architecture/minsk-arena  
- https://quberten.com/HC-Dinamo-Minsk-redesign  
- https://hockey.by/news/intervyu/news153535.html  
- https://besmart.by/projects/ticket/  
- https://truevirtualtours.com/tour/mfsk-minsk-arena  
- https://alvin-almazov.ru/stadium/minsk-arena/ (unverified scheme detail)

---

*End of research note. Next deliverable gate: obtain official arena model + Ticketpro partnership path.*
