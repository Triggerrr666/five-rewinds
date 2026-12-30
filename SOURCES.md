# Where the five moments came from

The archive was started on 30 December 2026 UTC during the [New Year Challenge](https://dev.to/challenges/new-year-2026-12-30). The dates printed in the archive belong to the earlier projects. They refer to the December work in UTC. Each live original can evolve after this snapshot.

All five illustrations are new drawings built with paths, fills, transforms and seeded textures in Canvas 2D. The illustrated replay, its labels and its print layout belong to this archive. No game binaries, third-party footage, human play traces, museum photographs, private messages or account data are included.

## 29 December · Ten Ticks Deep

[Play the game](https://trigger-lee.itch.io/ten-ticks-deep) · [Slapjam entry](https://itch.io/jam/slapjam-ai-4/rate/5825268)

Trigger’s version 1.1.0. For each straight dive in Sunny Shallows the recording starts a fresh run, advances the game at 120 ticks per second with neutral steering and turns once, at tick `12 × tenths`. The cases cover tenths 30 through 60 inclusive. No interaction or randomness comes from a visitor.

- `samples` lists centimetres below the waterline at tick 0, every sixth tick and the finish. The last interval can be shorter than 50 ms. The end time is stored to six decimal places. The clock in the notebook uses the game's hundredths display.
- `events` stores tick, event type and points awarded at that tick. The final score also depends on depth, the last-second bonus and whether the otter got home.
- At 5.4 s, pickups and other events add 1,095. The 108-metre dive adds 216. The last-second bonus adds 250. At 5.5 s the endpoint rounds to 4 cm below the surface. On timeout no score survives.
- The gauge in the magnifying glass has one tick per centimetre. The character, its side-to-side movement, bubbles, hoops and reef are illustrative. The score and turn time are never interpolated.

## 29 December · The Flying Copycats

[Play the game](https://netcade.com/game/the-flying-copycats) · [NetJam entry](https://netcade.com/jams/netjam-1/entries/jen_01MAZKW9H0NHGXMDDSFERE19DF)

Trigger’s first public version, 1.0.0. In Double Act, aim once at the centre of each bell. Save each path at 120 ticks per second, with coordinates rounded to one decimal place and the landing included. The game's own grader evaluated the left path, the right path and both paths. Bell bits 1 and 2 and fish bit 4 give masks 1, 6 and 7. Both paths start at the same point. The shorter flight stays at its landing until the other finishes. The large still before playback is a posed illustration.

## 28 December · Oddwool

[Original](https://triggerrr666.github.io/oddwool/) · [Saved catalogue run](https://github.com/Triggerrr666/oddwool/blob/91320927d8f2390ecbf5de49b4ec592266928f4f/docs/run/flight.json) · [Stitch designs](https://github.com/Triggerrr666/oddwool/blob/91320927d8f2390ecbf5de49b4ec592266928f4f/docs/stitches.mjs)

The three 19 × 19 motif grids are Trigger’s earlier Oddwool patterns for tea, cat and flight. The saved run credits these Smithsonian Open Access records, each marked CC0.

- [French Revolutionary Teapot](https://n2t.net/ark:/65665/ng49ca746a3-e813-704b-e053-15f76fa0b4fa), 1795
- [Girl with Cat](https://n2t.net/ark:/65665/vk75147aaaa-1a1d-4c75-8530-0d26a997320b), 1902
- [MacCready “Gossamer Albatross”](https://n2t.net/ark:/65665/nv9a5ec19ab-7a46-4bb0-9505-df186df42b04), 1979

Removing the middle date replays the [original rehearsal](https://github.com/Triggerrr666/oddwool#readme). The fourth read finds a different cat dated approximately 1920. The diamond signals the estimate and the hangtag withdraws the exact-year claim. The archive does not call the museum.

## 28 December · Bell Gap

[Original](https://triggerrr666.github.io/bell-gap/) · [Route and time windows](https://github.com/Triggerrr666/bell-gap/blob/06e711ba4e910058c71c2cf8014454e867ced704/README.md)

Use the fictional Friday case. Start at 16:00 at Alder. Service and travel add 4 + 12 minutes to Birch and 3 + 9 minutes to Cove. The arrival stays 16:28. Change only the proposed 16:20 cutoff by zero to eight minutes. Eight is the first feasible extension, pending approval. No requests are made.

## 28 December · After Class

[Original](https://triggerrr666.github.io/after-class/) · [Test case](https://github.com/Triggerrr666/after-class/blob/bc61905eb7d0e876b947b41cf6bbe0928f783c64/README.md) · [Published experiment](https://dev.to/trigger_lee/a-cache-hit-hid-a-15-minute-pickup-conflict-1ho5)

Use the fictional Monday case. A 25-minute trip from jazz band to a 16:50 swim pickup leaves 25 minutes from the original 16:00 note. The 16:40 correction makes Alex 15 minutes late. Assigning swim to Jo removes the shared trip. The display makes no claim that Jo has actually confirmed a pickup.

## Fonts

The site bundles the Latin WOFF2 builds distributed by Fontsource. Each font retains its SIL Open Font License 1.1 and copyright notice.

- [Bricolage Grotesque](docs/fonts/display-OFL.txt) by the Bricolage Grotesque Project Authors
- [DM Sans](docs/fonts/sans-OFL.txt) by the DM Sans Project Authors
- [IBM Plex Mono](docs/fonts/mono-OFL.txt) by IBM Corp.

Other glyphs use the reader's installed fonts. Node, Playwright, Pillow, axe-core and the code quality tools are development dependencies. The web app has no package runtime.
