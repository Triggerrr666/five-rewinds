"""Repaint the project cover and a still using only the bundled local site."""

from base64 import b64decode

from browser import DOCS, ready, sync_playwright


def draw():
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page(offline=True, reduced_motion="reduce")
        page.goto((DOCS / "index.html").as_uri() + "#dive/55.2.0.4.1")
        ready(page)
        cover = page.evaluate("""()=>{
            const c=document.createElement('canvas');
            PrintShop.cover(c);
            return c.toDataURL().split(',')[1];
        }""")
        (DOCS / "cover.png").write_bytes(b64decode(cover))
        page.locator("#scrub").press("End")
        assert "4 cm" in page.locator("#effect").inner_text()
        still = page.evaluate("""()=>{
            const c=document.createElement('canvas');
            c.width=900; c.height=594;
            const g=c.getContext("2d");
            g.drawImage(document.querySelector('#picture'),0,0,c.width,c.height);
            return c.toDataURL().split(',')[1];
        }""")
        (DOCS / "four-cm.png").write_bytes(b64decode(still))
        browser.close()


if __name__ == "__main__":
    draw()
