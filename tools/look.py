"""look.py <sign> <out.jpg> <tx,ty,tz,a,r,h> ...: free close-ups of a statue (target point in world space, azimuth, distance, height above target)."""
import functools, http.server, io, sys, threading
from PIL import Image
from playwright.sync_api import sync_playwright

sign, out, views = sys.argv[1], sys.argv[2], [[float(x) for x in v.split(",")] for v in sys.argv[3:]]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a: object) -> None:
        pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory="."))
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless=True, args=["--use-angle=metal", "--enable-gpu"])
    pg = b.new_page(viewport={"width": 800, "height": 1000})
    pg.on("pageerror", lambda e: sys.stdout.write(f"pageerror: {e}\n"))
    pg.goto(f"http://127.0.0.1:{srv.server_address[1]}/showcase.html?sign={sign}")
    pg.wait_for_function("window.__ready === true", timeout=60000)
    pg.evaluate("() => window.__frame(9)")
    sheet = Image.new("RGB", (800 * len(views), 1000))
    for i, (tx, ty, tz, a, r, h) in enumerate(views):
        pg.evaluate("([tx,ty,tz,a,r,h]) => { window.__look = [tx,ty,tz,a,r,h]; return window.__frame(9); }", [tx, ty, tz, a, r, h])
        sheet.paste(Image.open(io.BytesIO(pg.screenshot(type="jpeg", quality=92))), (i * 800, 0))
    sheet.save(out, quality=90)
    b.close()
