# DAMEFORMA — Instagram Community Manager Playbook

Owner settings confirmed 2026-12-15:
- **Approval:** draft-first. Nothing publishes, and no DM/comment is sent, without approval.
- **Language:** Spanish first. Occasional Galician touches. English only when a post is deliberately technical/international.
- **Cadence:** steady — 3 feed posts/week + light Stories + engagement sessions.

## 1. What the research found

### The business (source: `src/data/content.ts`, live site)
DAMEFORMA is a remote product-design, 3D-printing and prototyping studio based in Vigo, serving Spain and Europe. Trilingual ES/GL/EN. 20+ years of experience claimed on site. Core promise: *"Empieza con una foto o unas medidas — no necesitas un archivo 3D."*

Service lines that can become content pillars:
1. **Business:** QR/menu/tablet stands, counter accessories, signage, adapters.
2. **Events:** cake toppers, place cards, table numbers, ring holders, guest favours.
3. **Engineering/prototyping:** replacement parts, jigs, enclosures, ESP32/Arduino/Raspberry Pi prototypes.
4. **Modular organisation:** drawer organisers, trays, desk/workshop systems.
5. **Textile:** patches, emblems, accessories (validate per project).
6. **Materials expertise:** FDM PLA, PETG, ABS, ASA, TPU, PC, PA (nylon), carbon-fibre composites when needed.

### The Instagram account today (checked 2026-12-15 in browser)
- `@dameformasolutions` — "Dame Forma"
- **0 followers / 0 following / 1 post** (carousel, 15 Dec 2026)
- Bio snippet visible: *"Estudio de diseño e impresión 3D a medida · Vigo / Bodas, prototipos, recambios y pequeñas series / Pide presupuesto..."*
- The live website footers already link to `https://www.instagram.com/dameformasolutions/`
- **Browser state (updated after pairing):** DameForma Chrome profile is paired as
  `chrome-this-computer-2` (one-time `browse pair` code). In that profile Instagram is
  **logged in as admin** and Gemini is usable. The other paired browser
  (`chrome-this-computer`) is the personal profile — never use it for DameForma.
  Always pass `browser: "chrome-this-computer-2"`.
- **Verified account details:** category "Servicio de impresión", 1 publication
  (AI-labelled carousel, no caption/comments yet), bio: *"Estudio de diseño e impresión
  3D a medida · Vigo / Bodas, prototipos, recambios y pequeñas series / Pide presupuesto 👇"*
  linking `https://dameforma.github.io` (homepage — consider switching the link to `/es/quote/`).
  First admin tasks: bio/link tidy-up (§5) and giving the existing post a caption or a pinned intro post.

### What works for accounts like this (general principles, to be validated with *your* Insights)
- **Video process beats static product shots** for makers: a 20–40s Reel of a part going from screen/photo/problem to printed object explains the service faster than any caption.
- **Problem-first hooks:** "¿Ese clip que se rompió un viernes?" stops thumbs better than "Nueva pieza disponible".
- **Saves and shares are the quality signals** for educational/service content (material guides, "how to start" carousels), not just likes.
- **Consistency at a sustainable cadence** beats bursts: 3 good posts/week you can maintain for months will outperform 10 posts in one week followed by silence.
- **Local + niche targeting:** growth here is not viral fame; it is qualified people in Galicia/Spain — hospitality businesses, workshops, couples, makers — who then ask for a quote.
- Posting times, Reel vs carousel performance, etc. are **hypotheses to test in Insights over the first 4 weeks**, not guarantees. We review monthly and adjust.

## 2. Positioning in one line

> Piezas a medida, diseñadas y fabricadas para tu proyecto — empieza con una foto o unas medidas.

Instagram translation: we turn *"esto se ha roto / no lo encuentro / necesito que sujete esto"* into a physical, useful object.

## 3. Tone: respectful, funny, professional

The humour targets **universal frustrations**, never people:
- ✅ "El cajón de los cables: ese ecosistema que todos domesticamos mal."
- ✅ "La pieza que se rompió justo antes de abrir el negocio. Clásico."
- ✅ Self-deprecating workshop humour: failed prints, spaghetti, layer lines.
- ❌ Mocking a client's idea, spelling, budget, or a competitor.
- ❌ Forcing memes that need a paragraph to explain; humour must land in 3 seconds.
- ❌ Medical, legal, safety-critical or load-bearing promises. For functional parts we say "valoramos tu caso", never "aguantará X kg seguro".
- ❌ Fake social proof. Website images are **concepts** ("Concepto de diseño · No es un encargo real") and Instagram must say so too until real, permitted client work exists.

Voice: warm, Galician-direct, competent. Short sentences. One light joke maximum per caption, then the useful part.

