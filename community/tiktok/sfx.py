"""Synthesize a small royalty-free SFX library with ffmpeg.

Run: python sfx.py
Output: community/tiktok/assets/sfx/{pop,whoosh,boing,ding,tick}.wav
"""
import subprocess
from pathlib import Path

import imageio_ffmpeg

OUT = Path(__file__).resolve().parent / "assets" / "sfx"
OUT.mkdir(parents=True, exist_ok=True)
FF = imageio_ffmpeg.get_ffmpeg_exe()

# name: (lavfi source, extra filters)
SFX = {
    # short bubble pop: quick sine drop + fade
    "pop": ("sine=frequency=660:duration=0.10",
            "asetrate=44100*1.4,aresample=44100,afade=t=out:st=0.02:d=0.08,volume=0.7"),
    # whoosh: filtered noise sweep
    "whoosh": ("anoisesrc=color=pink:duration=0.28:amplitude=0.6",
               "highpass=f=400,lowpass=f=4000,afade=t=in:st=0:d=0.05,afade=t=out:st=0.10:d=0.18,volume=0.5"),
    # boing: low wobble
    "boing": ("sine=frequency=180:duration=0.30",
              "vibrato=f=18:d=0.6,afade=t=out:st=0.12:d=0.18,volume=0.8"),
    # ding: bright bell-ish
    "ding": ("sine=frequency=1320:duration=0.35",
             "afade=t=out:st=0.05:d=0.30,volume=0.6"),
    # tick: tiny click
    "tick": ("sine=frequency=1800:duration=0.03",
             "afade=t=out:st=0.005:d=0.025,volume=0.7"),
}

for name, (src, filt) in SFX.items():
    out = OUT / f"{name}.wav"
    subprocess.run([FF, "-y", "-loglevel", "error", "-f", "lavfi", "-i", src,
                    "-af", filt, "-ar", "44100", str(out)], check=True)
    print("wrote", out)
