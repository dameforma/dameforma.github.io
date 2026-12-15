"""Compose respectful DameForma memes from existing website concept images.
Run: python community/instagram/make-memes.py
Output: community/instagram/assets/meme-*.jpg (1080x1350, IG 4:5)
"""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(__file__).parent / "assets"
OUT.mkdir(exist_ok=True)

W, H = 1080, 1350
FONT_CANDIDATES = [
    r"C:\Windows\Fonts\arialbd.ttf",
    r"C:\Windows\Fonts\segoeuib.ttf",
]
def font(size):
    for p in FONT_CANDIDATES:
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

def cover(img, w=W, h=H):
    img = img.convert("RGB")
    scale = max(w / img.width, h / img.height)
    img = img.resize((int(img.width * scale), int(img.height * scale)), Image.LANCZOS)
    x = (img.width - w) // 2
    y = (img.height - h) // 2
    return img.crop((x, y, x + w, y + h))

def wrap(draw, text, fnt, max_w):
    words, lines, cur = text.split(), [], ""
    for word in words:
        trial = f"{cur} {word}".strip()
        if draw.textlength(trial, font=fnt) <= max_w:
            cur = trial
        else:
            lines.append(cur); cur = word
    if cur: lines.append(cur)
    return lines

def meme(src, top, bottom, out_name, top_size=64, bottom_size=58):
    img = cover(Image.open(src))
    draw = ImageDraw.Draw(img)
    bar = 205
    draw.rectangle([0, 0, W, bar], fill=(18, 28, 33))
    draw.rectangle([0, H - bar, W, H], fill=(18, 28, 33))
    # accent line
    draw.rectangle([0, bar, W, bar + 8], fill=(214, 138, 60))
    draw.rectangle([0, H - bar - 8, W, H - bar], fill=(214, 138, 60))

    def centered(text, y_center, size, max_lines=3):
        f = font(size)
        lines = wrap(draw, text, f, W - 120)[:max_lines]
        lh = size + 14
        y = y_center - lh * len(lines) / 2
        for line in lines:
            tw = draw.textlength(line, font=f)
            draw.text(((W - tw) / 2, y), line, font=f, fill=(255, 253, 248))
            y += lh

    centered(top, bar / 2, top_size)
    centered(bottom, H - bar / 2, bottom_size)
    out = OUT / out_name
    img.save(out, quality=90)
    print(f"wrote {out}")

if __name__ == "__main__":
    meme(ROOT / "public/images/modular-organizer.webp",
         "TODOS TENEMOS UN CAJÓN ASÍ",
         "uno a medida… y paz mental",
         "meme-modular-cajon.jpg")
    meme(ROOT / "public/images/electronics-prototype.webp",
         "\"SE ME HA ROTO\"",
         "foto + medidas = lo rediseñamos",
         "meme-recambio-urgente.jpg", top_size=74)
    meme(ROOT / "public/images/custom-display-concept.webp",
         "VUESTROS NOMBRES, A JUEGO",
         "topper + marcasitios + mesa",
         "meme-boda-a-juego.jpg", top_size=58)
    meme(ROOT / "public/images/counter-display.webp",
         "EL MOSTRADOR, EN ORDEN",
         "QR y carta donde deben estar",
         "meme-negocio-mostrador.jpg", top_size=62)
    # Gemini-generated scenes (DameForma profile, 2026-12-15) — AI content, label as such
    assets = Path(__file__).parent / "assets"
    meme(assets / "reel-photo-to-part.jpg",
         "NO NECESITAS UN ARCHIVO 3D",
         "foto + medidas = pieza nueva",
         "reel-photo-to-part-cover.jpg", top_size=58)
    meme(assets / "meme-cable-drawer-before.jpg",
         "EL CAJÓN DE LOS CABLES",
         " ecosistema sin domesticar",
         "meme-cables-antes.jpg", top_size=68)
    meme(assets / "meme-print-fail-spaghetti.jpg",
         "3% MAGIA · 97% ¿ESTE RUIDO?",
         "todos hemos estado ahí",
         "meme-spaghetti-fail.jpg", top_size=54)
