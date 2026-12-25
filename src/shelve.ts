// Puts the catalogue on the shelves: which binding each book has, how thick and tall it is, and where it stands.
import { CASE_W, ROWS, BASE, BOARD, DEPTH, type Case } from "./plan.ts";
import { hash, pick, rng, weighted } from "./rng.ts";

export interface Catalog {
  classes: [string, string][];
  langs: string[];
  authors: string[];
  surnames: string[];
  titles: string[];
  volume: Record<number, string>;
  cls: number[];
  author: number[];
  id: number[];
  lang: number[];
  year: number[];
}

export const Style = { Calf: 0, Morocco: 1, Vellum: 2, Victorian: 3, Buckram: 4, Wrapper: 5, Quarter: 6 } as const;
export type Style = (typeof Style)[keyof typeof Style];
type RGB = [number, number, number];

export interface Book {
  n: number; // its line in the catalogue
  style: Style;
  seed: number; // the same for a set of volumes
  own: number; // its own
  w: number;
  h: number;
  d: number; // thickness, height, depth (m)
  cover: RGB;
  label: RGB;
  label2: RGB; // sRGB, 0..1
  bands: number;
  gilt: number;
  wear: number;
  round: number; // how far the spine is rounded (m)
  /** Where it stands: the case, the lower left corner of its spine in the case's plane, its lean, how far back. */
  at: Case;
  row: number;
  x: number;
  y: number;
  turn: number;
  back: number;
  /** Where its spine is in the atlas (texels). */
  layer: number;
  u: number;
  v: number;
}

const hex = (h: number): RGB => [(h >> 16) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255];
const CALF = [0x7a4a26, 0x8a5a30, 0x6b3d1f, 0x94683c, 0x5b3520, 0x8d6240, 0x774423, 0x4a2a1a].map(hex);
const MOROCCO = [
  0x5e1414, 0x6f1a18, 0x153423, 0x1c2b4a, 0x241815, 0x46121e, 0x1f3f35, 0x7a2417, 0x2b2140, 0x3a2412,
].map(hex);
const VELLUM = [0xdccba0, 0xd2bd8e, 0xe5d8b4, 0xc9b485, 0xd8c79f].map(hex);
const VICTORIAN = [
  0x1f4636, 0x26365f, 0x7b1f1e, 0x3d2a52, 0x454c26, 0x8a4a1f, 0x174a55, 0x2a2a2c, 0x7d6228, 0x55243a, 0x355a7a,
  0x47392c, 0x8f2f22, 0x4a5344, 0x204f49, 0x8a4522,
].map(hex);
const BUCKRAM = [
  0x6d1b1b, 0x1d2f52, 0x23402b, 0x39352f, 0x6f6243, 0x4c5560, 0x8c4a22, 0x2c4c55, 0x58202f, 0x9b8a63, 0x1c1c1e,
  0x6a5133,
].map(hex);
const WRAPPER = [0xd9cba6, 0xc7a97a, 0xb9c0b0, 0xcfb7a0, 0xa9b6bf, 0xd8d0bd, 0xc98f6a, 0xe0d5b5].map(hex);
const LABEL = [0x7c1512, 0x12301f, 0x15120f, 0x5a1010, 0x1b2743, 0x6b2a12, 0x2a120d].map(hex);

/** What was bound how: old learning in leather, novels in cloth. */
function styles(cls: string): readonly (readonly [Style, number])[] {
  const c = cls[0]!;
  if (c === "K" || c === "J")
    return [
      [Style.Calf, 6],
      [Style.Buckram, 3],
      [Style.Quarter, 1],
      [Style.Morocco, 1],
    ];
  if (cls === "PA" || cls === "BR" || cls === "BX" || cls === "BS")
    return [
      [Style.Vellum, 4],
      [Style.Calf, 4],
      [Style.Morocco, 2],
      [Style.Quarter, 1],
    ];
  if (cls === "PZ" || cls === "PS")
    return [
      [Style.Victorian, 7],
      [Style.Buckram, 2],
      [Style.Wrapper, 0.7],
      [Style.Morocco, 1],
      [Style.Quarter, 1],
    ];
  if (cls === "PQ")
    return [
      [Style.Quarter, 4],
      [Style.Wrapper, 2],
      [Style.Morocco, 3],
      [Style.Calf, 2],
      [Style.Victorian, 1],
    ];
  if (cls === "PT" || cls === "PH")
    return [
      [Style.Quarter, 3],
      [Style.Victorian, 4],
      [Style.Buckram, 2],
      [Style.Calf, 1],
    ];
  if (c === "D" || c === "E" || c === "F" || c === "C")
    return [
      [Style.Calf, 4],
      [Style.Morocco, 3],
      [Style.Victorian, 3],
      [Style.Quarter, 2],
      [Style.Buckram, 1],
    ];
  if (c === "Q" || c === "T" || c === "R" || c === "S")
    return [
      [Style.Victorian, 4],
      [Style.Buckram, 4],
      [Style.Calf, 2],
      [Style.Quarter, 2],
    ];
  if (c === "A" || c === "Z")
    return [
      [Style.Buckram, 4],
      [Style.Quarter, 3],
      [Style.Calf, 3],
    ];
  return [
    [Style.Calf, 2],
    [Style.Morocco, 2],
    [Style.Victorian, 4],
    [Style.Quarter, 2],
    [Style.Buckram, 1.5],
    [Style.Vellum, 0.5],
  ];
}

