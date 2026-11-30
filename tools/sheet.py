"""sheet.py: out/twelve.jpg, the twelve posters on one sheet (6 x 2), from out/<sign>.jpg."""
from pathlib import Path

from PIL import Image

SIGNS = ["aries", "taurus", "gemini", "cancer", "leo", "virgo", "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces"]
out = Path(__file__).resolve().parent.parent / "out"
have = [s for s in SIGNS if (out / f"{s}.jpg").exists()]
W, H = 540, 960
sheet = Image.new("RGB", (6 * W, 2 * H))
for i, s in enumerate(have):
    sheet.paste(Image.open(out / f"{s}.jpg").resize((W, H)), ((i % 6) * W, (i // 6) * H))
sheet.save(out / "twelve.jpg", quality=88)
