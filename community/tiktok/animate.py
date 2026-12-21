"""DameForma 2D animation engine for TikTok / Reels.

Brand tokens mirror src/styles/global.css. Renders 1080x1920 @30fps to MP4
(H.264, yuv420p) with the ffmpeg bundled by imageio-ffmpeg.

Usage:
    python animate.py scenes/01-hook-roto.py [out.mp4]

A scene is a Python module exposing `scene` = dict:
    scene = dict(
        duration=7.0,
        bg=INK,
        layers=[
            Text("¿Se te rompió?", y=760, size=120, color=PAPER, start=0.2, end=1.6, anim="pop"),
            ...
        ],
    )
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import importlib.util
import math
import random
import subprocess
import sys

import imageio_ffmpeg

W, H, FPS = 1080, 1920, 30
ROOT = Path(__file__).resolve().parents[2]

# ---- Brand tokens (src/styles/global.css) ----
INK = (24, 44, 54)       # #182c36
PAPER = (243, 240, 233)  # #f3f0e9
AMBER = (231, 183, 107)  # #e7b76b
SAGE = (82, 100, 91)     # #52645b (contrast-safe)
CREAM = (255, 253, 248)

FONTS = {
    "bold": r"C:\Windows\Fonts\segoeuib.ttf",
    "regular": r"C:\Windows\Fonts\segoeui.ttf",
    "light": r"C:\Windows\Fonts\segoeuil.ttf",
    "emoji": r"C:\Windows\Fonts\seguiemj.ttf",
}

_cache = {}


def font(weight, size):
    key = (weight, size)
    if key not in _cache:
        _cache[key] = ImageFont.truetype(FONTS[weight], size)
    return _cache[key]


# ---- Easing ----
def clamp01(t):
    return max(0.0, min(1.0, t))


def ease_out_cubic(t):
    t = clamp01(t)
    return 1 - (1 - t) ** 3


def ease_in_out_cubic(t):
    t = clamp01(t)
    return 4 * t ** 3 if t < 0.5 else 1 - (-2 * t + 2) ** 3 / 2


def out_back(t, s=1.6):
    t = clamp01(t)
    return 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2


def ease_out_quint(t):
    t = clamp01(t)
    return 1 - (1 - t) ** 5


def lerp(a, b, t):
    return a + (b - a) * t


def mix(c1, c2, t):
    t = clamp01(t)
    return tuple(round(lerp(a, b, t)) for a, b in zip(c1, c2))


def wrap(draw, text, fnt, max_w):
    words, lines, cur = text.split(), [], ""
    for word in words:
        trial = f"{cur} {word}".strip()
        if draw.textlength(trial, font=fnt) <= max_w:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


# ---- Layers ----
class Layer:
    """Base layer: visible from `start`, fades in over `fin`, out after `end`."""
    def __init__(self, start=0.0, end=None, fin=0.5, fout=0.3):
        self.start, self.end, self.fin, self.fout = start, end, fin, fout

    def local(self, t):
        """Returns (progress 0..1 of fade-in, alpha 0..1) or None if hidden."""
        if t < self.start:
            return None
        if self.end is not None and t > self.end:
            return None
        pin = clamp01((t - self.start) / self.fin) if self.fin else 1.0
        alpha = 1.0
        if self.end is not None and t > self.end - self.fout:
            alpha = clamp01((self.end - t) / self.fout)
        return pin, alpha

    def draw(self, frame, t):
        raise NotImplementedError


class Text(Layer):
    def __init__(self, text, y, size=90, color=PAPER, weight="bold", anim="pop",
                 x=None, max_w=920, align="center", line_gap=1.15, letter=None, **kw):
        super().__init__(**kw)
        self.text, self.y, self.size, self.color = text, y, size, color
        self.weight, self.anim, self.x, self.max_w = weight, anim, x, max_w
        self.align, self.line_gap = align, line_gap
        self.letter = letter if letter is not None else 0
        self._cache = None

    def _render(self):
        if self._cache is not None:
            return self._cache
        f = font(self.weight, self.size)
        probe = ImageDraw.Draw(Image.new("RGBA", (10, 10)))
        lines = []
        for para in self.text.split("\n"):
            lines.extend(wrap(probe, para, f, self.max_w) or [""])
        lh = int(self.size * self.line_gap)
        w = int(max((probe.textlength(ln, font=f) for ln in lines), default=0)) + 40
        im = Image.new("RGBA", (max(w, 10), lh * len(lines) + 20), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        y = 10
        for ln in lines:
            lw = d.textlength(ln, font=f)
            x = (im.width - lw) / 2 if self.align == "center" else 10
            d.text((x, y), ln, font=f, fill=self.color + (255,))
            y += lh
        self._cache = im
        return im

    def draw(self, frame, t):
        vis = self.local(t)
        if not vis:
            return
        pin, alpha = vis
        im = self._render()
        if self.anim == "pop":
            s = out_back(pin)
            k = lerp(0.6, 1.0, s)
            im = im.resize((max(1, int(im.width * k)), max(1, int(im.height * k))), Image.LANCZOS)
            dy = 0
        elif self.anim == "slide_up":
            dy = int(lerp(70, 0, ease_out_quint(pin)))
        elif self.anim == "slide_down":
            dy = int(lerp(-70, 0, ease_out_quint(pin)))
        elif self.anim == "typewriter":
            frac = ease_in_out_cubic(pin)
            cutoff = int(im.width * frac)
            mask = Image.new("L", im.size, 0)
            ImageDraw.Draw(mask).rectangle([0, 0, cutoff, im.height], fill=255)
            im = im.copy()
            im.putalpha(Image.composite(im.getchannel("A"), Image.new("L", im.size, 0), mask))
            dy = 0
        else:  # static
            dy = 0
        if alpha < 1:
            im = im.copy()
            a = im.getchannel("A").point(lambda v: int(v * alpha))
            im.putalpha(a)
        x = (W - im.width) // 2 if self.x is None else self.x
        frame.paste(im, (x, self.y + dy - im.height // 2), im)


class Bar(Layer):
    """Amber accent bar that grows horizontally."""

    def __init__(self, y, width=560, height=12, color=AMBER, grow=0.6, **kw):
        kw.setdefault("fin", grow)
        super().__init__(**kw)
        self.y, self.width, self.height, self.color = y, width, height, color

    def draw(self, frame, t):
        vis = self.local(t)
        if not vis:
            return
        pin, alpha = vis
        w = int(self.width * ease_out_cubic(pin))
        ov = Image.new("RGBA", frame.size, (0, 0, 0, 0))
        ImageDraw.Draw(ov).rectangle(
            [(W - w) // 2, self.y, (W + w) // 2, self.y + self.height],
            fill=self.color + (int(255 * alpha),))
        frame.paste(ov, (0, 0), ov)


class Ring(Layer):
    """Circle outline that draws itself on, optional rotation drift."""

    def __init__(self, cx, cy, r=180, width=6, color=AMBER, spin=0.0, **kw):
        kw.setdefault("fin", 1.0)
        super().__init__(**kw)
        self.cx, self.cy, self.r, self.width, self.color, self.spin = cx, cy, r, width, color, spin

    def draw(self, frame, t):
        vis = self.local(t)
        if not vis:
            return
        pin, alpha = vis
        ov = Image.new("RGBA", frame.size, (0, 0, 0, 0))
        d = ImageDraw.Draw(ov)
        end = lerp(-90, 270, ease_in_out_cubic(pin)) + self.spin * (t - self.start)
        c = self.color + (int(255 * alpha),)
        box = [self.cx - self.r, self.cy - self.r, self.cx + self.r, self.cy + self.r]
        if pin < 1:
            d.arc(box, -90, end, fill=c, width=self.width)
        else:
            d.ellipse(box, outline=c, width=self.width)
        frame.paste(ov, (0, 0), ov)


class ImageLayer(Layer):
    """PNG/WebP with transparency, pop or fade animation, optionally anchored."""

    def __init__(self, path, y, height=160, anim="pop", x=None, **kw):
        super().__init__(**kw)
        self.im = Image.open(ROOT / path).convert("RGBA")
        k = height / self.im.height
        self.im = self.im.resize((int(self.im.width * k), height), Image.LANCZOS)
        self.y, self.anim, self.x = y, anim, x

    def draw(self, frame, t):
        vis = self.local(t)
        if not vis:
            return
        pin, alpha = vis
        im = self.im
        if self.anim == "pop":
            k = lerp(0.5, 1.0, out_back(pin))
            im = im.resize((max(1, int(im.width * k)), max(1, int(im.height * k))), Image.LANCZOS)
        if alpha < 1:
            a = im.getchannel("A").point(lambda v: int(v * alpha))
            im = im.copy()
            im.putalpha(a)
        x = (W - im.width) // 2 if self.x is None else self.x
        frame.paste(im, (x, self.y - im.height // 2), im)


class Progress(Layer):
    """Thin amber bar showing overall video progress (bottom edge)."""

    def __init__(self, duration, height=10, color=AMBER):
        super().__init__(start=0, fin=0)
        self.duration, self.height, self.color = duration, height, color

    def draw(self, frame, t):
        w = int(W * clamp01(t / self.duration))
        ImageDraw.Draw(frame).rectangle([0, H - self.height, w, H], fill=self.color)


# ---- Motion-graphics pieces ----
class Card(Layer):
    """Rounded box with shadow that pops in; optional wiggle rotation."""

    def __init__(self, y, w=860, h=460, fill=PAPER, radius=44, outline=None,
                 anim="pop", rotate=0.0, wiggle=0.0, shadow=True, **kw):
        super().__init__(**kw)
        self.y, self.w, self.h, self.fill, self.radius = y, w, h, fill, radius
        self.outline, self.anim, self.rotate, self.wiggle = outline, anim, rotate, wiggle
        self.shadow = shadow

    def draw(self, frame, t):
        vis = self.local(t)
        if not vis:
            return
        pin, alpha = vis
        k = lerp(0.6, 1.0, out_back(pin, 1.8))
        w, h = max(2, int(self.w * k)), max(2, int(self.h * k))
        pad = 90
        im = Image.new("RGBA", (w + pad, h + pad), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        x0, y0 = pad // 2, pad // 2
        if self.shadow:
            d.rounded_rectangle([x0 + 8, y0 + 18, x0 + w + 8, y0 + h + 18],
                                radius=int(self.radius * k), fill=(8, 16, 20, 90))
        d.rounded_rectangle([x0, y0, x0 + w, y0 + h], radius=int(self.radius * k),
                            fill=self.fill + (int(255 * alpha),),
                            outline=(self.outline + (int(255 * alpha),)) if self.outline else None,
                            width=6 if self.outline else 0)
        ang = self.rotate + self.wiggle * math.sin((t - self.start) * 5.0)
        if abs(ang) > 0.05:
            im = im.rotate(ang, resample=Image.BICUBIC)
        frame.paste(im, ((W - im.width) // 2, self.y - im.height // 2), im)


class Highlight(Layer):
    """Marker-style rounded stroke behind a word."""

    def __init__(self, y, w=420, h=70, color=AMBER, radius=18, **kw):
        kw.setdefault("fin", 0.45)
        super().__init__(**kw)
        self.y, self.w, self.h, self.color, self.radius = y, w, h, color, radius

    def draw(self, frame, t):
        vis = self.local(t)
        if not vis:
            return
        pin, alpha = vis
        w = int(self.w * ease_out_cubic(pin))
        ov = Image.new("RGBA", frame.size, (0, 0, 0, 0))
        ImageDraw.Draw(ov).rounded_rectangle(
            [(W - w) // 2, self.y - self.h // 2, (W + w) // 2, self.y + self.h // 2],
            radius=self.radius, fill=self.color + (int(255 * alpha),))
        frame.paste(ov, (0, 0), ov)


class Emoji(Layer):
    """Color emoji (Segoe UI Emoji) with pop / wiggle."""

    def __init__(self, char, y, size=150, anim="pop", wiggle=0.0, x=None, **kw):
        super().__init__(**kw)
        self.char, self.y, self.size, self.anim = char, y, size, anim
        self.wiggle, self.x = wiggle, x
        self._im = None

    def _render(self):
        if self._im is not None:
            return self._im
        f = font("emoji", self.size)
        probe = ImageDraw.Draw(Image.new("RGBA", (10, 10)))
        bbox = probe.textbbox((0, 0), self.char, font=f, embedded_color=True)
        im = Image.new("RGBA", (bbox[2] - bbox[0] + 40, bbox[3] - bbox[1] + 40), (0, 0, 0, 0))
        ImageDraw.Draw(im).text((20 - bbox[0], 20 - bbox[1]), self.char, font=f,
                                embedded_color=True)
        self._im = im
        return im

    def draw(self, frame, t):
        vis = self.local(t)
        if not vis:
            return
        pin, alpha = vis
        im = self._render()
        if self.anim == "pop":
            k = lerp(0.4, 1.0, out_back(pin, 2.4))
            im = im.resize((max(1, int(im.width * k)), max(1, int(im.height * k))),
                           Image.LANCZOS)
        ang = self.wiggle * math.sin((t - self.start) * 7.0) if self.wiggle else 0
        if abs(ang) > 0.05:
            im = im.rotate(ang, resample=Image.BICUBIC)
        if alpha < 1:
            im = im.copy()
            im.putalpha(im.getchannel("A").point(lambda v: int(v * alpha)))
        x = (W - im.width) // 2 if self.x is None else self.x
        float_y = math.sin((t - self.start) * 1.8) * 6
        frame.paste(im, (x, int(self.y - im.height // 2 + float_y)), im)


class Arrow(Layer):
    """Hand-drawn curved arrow that draws itself on."""

    def __init__(self, x1, y1, x2, y2, curve=0.35, width=10, color=AMBER, head=36, **kw):
        kw.setdefault("fin", 0.6)
        super().__init__(**kw)
        self.x1, self.y1, self.x2, self.y2 = x1, y1, x2, y2
        self.curve, self.width, self.color, self.head = curve, width, color, head

    def draw(self, frame, t):
        vis = self.local(t)
        if not vis:
            return
        pin, alpha = vis
        p = ease_in_out_cubic(pin)
        cx = (self.x1 + self.x2) / 2 + (self.y2 - self.y1) * self.curve
        cy = (self.y1 + self.y2) / 2 - (self.x2 - self.x1) * self.curve
        n = 60
        pts = []
        for i in range(n + 1):
            u = (i / n) * p
            x = (1 - u) ** 2 * self.x1 + 2 * (1 - u) * u * cx + u ** 2 * self.x2
            y = (1 - u) ** 2 * self.y1 + 2 * (1 - u) * u * cy + u ** 2 * self.y2
            pts.append((x, y))
        if len(pts) < 2:
            return
        ov = Image.new("RGBA", frame.size, (0, 0, 0, 0))
        d = ImageDraw.Draw(ov)
        c = self.color + (int(255 * alpha),)
        d.line(pts, fill=c, width=self.width, joint="curve")
        if p > 0.97:
            (xa, ya), (xb, yb) = pts[-6], pts[-1]
            ang = math.atan2(yb - ya, xb - xa)
            for da in (2.6, -2.6):
                d.line([xb, yb,
                        xb + self.head * math.cos(ang + da),
                        yb + self.head * math.sin(ang + da)], fill=c, width=self.width)
        frame.paste(ov, (0, 0), ov)


class Dots(Layer):
    """Confetti burst of dots around a center."""

    def __init__(self, cx, cy, n=16, spread=300, colors=(AMBER, SAGE, PAPER),
                 seed=7, size=16, **kw):
        kw.setdefault("fin", 0.7)
        super().__init__(**kw)
        self.cx, self.cy, self.spread = cx, cy, spread
        rng = random.Random(seed)
        self.items = [(rng.uniform(0, 2 * math.pi), rng.uniform(0.45, 1.0),
                       rng.choice(colors), rng.uniform(7, size)) for _ in range(n)]

    def draw(self, frame, t):
        vis = self.local(t)
        if not vis:
            return
        pin, alpha = vis
        p = ease_out_cubic(pin)
        ov = Image.new("RGBA", frame.size, (0, 0, 0, 0))
        d = ImageDraw.Draw(ov)
        for ang, dist, col, r in self.items:
            x = self.cx + math.cos(ang) * self.spread * dist * p
            y = self.cy + math.sin(ang) * self.spread * dist * p - 60 * p * p
            rr = r * (1 - p)
            if rr > 0.5:
                d.ellipse([x - rr, y - rr, x + rr, y + rr],
                          fill=col + (int(255 * alpha * (1 - p * 0.7)),))
        frame.paste(ov, (0, 0), ov)


class ChapterDots(Layer):
    """Row of chapter dots; the active one pops in amber."""

    def __init__(self, times, y=110, r=12, gap=46, color=AMBER,
                 inactive=(120, 130, 125), **kw):
        kw.setdefault("fin", 0)
        super().__init__(**kw)
        self.times, self.y, self.r, self.gap = times, y, r, gap
        self.color, self.inactive = color, inactive

    def draw(self, frame, t):
        ov = Image.new("RGBA", frame.size, (0, 0, 0, 0))
        d = ImageDraw.Draw(ov)
        n = len(self.times)
        x0 = W / 2 - (n - 1) * self.gap / 2
        for i, ts in enumerate(self.times):
            x = x0 + i * self.gap
            if t < ts:
                r = self.r * 0.8
                d.ellipse([x - r, self.y - r, x + r, self.y + r],
                          fill=self.inactive + (70,))
                continue
            active = (i == n - 1) or (t < self.times[i + 1])
            local = clamp01((t - ts) / 0.3)
            r = self.r * (1.0 + (0.35 if active else 0.0) * out_back(local))
            c = self.color if active else self.inactive
            d.ellipse([x - r, self.y - r, x + r, self.y + r], fill=c + (255,))
        frame.paste(ov, (0, 0), ov)


class Character(Layer):
    """Rounded-blob mascot: bounces, blinks, waves, mood face."""

    def __init__(self, y, size=240, body=AMBER, mood="smile", anim="bounce",
                 x=None, wave=0.0, **kw):
        super().__init__(**kw)
        self.y, self.size, self.body = y, size, body
        self.mood, self.anim, self.x, self.wave = mood, anim, x, wave

    def draw(self, frame, t):
        vis = self.local(t)
        if not vis:
            return
        pin, alpha = vis
        s = self.size
        ph = (t - self.start) * 3.4
        bounce = math.sin(ph) ** 2 if self.anim == "bounce" else 0
        bob = -bounce * s * 0.10
        squash = 1.0 + 0.07 * (math.cos(ph) ** 2) if self.anim == "bounce" else 1.0
        w = int(s * (2 - squash))
        h = int(s * 0.9 * squash)
        im = Image.new("RGBA", (w + 60, h + 90), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        d.rounded_rectangle([30, 30, 30 + w, 30 + h], radius=int(min(w, h) * 0.32),
                            fill=self.body + (255,), outline=INK + (255,), width=5)
        ey = 30 + h * 0.38
        blink = ((t - self.start) % 2.8) < 0.14
        for sx in (-1, 1):
            cx = 30 + w / 2 + sx * w * 0.22
            if blink:
                d.line([cx - 14, ey, cx + 14, ey], fill=INK + (255,), width=6)
            else:
                d.ellipse([cx - 16, ey - 18, cx + 16, ey + 18], fill=(255, 255, 255, 255),
                          outline=INK + (255,), width=4)
                d.ellipse([cx - 7, ey - 7, cx + 7, ey + 9], fill=INK + (255,))
        my = 30 + h * 0.62
        if self.mood == "smile":
            d.arc([30 + w * 0.36, my - 18, 30 + w * 0.64, my + 26], 20, 160,
                  fill=INK + (255,), width=6)
        elif self.mood == "wow":
            d.ellipse([30 + w * 0.44, my - 14, 30 + w * 0.56, my + 22],
                      outline=INK + (255,), width=5)
        else:
            d.line([30 + w * 0.42, my + 6, 30 + w * 0.58, my - 2], fill=INK + (255,), width=6)
        ay = 30 + h * 0.58
        for sx in (-1, 1):
            lift = math.sin((t - self.start) * 6) * 14 if (self.wave and sx > 0) else 0
            x0 = 30 if sx < 0 else 30 + w
            d.line([x0, ay, x0 + sx * 26, ay + 20 - lift], fill=INK + (255,), width=8)
        if alpha < 1:
            im.putalpha(im.getchannel("A").point(lambda v: int(v * alpha)))
        x = (W - im.width) // 2 if self.x is None else self.x
        frame.paste(im, (x, int(self.y - im.height / 2 + bob)), im)


class Gear(Layer):
    """Cog silhouette that spins."""

    def __init__(self, cx, cy, r=90, teeth=8, color=SAGE, spin=1.6, hole=0.42, **kw):
        super().__init__(**kw)
        self.cx, self.cy, self.r, self.teeth = cx, cy, r, teeth
        self.color, self.spin, self.hole = color, spin, hole

    def draw(self, frame, t):
        vis = self.local(t)
        if not vis:
            return
        pin, alpha = vis
        n = self.teeth * 4
        rot = self.spin * (t - self.start)
        size = int(self.r * 2 + 40)
        c = size / 2
        pts = []
        for i in range(n):
            ang = rot + i / n * 2 * math.pi
            rr = self.r if (i % 4 in (0, 1)) else self.r * 0.78
            pts.append((c + math.cos(ang) * rr, c + math.sin(ang) * rr))
        im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        d.polygon(pts, fill=self.color + (int(255 * alpha),))
        hole_r = self.r * self.hole
        a = im.getchannel("A")
        ImageDraw.Draw(a).ellipse([c - hole_r, c - hole_r, c + hole_r, c + hole_r], fill=0)
        im.putalpha(a)
        frame.paste(im, (int(self.cx - c), int(self.cy - c)), im)


class Printer(Layer):
    """Front-view FDM printer; the head moves and the print grows while printing."""

    def __init__(self, y, scale=1.0, color=INK, accent=AMBER, x=None,
                 print_start=None, print_end=None, **kw):
        super().__init__(**kw)
        self.y, self.s, self.color, self.accent = y, scale, color, accent
        self.x = x
        self.ps, self.pe = print_start, print_end

    def draw(self, frame, t):
        vis = self.local(t)
        if not vis:
            return
        pin, alpha = vis
        s = self.s
        w, h = int(380 * s), int(300 * s)
        im = Image.new("RGBA", (w + 60, h + 120), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        c = self.color + (int(255 * alpha),)
        a = self.accent + (int(255 * alpha),)
        x0, y0 = 30, 30
        # frame posts + top bar
        d.rounded_rectangle([x0, y0, x0 + 14, y0 + h], radius=7, fill=c)
        d.rounded_rectangle([x0 + w - 14, y0, x0 + w, y0 + h], radius=7, fill=c)
        d.rounded_rectangle([x0, y0, x0 + w, y0 + 16], radius=8, fill=c)
        # bed
        bed_y = y0 + h - 10
        d.rounded_rectangle([x0 + 20, bed_y, x0 + w - 20, bed_y + 14], radius=7, fill=c)
        # spool
        d.ellipse([x0 + w - 70, y0 + 30, x0 + w - 10, y0 + 90], outline=c, width=8)
        # print progress
        p = 0.0
        if self.ps is not None and t > self.ps:
            p = clamp01((t - self.ps) / ((self.pe or self.ps + 3) - self.ps))
        head_x = x0 + w / 2 + math.sin(t * 5) * (w * 0.22) * (1 if p < 1 else 0)
        head_y = bed_y - 30 - p * 70
        # filament
        d.line([x0 + w - 40, y0 + 60, head_x, head_y], fill=a, width=5)
        # printed object (layers)
        layers_n = 7
        for i in range(int(layers_n * p)):
            lw = 90 - i * 6
            ly = bed_y - 8 - i * 10
            d.rounded_rectangle([x0 + w / 2 - lw / 2, ly, x0 + w / 2 + lw / 2, ly + 9],
                                radius=4, fill=a)
        # head
        d.rounded_rectangle([head_x - 26, head_y - 16, head_x + 26, head_y + 16],
                            radius=6, fill=c)
        d.rectangle([head_x - 6, head_y + 16, head_x + 6, head_y + 26], fill=a)
        frame.paste(im, ((W - im.width) // 2 if self.x is None else self.x,
                        int(self.y - im.height / 2)), im)


class SpeechBubble(Layer):
    """Rounded bubble with a tail and wrapped text."""

    def __init__(self, text, y, x=None, w=600, fill=PAPER, color=INK, size=44,
                 tail=(0, 70), **kw):
        super().__init__(**kw)
        self.text, self.y, self.x, self.w = text, y, x, w
        self.fill, self.color, self.size, self.tail = fill, color, size, tail

    def _render(self):
        f = font("bold", self.size)
        probe = ImageDraw.Draw(Image.new("RGBA", (10, 10)))
        lines = wrap(probe, self.text, f, self.w - 70)
        lh = int(self.size * 1.2)
        h = lh * len(lines) + 60
        im = Image.new("RGBA", (self.w + 40, h + 40), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        d.rounded_rectangle([20, 20, 20 + self.w, 20 + h], radius=32,
                            fill=self.fill + (255,), outline=INK + (255,), width=5)
        tx, ty = self.w / 2 + 20 + self.tail[0], 20 + h
        d.polygon([(tx - 22, ty - 4), (tx + 22, ty - 4), (tx + self.tail[0] * 0.2, ty + self.tail[1])],
                  fill=self.fill + (255,), outline=INK + (255,))
        y = 20 + 30
        for ln in lines:
            lw = d.textlength(ln, font=f)
            d.text(((self.w - lw) / 2 + 20, y), ln, font=f, fill=self.color + (255,))
            y += lh
        return im

    def draw(self, frame, t):
        vis = self.local(t)
        if not vis:
            return
        pin, alpha = vis
        im = self._render()
        k = lerp(0.6, 1.0, out_back(pin, 2.0))
        im = im.resize((max(1, int(im.width * k)), max(1, int(im.height * k))), Image.LANCZOS)
        if alpha < 1:
            im = im.copy()
            im.putalpha(im.getchannel("A").point(lambda v: int(v * alpha)))
        x = (W - im.width) // 2 if self.x is None else self.x
        frame.paste(im, (x, self.y - im.height // 2), im)


class Sparkles(Layer):
    """Twinkling 4-point stars around a center."""

    def __init__(self, cx, cy, n=8, spread=260, color=AMBER, seed=5, size=30, **kw):
        kw.setdefault("fin", 0.3)
        super().__init__(**kw)
        self.cx, self.cy, self.color = cx, cy, color
        rng = random.Random(seed)
        self.items = [(rng.uniform(0, 2 * math.pi), rng.uniform(0.35, 1.0),
                       rng.uniform(0.7, 1.4), rng.uniform(0, 2 * math.pi), size * rng.uniform(0.6, 1.2))
                      for _ in range(n)]
        self.spread = spread

    def draw(self, frame, t):
        vis = self.local(t)
        if not vis:
            return
        pin, alpha = vis
        ov = Image.new("RGBA", frame.size, (0, 0, 0, 0))
        d = ImageDraw.Draw(ov)
        for ang, dist, speed, phase, size in self.items:
            x = self.cx + math.cos(ang) * self.spread * dist
            y = self.cy + math.sin(ang) * self.spread * dist
            tw = max(0.0, math.sin((t - self.start) * 5 * speed + phase))
            r = size * tw * ease_out_cubic(pin)
            if r < 1:
                continue
            pts = []
            for i in range(8):
                aa = i / 8 * 2 * math.pi
                rr = r if i % 2 == 0 else r * 0.28
                pts.append((x + math.cos(aa) * rr, y + math.sin(aa) * rr))
            d.polygon(pts, fill=self.color + (int(255 * alpha),))
        frame.paste(ov, (0, 0), ov)


# ---- TTS + audio ----
DEFAULT_VOICE = "Microsoft Helena Desktop"
EDGE_VOICE = "es-ES-AlvaroNeural"  # natural neural Spanish voice (edge-tts)


def tts(text, out_wav, voice=None, rate=0):
    """Synthesize speech: prefers edge-tts neural voices, falls back to Windows SAPI."""
    out = Path(out_wav).resolve()
    out.parent.mkdir(parents=True, exist_ok=True)
    mp3 = out.with_suffix(".mp3")
    edge_rate = f"{'+' if rate >= 0 else ''}{rate * 10}%"
    try:
        subprocess.run(
            [sys.executable, "-m", "edge_tts", "--voice", EDGE_VOICE,
             f"--rate={edge_rate}", "--text", text, "--write-media", str(mp3)],
            check=True, capture_output=True, timeout=120)
        subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-loglevel", "error",
                        "-i", str(mp3), str(out)], check=True)
        mp3.unlink(missing_ok=True)
        return out
    except Exception:
        mp3.unlink(missing_ok=True)
    voice = voice or DEFAULT_VOICE
    txt = out.with_suffix(".txt")
    txt.write_text(text, encoding="utf-8")
    ps = (
        "Add-Type -AssemblyName System.Speech; "
        "$s = New-Object System.Speech.Synthesis.SpeechSynthesizer; "
        f"$s.SelectVoice('{voice}'); $s.Rate = {rate}; "
        f"$s.SetOutputToWaveFile('{out}'); "
        f"$s.Speak((Get-Content -Raw -Encoding UTF8 '{txt}')); $s.Dispose()"
    )
    subprocess.run(["powershell", "-NoProfile", "-Command", ps], check=True)
    txt.unlink(missing_ok=True)
    return out


def mix_narration(beats, out_wav, tmp_dir=None, rate=0):
    """beats = [(start_seconds, text), ...] -> one mixed WAV at out_wav."""
    out_wav = Path(out_wav).resolve()
    tmp_dir = Path(tmp_dir or out_wav.parent)
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    clips = []
    for i, (start, text) in enumerate(beats):
        wav = tts(text, tmp_dir / f"_tts_{i}.wav", rate=rate)
        clips.append((start, wav))
    cmd = [ffmpeg, "-y", "-loglevel", "error"]
    for _, wav in clips:
        cmd += ["-i", str(wav)]
    filters, labels = [], []
    for i, (start, _) in enumerate(clips):
        ms = int(start * 1000)
        filters.append(f"[{i}:a]adelay={ms}:all=1[a{i}]")
        labels.append(f"[a{i}]")
    filters.append(f"{''.join(labels)}amix=inputs={len(clips)}:normalize=0[out]")
    cmd += ["-filter_complex", ";".join(filters), "-map", "[out]", str(out_wav)]
    subprocess.run(cmd, check=True)
    for _, wav in clips:
        Path(wav).unlink(missing_ok=True)
    return out_wav


class Watermark(Layer):
    """Brand pill (mark + name) drawn on every frame so clips can't be passed off."""

    def __init__(self, mark="public/images/brand/dameforma-brand-mark-144.webp",
                 text="DAMEFORMA", height=34, size=24, margin=26, pad=14,
                 bg_alpha=175):
        super().__init__(start=0, fin=0)
        im = Image.open(ROOT / mark).convert("RGBA")
        k = height / im.height
        self.im = im.resize((int(im.width * k), height), Image.LANCZOS)
        self.text, self.size, self.margin = text, size, margin
        self.pad, self.bg_alpha = pad, bg_alpha

    def draw(self, frame, t):
        f = font("bold", self.size)
        probe = ImageDraw.Draw(frame)
        tw = probe.textlength(self.text, font=f)
        h = self.im.height + self.pad
        w = self.pad * 2 + self.im.width + 8 + tw
        x0, y0 = W - self.margin - w, H - 30 - h - 26
        ov = Image.new("RGBA", frame.size, (0, 0, 0, 0))
        d = ImageDraw.Draw(ov)
        d.rounded_rectangle([x0, y0, x0 + w, y0 + h], radius=h // 2,
                            fill=INK + (self.bg_alpha,))
        ov.paste(self.im, (int(x0 + self.pad), int(y0 + self.pad / 2)), self.im)
        d.text((x0 + self.pad + self.im.width + 8, y0 + self.pad / 2 - 1), self.text,
               font=f, fill=PAPER + (235,))
        frame.paste(ov, (0, 0), ov)


