// node --test tests/hall.test.ts: the shelves, the printing plan, pointing at books, and the ways through the hall.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import * as THREE from "three/webgpu";
import {
  ALONG,
  BASE,
  BAY,
  BOARD,
  CASE_W,
  DEPTH,
  GALLERY,
  L,
  ROWS,
  TIER,
  W,
  cases,
  ladders,
  lamps,
} from "../src/plan.ts";
import { pack, shelve, spineWidth, type Book } from "../src/shelve.ts";
import { Finder } from "../src/find.ts";
import { Reader, behind } from "../src/walk.ts";
import { BURST, SECONDS, Take } from "../src/take.ts";
import { Lanterns, day, sunOn } from "../src/show.ts";
import { HOURS } from "../src/sky.ts";
import { rng } from "../src/rng.ts";
import { FINEST, REST, density, room } from "../src/fit.ts";

const cat = JSON.parse(readFileSync(new URL("../assets/catalog.json", import.meta.url), "utf8")),
  all = cases(),
  { books } = shelve(cat, all),
  SIZE = 4096,
  PPM = 2048,
  ends = pack(books, SIZE, PPM),
  finder = new Finder(cat, books, all);

test("every text has one book, and every book a place on a shelf", () => {
  assert.equal(books.length, cat.titles.length);
  assert.equal(new Set(books.map(b => b.n)).size, books.length);
  const shelves = new Map<string, Book[]>(),
    per = new Map(all.map(c => [c, 0]));
  for (const b of books) per.set(b.at, per.get(b.at)! + 1);
  assert.ok(Math.min(...per.values()) > 300, "a case is all but empty");
  const heights = new Set(books.slice(0, 4000).map(b => (b.h / ROWS[b.row]!).toFixed(2)));
  assert.ok(heights.size > 12, "the books are all alike in height");
  for (const b of books) {
    const k = `${all.indexOf(b.at)}/${b.row}`;
    (shelves.get(k) ?? shelves.set(k, []).get(k)!).push(b);
  }
  for (const [k, l] of shelves) {
    let floor = BASE + BOARD;
    for (let r = 0; r < l[0]!.row; r++) floor += ROWS[r]! + BOARD;
    for (const b of l) {
      const c = Math.cos(b.turn),
        s = Math.sin(b.turn),
        xs = [0, b.w * c, -b.h * s, b.w * c - b.h * s].map(x => b.x + x),
        ys = [0, b.w * s, b.h * c, b.w * s + b.h * c].map(y => b.y + y);
      assert.ok(
        Math.min(...xs) > -CASE_W / 2 - 0.02 && Math.max(...xs) < CASE_W / 2 + 0.02,
        `${k}: ${cat.titles[b.n]} stands out at the side`,
      );
      assert.ok(
        Math.min(...ys) > floor - 0.002 && Math.max(...ys) < floor + ROWS[b.row]! + 0.001,
        `${k}: ${cat.titles[b.n]} does not fit in height`,
      );
      assert.ok(b.d + b.back < DEPTH, "too deep");
    }
    const up = l.filter(b => b.turn === 0).sort((a, b) => a.x - b.x);
    for (let i = 1; i < up.length; i++)
      assert.ok(up[i]!.x >= up[i - 1]!.x + up[i - 1]!.w - 1e-6, `${k}: two books in one place`);
  }
});

test("no two spines share a texel", () => {
  assert.equal(ends.at(-1), books.length);
  let layer = 0;
  const taken = new Uint8Array((SIZE / 2) ** 2);
  for (let i = 0; i < books.length; i++) {
    if (i === ends[layer]) {
      layer++;
      taken.fill(0);
      if (layer % 16) {
        i = ends[layer]! - 1;
        if (layer === ends.length - 1) break;
        continue;
      }
    } // Every sixteenth layer in full.
    const b = books[i]!;
    assert.equal(b.layer, layer);
    const x1 = b.u + spineWidth(b) * PPM,
      y1 = b.v + b.h * PPM;
    assert.ok(b.u >= 0 && b.v >= 0 && x1 <= SIZE && y1 <= SIZE, "off the page");
    for (let y = Math.ceil(b.v / 2); y < Math.floor(y1 / 2); y++)
      for (let x = Math.ceil(b.u / 2); x < Math.floor(x1 / 2); x++) {
        const k = y * (SIZE / 2) + x;
        assert.ok(!taken[k], `layer ${layer}: two spines overlap`);
        taken[k] = 1;
      }
  }
});

