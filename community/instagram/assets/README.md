# Meme / image assets

Generated locally (no paid model) with `../make-memes.py` from the website's
concept images in `public/images/`. Re-run after editing text there.

| File | Image source | Caption concept |
|---|---|---|
| `meme-modular-cajon.jpg` | `modular-organizer.webp` | "Todos tenemos un cajón así" → organizador a medida |
| `meme-recambio-urgente.jpg` | `electronics-prototype.webp` | "Se me ha roto" → foto + medidas |
| `meme-boda-a-juego.jpg` | `custom-display-concept.webp` | Vuestros nombres, a juego |
| `meme-negocio-mostrador.jpg` | `counter-display.webp` | Mostrador en orden, QR donde debe estar |

All are **concept** images — captions must keep that label until real, permitted work exists.

## Variedad visual (regla 2026-12-24, usuario)
No repetir siempre el mismo escenario de taller: al generar imágenes nuevas, alternar
- escena de taller (manos, herramientas, impresora),
- **producto solo sobre fondo neutro** (pieza centrada, luz suave),
- detalle macro (acabado, capas, textura),
- composición plana/editorial (objeto + sombra).
Las imágenes IA se notan más cuando todas comparten encuadre y ambiente; variar fondo y
plano disimula el patrón y da más ritmo al feed.

## Original per-post images (2026-12-18, Gemini Nano Banana 3 in DameForma profile)
Rule: every new post gets an ORIGINAL image, no recycling of the website library.
| File | For | Notes |
|---|---|---|
| `post6-errores-original.jpeg` | #6 errores | workshop failed-print spaghetti; bars composed in `meme-errores-original.jpg` |
| `post11-boda-checklist-original.jpeg` | #11 checklist bodas | stone-walled Galicia wedding table, clean (no bars) |
| `post12-cierre-original.jpeg` | #12 cierre | workshop shelf with finished pieces, clean (no bars) |

## AI-generated scenes (DONE 2026-12-15 via Gemini, DameForma profile)
Workflow tested end-to-end: Gemini (Nano Banana 3) in `chrome-this-computer-2` →
"Download full size" (first click once went unresponsive/no file — retry worked) →
file lands in `~/Downloads/Gemini_Generated_Image*.jpeg` (895×1120) → copy into
`assets/` with a descriptive name. Then `../make-memes.py` adds text bars.
Outputs: `reel-photo-to-part.jpg`, `meme-cable-drawer-before.jpg`,
`meme-print-fail-spaghetti.jpg`, `wedding-set-concept.jpg` (+ composed covers
`reel-photo-to-part-cover.jpg`, `meme-cables-antes.jpg`, `meme-spaghetti-fail.jpg`).
**Instagram draft-upload also tested** (upload via temp-root copy, crop → edit →
caption screen reached, draft discarded, **nothing published**: profile still
"1 publicación"). Lesson: in the IG composer choose the **4:5 crop ratio**, the
default square crop cuts the top/bottom meme bars.
Original prompts used (vertical 4:5, no text in image):

1. `reel-photo-to-part.png` — "Photorealistic cozy maker workshop in Vigo, Spain. FDM 3D printer printing a small orange functional replacement part. Hands holding a broken plastic clip on one side and the finished new part on the other. Warm natural light, calipers and sketch notebook on workbench. Vertical composition, candid documentary style, no text, no logos."
2. `meme-cable-drawer-before.png` — "Humorous photorealistic messy drawer tangled with charging cables and plugs, one hand reaching in helplessly, funny dramatic light. Vertical, no faces, no text."
3. `meme-print-fail-spaghetti.png` — "Funny photorealistic 3D printer failure, orange filament spaghetti on the print bed, hand holding the curly failed print. Warm workshop. Vertical, no text."
4. `wedding-set-concept.png` — "Elegant wedding table detail, blank place cards and blank table-number stand, small cake with a simple blank topper shape, soft daylight, premium lifestyle photo. Vertical, absolutely no readable text."

## Browser note (updated 2026-12-15, pairing completed)
- Personal Chrome: `chrome-this-computer` (Thiago) — do **not** use for DameForma.
- **DameForma Chrome profile: `chrome-this-computer-2`** — paired with a one-time code
  (`browse pair`, OPencode Browse 0.4.0). Always pass `browser: "chrome-this-computer-2"`
  for DameForma work.
- Verified in that profile: Instagram logged in as admin (@dameformasolutions,
  "Editar perfil" visible) and Gemini chat usable (Nano Banana 3 banner).
- Audit at pairing: 1 post (carousel, AI-labelled, no caption/comments yet),
  0 followers / 0 following, category "Servicio de impresión", bio ends with
  "Pide presupuesto 👇" linking the homepage (consider `/es/quote/` instead).
