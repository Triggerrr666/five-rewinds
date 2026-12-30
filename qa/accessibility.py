"""Check the built pages with a development-only local copy of axe-core."""

from browser import ROOT, SCENES, local_site, ready, sync_playwright


def check():
    bad = {}
    runs = 0
    with local_site() as url, sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page(reduced_motion="reduce")
        page.route(
            "**/*",
            lambda r: r.continue_() if r.request.url.startswith(url) else r.abort(),
        )
        page.goto(url)
        ready(page)
        page.add_script_tag(path=ROOT / "node_modules/axe-core/axe.min.js")

        def scan(tag):
            nonlocal runs
            results = page.evaluate("""async () => {
              const result = await axe.run(document, {
                  runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}
              });
              return result.violations.map(v=>[v.id,v.nodes.length,v.nodes[0].target,v.nodes[0].failureSummary]);
            }""")
            runs += 1
            for key, amount, target, error in results:
                bad.setdefault((key, str(target)), (tag, amount, error))

        for width, suffix in [(1280, ""), (360, "/zh")]:
            page.set_viewport_size({"width": width, "height": 810})
            for i, scene in enumerate(SCENES):
                page.evaluate(
                    "v => {location.hash=v}", "#" + scene + "/55.1.1.7.2" + suffix
                )
                page.locator(f'#story[data-i="{i}"]').wait_for()
                scan(f"{scene}-{width}")
            for key in ["#aboutBtn", "#printBtn"]:
                page.locator(key).click()
                page.locator("dialog").wait_for()
                scan(f"{key}-{width}")
                page.locator("#close").click()
        browser.close()
    print(f"{runs} axe scans. Findings by rule and sample element: {len(bad)}")
    for key, details in bad.items():
        print(key, details)
    assert not bad


if __name__ == "__main__":
    check()