test("a ray finds the book it points at, from near and from across the court", () => {
  const r = rng(5);
  let far = 0,
    tried = 0;
  for (let i = 0; i < 1500; i++) {
    const b = books[Math.floor(r() * books.length)]!,
      { at, out } = Finder.spine(b),
      eye = at.clone().addScaledVector(out, 0.3 + r());
    eye.y += (r() - 0.5) * 0.1;
    assert.equal(finder.pick(new THREE.Ray(eye, at.clone().sub(eye).normalize()))?.n, b.n, cat.titles[b.n]);
    // Over the railing and under the arch, in the middle of a bay.
    if (Math.abs(b.x) < 1.2 && b.row >= 3 && b.row < 7) {
      const e = at.clone().addScaledVector(out, GALLERY + 5);
      tried++;
      if (finder.pick(new THREE.Ray(e, at.clone().sub(e).normalize()))?.n === b.n) far++;
    }
  }
  assert.equal(far, tried);
});

test("titles and authors are found", () => {
  for (const [q, title, author] of [
    ["pride and prejudice", /^Pride and Prejudice/i, /Austen/],
    ["melville whale", /Whale/i, /Melville/],
    ["红楼", /红楼|紅樓/, /./],
    ["bronte jane eyre", /Jane Eyre/i, /Bront/],
  ] as const) {
    const b = finder.search(q)[0];
    if (q === "红楼" && !b) continue;
    assert.ok(b, q);
    assert.match(cat.titles[b.n], title);
    assert.match(cat.authors[cat.author[b.n]], author);
  }
  assert.deepEqual(finder.search("qqqqzzzz"), []);
});

test("a flight goes through the arches, never through iron or books", () => {
  const r = rng(9),
    camera = new THREE.PerspectiveCamera(58, 1.78, 0.04, 90),
    reader = new Reader(camera);
  reader.set({ eye: new THREE.Vector3(0.4, 1.75, L / 2 - 0.6), look: new THREE.Vector3(0, 5, 0), fov: 60 });
  const bad: string[] = [];
  for (let i = 0; i < 400; i++) {
    const b = books[Math.floor(r() * books.length)]!;
    reader.at = undefined;
    reader.open(b);
    const p = camera.position,
      from = p.clone();
    while (reader.flight) {
      reader.step(1 / 60);
      const bx = Math.abs(p.x) - W / 2,
        bz = Math.abs(p.z) - L / 2,
        d = Math.max(bx, bz),
        y = ((p.y % TIER) + TIER) % TIER,
        tier = Math.floor(p.y / TIER);
      if (d > GALLERY + 0.02) {
        bad.push(`${i} in the books ${d.toFixed(2)}`);
        break;
      }
      if (Math.abs(d) < 0.15) {
        const t = bx > bz ? p.z / BAY + (ALONG % 2 ? 0.5 : 0) : p.x / BAY,
          q = ((t % 1) + 1) % 1,
          c = Math.min(q, 1 - q) * BAY;
        if (c < 0.25 || y > 3.05 || (tier && y < 1.0)) {
          bad.push(
            `${i} column ${c.toFixed(2)} y ${y.toFixed(2)} tier ${tier} from ${from.toArray().map(v => v.toFixed(1))} to ${p.toArray().map(v => v.toFixed(1))}`,
          );
          break;
        }
      }
      if (d > 0.3 && (y < 0.3 || y > 3.6)) {
        bad.push(`${i} floor y ${y.toFixed(2)} d ${d.toFixed(2)}`);
        break;
      }
    }
    while (reader.flight) reader.step(1 / 60);
  }
  assert.deepEqual(bad.slice(0, 12), [], `${bad.length} of 400`);
});

