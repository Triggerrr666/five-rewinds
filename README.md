# Five Rewinds

[Open the 2026 archive](https://triggerrr666.github.io/five-rewinds/) · [中文](https://triggerrr666.github.io/five-rewinds/#dive/54.2.0.4.1/zh) · [Measurements and credits](SOURCES.md)

[![An otter and four small prints from the archive. Five Rewinds, December 2026.](docs/cover.png)](https://triggerrr666.github.io/five-rewinds/)

Five projects from the last days of Trigger’s 2026. Pick one small decision in each and take home a postcard of the five outcomes.

**Start with the plus button.** A straight dive with a turn at 5.4 seconds earns 1,561 points. Turn at [5.5 seconds](https://triggerrr666.github.io/five-rewinds/#dive/55.2.0.4.1) and the otter is still four centimetres underwater when the clock runs out. Open the notebook for all 31 runs.

| Rewind | Try this |
| --- | --- |
| [Ten Ticks Deep](https://triggerrr666.github.io/five-rewinds/#dive/50.2.0.4.1) | Compare 5.0 and 5.1. Which one gets home first? |
| [The Flying Copycats](https://triggerrr666.github.io/five-rewinds/#troupe/54.1.0.4.1) | Remove the short jump. The other cat catches the fish but leaves a bell silent. |
| [Oddwool](https://triggerrr666.github.io/five-rewinds/#wool/54.2.1.4.1) | Pull 1902 off a museum label and look at the sweater tag. |
| [Bell Gap](https://triggerrr666.github.io/five-rewinds/#birch/54.2.0.7.1) | Give the pool desk seven extra minutes. Add one more. |
| [After Class](https://triggerrr666.github.io/five-rewinds/#notice/54.2.0.4.1) | Correct the jazz pickup. Keep the correction and give swim to Jo. |

## Run it

Open `docs/index.html` directly in a recent browser. Scripts, illustration data and fonts are local. The two preview PNGs are for links and articles. They are never needed to run the archive. To serve the site from a local checkout, use `python -m http.server 8080 --bind 127.0.0.1 --directory docs`.

- Press Play or tap the drawing. Drag the playhead or use its arrow keys. Press End on the playhead to see the finish.
- Left and right browse the five scenes. Inside a range, a choice group or the score chart they adjust that control instead. Tab reaches the notebook and links. Escape closes dialogs.
- **Save postcard** renders a 1600 × 2000 PNG locally. **Copy link** puts five numbers, a scene name and the language into the public URL fragment. An offline copy also produces a public link, keeping local file paths private. No uploads or analytics.

## Where the numbers live

`docs/measurements.js` holds the captured game paths, scoring events and stitch grids. `docs/moments.js` selects a run, computes the schedule examples and validates links. `docs/words.js` supplies both languages. The four scene scripts draw through `docs/ink.js` into a Canvas. `docs/main.js` handles playback and the accessible HTML controls. `docs/postcard.js` paints the printable version and cover. There is no build step.

Only the drawing interpolates between measurements. Selecting a time always chooses a recorded dive. See [SOURCES.md](SOURCES.md) for what was measured, what was redrawn and the limits of each example.

## Verify it

With Node 24, run `node --test qa/moments.test.cjs` offline. It checks each choice, sample and event boundary, the two landings, the two scheduling cases, the museum label and all 50,220 scene, language and setting combinations.

Optional development checks use a local browser profile and a loopback-only test server. In a Python 3.13 virtual environment, install the test dependencies once.

```sh
npm ci --ignore-scripts
npm run lint
python -m pip install playwright==1.66.1 Pillow==13.0.0
python -m playwright install chromium firefox webkit
python qa/browser.py
python qa/accessibility.py
```

The browser checks exercise the UI at eight widths in both languages, eight additional short phone cases, touch and keyboard input, replay controls, exports, link fallback and offline use. The accessibility script checks 14 views with axe-core. Automated checks cannot cover every assistive device.

`npm run fonts` refreshes the three bundled font files and licenses from their pinned packages. `python qa/artwork.py` regenerates the cover and the final-frame illustration.

## Authorship

An individual archive by Trigger for the [DEV New Year Challenge](https://dev.to/challenges/new-year-2026-12-30). Trigger set the project priorities and asked for testing and independent review. OpenAI Codex handled the archive’s implementation, original Canvas drawings, measurements, writing and testing, including an independent agent playtest. The five earlier projects are the subjects of this new work. No human play sessions were recorded.