const COVERS: Record<Style, RGB[]> = {
  [Style.Calf]: CALF,
  [Style.Morocco]: MOROCCO,
  [Style.Vellum]: VELLUM,
  [Style.Victorian]: VICTORIAN,
  [Style.Buckram]: BUCKRAM,
  [Style.Wrapper]: WRAPPER,
  [Style.Quarter]: [...CALF, ...MOROCCO],
};

export interface Shelved {
  books: Book[];
  cases: Case[];
  subject: Map<Case, string>;
}

export function shelve(cat: Catalog, all: Case[]): Shelved {
  const total = cat.titles.length;
  const books: Book[] = new Array(total);
  // Bindings first: neighbours by one author are often a set, bound alike.
  for (let i = 0; i < total;) {
    let run = 1;
    const a = cat.author[i]!,
      r = rng(cat.id[i]! * 7 + 1);
    const known = !/^(|Various|Anonymous|Unknown)$/i.test(cat.surnames[a]!);
    while (i + run < total && cat.author[i + run] === a && run < 40) run++;
    let size = 1;
    if (run >= 3 && r() < (known ? 0.62 : 0.8)) size = Math.min(run, 3 + Math.floor(r() * r() * 14));
    const seed = cat.id[i]!,
      cls = cat.classes[cat.cls[i]!]![0];
    const style = weighted(r(), styles(cls));
    const lum = 0.8 + 0.34 * r(),
      warm = (r() - 0.5) * 0.1,
      base = pick(r(), COVERS[style]),
      grey = base[0] * 0.3 + base[1] * 0.6 + base[2] * 0.1;
    const cover = base.map((c, k) =>
      Math.min(1, Math.max(0, (grey + (c - grey) * 0.86) * lum * (1 + warm * (1 - k)))),
    ) as RGB;
    const l1 = pick(r(), LABEL),
      l2 = r() < 0.5 ? l1 : pick(r(), LABEL);
    const tall = r(),
      thick = Math.exp((r() - 0.5) * 0.9),
      gilt = r() * r(),
      bands = style <= Style.Vellum || style === Style.Quarter ? (r() < 0.75 ? 5 : r() < 0.5 ? 4 : 6) : 0;
    const flat = style === Style.Vellum && r() < 0.6;
    for (let k = 0; k < size; k++, i++) {
      const q = rng(cat.id[i]! * 13 + 5);
      const t = 0.0335 * (size > 1 ? thick * (0.85 + 0.3 * q()) : Math.exp((q() + q() + q() - 1.5) * 0.95));
      books[i] = {
        n: i,
        style,
        seed,
        own: cat.id[i]!,
        w: Math.min(0.092, Math.max(0.0115, t)),
        h: size > 1 ? tall : tall * 0.35 + q() * 0.65,
        d: 0,
        cover,
        label: l1,
        label2: l2,
        bands: flat ? 0 : bands,
        gilt: gilt * (0.8 + 0.4 * q()),
        wear: Math.min(1, 0.15 + 0.85 * q() * q() + (style === Style.Calf ? 0.12 : 0)),
        round: 0,
        at: all[0]!,
        row: 0,
        x: 0,
        y: 0,
        turn: 0,
        back: 0,
        layer: 0,
        u: 0,
        v: 0,
      };
      if (style === Style.Wrapper) books[i]!.w *= 0.62;
    }
  }
  // Every shelf is filled to the same degree, and all books stand somewhere: the thickness gives way.
  const room = all.length * ROWS.length * CASE_W * 0.965;
  let sum = 0;
  for (const b of books) sum += b.w + 0.0007;
  const fit = room / sum;
  // Raised bands and labels need some width; thin books are flat, their titles run along them.
  const wide = books.map(b => b.w * fit),
    tall = books.map(b => b.h),
    subject = new Map<Case, string>();
  let n = 0;
  /** Puts the books on the shelves, `k` times as thick. Says whether they had room. */
  const put = (k: number) => {
    let over = false;
    n = 0;
    subject.clear();
    books.forEach((b, i) => {
      b.w = wide[i]! * k;
      b.h = tall[i]!;
    });
    for (const [ci, at] of all.entries()) {
      subject.set(at, cat.classes[cat.cls[Math.min(n + 200, total - 1)]!]![1]);
      // Read from the top shelf down, as one does.
      for (let row = ROWS.length - 1; row >= 0; row--) {
        const shelfLeft = all.length * ROWS.length - (ci * ROWS.length + (ROWS.length - 1 - row));
        const r = rng(ci * 131 + row * 7 + 29),
          clear = ROWS[row]!;
        let y = BASE + BOARD;
        for (let k = 0; k < row; k++) y += ROWS[k]! + BOARD;
        // How much of the shelf its share of the books needs.
        let left = 0;
        const last = shelfLeft === 1;
        let x = -CASE_W / 2 + 0.004;
        const end = CASE_W / 2 - 0.004,
          from = n;
        // Books lie in a pile here and there, where the shelf leaves room.
        const pile = r() < 0.16 ? 3 + Math.floor(r() * 3) : 0,
          pileAt = r();
        while (n < total) {
          const b = books[n]!,
            q = rng(b.own * 17 + 11);
          const size = (b.style === Style.Wrapper ? 0.6 : 0.68) + 0.27 * b.h;
          const h = clear * Math.min(0.955, size),
            d = Math.min(DEPTH - 0.045, h * (0.66 + 0.1 * q()));
          if (pile && n - from > 8 && x > -CASE_W / 2 + pileAt * CASE_W * 0.8 && left === 0) {
            // A pile: the books lie on their sides, their spines to the front.
            let up = y,
              wide = 0;
            for (let k = 0; k < pile && n < total; k++) {
              const p = books[n]!,
                ph = clear * (0.6 + 0.12 * hash(p.own)),
                pd = Math.min(DEPTH - 0.05, ph * 0.7);
              if (up + p.w > y + clear * 0.9 || x + ph > end) break;
              Object.assign(p, {
                at,
                row,
                h: ph,
                d: pd,
                x: x + ph + 0.004 + 0.012 * q(),
                y: up,
                turn: Math.PI / 2,
                back: 0.012 + 0.02 * q(),
              });
              up += p.w + 0.0004;
              wide = Math.max(wide, ph + 0.018);
              n++;
            }
            left = 1;
            if (wide) {
              x += wide + 0.006;
              continue;
            }
            continue;
          }
          if (x + b.w > end && !last) break;
          // Pushed in by hand: never quite in one line.
          const back = 0.006 + 0.011 * q() * q() + (q() < 0.03 ? 0.02 * q() : 0) - (q() < 0.012 ? 0.022 : 0);
          Object.assign(b, { at, row, h, d, x, y, turn: 0, back });
          x += b.w + 0.0003 + 0.0008 * q();
          n++;
        }
        // What is left over at the end: the last books lean into it.
        const gap = end - x;
        if (gap > 0.012 && n - from > 3) {
          const lean = Math.min(3, 1 + Math.floor(r() * 3));
          const h = books[n - 1]!.h,
            a = Math.min(0.2, Math.asin(Math.min(0.9, (gap * 0.72) / h)));
          let right = x - 0.0005;
          for (let k = 1; k <= lean; k++) {
            const b = books[n - k]!;
            if (b.turn) break;
            // They tip about the lower right corner, towards the end of the shelf.
            b.turn = -a;
            b.x = right - b.w * Math.cos(a);
            b.y = y + b.w * Math.sin(a);
            right -= b.w / Math.cos(a);
          }
        }
        if (last && x > end) over = true;
      }
    }
    return !over;
  };
  // What piles and leaning books leave over is not known before: the thickest that finds room, so that no case is empty.
  let low = 0.9,
    high = 1.1;
  for (let i = 0; i < 9; i++) {
    const k = (low + high) / 2;
    if (put(k)) low = k;
    else high = k;
  }
  if (!put(low)) throw new Error("the books do not fit");
  for (const b of books) if (b.w < 0.0212) b.bands = 0;
  for (const b of books)
    b.round = b.style === Style.Wrapper ? 0.0004 : Math.min(0.0085, b.w * (0.13 + 0.12 * hash(b.seed)));
  return { books: books.slice(0, n), cases: all, subject };
}