test("the film goes through the arches, keeps clear of iron, books and tables, and never jumps", () => {
  const take = new Take();
  const steps = ladders(all).map(m => m.invert());
  let last = take.pose(0),
    gone = 0;
  for (let i = 1; i <= SECONDS * 60; i++) {
    const t = i / 60,
      p = take.pose(t),
      { x, y, z } = p.eye,
      deep = behind(p.eye),
      storey = y - Math.floor(y / TIER) * TIER,
      at = `${t.toFixed(1)} s: ${[x, y, z].map(v => v.toFixed(2))}`;
    assert.ok(GALLERY - deep > 0.2, `${at} touches the books`);
    if (deep > -0.35) assert.ok(storey > 1.15 && storey < 2.85, `${at} is in a railing or an arch`);
    if (Math.abs(deep) < 0.35) {
      const side = Math.abs(x) - W / 2 > Math.abs(z) - L / 2,
        from = (((side ? z / BAY + 0.5 : x / BAY) % 1) + 1) % 1;
      assert.ok(Math.min(from, 1 - from) * BAY > 0.7, `${at} is in a column`);
    }
    if (deep <= -0.35 && y < 1.9) assert.ok(Math.abs(x) < 1.5 && y > 1.2, `${at} is among the tables`);
    for (const m of steps) {
      const q = p.eye.clone().applyMatrix4(m);
      assert.ok(q.y < 0 || q.y > TIER || Math.abs(q.x) > 0.4 || q.z > 0.95 - 0.2 * q.y, `${at} is on a ladder`);
    }
    const speed = p.eye.distanceTo(last.eye) * 60,
      turn = (p.look.clone().sub(p.eye).angleTo(last.look.clone().sub(last.eye)) * 60 * 180) / Math.PI;
    assert.ok(speed < 12 && turn < 110, `${at} goes ${speed.toFixed(1)} m/s and turns ${turn.toFixed(0)} degrees/s`);
    gone += speed / 60;
    last = p;
  }
  assert.ok(gone > 60, `${gone.toFixed(0)} m`);
});

/** What a small thing at a point in the hall touches, if anything. */
function touches(p: THREE.Vector3, size: number) {
  const { x, y, z } = p,
    deep = behind(p),
    storey = y - Math.floor(y / TIER) * TIER,
    side = Math.abs(x) - W / 2 > Math.abs(z) - L / 2,
    from = (((side ? z / BAY + 0.5 : x / BAY) % 1) + 1) % 1,
    column = Math.min(from, 1 - from) * BAY;
  if (y < size) return "the floor";
  if (deep > GALLERY - size) return "the books";
  if (Math.abs(deep) < 0.2 + size) {
    if (column < 0.2 + size) return "a column";
    if (storey > 3 - size || (y > TIER && storey < 1 + size)) return "an arch or a railing";
  }
  return deep > 0.2 && storey > TIER - 0.3 - size ? "a ceiling" : undefined;
}

test("the light that shows the way keeps clear of everything, and is dark when the film begins and when the lanterns come", () => {
  const take = new Take();
  let last = take.guide(10.6);
  for (let t = 10.6; t < BURST.t; t += 1 / 60) {
    const now = take.guide(t),
      at = `${t.toFixed(2)} s: ${now.at.toArray().map(v => v.toFixed(2))}`;
    assert.equal(touches(now.at, 0.06), undefined, at);
    assert.ok(now.at.distanceTo(take.pose(t).eye) > 0.2, `${at} is in the camera`);
    assert.ok(now.at.distanceTo(last.at) * 60 < 14, `${at} jumps`);
    last = now;
  }
  assert.ok(last.at.distanceTo(BURST.at) < 0.2);
  for (const t of [0, 10, BURST.t + 1, SECONDS]) assert.equal(take.guide(t).power, 0);
});

