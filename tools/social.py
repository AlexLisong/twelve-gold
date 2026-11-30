"""social.py: the share kit, built from the twelve finished films in out/.

out/social/cover.png        1920x1080 cover: the title and all twelve statues (no technical text; it is for fans)
out/social/twelve-gold.mp4  1080x1920, 44 s: every statue in zodiac order, cut on the beat, the key rises twice
Run from the project root after ./build.sh. Needs ffmpeg, numpy and pillow."""
import subprocess
import wave
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "out"
SOC = OUT / "social"
TMP = SOC / "tmp"
SIGNS = [("aries", "白羊", "アリエス"), ("taurus", "金牛", "タウラス"), ("gemini", "双子", "ジェミニ"), ("cancer", "巨蟹", "キャンサー"), ("leo", "狮子", "レオ"), ("virgo", "处女", "バルゴ"),
         ("libra", "天秤", "ライブラ"), ("scorpio", "天蝎", "スコーピオン"), ("sagittarius", "射手", "サジタリアス"), ("capricorn", "摩羯", "カプリコーン"), ("aquarius", "水瓶", "アクエリアス"), ("pisces", "双鱼", "ピスケス")]
GOLD, PALE, MIST = (246, 210, 122), (255, 233, 184), (185, 194, 214)
SERIF = "/System/Library/Fonts/Supplemental/Georgia Bold.ttf"
CJK = "/System/Library/Fonts/Hiragino Sans GB.ttc"
SANS = "/System/Library/Fonts/Helvetica.ttc"
W, H = 1080, 1920


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def spaced(d: ImageDraw.ImageDraw, cx: float, y: float, text: str, f: ImageFont.FreeTypeFont, fill: tuple, gap: float) -> None:
    """Centred text with letter spacing."""
    widths = [d.textlength(ch, font=f) for ch in text]
    x = cx - (sum(widths) + gap * (len(text) - 1)) / 2
    for ch, w in zip(text, widths):
        d.text((x, y), ch, font=f, fill=fill)
        x += w + gap


def glow(img: Image.Image, radius: int, strength: float) -> Image.Image:
    """Add a soft gold halo behind what is drawn on a transparent layer."""
    halo = img.filter(ImageFilter.GaussianBlur(radius))
    halo.putalpha(halo.getchannel("A").point(lambda a: int(a * strength)))
    return Image.alpha_composite(halo, img)


def frame(sign: str, t: float) -> Image.Image:
    p = TMP / f"{sign}-{t}.png"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", str(t), "-i", str(OUT / f"{sign}.mp4"), "-frames:v", "1", str(p)], check=True)
    return Image.open(p).convert("RGB")


