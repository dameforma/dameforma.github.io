# TikTok / Reels — 2D animation kit

Simple, on-brand 2D motion pieces (1080x1920, 30 fps, H.264) rendered locally,
published manually. Part of the human-usage policy: **no automation touches the
TikTok account** — drafts are prepared here, the user posts (and adds the
trending sound in-app, which is what the algorithm rewards anyway).

## Brand tokens (mirror of `src/styles/global.css`)
| Token | Hex | Use |
|---|---|---|
| Ink | `#182c36` | dark background, text on paper |
| Paper | `#f3f0e9` | light background, text on ink |
| Amber | `#e7b76b` | accent, highlights, progress bar |
| Sage | `#52645b` | secondary text/details |
| Cream | `#fffdf8` | pure text on dark |

Fonts: Segoe UI Bold / Regular / Light (system stack, same look as the web).

## Structure
```
community/tiktok/
├── animate.py        # engine: scenes -> MP4 via Pillow + bundled ffmpeg
├── scenes/           # one .py per animation (scene DSL, see docstring)
│   ├── 01-hook-roto.py
│   ├── 02-que-podemos-fabricar.py
│   └── 03-fun-demo.py
├── html/             # high-quality HTML/CSS/JS scenes (captured frame-by-frame)
│   ├── scene-hook.html
│   ├── scene-explainer.html
│   └── scene-promo.html
├── samples/          # rendered MP4s for review
├── 02-trends.md      # trend notes from the trend brief runs
├── 03-viral-prompt.md       # reusable viral guidelines prompt
├── 04-hooks-and-cuts.md    # hook formulas + cut techniques playbook
├── 05-claude-style-research.md  # why Claude-made videos feel funny + gap list
└── README.md
```

## Create a new animation
1. Copy a scene: `scenes/01-hook-roto.py` → `scenes/NN-slug.py`.
2. Layers available: `Text` (anim: `pop`, `slide_up`, `slide_down`, `typewriter`,
   `static`), `Card` (rounded box with shadow + wiggle), `Highlight` (marker stroke
   behind a word), `Emoji` (color emoji, pop/wiggle), `Character` (blob mascot:
   bounce, blink, wave, moods smile/wow/hmm), `Gear` (spinning cog), `Printer`
   (FDM printer with moving head + growing print), `SpeechBubble` (dialogue),
   `Sparkles` (twinkling stars), `Bar` (amber accent line), `Ring` (self-drawing
   circle), `Arrow` (hand-drawn curved arrow), `Dots` (confetti burst),
   `ChapterDots` (section progress dots), `ImageLayer` (brand mark / PNG), plus the
   automatic `Progress` bar. Backgrounds can change per block with
   `scene["bg_segments"] = [(start, end, color), ...]`.
3. Every layer takes `start`/`end`/`fin` (fade-in) / `fout`. Omit `end` to stay
   on screen until the end.
4. Scene-level options: `speed=1.15` (global tempo: animation + narration times
   scale together), `voice_rate=2` (SAPI speed), `subframes=3` (temporal
   supersampling: averages 3 sub-frames per output frame for smoother motion),
   `watermark=True` (default ON: brand pill with mark + DAMEFORMA on every frame),
   `narration=[(start_s, text), ...]`.
5. Render: `cd community/tiktok; python animate.py scenes/NN-slug.py samples/NN-slug.mp4`
6. Verify frames: extract stills with ffmpeg (`imageio_ffmpeg.get_ffmpeg_exe()`)
   before publishing.

## Publishing rules (manual)
- Vertical 1080x1920, 6–10 s hooks; text big enough to read in 3 seconds.
- **Voice: neural Spanish TTS** via edge-tts (es-ES-AlvaroNeural, natural) with
  Windows SAPI (Microsoft Helena) as offline fallback, driven by
  `scene["narration"] = [(start_s, text), ...]` in animate.py. Keep lines short so
  they fit between beats.
- The user still adds the trending sound **inside the TikTok app** if wanted
  (never embed audio here beyond the TTS voiceover).
- Caption: hook sentence + 1 question + 3–5 hashtags; AI assets get the caption
  line "Animación de concepto generada con IA." and the platform AI label.
- No prices, no guarantees, no invented client work; concepts stay concepts.
- One post/day max, human pacing.

## Trend agent
`aut_289e44e01001C83HpjutiKYhzW` (DameForma TikTok trend brief, Tue/Thu 12:00):
**repo-only web research** (never TikTok itself), appends blended general +
3D-printing/maker trend notes and 3 hook ideas to `02-trends.md`. The user picks
what becomes an animation.
