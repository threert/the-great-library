// Finds a book: by what the reader types, or by where the reader points.
import * as THREE from "three/webgpu";
import { BAY, CASE_H, CASE_W, GALLERY, TIER, type Case } from "./plan.ts";
import type { Book, Catalog } from "./shelve.ts";

const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export class Finder {
  private text: string[] = [];
  private rows = new Map<Case, Book[][]>();
  readonly cat: Catalog;
  readonly books: Book[];
  readonly cases: Case[];
  constructor(cat: Catalog, books: Book[], cases: Case[]) {
    this.cat = cat;
    this.books = books;
    this.cases = cases;
    for (const b of books) {
      let r = this.rows.get(b.at);
      if (!r) this.rows.set(b.at, (r = []));
      (r[b.row] ??= []).push(b);
    }
  }
  /** The books whose title or author has every word, the closest titles first. */
  search(words: string, most = 7): Book[] {
    if (!this.text.length)
      this.text = this.books.map(
        b => fold(this.cat.titles[b.n]!) + "\n" + fold(this.cat.authors[this.cat.author[b.n]!] ?? ""),
      );
    const w = fold(words).split(/\s+/).filter(Boolean),
      q = w.join(" ");
    if (!w.length) return [];
    const best: [number, Book][] = [];
    for (let i = 0; i < this.text.length; i++) {
      const t = this.text[i]!;
      if (!w.every(x => t.includes(x))) continue;
      const cut = t.indexOf("\n"),
        at = t.indexOf(q),
        score =
          (at === 0 ? 0 : at > 0 && at < cut ? 8 : at > cut ? 16 : 30) +
          Math.min(24, cut * 0.25) +
          (this.cat.langs[this.cat.lang[this.books[i]!.n]!] === "en" ? 0 : 12);
      if (best.length < most || score < best[best.length - 1]![0]) {
        best.push([score, this.books[i]!]);
        best.sort((a, b) => a[0] - b[0]);
        if (best.length > most) best.pop();
      }
    }
    return best.map(b => b[1]);
  }
  /** The book that a ray meets first. The ray passes through the arches only. */
  pick(ray: THREE.Ray, far = 30): Book | undefined {
    const inv = new THREE.Matrix4(),
      r = new THREE.Ray();
    let near = far,
      found: Book | undefined;
    for (const c of this.cases) {
      r.copy(ray).applyMatrix4(inv.copy(c.frame).invert());
      if (r.direction.z > -1e-3) continue;
      const t = -r.origin.z / r.direction.z;
      if (t < 0 || t > near) continue;
      const x = r.origin.x + t * r.direction.x,
        y = r.origin.y + t * r.direction.y;
      if (Math.abs(x) > CASE_W / 2 || y < 0.4 || y > CASE_H) continue;
      if (r.origin.z > GALLERY) {
        const k = (GALLERY - r.origin.z) / r.direction.z,
          X = r.origin.x + k * r.direction.x,
          Y = r.origin.y + k * r.direction.y;
        if (Y > 3.05 || (c.tier && Y < 0.97) || Math.abs(((X / BAY + 100.5) % 1) - 0.5) > 0.44) continue;
      } else if (r.origin.y < 0 || r.origin.y > TIER) continue;
      // Each spine stands in a plane of its own, some of them aslant.
      const b = (this.rows.get(c) ?? []).flat().find(b => {
        const k = (-b.back - r.origin.z) / r.direction.z,
          dx = r.origin.x + k * r.direction.x - b.x,
          dy = r.origin.y + k * r.direction.y - b.y,
          C = Math.cos(b.turn),
          S = Math.sin(b.turn),
          u = dx * C + dy * S,
          v = dy * C - dx * S;
        return u >= -0.0005 && u <= b.w + 0.0005 && v >= 0 && v <= b.h;
      });
      near = t;
      found = b;
    }
    return found;
  }
  /** The middle of a book's spine, and which way it faces. */
  static spine(b: Book) {
    const c = Math.cos(b.turn),
      s = Math.sin(b.turn),
      x = b.x + (b.w * c - b.h * s) / 2,
      y = b.y + (b.w * s + b.h * c) / 2;
    return {
      at: new THREE.Vector3(x, y, -b.back).applyMatrix4(b.at.frame),
      out: new THREE.Vector3(0, 0, 1).transformDirection(b.at.frame),
    };
  }
  where(b: Book) {
    const same = this.cases.filter(c => c.tier === b.at.tier);
    return { tier: b.at.tier + 1, press: same.indexOf(b.at) + 1, shelf: 8 - b.row };
  }
}
