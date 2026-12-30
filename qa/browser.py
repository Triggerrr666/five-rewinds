"""Exercise the static site in three clean, local browser contexts.

Run from the repository root after installing Python Playwright, Pillow and
the three Playwright browsers. No existing profile or remote site is used.
"""

from __future__ import annotations

import contextlib
import functools
import hashlib
import sys
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
OUT = ROOT / ".test"
SCENES = ["dive", "troupe", "wool", "birch", "notice"]
NAMES = ["Ten Ticks Deep", "The Flying Copycats", "Oddwool", "Bell Gap", "After Class"]
WIDTHS = [320, 360, 390, 768, 891, 1024, 1280, 1440]


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_args):
        pass


@contextlib.contextmanager
def local_site():
    handler = functools.partial(QuietHandler, directory=str(DOCS))

    class LocalServer(ThreadingHTTPServer):
        request_queue_size = 64

    with LocalServer(("127.0.0.1", 0), handler) as srv:
        thread = threading.Thread(target=srv.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{srv.server_port}/"
        finally:
            srv.shutdown()
            thread.join()


def capture(page, name):
    page.screenshot(path=OUT / (name + ".png"), full_page=True)


def ready(page):
    page.locator("#shelf button").first.wait_for()
    page.evaluate("() => document.fonts.ready.then(()=>true)")


def check_layout(page):
    return page.evaluate(
        """() => {
          const errors=[];
          const limit=document.documentElement.clientWidth;
          if(document.documentElement.scrollWidth>limit+1)errors.push('page overflow');
          const pieces='#title, .bar, .wordmark, #verdict, #effect, .transport, #controls, #more, .panelTitle, .ruler, #segments, #segments button, .proofHead, #proof, #chapter, .meta, .step, #nextStory, #copy, #number';
          for (const el of document.querySelectorAll(pieces)){
            if(!el.offsetWidth)continue;
            if(el.scrollWidth>el.clientWidth+2)errors.push((el.id||el.className||el.tagName)+' clipped');
            const rect=el.getBoundingClientRect();
            if(rect.right>limit+1||rect.x< -1)errors.push((el.id||el.className)+' outside viewport');
          }
          if(document.querySelectorAll('[aria-current=true]').length!==1)errors.push('active tile');
          if(document.querySelectorAll('.eviRow.chosen').length!==1)errors.push('missing evidence');
          if(document.querySelector('#picture').clientWidth<200)errors.push('missing stage');
          return errors;
        }"""
    )


def layouts(page, name):
    failures = []
    count = 0
    for width in WIDTHS:
        page.set_viewport_size({"width": width, "height": 740 if width < 800 else 865})
        for zh in [False, True]:
            for i, scene in enumerate(SCENES):
                target = f"#{scene}/55.1.1.7.1" + ("/zh" if zh else "")
                page.evaluate("v => {location.hash = v}", target)
                page.wait_for_function(
                    """([name,zh])=>document.querySelector('#title').textContent===name &&
                    document.documentElement.lang.startsWith('zh')===zh""",
                    arg=[NAMES[i], zh],
                )
                issues = check_layout(page)
                if issues:
                    failures.append((width, scene, zh, issues))
                if (width, i, zh) in [
                    (320, 1, True),
                    (390, 3, False),
                    (1280, 2, False),
                ]:
                    capture(page, f"{name}-{width}-{scene}")
                count += 1
    assert not failures, failures[:10]
    return count


def short_screen(page):
    for width, height in [(320, 568), (360, 640), (390, 667), (412, 732)]:
        for suffix in ["", "/zh"]:
            page.set_viewport_size({"width": width, "height": height})
            page.evaluate("v=>{location.hash=v}", "#dive/54.2.0.4.1" + suffix)
            page.wait_for_function(
                "zh=>document.documentElement.lang.startsWith('zh')===zh && document.querySelector('#setting').value==='54'",
                arg=bool(suffix),
            )
            page.evaluate("scrollTo(0,0)")
            page.locator("#more").tap()
            area = page.locator("#result").bounding_box()
            assert area["y"] + area["height"] <= height + 1, (width, height, area)
            assert "4 cm" in page.locator("#effect").inner_text()
    page.locator("#shelf button").nth(1).click()
    page.locator("#compare").click()
    page.wait_for_function("()=>Number(document.querySelector('#scrub').value)>0")
    assert (
        page.locator("#segments button").nth(1).get_attribute("aria-checked") == "true"
    )
    page.locator("#play").click()


def settings(page):
    page.set_viewport_size({"width": 390, "height": 840})
    page.evaluate("() => {location.hash = '#dive/54.2.0.4.1'}")
    page.wait_for_selector('#story[data-i="0"]')
    page.wait_for_function("()=>document.documentElement.lang==='en'")
    assert "1,561" in page.locator("#verdict").inner_text()
    page.locator("#more").tap()
    assert "4 cm" in page.locator("#effect").inner_text()
    assert "55.2.0.4.1" in page.url
    page.locator("#setting").press("ArrowLeft")
    assert "1,561" in page.locator("#verdict").inner_text()
    page.locator(".histogram button[aria-pressed=true]").press("ArrowRight")
    assert "4 cm" in page.locator("#effect").inner_text()
    assert "5.5 s" in page.locator("#rows").inner_text()
    page.locator("#chartPlay").click()
    page.wait_for_function(
        "()=>document.querySelector('#play').getAttribute('aria-label')==='Pause'"
    )
    page.locator("#play").click()
    page.locator("#compare").click()
    assert page.locator("#setting").input_value() == "54"
    assert page.locator("#title").evaluate("e=>document.activeElement===e")
    count = 0
    for i, (low, high) in enumerate([(30, 60), (0, 2), (0, 1), (0, 8), (0, 2)]):
        page.locator("#shelf button").nth(i).tap()
        assert page.locator("#title").inner_text() == NAMES[i]
        if i in (1, 2, 4):
            selected = page.locator("#segments [aria-checked=true]")
            selected.press("Home")
            selected.press("ArrowRight")
            assert page.locator("#title").inner_text() == NAMES[i]
            assert (
                page.locator("#segments button").nth(1).get_attribute("aria-checked")
                == "true"
            )
            selected.press("ArrowLeft")
            assert (
                page.locator("#segments button").first.get_attribute("aria-checked")
                == "true"
            )
        for val in range(low, high + 1):
            if i in (0, 3):
                page.locator("#setting").press("Home" if val == low else "ArrowRight")
            else:
                page.locator("#segments button").nth(val).tap()
            fragment = urlsplit(page.url).fragment.split("/")
            assert fragment[0] == SCENES[i] and int(fragment[1].split(".")[i]) == val
            line = page.locator("#verdict").inner_text()
            assert line and line in page.locator("#picture").get_attribute("aria-label")
            success = [val <= 54, val == 2, val == 0, val == 8, val != 1][i]
            assert (
                "bad" not in page.locator("#result").get_attribute("class")
            ) == success
            assert not check_layout(page), (i, val, check_layout(page))
            count += 1
        page.locator("#scrub").press("End")
        assert page.locator("#play").get_attribute("aria-label") == "Replay"
        page.locator("#scrub").press("Home")
        assert page.locator("#play").get_attribute("aria-label") == "Play"
        page.locator("#play").tap()
        page.wait_for_function("()=>Number(document.querySelector('#scrub').value)>2")
        page.locator("#tap").tap()
        stopped = page.locator("#scrub").input_value()
        page.wait_for_timeout(55)
        assert page.locator("#scrub").input_value() == stopped
    assert page.url.endswith("#notice/60.2.1.8.2")
    assert "two people" in page.locator("#verdict").inner_text()
    page.locator("#next").tap()
    assert page.url.endswith("#dive/60.2.1.8.2")
    page.locator("#prev").tap()
    assert page.url.endswith("#notice/60.2.1.8.2")
    page.locator("#language").tap()
    assert page.url.endswith("#notice/60.2.1.8.2/zh")
    page.reload()
    ready(page)
    assert "各接一站" in page.locator("#verdict").inner_text()
    page.locator("#aboutBtn").click()
    assert "Codex" in page.locator("#aboutText").inner_text()
    page.keyboard.press("Escape")
    assert not page.locator("dialog").is_visible()
    return count


def download(page, name, lang):
    page.locator("#printBtn").click()
    assert page.locator("#paper").is_visible()
    assert not page.locator("#aboutText").is_visible()
    desc = page.locator("#card").get_attribute("aria-label")
    assert all(title in desc for title in NAMES)
    if lang == "zh":
        assert "每人接一站" in desc and "0 分" in desc
    else:
        assert "1,561" in desc and "15 minutes late" in desc
    with page.expect_download() as waiting:
        page.locator("#download").click()
    d = waiting.value
    assert d.suggested_filename == "five-rewinds-2026.png"
    p = OUT / f"{name}-{lang}-card.png"
    d.save_as(p)
    with Image.open(p) as im:
        assert im.size == (1600, 2000) and im.format == "PNG"
        assert len(set(im.convert("RGB").resize((50, 63)).get_flattened_data())) > 150
    page.locator("#close").click()
    return hashlib.sha256(p.read_bytes()).digest()


def run(pw, name, url):
    browser = getattr(pw, name).launch()
    errors, foreign = [], []
    context = browser.new_context(
        has_touch=True, reduced_motion="reduce", accept_downloads=True
    )
    context.set_default_timeout(6500)

    def allowed(route):
        if urlsplit(route.request.url).scheme in {
            "file",
            "data",
            "blob",
        } or route.request.url.startswith(url):
            route.continue_()
        else:
            foreign.append(urlsplit(route.request.url).hostname)
            route.abort()

    context.route("**/*", allowed)
    page = context.new_page()
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on(
        "requestfailed",
        lambda req: errors.append((urlsplit(req.url).path.split("/")[-1], req.failure)),
    )
    page.on("response", lambda r: errors.append(r.status) if r.status >= 400 else None)
    page.goto(url)
    if errors:
        raise AssertionError(errors[:6])
    ready(page)
    initial = download(page, name, "en")
    count = layouts(page, name)
    short_screen(page)
    trials = settings(page)
    assert download(page, name, "zh") != initial
    # Force the fallback. Do not read or write the system clipboard.
    page.evaluate(
        "()=>Object.defineProperty(navigator, 'clipboard', {value:undefined, configurable:true})"
    )
    page.locator("#copy").click()
    canonical = "https://triggerrr666.github.io/five-rewinds/#"
    assert page.locator("#linkBox").input_value() == canonical + "notice/60.2.1.8.2/zh"
    page.locator("#close").click()
    page.goto(url + "#dive/55.1.0.4.1")
    page.wait_for_function(
        "()=>document.querySelector('#effect').textContent.includes('4 cm')"
    )
    page.locator("#speed").click()
    assert page.locator("#speed").inner_text() == "0.5×"
    page.locator("#scrub").press("End")
    assert page.locator("#counter").inner_text() == "10.00 / 10.00 s"
    page.locator("#scrub").press("ArrowLeft")
    page.locator("#play").click()
    page.wait_for_selector('#play[aria-label="Replay"]')
    assert page.locator("#counter").inner_text() == "10.00 / 10.00 s"
    page.goto("about:blank")
    context.set_offline(True)
    page.goto((DOCS / "index.html").as_uri() + "#birch/54.2.0.7.1")
    ready(page)
    assert "1 minute" in page.locator("#verdict").inner_text()
    page.locator("#more").click()
    assert "if approved" in page.locator("#verdict").inner_text()
    page.locator("#language").click()
    assert "获批" in page.locator("#verdict").inner_text()
    page.evaluate(
        "()=>Object.defineProperty(navigator, 'clipboard', {value:undefined, configurable:true})"
    )
    page.locator("#copy").click()
    assert page.locator("#linkBox").input_value() == canonical + "birch/54.2.0.8.1/zh"
    browser.close()
    assert not errors, errors[:4]
    assert not foreign, foreign[:4]
    print(
        f"{name} OK | {count} layouts + 8 short screens | {trials} choices | EN + ZH PNG | file offline | zero external requests",
        flush=True,
    )


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    with local_site() as url, sync_playwright() as pw:
        for name in sys.argv[1:] or ["chromium", "firefox", "webkit"]:
            run(pw, name, url)
