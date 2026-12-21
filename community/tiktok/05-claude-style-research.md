# Why Claude-made videos feel funny — and what we're missing

Research note 2026-12-21 (web search unavailable; grounded on the Anthropic
artifact docs + Remotion motion-graphics references + observed output).

## What they are
Claude "Motion" artifacts = animated explainers/charts/walkthroughs written as
HTML/CSS/JS, editable by chatting, exported as MP4/GIF. Same family as our
`html/` pipeline. So the difference isn't the renderer — it's the **writing and
the motion taste**.

## What makes them funny
1. **Punchline-first writing.** Short sentences. The joke is in the *cut*, not
   the sentence: setup in one beat, subversion in the next.
2. **Asides and parentheticals.** Talking to the viewer like a person:
   "(el drama mínimo lo pone la impresora)".
3. **Self-deprecation.** They fail on camera. We already do this well.
4. **One idea per beat, fast.** 2–4 s per beat, hard cuts; long holds kill it.
5. **Chunky, imperfect shapes.** Thick strokes, wobbly rounded boxes, sticker
   emoji, marker highlights, dashed hand-drawn arrows. Nothing looks "corporate".
6. **Spring motion with overshoot.** Things don't glide — they *snap* in,
   squash, settle. Anticipation + follow-through.
7. **Character acting.** The mascot looks at things, blinks, reacts; eyes carry
   the joke.
8. **Callbacks.** A shape from the hook returns in the punchline.
9. **Sound design.** Pops/whooshes underline jokes (we can synthesize simple
   ones with ffmpeg if we want).

## What we're missing
- Character *acting* (we have a mascot but it mostly idles).
- Punchline-first scripts (ours are informative first).
- Doodle imperfection (our cards are clean; theirs are sketchy).
- Sound effects.
- Faster cuts and staggered text (one word at a time, not a block).
- Visual gags (things colliding, falling, looking at each other).

## Action list for our template
1. Write beats as joke → turn → punchline, not as feature lists.
2. Stagger word-by-word reveals with 40–80 ms offsets.
3. Add acting: eyes track the emoji/object; arm points at the card.
4. Add one visual gag per video (falling piece, escaping screw, printer burp).
5. Sketchy borders: asymmetric border-radius + 1px jitter + dashed arrows.
6. One callback per video (hook object reappears at the end).
7. Optional SFX: short synthesized pops/boings via ffmpeg (no copyright issue).

Applied to the promo: `html/scene-promo.html` (see samples/06-html-promo.mp4).