test("the lanterns fly home without touching anything, and light the storeys one after the other", () => {
  const homes = lamps(),
    lanterns = new Lanterns(new THREE.Scene(), homes, new THREE.Material()),
    take = new Take(),
    last = homes.map(() => new THREE.Vector3()),
    bad = new Set<string>();
  let lit = 0;
  assert.equal(homes.length, 110);
  for (let s = 1 / 60; s < Lanterns.END + 0.1; s += 1 / 60) {
    const eye = take.pose(BURST.t + s).eye,
      now = lanterns.at(s, BURST.at, eye);
    assert.ok(now >= lit, "a storey goes dark again");
    lit = now;
    lanterns.lights.forEach((l, i) => {
      if (!l.intensity) return;
      const p = l.position,
        what = touches(p, 0.075);
      if (what) bad.add(`${i} touches ${what}: ${s.toFixed(2)} s ${p.toArray().map(v => v.toFixed(2))}`);
      if (p.distanceTo(eye) < 0.75) bad.add(`${i} is in the camera at ${s.toFixed(2)} s`);
      if (s > 0.1 && p.distanceTo(last[i]!) * 60 > (s < 1 ? 45 : 22)) bad.add(`${i} jumps at ${s.toFixed(2)} s`);
      last[i]!.copy(p);
    });
  }
  assert.equal(lit, 5);
  assert.deepEqual([...bad].slice(0, 12), [], `${bad.size} times`);
  homes.forEach((h, i) => assert.ok(last[i]!.distanceTo(h.at) < 0.1, `${i} is not home`));
});

test("a day begins with the morning, crosses the roof without a jump and ends in the dark", () => {
  const [a, h] = sunOn(53);
  assert.ok(Math.abs(a - HOURS.morning!.sun[0]) < 1 && Math.abs(h - HOURS.morning!.sun[1]) < 1);
  let last = day(0);
  for (let t = 0; t <= 1; t += 1 / 500) {
    const now = day(t);
    assert.ok(Math.abs(now.sunPower - last.sunPower) < 1.5 && Math.abs(now.sky - last.sky) < 0.2, `${t}`);
    last = now;
  }
  assert.equal(day(1).sunPower + day(1).lamps, 0);
});

test("a budget of memory gives the finest spines that keep to it", () => {
  const { books } = shelve(cat, cases());
  /** Two bytes for a texel, in textures of 4096 x 4096 with their smaller sizes. */
  const takes = (ppm: number) => (pack(books, 4096, ppm).length * 4096 ** 2 * 2 * 4) / 3 / 2 ** 30;
  assert.equal(density(99 * 2 ** 30), FINEST);
  assert.equal(density(0), 256);
  for (const gib of [0.5, 0.75, 1.5, 2.7, 5, 8]) {
    const ppm = density(gib * 2 ** 30);
    assert.ok(takes(ppm) <= gib * 1.03, `${gib} GiB: ${ppm} pixels take ${takes(ppm).toFixed(2)}`);
    assert.ok(takes(ppm + 64) >= gib * 0.97, `${gib} GiB: ${ppm + 64} pixels take only ${takes(ppm + 64).toFixed(2)}`);
  }
});

test("the spines take what is left on the computer, and leave the program what it needs besides", () => {
  const G = 2 ** 30,
    ppm = (left: number, held = 0.5) => density(room(left * G, held * G));
  // What the program already holds is not taken twice.
  assert.equal(room(10 * G, REST), 9.5 * G);
  assert.equal(room(10 * G, REST + G), 9.5 * G);
  // Computers of 64, 32, 16 and 8 GB in ordinary use.
  assert.deepEqual(
    [40, 16, 8, 3.5].map(left => ppm(left)),
    [FINEST, FINEST, 1024, 256],
  );
});
