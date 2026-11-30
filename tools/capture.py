"""capture.py still <sign> <out.jpg> <sec> [<sec> ...]   one contact sheet of stills
capture.py film <sign> <out.mp4> <audio.wav>            the full showcase at 30 fps, 1080x1920
capture.py turn <sign> <out.jpg>                        8 plain views round the statue, for checking the sculpt
Run from the project root. Steps showcase.html with a fixed clock, so every frame is exact."""
import functools
import http.server
import io
import subprocess
import sys
import threading

from playwright.sync_api import sync_playwright

FPS, W, H = 30, 1080, 1920
mode, sign, out = sys.argv[1], sys.argv[2], sys.argv[3]
sys.argv = sys.argv[:1] + sys.argv[2:]


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a: object) -> None:
        pass


srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory="."))
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless=True, args=["--use-angle=metal", "--enable-gpu"])
    pg = b.new_page(viewport={"width": W, "height": H})
    pg.on("console", lambda m: sys.stdout.write(f"console: {m.text[:300]}\n") if m.type in ("error", "warning") else None)
    pg.on("pageerror", lambda e: sys.stdout.write(f"pageerror: {e}\n"))
    base = f"http://127.0.0.1:{srv.server_address[1]}"
    if mode == "turn":
        from PIL import Image

        pg.set_viewport_size({"width": 700, "height": 700})
        sheet = Image.new("RGB", (4 * 700, 2 * 700))
        for i, a in enumerate((90, 135, 180, 225, 270, 315, 0, 45)):
            pg.goto(f"{base}/view.html?sign={sign}&a={a}" + ("&h=22" if i == 7 else ""))
            pg.wait_for_function("window.__ready === true", timeout=60000)
            pg.wait_for_timeout(700)
            sheet.paste(Image.open(io.BytesIO(pg.screenshot(type="jpeg", quality=90))), ((i % 4) * 700, (i // 4) * 700))
        sheet.save(out, quality=88)
        b.close()
        sys.exit(0)
    pg.goto(f"{base}/showcase.html?sign={sign}")
    pg.wait_for_function("window.__ready === true", timeout=60000)
    if mode == "still":
        from PIL import Image

        times = [float(x) for x in sys.argv[3:]]
        cols = min(6, len(times))
        rows = -(-len(times) // cols)
        tw, th = 360, 640
        sheet = Image.new("RGB", (cols * tw, rows * th))
        for i, t in enumerate(times):
            pg.evaluate("t => window.__frame(t)", t)
            im = Image.open(io.BytesIO(pg.screenshot(type="jpeg", quality=90))).resize((tw, th))
            sheet.paste(im, ((i % cols) * tw, (i // cols) * th))
        sheet.save(out, quality=88)
    else:
        dur = pg.evaluate("window.__dur")
        ff = subprocess.Popen(
            ["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-", "-i", sys.argv[3],
             "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "16", "-preset", "slow", "-c:a", "aac", "-b:a", "256k", "-shortest", "-movflags", "+faststart", out],
            stdin=subprocess.PIPE,
        )
        n = round(dur * FPS)
        for i in range(n):
            pg.evaluate("t => window.__frame(t)", i / FPS)
            ff.stdin.write(pg.screenshot(type="jpeg", quality=95))
            if i % 90 == 0:
                sys.stdout.write(f"frame {i}/{n}\n")
                sys.stdout.flush()
        ff.stdin.close()
        ff.wait()
    b.close()
