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
            dy = int(lerp(70, 0, ease_out_cubic(pin)))
        elif self.anim == "slide_down":
            dy = int(lerp(-70, 0, ease_out_cubic(pin)))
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


# ---- Renderer ----
def render(scene, out_path):
    duration = scene["duration"]
    layers = list(scene.get("layers", []))
    if scene.get("progress", True):
        layers.append(Progress(duration))
    total = int(duration * FPS)
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    out_path = Path(out_path)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        ffmpeg, "-y", "-loglevel", "error",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
        "-i", "-",
        "-c:v", "libx264", "-preset", "medium", "-crf", "20",
        "-pix_fmt", "yuv420p", "-movflags", "+faststart",
        str(out_path),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    bg = scene.get("bg", INK)
    for f in range(total):
        t = f / FPS
        frame = Image.new("RGB", (W, H), bg)
        for layer in layers:
            layer.draw(frame, t)
        proc.stdin.write(frame.tobytes())
    proc.stdin.close()
    proc.wait()
    print(f"wrote {out_path} ({duration}s, {W}x{H}@{FPS})")


def load_scene(path):
    spec = importlib.util.spec_from_file_location("scene_mod", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.scene


if __name__ == "__main__":
    scene_path = sys.argv[1]
    out = sys.argv[2] if len(sys.argv) > 2 else str(Path(scene_path).with_suffix(".mp4"))
    render(load_scene(scene_path), out)
