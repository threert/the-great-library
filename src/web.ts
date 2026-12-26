// The entry for a browser: its own light and page first, then the library as it is everywhere. web/index.html loads it.
import { browser, type Page } from "./browser.ts";
import { density } from "./fit.ts";

const $ = (id: string) => document.getElementById(id)!,
  body = document.body.classList,
  q = new URLSearchParams(location.search);

/** Set while the scene starts. A page that finds it was ended by the browser the last time, most likely for its memory. */
const STARTING = "great-library:starting";
/** The scene is printed in BC textures by WebGPU. Where that is missing, there is the film. */
async function able() {
  // Phones and tablets have the textures by now, but end a page long before it holds all of this.
  if (matchMedia("(pointer: coarse)").matches) return false;
  if (localStorage.getItem(STARTING)) return void localStorage.removeItem(STARTING);
  const a = await navigator.gpu?.requestAdapter({ powerPreference: "high-performance" });
  return !!a?.features.has("texture-compression-bc") && !a.info?.isFallbackAdapter;
}
function film() {
  const v = $("film") as HTMLVideoElement;
  v.src = "film.mp4";
  body.add("film");
  void v.play().catch(() => {});
}

browser.show = (p: Page) => {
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
  setTimeout(() => localStorage.removeItem(STARTING), 15000);
  // Whoever only watches gets to see the light move, too.
  setTimeout(() => {
    if (!p.touched()) p.day();
  }, 6000);
};

const VIEW: Record<string, unknown> = {};
for (const k of ["ppm", "scale", "split"]) if (q.has(k)) VIEW[k] = Number(q.get(k));
for (const k of ["hour", "view", "book", "lang"]) if (q.has(k)) VIEW[k] = q.get(k);
// A page is not told what memory is free, only roughly how much the computer has. A twelfth of that is for the spines.
const has = (navigator as { deviceMemory?: number }).deviceMemory ?? 8;
VIEW.ppm ||= Math.min(1024, density((has / 12) * 2 ** 30));
Object.assign(globalThis, { BROWSER: browser, VIEW });

addEventListener("pagehide", () => localStorage.removeItem(STARTING)); // Someone left; nothing ended it.
if (await able().catch(() => false)) {
  localStorage.setItem(STARTING, "1");
  await import("./main.ts").catch(e => {
    console.error(e);
    localStorage.removeItem(STARTING);
    film();
  });
} else film();