def cover() -> None:
    cw, ch = 1920, 1080
    img = Image.new("RGB", (cw, ch), (5, 5, 6))
    tw, th, gap = 296, 392, 14
    x0 = (cw - (6 * tw + 5 * gap)) // 2
    for i, (s, zh, jp) in enumerate(SIGNS):
        f = frame(s, 5.6)
        f = f.crop((90, 330, 990, 330 + 1192)).resize((tw, th), Image.LANCZOS)   # the statue and its plinth
        x, y = x0 + (i % 6) * (tw + gap), 262 + (i // 6) * (th + gap)
        img.paste(f, (x, y))
        d = ImageDraw.Draw(img, "RGBA")
        d.rectangle((x, y + th - 70, x + tw, y + th), fill=(0, 0, 0, 150))
        d.rectangle((x, y, x + tw - 1, y + th - 1), outline=(70, 56, 28, 255))
        spaced(d, x + tw / 2, y + th - 62, s.upper(), font(SERIF, 21), GOLD, 5)
        spaced(d, x + tw / 2, y + th - 32, f"{zh} · {jp}", font(CJK, 15), PALE, 2)
    layer = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    spaced(d, cw / 2, 34, "TWELVE GOLD", font(SERIF, 112), GOLD + (255,), 30)
    layer = glow(layer, 18, 0.55)
    d = ImageDraw.Draw(layer)
    spaced(d, cw / 2, 176, "THE TWELVE GOLD CLOTHS OF THE ZODIAC", font(SANS, 27), MIST + (255,), 9)
    spaced(d, cw / 2, 218, "黄金十二宫 · 黄金圣衣 · 黄金十二宮 · 黄金聖衣", font(CJK, 24), PALE + (255,), 8)
    img = Image.alpha_composite(img.convert("RGBA"), layer).convert("RGB")
    img.save(SOC / "cover.png")


def name_card(i: int, s: str, zh: str, jp: str) -> Path:
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    for y in range(1380, H):                                                    # a dark band so the name reads on gold
        d.line((0, y, W, y), fill=(0, 0, 0, int(215 * min(1, (y - 1380) / 220))))
    text = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    td = ImageDraw.Draw(text)
    spaced(td, W / 2, 1568, s.upper(), font(SERIF, 78 if len(s) < 10 else 64), GOLD + (255,), 20)
    text = glow(text, 12, 0.5)
    td = ImageDraw.Draw(text)
    spaced(td, W / 2, 1506, f"{i + 1:02d} / 12", font(SANS, 27), MIST + (255,), 8)
    spaced(td, W / 2, 1680, f"{zh}  ·  {jp}", font(CJK, 38), PALE + (255,), 8)
    p = TMP / f"card-{s}.png"
    Image.alpha_composite(layer, text).save(p)
    return p


def title_card() -> Path:
    text = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    td = ImageDraw.Draw(text)
    spaced(td, W / 2, 1180, "TWELVE", font(SERIF, 128), GOLD + (255,), 34)
    spaced(td, W / 2, 1330, "GOLD", font(SERIF, 128), GOLD + (255,), 34)
    text = glow(text, 16, 0.6)
    td = ImageDraw.Draw(text)
    spaced(td, W / 2, 1500, "黄金十二宫 · 黄金十二宮", font(CJK, 40), PALE + (255,), 10)
    p = TMP / "title.png"
    text.save(p)
    return p


def end_card() -> Path:
    img = Image.new("RGB", (W, H), (5, 5, 6))
    tw, th = 270, 420
    for i, (s, zh, jp) in enumerate(SIGNS):
        f = frame(s, 5.6).crop((90, 330, 990, 330 + 1400)).resize((tw, th), Image.LANCZOS)
        img.paste(f, ((i % 4) * tw, 330 + (i // 4) * th))
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    spaced(d, W / 2, 96, "TWELVE GOLD", font(SERIF, 88), GOLD + (255,), 22)
    layer = glow(layer, 14, 0.55)
    d = ImageDraw.Draw(layer)
    spaced(d, W / 2, 222, "黄金十二宫 · 黄金圣衣 · 黄金聖衣", font(CJK, 34), PALE + (255,), 8)
    spaced(d, W / 2, 1640, "THE TWELVE GOLD CLOTHS OF THE ZODIAC", font(SANS, 28), MIST + (255,), 8)
    spaced(d, W / 2, 1712, "alexlisong.github.io/twelve-gold", font(SERIF, 42), GOLD + (255,), 3)
    spaced(d, W / 2, 1800, "Fan work. Saint Seiya belongs to Masami Kurumada.", font(SANS, 24), MIST + (255,), 2)
    p = TMP / "end.png"
    Image.alpha_composite(img.convert("RGBA"), layer).convert("RGB").save(p)
    return p


def score() -> Path:
    """One 44 s score from three keys of the same piece: D minor, then up 2, then up 4 semitones. Every join is on a bar line."""
    def read(sign: str) -> tuple[np.ndarray, int]:
        with wave.open(str(OUT / f"{sign}.wav")) as w:
            return np.frombuffer(w.readframes(w.getnframes()), "<i2").reshape(-1, 2).astype(np.float64), w.getframerate()
    a, sr = read("sagittarius")
    b, _ = read("aquarius")
    c, _ = read("aries")
    parts = [a[: 20 * sr], b[4 * sr : 20 * sr], c[16 * sr : 24 * sr]]
    n = int(0.006 * sr)
    for k in range(1, len(parts)):                                              # 6 ms fades so the joins do not click
        parts[k - 1][-n:] *= np.linspace(1, 0, n)[:, None]
        parts[k][:n] *= np.linspace(0, 1, n)[:, None]
    out = np.concatenate(parts)
    p = TMP / "score.wav"
    with wave.open(str(p), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(np.clip(out, -32767, 32767).astype("<i2").tobytes())
    return p


def film() -> None:
    # (sign, start in its own film, length). Every start is on a beat of that film, so its light pulses stay on the beat here.
    segs = [("sagittarius", 0.0, 2.0), ("aries", 2.0, 0.5), ("leo", 2.5, 0.5), ("virgo", 3.0, 0.5), ("scorpio", 3.5, 0.25), ("gemini", 3.75, 0.25)]
    for s, _, _ in SIGNS:
        segs += [(s, 4.0, 2.0), (s, 6.0, 1.0)]
    files = [s for s, _, _ in SIGNS]
    cmd = ["ffmpeg", "-y", "-loglevel", "error"]
    for s in files:
        cmd += ["-i", str(OUT / f"{s}.mp4")]
    cards = [name_card(i, *sg) for i, sg in enumerate(SIGNS)]
    extra = [title_card(), end_card(), *cards]
    for p in extra:
        cmd += ["-loop", "1", "-framerate", "30", "-t", "44", "-i", str(p)]
    cmd += ["-i", str(score())]
    n = len(files)
    fc = []
    for k, (s, st, du) in enumerate(segs):
        fc.append(f"[{files.index(s)}:v]trim=start={st}:duration={du},setpts=PTS-STARTPTS,fps=30[s{k}]")
    fc.append("".join(f"[s{k}]" for k in range(len(segs))) + f"concat=n={len(segs)}:v=1:a=0[body]")
    fc.append(f"[{n + 1}:v]trim=duration=4,setpts=PTS-STARTPTS,fps=30,fade=t=in:st=0:d=0.5,fade=t=out:st=3.3:d=0.7[endv]")
    fc.append("[body][endv]concat=n=2:v=1:a=0[all]")
    fc.append(f"[{n}:v]format=rgba,fade=t=in:st=0.3:d=1.2:alpha=1,fade=t=out:st=3.6:d=0.4:alpha=1[ttl]")
    fc.append("[all][ttl]overlay=0:0:enable='lt(t,4)'[v0]")
    for i in range(12):
        t0 = 4 + 3 * i
        fc.append(f"[{n + 2 + i}:v]format=rgba,fade=t=in:st={t0 + 0.15}:d=0.3:alpha=1,fade=t=out:st={t0 + 2.75}:d=0.25:alpha=1[c{i}]")
        fc.append(f"[v{i}][c{i}]overlay=0:0:enable='between(t,{t0},{t0 + 3})'[v{i + 1}]")
    fc.append("[v12]fade=t=in:st=0:d=0.4,format=yuv420p[vout]")
    cmd += ["-filter_complex", ";".join(fc), "-map", "[vout]", "-map", f"{n + len(extra)}:a", "-t", "44", "-c:v", "libx264", "-crf", "18", "-preset", "slow", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", str(SOC / "twelve-gold.mp4")]
    subprocess.run(cmd, check=True)


if __name__ == "__main__":
    TMP.mkdir(parents=True, exist_ok=True)
    cover()
    film()