/**
 * Finds the place of every spine in layers of `size` texels. A layer takes a run of neighbours, so that it is a piece of
 * the hall, and has them in rows from the tallest to the shortest. Returns the end of each layer's run.
 */
export function pack(books: Book[], size: number, ppm: number, gap = 6) {
  const wide = (b: Book) => Math.ceil(spineWidth(b) * ppm) + gap,
    high = (b: Book) => Math.ceil(b.h * ppm) + gap;
  const ends: number[] = [];
  for (let from = 0; from < books.length;) {
    let area = 0,
      to = from;
    while (to < books.length && area < size * size) {
      area += wide(books[to]!) * high(books[to]!);
      to++;
    }
    for (; ; to -= Math.max(1, Math.ceil((to - from) * 0.004))) {
      const run = books.slice(from, to).sort((a, b) => b.h - a.h);
      let x = 0,
        y = 0,
        tall = 0,
        fits = true;
      for (const b of run) {
        const w = wide(b),
          h = high(b);
        if (x + w > size) {
          x = 0;
          y += tall;
          tall = 0;
        }
        tall ||= h;
        if (y + tall > size) {
          fits = false;
          break;
        }
        b.layer = ends.length;
        b.u = x + gap / 2;
        b.v = y + gap / 2;
        x += w;
      }
      if (fits) break;
    }
    ends.push(to);
    from = to;
  }
  return ends;
}
/** Along the curve from joint to joint. */
export const spineWidth = (b: Book) => b.w + (b.round * b.round * 8) / (3 * b.w);