# ---- Renderer ----
def bg_at(t, scene):
    segs = scene.get("bg_segments")
    if not segs:
        return scene.get("bg", INK)
    for i, (s, e, c) in enumerate(segs):
        if s <= t < e:
            if i == 0:
                return c
            return mix(segs[i - 1][2], c, clamp01((t - s) / 0.25))
    return segs[-1][2]


def render(scene, out_path):
    speed = scene.get("speed", 1.0)
    duration = scene["duration"] / speed
    layers = list(scene.get("layers", []))
    if scene.get("progress", True):
        layers.append(Progress(scene["duration"]))
    if scene.get("watermark", True):
        layers.append(Watermark())
    total = int(duration * FPS)
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    out_path = Path(out_path)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    video_tmp = out_path.with_name(out_path.stem + ".video.mp4")
    cmd = [
        ffmpeg, "-y", "-loglevel", "error",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
        "-i", "-",
        "-c:v", "libx264", "-preset", "medium", "-crf", "20",
        "-pix_fmt", "yuv420p", "-movflags", "+faststart",
        str(video_tmp),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    sub = max(1, int(scene.get("subframes", 3)))  # temporal supersampling = smoother motion
    for f in range(total):
        acc = None
        for k in range(sub):
            t = ((f + k / sub) / FPS) * speed
            frame = Image.new("RGB", (W, H), bg_at(t, scene))
            for layer in layers:
                layer.draw(frame, t)
            acc = frame if acc is None else Image.blend(acc, frame, 1.0 / (k + 1))
        proc.stdin.write(acc.tobytes())
    proc.stdin.close()
    proc.wait()

    audio = scene.get("audio")
    if scene.get("narration"):
        audio = str(out_path.with_name(out_path.stem + ".narration.wav"))
        mix_narration([(s / speed, txt) for s, txt in scene["narration"]], audio,
                      rate=scene.get("voice_rate", 0))
    if audio:
        subprocess.run(
            [ffmpeg, "-y", "-loglevel", "error", "-i", str(video_tmp), "-i", str(audio),
             "-c:v", "copy", "-c:a", "aac", "-af", "apad", "-shortest",
             str(out_path)], check=True)
        video_tmp.unlink(missing_ok=True)
    else:
        video_tmp.replace(out_path)
    print(f"wrote {out_path} ({duration}s, {W}x{H}@{FPS}"
          f"{', con voz' if audio else ''})")


def load_scene(path):
    spec = importlib.util.spec_from_file_location("scene_mod", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.scene


if __name__ == "__main__":
    scene_path = sys.argv[1]
    out = sys.argv[2] if len(sys.argv) > 2 else str(Path(scene_path).with_suffix(".mp4"))
    render(load_scene(scene_path), out)
