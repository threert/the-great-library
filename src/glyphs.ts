// The letters that the spines are printed with: every character of the catalogue in eight typefaces, as one coverage atlas.
import type { Catalog } from "./shelve.ts";

export const FACES = [
  "Cinzel",
  "EB Garamond",
  "Playfair Display",
  "Libre Baskerville",
  "Old Standard",
  "Unifraktur",
  "Josefin Sans",
  "IM Fell SC",
  "Limelight",
  "Noto Serif SC",
] as const;
const FILES = [
  "Cinzel.ttf",
  "EBGaramond.ttf",
  "PlayfairDisplay.ttf",
  "LibreBaskerville.ttf",
  "OldStandard-Bold.ttf",
  "UnifrakturMaguntia-Book.ttf",
  "JosefinSans.ttf",
  "IMFeENsc28P.ttf",
  "Limelight-Regular.ttf",
  "NotoSerifSC-subset.ttf",
];
export const HAN = 9,
  WIDE = 1; // the face for Chinese and Japanese, and the one that has Greek and Cyrillic too
const EM = 60,
  SIZE = 4096;
export const isHan = (c: number) => c > 0x2e80;

/** x, y, w, h in the atlas (0..1), its advance and its left edge in ems. */
export interface Glyph {
  x: number;
  y: number;
  w: number;
  h: number;
  adv: number;
}
export const LINE = 1.36,
  ASC = 1.02; // a cell's height and the baseline in it, in ems
export const PAD = 0.06;

export interface Glyphs {
  of(face: number, char: string): Glyph | undefined;
  pixels: Uint8Array<ArrayBuffer>;
  size: number;
  /** All letters are printed: only their measures are left. */
  free(): void;
}

export const faces = (base = "assets/fonts/") =>
  Promise.all(
    FACES.map(async (name, i) => {
      const face = new FontFace(name, `url(${base}${FILES[i]})`, { weight: "100 900" });
      (document as any).fonts.add(await face.load());
    }),
  );

/** After `faces`. */
export function glyphs(cat: Catalog): Glyphs {
  const seen = new Set<string>();
  const add = (s: string) => {
    for (const c of s) {
      seen.add(c);
      for (const u of c.toUpperCase()) seen.add(u);
    }
  };
  cat.titles.forEach(add);
  cat.surnames.forEach(add);
  cat.authors.forEach(add);
  add("ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,&·-VOL");
  const latin: string[] = [],
    other: string[] = [],
    han: string[] = [];
  for (const c of seen) {
    const k = c.codePointAt(0)!;
    if (k <= 32) continue;
    (isHan(k)
      ? han
      : k < 0x250 || (k >= 0x2010 && k < 0x2030)
        ? latin
        : k < 0x530 || (k >= 0x1e00 && k < 0x2000)
          ? other
          : []
    ).push(c);
  }
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  const g = canvas.getContext("2d", { willReadFrequently: true })!;
  g.fillStyle = "#000";
  g.fillRect(0, 0, SIZE, SIZE);
  g.fillStyle = "#fff";
  g.textBaseline = "alphabetic";
  const cell = Math.ceil(EM * LINE),
    maps: Map<string, Glyph>[] = [];
  let x = 0,
    y = 0;
  for (let f = 0; f < FACES.length; f++) {
    const map = new Map<string, Glyph>();
    maps.push(map);
    g.font = `${[600, 600, 700, 700, 700, 400, 600, 400, 400, 700][f]} ${EM}px "${FACES[f]}"`;
    for (const c of f === HAN ? han : f === WIDE ? [...latin, ...other] : latin) {
      const adv = g.measureText(c).width,
        w = Math.ceil(adv + 2 * PAD * EM);
      if (x + w + 2 > SIZE) {
        x = 0;
        y += cell + 2;
      }
      if (y + cell > SIZE) throw new Error("the letters do not fit");
      g.fillText(c, x + PAD * EM, y + ASC * EM);
      map.set(c, { x: x / SIZE, y: y / SIZE, w: w / SIZE, h: cell / SIZE, adv: adv / EM });
      x += w + 2;
    }
  }
  const rgba = g.getImageData(0, 0, SIZE, SIZE).data,
    pixels = new Uint8Array(SIZE * SIZE);
  for (let i = 0; i < pixels.length; i++) pixels[i] = rgba[i * 4]!;
  canvas.width = canvas.height = 1;
  return {
    of: (f, c) => maps[f]!.get(c) ?? maps[isHan(c.codePointAt(0)!) ? HAN : WIDE]!.get(c),
    pixels,
    size: SIZE,
    free() {
      this.pixels = new Uint8Array(0);
    },
  };
}
