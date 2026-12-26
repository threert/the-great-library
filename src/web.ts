// The entry for a browser: its own light and page first, then the library as it is everywhere. web/index.html loads it.
import { browser, type Page } from "./browser.ts";
import { inputScheme } from "@threert/three/controls";
import { start } from "@threert/three/start";
import project from "../threert.json";

const $ = (id: string) => document.getElementById(id)!,
  body = document.body.classList,
  q = new URLSearchParams(location.search);

/** web/index.html leaves out what is of no use to a thumb. */
const played = () => body.add(inputScheme());
function film() {
  played();
  const v = $("film") as HTMLVideoElement;
  v.src = "film.mp4";
  body.add("film");
  void v.play().catch(() => {});
}

browser.show = (p: Page) => {
  played();
  if (p.hud) {
    p.hud.id = "hud";
    document.body.append(p.hud);
  }
  $("ppm").textContent = p.ppm.toLocaleString("en-US");
  if (q.has("ppm")) $("why").textContent = "Here";
  $("day").onclick = p.day;
  $("book").onclick = p.book;
  // A browser does not say whether there was an app for the link.
  $("app").onclick = () => void setTimeout(() => ($("none").hidden = false), 1500);
  body.add("open");
  // Whoever only watches gets to see the light move, too.
  setTimeout(() => {
    if (!p.touched()) p.day();
  }, 6000);
};

browser.reading = on => body.toggle("reading", on);

/**
 * The library from the finest to the smallest, and what each takes in all: measured with a full window of 1920 x 1080 in
 * Chrome, the last on an iPhone. The runtime chooses, and goes one lower if a browser cannot hold the one it chose.
 */
const G = 2 ** 30,
  whole = { size: 4096, images: 2048, shadow: 4096, voxels: 144, near: 7 },
  small = { size: 2048, images: 1024, shadow: 2048, voxels: 96, near: 4 };
type Look = typeof whole & { memory: number; ppm: number };
const LEVELS: [Look, ...Look[]] = [
  { memory: 5.6 * G, ppm: 1024, ...whole },
  { memory: 4.4 * G, ppm: 704, ...whole },
  { memory: 3.6 * G, ppm: 448, ...whole },
  { memory: 2.7 * G, ppm: 448, ...small },
  { memory: G, ppm: 256, ...small },
];
const told: Record<string, unknown> = {};
for (const k of ["ppm", "scale", "split", "size", "images", "shadow", "voxels", "near"])
  if (q.has(k)) told[k] = Number(q.get(k));
for (const k of ["hour", "view", "book", "lang"]) if (q.has(k)) told[k] = q.get(k);

void start({
  id: "the-great-library",
  levels: LEVELS,
  features: ["texture-compression-bc"], // The spines are printed in them.
  // A browser on a phone plays it too. The apps for phones do not: with traced light it takes more than they have.
  input: { ...project.input, touch: { needs: ["input.touch"], controls: "page" } },
  budget: q.has("ppm") ? Infinity : undefined,
  run(level) {
    // What the address asks for is tried at the finest level only, which it gets first.
    const { ppm = level.ppm, ...rest } = told;
    Object.assign(globalThis, {
      BROWSER: browser,
      VIEW: { ...level, ...rest, ppm: level === LEVELS[0] ? ppm : level.ppm },
    });
    return import("./main.ts");
  },
  instead: film,
});
