# Hooks and cuts that work (short-form, 2026 recap)

Curated playbook for DameForma animations. Written from practice + the Protofy
benchmark notes (`05-protofy-benchmark.md`); web search for fresh trend data
happens in the trend-brief runs when the provider is available.

## Hook formulas (first 1–2 s)
1. **Pain directo**: "¿Se te rompió?" / "Esta pieza ya no se vende."
2. **POV**: "POV: el recambio imposible existe."
3. **Contradicción**: "Nadie te dice esto del PLA."
4. **Antes/después en el mismo frame**: roto vs nuevo (split o flip rápido).
5. **Pregunta imposible**: "¿Cuántas piezas caben en un metro de filamento?"
6. **Número concreto**: "3 errores que todos hacemos (también nosotros)."
7. **Confesión**: "Llevamos 12 calibraciones para esto."
8. **Curiosity gap**: "Espera al final… vale, no, el final es este."
9. **Local pride**: "Esto se fabrica en Vigo."
10. **Reto al espectador**: "¿Pieza imposible? Dímela."
11. **Sticker/tarjeta que golpea**: texto que entra con rebote violento + emoji.
12. **Loop bait**: el último frame es idéntico al primero ("cómo empieza").

Reglas: máx 8 palabras, una idea, legible en <1 s, y el payoff debe estar EN el
vídeo (no solo prometido).

## Cut techniques
- **Hard cut on the beat**: cambia el bloque de color exacto al cambiar la frase.
- **Jump cut**: quita silencios/pausas entre frases (ritmo de 2–4 s por bloque).
- **Match cut**: misma forma (círculo → engranaje → logo) para encadenar ideas.
- **Whip / zoom punch**: escala 1 → 1.06 en 80 ms al entrar un golpe de texto.
- **Slam text**: palabra clave a pantalla completa 1–2 frames en ámbar, luego al sitio.
- **Sticker rotation**: emoji entra rotando con overshoot (gracia sin ruido).
- **Stutter reveal**: la palabra aparece-duda-aparece ("¿…se rompió?").
- **Color-block transition**: fondo ink ↔ paper ↔ ámbar por sección (ya en el motor).
- **Countdown ticks**: números que cuentan (01→06) marcan secciones.
- **Hold the last frame** 0.6–1 s con logo + URL (memoria de marca).

## Rhythm recipe for a 15–30 s DameForma piece
| Beat | Duration | What happens |
|---|---|---|
| Hook | 1.5–2 s | pain/POV + slam text |
| Problem | 2–3 s | contexto con humor universal |
| Turn | 3–4 s | "la imprimimos" + impresora/engranajes/emoji |
| Payoff | 2–3 s | pieza lista + destellos + mascota feliz |
| CTA/loop | 1–2 s | pregunta + marca + URL |

**Cierre de marca (user rule, 2026-12-21):** los vídeos NO terminan con
"Dame Forma, Vigo". Cierran con **"¡Dame Forma tiene la solución!"** (voz y/o
texto), y luego la pregunta + URL.

## Do / don't for our humour
- ✅ autoburla del taller, frustraciones universales (cajón, espagueti, tornillo perdido)
- ✅ emoji como reacción, 1 por tarjeta, wiggle ≤ 6°
- ❌ burla de clientes, precios inventados, promesas de resistencia mecánica
- ❌ más de un chiste por vídeo, párrafos sobreimpresos, texto pequeño

## How this maps to our pipeline
- HTML scenes (`community/tiktok/html/`): full CSS/JS control → springs, masks, blur,
  SVG characters; captured frame-by-frame at exact 30 fps.
- Legacy PIL engine (`animate.py`): quick drafts; same brand tokens.
- Voice: `edge-tts` neural Spanish voices (natural) > SAPI fallback.
