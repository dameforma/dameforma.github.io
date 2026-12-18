"""Explicativo 30 s: ¿Qué se puede fabricar con una impresora 3D?
Render: python animate.py scenes/02-que-podemos-fabricar.py
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from animate import (AMBER, INK, PAPER, SAGE, Bar, ImageLayer, Ring, Text)  # noqa: E402

SECTIONS = [
    ("01", "Recambios y adaptadores", "la pieza que ya no se vende"),
    ("02", "Soportes y señalética", "QR, carta, expositores"),
    ("03", "Bodas y eventos", "toppers, marcasitios, mesa a juego"),
    ("04", "Prototipos", "carcasas y piezas de prueba antes de fabricar"),
    ("05", "Organización", "cajones modulares, taller y escritorio"),
    ("06", "¡Y lo que se te ocurra!", "empieza con una foto o unas medidas"),
]

layers = [
    Text("¿Qué se puede fabricar\ncon una impresora 3D?", y=640, size=100, color=PAPER,
         start=0.3, end=3.4, anim="pop", fin=0.55),
    Bar(y=880, width=520, start=0.9, end=3.4, fin=0.5),
]

t = 3.6
for i, (num, title, sub) in enumerate(SECTIONS):
    end = t + 3.6
    if i % 2 == 0:
        layers.append(Ring(cx=540, cy=620, r=290, width=4, color=SAGE,
                           start=t, end=end, fin=0.9))
    else:
        layers.append(Bar(y=540, width=420, start=t, end=end, fin=0.5))
    layers.append(Text(num, y=430, size=44, color=AMBER, weight="bold",
                       start=t + 0.1, end=end, anim="slide_up", fin=0.3))
    layers.append(Text(title, y=640, size=88, color=PAPER,
                       start=t + 0.2, end=end, anim="pop", fin=0.5))
    layers.append(Text(sub, y=840, size=46, color=PAPER, weight="regular",
                       start=t + 0.6, end=end, anim="slide_up", fin=0.4))
    t = end + 0.05

es = t
layers += [
    ImageLayer("public/images/brand/dameforma-brand-mark-144.webp", y=760,
               height=170, start=es + 0.2, fin=0.5),
    Text("DAMEFORMA", y=940, size=84, color=PAPER, start=es + 0.6,
         anim="typewriter", fin=0.7),
    Text("Diseño e impresión 3D a medida · Vigo", y=1040, size=36, color=PAPER,
         weight="regular", start=es + 1.0, anim="static", fin=0.4),
    Text("dameforma.github.io", y=1160, size=44, color=AMBER, start=es + 1.4,
         anim="pop", fin=0.4),
]

scene = dict(duration=30.0, bg=INK, layers=layers)
