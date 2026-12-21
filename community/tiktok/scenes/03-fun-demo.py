"""Demo divertida 12 s: mascota, impresora 3D animada, engranajes, bocadillo, destellos.
Render: python animate.py scenes/03-fun-demo.py
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from animate import (AMBER, INK, PAPER, SAGE, Bar, Character, Gear, Printer,
                     Sparkles, SpeechBubble, Text)  # noqa: E402

scene = dict(
    duration=12.0,
    speed=1.15,
    voice_rate=2,
    bg=INK,
    bg_segments=[(0, 4.2, INK), (4.2, 8.4, PAPER), (8.4, 12.0, INK)],
    narration=[
        (0.5, "¿Se rompió otra vez?"),
        (2.2, "Tranqui, tiene arreglo."),
        (4.8, "La imprimimos."),
        (9.0, "¡Lista! ¡Dame Forma tiene la solución!"),
    ],
    layers=[
        # -- 0-4.2s: la pieza se rompe --
        Character(y=1250, size=260, body=AMBER, mood="hmm", start=0.2, end=4.2, wave=1),
        SpeechBubble("¿Se rompió otra vez?", y=780, w=620, start=0.8, end=4.2,
                     tail=(-80, 80)),
        Text("¡CRAC!", y=560, size=100, color=PAPER, start=1.8, end=3.4,
             anim="pop", fin=0.4),
        # -- 4.2-8.4s: a imprimir --
        Printer(y=1060, scale=1.0, color=INK, accent=AMBER, print_start=4.6,
                print_end=8.0, start=4.4, end=8.4, fin=0.4),
        Gear(cx=900, cy=1430, r=80, teeth=8, color=SAGE, spin=2.2, start=4.6, end=8.4),
        Gear(cx=180, cy=1460, r=55, teeth=7, color=AMBER, spin=-2.6, start=4.9, end=8.4),
        Text("imprimiendo…", y=560, size=54, color=INK, start=4.8, end=8.2,
             anim="slide_up", fin=0.4),
        # -- 8.4-12s: ¡lista! --
        Text("¡Lista!", y=790, size=120, color=AMBER, start=8.8, end=11.6,
             anim="pop", fin=0.45),
        Sparkles(cx=540, cy=790, start=8.9, end=11.4, n=10, spread=300),
        Character(mood="smile", start=8.7, y=1330, size=260, body=SAGE, wave=1),
        Bar(y=980, start=9.3, width=440),
        Text("DAMEFORMA · dameforma.github.io", y=1060, size=38, color=PAPER,
             weight="regular", start=9.6, anim="static", fin=0.4),
    ],
)
