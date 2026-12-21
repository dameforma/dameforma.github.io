"""Hook de ejemplo: pieza rota -> foto + medidas -> marca.
Render: python animate.py scenes/01-hook-roto.py
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from animate import (AMBER, INK, PAPER, SAGE, Bar, ImageLayer, Ring, Text)  # noqa: E402

scene = dict(
    duration=8.0,
    speed=1.15,
    voice_rate=2,
    bg=INK,
    narration=[
        (0.5, "¿Se te rompió?"),
        (2.8, "No hace falta archivo 3D."),
        (4.0, "Una foto y cuatro medidas."),
        (5.5, "¡Dame Forma tiene la solución!"),
    ],
    layers=[
        Ring(cx=540, cy=640, r=300, width=4, color=SAGE, start=0.1, spin=6.0, fin=1.4),
        Text("¿Se te rompió?", y=640, size=130, color=PAPER, start=0.3, end=2.4,
             anim="pop", fin=0.55),
        Bar(y=790, width=520, start=1.2, fin=0.5),
        Text("No hace falta\narchivo 3D.", y=960, size=76, color=AMBER, start=2.6,
             anim="slide_up", fin=0.45),
        Text("Una foto + cuatro medidas.", y=1180, size=54, color=PAPER,
             weight="regular", start=3.6, anim="slide_up", fin=0.45),
        ImageLayer("public/images/brand/dameforma-brand-mark-144.webp", y=1420,
                   height=150, start=4.8, fin=0.5),
        Text("DAMEFORMA", y=1580, size=72, color=PAPER, start=5.3,
             anim="typewriter", fin=0.8),
        Text("Impresión 3D a medida · Vigo", y=1670, size=34, color=SAGE,
             weight="regular", start=5.8, anim="static", fin=0.4),
    ],
)
