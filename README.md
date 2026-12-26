# The Great Library

[中文](README.zh.md) · **[Open it in a browser](https://library.threert.app)** · **[Get ThreeRT](https://threert.dev/download/)**

A cast-iron library of five storeys with 78,572 books on its shelves, one for every text in Project Gutenberg's catalogue. Every spine has its own title, author, shelf mark, binding and wear, and all of them are in memory at once: 242 textures of 4096 × 4096, 10.08 GiB.

![The hall by day, with the memory in use at the lower left](docs/hall.jpg)

It is a three.js scene for [ThreeRT](https://github.com/meshy-dev/ThreeRT), which runs three.js without a browser, on native WebGPU with ray-traced light. The program takes 13 to 17 GiB. A 32-bit process ends at 4. The figures at the lower left are what the program takes and what the computer has left, as the operating system and the graphics driver count it, not estimates.

| | |
|---|---|
| ![A shelf of Lewis Carroll](docs/shelf.jpg) | ![A reading table at night](docs/night.jpg) |

## Try it now

[![A gallery in Chrome; at the upper right the page says how fine it made the spines for this computer](docs/browser.jpg)](https://library.threert.app)

**[library.threert.app](https://library.threert.app)** runs the scene in a browser, on computers and on phones. It makes the spines as fine as the memory of your machine suggests, and lights the hall without ray tracing ([how](#in-a-browser)). “Open in ThreeRT” on the page opens the same scene in the [ThreeRT app](https://threert.dev/download/) (0.6.10 or later, on a computer with hardware ray tracing). There the same code has ray-traced light, and spines as fine as the memory left allows: every one at full resolution if about 15 GiB are free.

## Run it from the source

You need [Node](https://nodejs.org) 24, [Rust](https://rustup.rs), and a computer with hardware ray tracing and enough memory. It has been tested on one machine only: an Apple M5 with 32 GB, macOS.

```sh
git clone https://github.com/threert/the-great-library && cd the-great-library
tools/setup.sh                 # clones ThreeRT next to it and builds it, a few minutes; or give it a checkout you have
tools/play.sh                  # as fine as the memory left allows, the full library if about 15 GiB are free
tools/play.sh '{budget:6}'     # at most 6 GiB: it makes the spines as fine as fits into that
tools/play.sh '{ppm:1024}'     # or say it yourself: 1,024 pixels for a metre of spine, about 6 GiB; 512, about 4.4 GiB
```

ThreeRT must be at `a45c6e62` (26 December 2026) or later, which can say how much memory is left.

Left alone, the camera walks through the hall by itself. Touch a key or the mouse and it is yours.

| Key | |
|---|---|
| Drag, wheel | Look around, zoom |
| W A S D, Q E, Shift | Walk, down and up, faster |
| Click a spine | Fly to the book; click elsewhere or press Esc to go back |
| / | Search for a title or an author, Enter to go there |
| Space | Any book |
| C | Compare with a budget of 4 GiB; the line can be dragged |
| 1 – 4 | Morning, noon, dusk, night |
| T | Let a day pass: the sun crosses the roof, and in the dark 110 lanterns fly about the court and home to their lamps |
| H | Hide the text |

The text on the screen is English, or Chinese on a Chinese system.

## Where the memory goes

| | |
|---|---|
| Colour and gilding of the spines (BC7 with mipmaps) | 5.04 GiB |
| Relief of the spines (BC5 with mipmaps) | 5.04 GiB |
| Geometry, ray tracing structures, frame buffers, program | 2.7 – 7 GiB: more as you walk about, less when the scripts clean up |

The files on disk are only 24 MB. The GPU prints the spines at the start, one texture after the other, 2,048 pixels for a metre, and compresses them. That takes about ten seconds in a window, and you can already look around.

Everything stays resident, so any book is sharp the moment you look at it, however fast the camera flies. Streaming could show the near books just as sharply with far less memory. It would have to load while you fly.

**The comparison (C) is a simulation**, and says so on the screen. Its left half may use only the second mipmap, 1,024 pixels for a metre, with which the spines would take 2.5 GiB. That is generous: the rest of the scene needs at least 2.7 GiB, so a process of 4 GiB would have room for about 730 pixels for a metre.

## The line at 4 GB

Chrome gives the scripts of a tab a heap of about 4 GiB, and no setting of the page changes that. `tools/heap.js` fills it with live numbers. On the Apple M5, Chrome 159 lost the tab between 3.5 and 4 GiB. ThreeRT ran the same file to its end at 7 GiB, with everything still there.

Textures do not count towards that heap. The same Chrome showed this hall with all 10 GiB of spines (`?ppm=2048`), on this Mac with 32 GB. What a page lacks is the knowledge: it can ask neither what it takes in all nor what is left, so it has to guess what is safe.

On ThreeRT it can ask both: `ThreeRT.memory.footprint()` is what the program takes, the graphics memory included, and `ThreeRT.memory.availableGpu()` is what the GPU can still take. The library asks before it prints the spines and keeps half a GiB free. On the M5 with 17.7 GiB left it printed them at 2,048 pixels for a metre. While another program held 8 GiB it chose 1,472, and took 11.6 GiB in all after a walk through the hall, with 3 GiB still left.

## In a browser

[library.threert.app](https://library.threert.app) is the same code with other light, since a browser has no ray tracing: a shadow map for the sun, the lamps without shadows of their own, and the light thrown back followed through a grid of voxels (three.js's VXGI, changed to take hundreds of lamps). That is not baked either, so T works there too. 

A browser does not say how much a page may take, and ends one that takes too much: Safari on an iPhone 17 Pro Max at 2 GiB, scripts and graphics together. So the page lists what it can be (`src/web.ts`), and ThreeRT's [`start()`](https://github.com/meshy-dev/ThreeRT/blob/main/docs/HOSTS.md#a-page-that-fits-every-device) takes the finest that is safe, counts while it runs, and goes one lower before it is too much:

| Takes | Pixels for a metre of spine | |
| --- | --- | --- |
| 5.6 GiB | 1,024 | |
| 4.4 GiB | 704 | |
| 3.6 GiB | 448 | |
| 2.7 GiB | 448 | smaller pictures, shadow map and voxels |
| 1 GiB | 256 | the same; phones get this one |

In all of them the two hundred books before you are printed again at the full 2,048, so any title can be read. `?ppm=2048` asks for everything at once.

Keys, mouse, controller and thumbs come from ThreeRT, too (`@threert/three/controls`): the page declares the ways it can be played, and nothing in it asks which device this is. On a phone the left thumb walks, the right one looks around, and a tap goes to a book.

It needs WebGPU with BC textures; without them the page shows the film. Tested with Chrome 159 on the M5 (17 – 25 ms for a frame at 1080p, the longer ones while the light moves) and with Safari 27 on an iPhone 17 Pro Max (25 – 40 ms). The first visit takes a phone about 25 seconds, because it compiles the shaders.

```sh
node tools/web.ts --serve      # builds out/web and serves it on 127.0.0.1:8321
tools/web-film.sh              # the film and the picture for links, from out/the-great-library.mp4
tools/publish.sh               # puts it on library.threert.app, a Cloudflare Worker (web/wrangler.jsonc)
```

## How fast it is

On the Apple M5, 1080p output, ray tracing on: 25 – 33 ms for a frame (30 – 40 a second), drawn at 0.58 of the size and scaled up. The slowest frames took 34 – 64 ms, and about 80 ms while the spines were being printed.

## The light

![Lanterns colour the galleries: gold, red and blue](docs/lanterns.jpg)

Nothing is baked. The light is worked out anew in each frame: the sun, the sky, the lamps, and what the books, the iron and the floor throw back. So it may move. The sun goes over the roof and sets in some seconds (T), one small light can be all there is in the hall, and 110 coloured lanterns fly past the shelves, each a light source of its own.

In the camera's view the four strongest lights have ray-traced shadows, the others none. The light that is thrown back takes the shadows of all of them into account. It follows a change within about a second.

With the lanterns in the air a frame takes 30 – 37 ms at the window's quality, measured with coarser spines (`ppm:1024`).

## The film

```sh
tools/film.sh music.flac       # 30 seconds, 1080p, 60 pictures a second; needs ffmpeg
```

One take through the hall, then ThreeRT's mark. The path, the typing and the light that leads to the book are in `src/take.ts`, the day and the lanterns in `src/show.ts`, the mark in `tools/outro.ts`. The film is drawn picture by picture and takes longer than it lasts, so it shows the quality, not the speed.

## The code

| | |
|---|---|
| `src/plan.ts` | The measures of the building |
| `src/shelve.ts` | Where every book stands and how it is bound |
| `src/spines.ts`, `spines.wgsl.ts`, `glyphs.ts` | Printing the spines on the GPU |
| `src/books.ts` | The books as geometry, near and far |
| `src/hall.ts`, `kit.ts`, `furnish.ts`, `materials.ts` | Iron, wood, stone, furniture |
| `src/sky.ts`, `air.ts` | The time of day, dust in the light, exposure |
| `src/show.ts` | The day that passes, the lanterns |
| `src/fit.ts` | How fine the spines can be in a given memory |
| `src/web.ts`, `browser.ts`, `web/` | The page, and its light without ray tracing |
| `src/main.ts` | Lamps, input, and what happens in each frame |

```sh
node --test tests/hall.test.ts                     # shelving, picking, searching, the paths of the camera and of the lanterns
node_modules/.bin/tsc -p .
tools/still.sh court '{view:"court"}' 1920x1080    # a picture, out/court.png
tools/wall.sh '{view:"court"}'                     # the time for a frame
```

## Licence and sources

The code is [MIT](LICENSE). The files in `assets/` come from others:

| | |
|---|---|
| `catalog.json` | Made by `bake/catalog.py` from the metadata of [Project Gutenberg](https://www.gutenberg.org/ebooks/offline_catalogs.html), which is CC0. No text of any book is included. |
| `models/`, `tex/` | Scans from [Poly Haven](https://polyhaven.com), CC0, some of them scaled down: *Gallinera Chair*, *Marble Bust 01*, *European Walnut Veneer 04*, *Walnut Veneer 02*, *Herringbone Parquet*, *Leather Red 03*, *Marble 01* |
| `fonts/` | Cinzel, EB Garamond, IM Fell English SC, Josefin Sans, Libre Baskerville, Limelight, Noto Serif SC (only the characters used), Old Standard, Playfair Display, UnifrakturMaguntia: SIL Open Font License, with the notice of each in `fonts/licenses/` |

Project Gutenberg is a registered trademark of the Project Gutenberg Literary Archive Foundation, which has nothing to do with this project.
