"""Explicativo 30 s (v2 motion-graphics): ¿Qué se puede fabricar con una impresora 3D?
Render: python animate.py scenes/02-que-podemos-fabricar.py
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from animate import (AMBER, INK, PAPER, SAGE, Bar, Card, ChapterDots, Dots,
                     Emoji, Highlight, ImageLayer, Ring, Text)  # noqa: E402

# bg, card, text, accent, num, title, sub, emoji
SECTIONS = [
    (PAPER, INK, PAPER, AMBER, "01", "Recambios\ny adaptadores", "la pieza que ya no se vende", "🔧"),
    (AMBER, INK, PAPER, PAPER, "02", "Soportes\ny señalética", "QR, carta, expositores", "📋"),
    (INK, AMBER, INK, PAPER, "03", "Bodas y eventos", "toppers, marcasitios, mesa a juego", "💍"),
    (SAGE, PAPER, INK, AMBER, "04", "Prototipos", "carcasas y piezas de prueba", "🧪"),
    (PAPER, INK, PAPER, AMBER, "05", "Organización", "cajones modulares, taller y escritorio", "🗂️"),
    (AMBER, INK, PAPER, PAPER, "06", "¡Y lo que se te ocurra!", "empieza con una foto o unas medidas", "💡"),
]

STARTS = [3.6 + i * 3.65 for i in range(len(SECTIONS))]
END_CARD = STARTS[-1] + 3.65
DURATION = 30.0

layers = [
    # ---- Hook ----
    ChapterDots(times=STARTS, y=110, start=0, fin=0),
    Dots(cx=540, cy=660, n=14, spread=420, start=0.15, end=3.4, seed=3),
    Emoji("🖨️", y=420, size=170, start=0.2, end=3.4, wiggle=3.0),
    Highlight(y=880, w=300, h=96, color=AMBER, start=0.9, end=3.4),
    Text("¿Qué se puede fabricar\ncon una impresora 3D?", y=690, size=96, color=PAPER,
         start=0.35, end=3.4, anim="pop", fin=0.55),
]

# ---- Sections ----
for i, ((bg, card, txt, accent, num, title, sub, emo), t) in enumerate(zip(SECTIONS, STARTS)):
    end = t + 3.4
    layers += [
        Text(num, y=470, size=46, color=accent, start=t + 0.05, end=end, anim="slide_up", fin=0.3),
        Card(y=780, w=880, h=500, fill=card, start=t + 0.1, end=end, fin=0.5, wiggle=1.1),
        Emoji(emo, y=665, size=170, start=t + 0.3, end=end, wiggle=4.0),
        Text(title, y=830, size=80, color=txt, max_w=740, start=t + 0.4, end=end,
             anim="pop", fin=0.45),
        Text(sub, y=985, size=42, color=txt, weight="regular", max_w=740,
             start=t + 0.75, end=end, anim="slide_up", fin=0.4),
    ]
    if i in (0, 3):
        layers.append(Dots(cx=540, cy=780, n=12, spread=520, start=t + 0.2, end=t + 1.6,
                           seed=10 + i, colors=(AMBER, PAPER, SAGE)))

# ---- End card ----
es = END_CARD
layers += [
    Dots(cx=540, cy=900, n=16, spread=460, start=es + 0.3, end=es + 1.8, seed=21),
    ImageLayer("public/images/brand/dameforma-brand-mark-144.webp", y=760,
               height=170, start=es + 0.2, fin=0.5),
    Text("DAMEFORMA", y=940, size=84, color=PAPER, start=es + 0.6,
         anim="typewriter", fin=0.7),
    Text("Diseño e impresión 3D a medida · Vigo", y=1040, size=36, color=PAPER,
         weight="regular", start=es + 1.0, anim="static", fin=0.4),
    Card(y=1180, w=640, h=110, radius=55, fill=AMBER, start=es + 1.4, fin=0.45),
    Text("dameforma.github.io", y=1180, size=44, color=INK, start=es + 1.55,
         anim="pop", fin=0.4),
]

bg_segments = [(0, STARTS[0], INK)]
for (sec, t) in zip(SECTIONS, STARTS):
    bg_segments.append((t, t + 3.65, sec[0]))
bg_segments.append((END_CARD, DURATION, INK))

scene = dict(duration=DURATION, bg=INK, bg_segments=bg_segments, layers=layers,
             speed=1.15, voice_rate=2,
             narration=[
                 (0.4, "¿Qué se puede fabricar con una impresora 3D?"),
                 (3.8, "Recambios y adaptadores."),
                 (7.45, "Soportes y señalética."),
                 (11.1, "Bodas y eventos, todo a juego."),
                 (14.75, "Prototipos antes de fabricar."),
                 (18.4, "Organización para el taller."),
                 (22.05, "¡Y lo que se te ocurra! Una foto y unas medidas."),
                 (26.2, "¡Dame Forma tiene la solución!"),
             ])