### Anti-pattern rule — corporate, but not templated (user, 2026-12-24)
A very marked, repeated message pattern reads as ideal corporate copy, but it is also a
bot fingerprint (identical openings, structures, closers, emoji and hashtag habits are
easy to detect). Consistency must live in the **values, facts and disclosures**, not in
identical syntax. Before drafting/sending any text, check the last ~5 published/sent
texts (06-published-log.md, 08-trends-log.md, 16-interaction-drafts.md) and vary:
- opening type (statement, detail, question, scene, impersonal) and sentence count/length;
- structure: do NOT use problem → solution → question in every IG/LinkedIn caption;
- closers/CTAs: avoid recurring formulas ("Te leo 👇", "¿Cuál es tu …?") more than once in a row;
- emoji: sometimes none, sometimes mid-text; never the same emoji sequence;
- hashtags: count (IG 2–5, LinkedIn 3–5), order and wording rotated, not a fixed block;
- line breaks, Galician touches and first-person/plural vs impersonal voice.
The AI disclosure line itself stays exact ("Imagen de concepto generada con IA.") —
its placement may vary. Variation stays inside brand voice; never vary facts, claims,
prices, deadlines or the no-mocking rule. If two texts in a row feel interchangeable,
rewrite the new one before sending.

## 4. Audiences (in priority order)

1. **Local businesses** (Vigo/Galicia hospitality, retail, workshops, studios): stands, signage, adapters, small series.
2. **People with a broken/missing part:** replacement piece, adapter, enclosure.
3. **Couples & event organisers:** matching table set, toppers, favours.
4. **Makers / startups prototyping:** first testable version, electronics enclosures.
5. **Home organisers:** drawers, desks, workshops.

## 5. Profile fix checklist (Week 1, before pushing traffic)
- [x] Professional account, category "Servicio de impresión" (verified 2026-12-15), location Vigo on posts.
- [x] Profile photo: brand mark (verified present).
- [x] Bio rewritten 2026-12-15 (143/150): `Estudio de diseño e impresión 3D a medida · Vigo / Bodas, prototipos, recambios y series cortas / Pide presupuesto 👇 dameforma.github.io/es/quote/`
- [x] Quote link: website field is locked on web ("Solo puedes editar tus enlaces en móviles"), so the `/es/quote/` URL lives in the bio text. Optionally set the real Website field + contact buttons in the Instagram mobile app.
- [ ] Highlights: `Empieza aquí`, `Proceso`, `Materiales`, `Bodas`, `Empresas`, `FAQ` — needs Stories first (create via Story archive after first story cycle, ~Week 2+).
- [ ] Pinned posts (once 3–6 exist): 1) what we do, 2) how to start, 3) best process Reel. NOTE: pinning is not offered in the web post menu (mobile app only, checked 2026-12-15) — do it in-app.
- [x] Contact email public on website/footer + GBP; IG contact buttons via mobile app (above).
- [x] First post caption added 2026-12-15 ("Así empieza DAMEFORMA…", AI label + Vigo location). Día 1 post published same day (see `06-published-log.md`).
- [x] **Website Instagram carousel — DONE 2026-12-15:** homepage section
  "04 / Instagram" (`src/components/InstagramCarousel.astro`, data in
  `src/data/instagram.ts`, images in `public/images/instagram/`). Static/manual sync
  from `06-published-log.md`, no third-party IG scripts. **Refresh rule:** after each
  published post, add its card (newest first, keep ~6) via the publisher run.

## 6. Operating workflow (draft-first)

1. **You drop raw material** whenever: a quick phone photo/video, a broken part, a sketch, a "mira esto" message. No need to polish it.
2. **I return a draft pack:** hook, script or carousel slides, caption, hashtags, cover text, CTA, best post slot.
3. **You publish** (scheme agreed 2026-12-18: "you draft it and notify me, I hit publish") —
   max 1 post/day, ≥24h apart. No automation touches IG/LinkedIn (see `07-automation.md`).
4. **I log results weekly:** reach, saves/shares, profile visits, link clicks, conversations started → quote requests. Monthly: keep/kill/adjust pillars.
5. **Escalation to you, always:** prices and deadlines, complaints, legal/safety parts, any collaboration/gift request, anyone asking to buy an STL licence, press.

## 7. Rules of the house
- Concepts are labelled concepts. Real client work only with permission.
- **Pacing & platform safety (2026-12-17):** Instagram flagged automated activity
  after the 2026-12-16 same-day burst. All posting/engagement is now manual and
  human-paced: max 1 post/day, ≥24h apart, varied times, no bursts; engagement
  windows (Mon/Wed/Fri, 15 min) are done by the user on mobile or by an assisted
  in-session run with user approval. No automation touches IG/LinkedIn
  (see `07-automation.md` human-usage policy).
- STL files: we only print files the client owns/has a licence for — say it, don't be shy.
- No mass following/unfollowing, no bought followers, no comment pods, no cold DM spam.
- Every public reply is written as if the client's future boss is reading it (because sometimes they are).
- Accessibility: alt text on posts, captions/subtitles on Reels, hashtags after the caption, not inside sentences.

## 8. Success = qualified conversations, not vanity
90-day goal shape: a recognisable local/niche presence, 12–20 solid posts, a Highlights system, and a trickle of quote conversations attributable to Instagram. Follower count is reported, but decisions are made on saves/shares, profile→link clicks, and quote requests.
