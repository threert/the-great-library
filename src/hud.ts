// What is written over the picture: the memory in use, the book in view, the keys.
import * as THREE from "three/webgpu";
import { texture } from "three/tsl";
import { HAN_FACE as FACE, say } from "./words.ts";

export interface Shown {
  bytes: number | null;
  /** What the computer has left for more. */
  left: number | null;
  spines: number;
  full: number;
  layers: number;
  size: number;
  books: number;
  shelved: number;
  book?: { title: string; author: string; place: string } | undefined;
  near: boolean;
  split: number;
  ppm: [low: number, high: number];
  find?: { text: string; list: { title: string; author: string }[]; at: number } | undefined;
  keys: boolean;
  /** The spines fit into 4 GiB as they are, so there is nothing to compare. */
  small?: boolean;
  title: number;
  /** There are no keys, and the lower right corner is a thumb's. */
  touch: boolean;
}
const GOLD = "#e8bf6a",
  PAPER = "#f3ead6",
  DIM = "rgba(243,234,214,0.66)",
  G = 2 ** 30;

export class Hud {
  readonly canvas = document.createElement("canvas");
  readonly node: any;
  private g: CanvasRenderingContext2D;
  private map!: THREE.CanvasTexture;
  private last = "";
  w = 0;
  h = 0;
  visible = true;
  constructor() {
    this.g = this.canvas.getContext("2d")!;
    this.canvas.width = this.canvas.height = 4;
    this.make();
    this.node = texture(this.map);
  }
  private make() {
    const old = this.map;
    this.map = new THREE.CanvasTexture(this.canvas);
    this.map.colorSpace = THREE.NoColorSpace;
    this.map.premultiplyAlpha = true;
    // A pipeline has its origin at the top.
    this.map.flipY = false;
    this.map.generateMipmaps = false;
    this.map.minFilter = this.map.magFilter = THREE.LinearFilter;
    if (this.node) this.node.value = this.map;
    old?.dispose();
  }
  size(w: number, h: number, dpr: number) {
    this.w = w;
    this.h = h;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.g = this.canvas.getContext("2d")!;
    this.g.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.make();
    this.last = "";
  }
  private write(
    s: string,
    x: number,
    y: number,
    font: string,
    color: string,
    align: CanvasTextAlign = "left",
    track = 0,
  ) {
    const g = this.g;
    g.font = font;
    g.fillStyle = color;
    g.textAlign = align;
    g.textBaseline = "alphabetic";
    (g as any).letterSpacing = `${track}px`;
    g.fillText(s, x, y);
    const w = g.measureText(s).width;
    (g as any).letterSpacing = "0px";
    return w;
  }
  private lines(s: string, font: string, w: number) {
    this.g.font = font;
    const all = [""];
    for (const word of s.split(" ")) {
      const last = all[all.length - 1]!,
        more = last ? `${last} ${word}` : word;
      if (last && this.g.measureText(more).width > w * 0.96) all.push(word);
      else all[all.length - 1] = more;
    }
    return all;
  }
  private cut(s: string, font: string, w: number) {
    this.g.font = font;
    if (this.g.measureText(s).width <= w) return s;
    while (s.length > 4 && this.g.measureText(s + "…").width > w) s = s.slice(0, -1).trimEnd();
    return s + "…";
  }

  draw(s: Shown) {
    const state = JSON.stringify([s, this.visible], (k, v) =>
      (k === "bytes" || k === "left") && v
        ? Math.round((v / G) * 100)
        : k === "spines"
          ? Math.round((v / G) * 100)
          : k === "split" || k === "title"
            ? Math.round(v * 500)
            : v,
    );
    if (state === this.last) return;
    this.last = state;
    const { g, w, h } = this,
      m = Math.round(Math.min(w, h) * 0.045),
      n = Math.min(1.25, Math.max(0.8, h / 900)),
      px = (x: number) => Math.round(x * n * 10) / 10,
      /** A phone held upright: what else stands beside each other comes one above the other. */
      narrow = w < 700;
    g.clearRect(0, 0, w, h);
    this.map.needsUpdate = true;
    if (!this.visible) return;
    const veil = (y0: number, y1: number, a: number) => {
      const q = g.createLinearGradient(0, y0, 0, y1);
      q.addColorStop(0, "rgba(10,7,4,0)");
      q.addColorStop(1, `rgba(10,7,4,${a})`);
      g.fillStyle = q;
      g.fillRect(0, Math.min(y0, y1), w, Math.abs(y1 - y0));
    };
    veil(h - px(narrow ? 380 : 260), h, 0.8);
    if (s.title > 0.01) veil(px(200), 0, 0.62 * s.title);
    if (s.title > 0.01) {
      g.globalAlpha = s.title;
      this.write(say.title, m, m + px(30), `600 ${px(34)}px ${FACE}`, PAPER, "left", px(3));
      const font = `400 ${px(15)}px ${FACE}`;
      this.lines(say.sub(s.books), font, w - 2 * m).forEach((l, i) =>
        this.write(l, m, m + px(56 + i * 20), font, DIM, "left", 0.3),
      );
      g.globalAlpha = 1;
    }

    // The scale of memory: the spines first, then what else the program has.
    const x = m,
      wide = Math.min(px(470), w * 0.42),
      row = px(19),
      y = h - m - px(30) - (s.left === null ? 0 : row),
      most = Math.max(16, Math.ceil((s.bytes ?? 0) / G / 4) * 4),
      at = (b: number) => x + (b / G / most) * wide,
      total = s.bytes ?? s.spines,
      rest = Math.max(0, total - s.spines),
      over = total > 4 * G;
    this.write(
      s.bytes === null ? say.textures : say.memory,
      x,
      y - px(96),
      `400 ${px(14)}px ${FACE}`,
      DIM,
      "left",
      0.5,
    );
    const big = this.write((total / G).toFixed(2), x, y - px(48), `500 ${px(50)}px "EB Garamond"`, over ? GOLD : PAPER);
    this.write("GiB", x + big + px(8), y - px(48), `500 ${px(22)}px "EB Garamond"`, over ? GOLD : PAPER);
    g.fillStyle = "rgba(243,234,214,0.20)";
    g.fillRect(x, y, wide, px(7));
    g.fillStyle = "rgba(243,234,214,0.75)";
    g.fillRect(x, y, at(total) - x, px(7));
    g.fillStyle = GOLD;
    g.fillRect(x, y, at(s.spines) - x, px(7));
    for (let t = 0; t <= most; t += 4) {
      g.fillStyle = t === 4 ? "#fff" : "rgba(243,234,214,0.5)";
      if (t === 4) {
        g.fillRect(at(4 * G) - 0.75, y - px(30), 1.5, px(43));
        this.write(say.line, at(4 * G) + px(6), y - px(20), `400 ${px(12.5)}px ${FACE}`, "#fff");
      } else g.fillRect(at(t * G) - 0.5, y + px(7), 1, px(4));
      if (t && t !== 4) this.write(String(t), at(t * G), y - px(6), `400 ${px(12)}px "EB Garamond"`, DIM, "center");
    }
    let Y = y + px(27);
    const line = (swatch: string, words: string, color: string) => {
      g.fillStyle = swatch;
      g.fillRect(x, Y - px(8), px(8), px(8));
      const font = `400 ${px(13)}px ${FACE}`;
      this.write(this.cut(words, font, w - x - m - px(s.touch ? 160 : 14)), x + px(14), Y, font, color);
      Y += row;
    };
    const gib = (b: number) => (b / G).toFixed(2);
    line(
      GOLD,
      s.shelved < s.books ? say.printed(gib(s.spines), gib(s.full)) : say.spines(gib(s.spines), s.layers, s.size),
      PAPER,
    );
    // The room for all spines is taken at once, so the rest is known only at the end.
    if (s.bytes !== null && s.shelved === s.books) line("rgba(243,234,214,0.75)", say.rest(gib(rest)), DIM);
    if (s.left !== null) line("rgba(243,234,214,0.30)", say.free(gib(s.left)), DIM);

    if (s.shelved < s.books)
      this.write(
        say.filling(s.shelved, s.books),
        narrow ? m : w - m,
        narrow ? y - px(132) : h - m,
        `400 ${px(18)}px ${FACE}`,
        PAPER,
        narrow ? "left" : "right",
        0.5,
      );
    else {
      const list = (s.near ? say.back : say.keys).filter(k => k[0] !== "C" || !s.small);
      if ((s.keys || s.near) && !s.touch)
        list.forEach(([k, v], i) => {
          const Y = h - m - (list.length - 1 - i) * px(20) + px(12);
          this.write(v!, w - m, Y, `400 ${px(13)}px ${FACE}`, DIM, "right");
          g.font = `400 ${px(13)}px ${FACE}`;
          this.write(k!, w - m - px(128), Y, `400 ${px(13)}px ${FACE}`, PAPER, "right");
        });
      if (s.book && !s.find) {
        // Between the scale and the keys.
        const from = narrow ? m : x + wide + px(28),
          room = w - m - (narrow ? 0 : px(230)) - from,
          X = from + room / 2,
          low = narrow ? y - px(140) : h - m;
        this.write(
          this.cut(s.book.title, `500 ${px(25)}px "EB Garamond", ${FACE}`, room),
          X,
          low - px(34),
          `500 ${px(25)}px "EB Garamond", ${FACE}`,
          PAPER,
          "center",
        );
        this.write(
          this.cut(s.book.author, `italic 400 ${px(17)}px "EB Garamond", ${FACE}`, room),
          X,
          low - px(10),
          `400 ${px(17)}px "EB Garamond", ${FACE}`,
          GOLD,
          "center",
        );
        this.write(s.book.place, X, low + px(12), `400 ${px(13)}px ${FACE}`, DIM, "center");
      }
    }
    if (s.split > 0.002 && s.split < 0.999) {
      const X = Math.round(s.split * w);
      g.fillStyle = "rgba(255,255,255,0.9)";
      g.fillRect(X - 1, 0, 2, h);
      g.beginPath();
      g.arc(X, h * 0.5, px(15), 0, 7);
      g.fillStyle = "rgba(20,14,8,0.85)";
      g.fill();
      g.strokeStyle = "#fff";
      g.lineWidth = 1.5;
      g.stroke();
      this.write("‹ ›", X, h * 0.5 + px(6), `500 ${px(19)}px "EB Garamond"`, "#fff", "center");
      const tag = (a: string, b: string, X: number, c: string, al: CanvasTextAlign) => {
        const W = px(236),
          x0 = al === "right" ? X - W : X,
          y0 = m;
        g.fillStyle = "rgba(14,10,6,0.74)";
        g.fillRect(x0, y0, W, px(60));
        this.write(a, X + (al === "right" ? -px(14) : px(14)), y0 + px(26), `600 ${px(17)}px ${FACE}`, c, al);
        this.write(b, X + (al === "right" ? -px(14) : px(14)), y0 + px(47), `400 ${px(13)}px ${FACE}`, DIM, al);
      };
      tag(say.left, say.density(s.ppm[0]) + say.kind, X - px(16), PAPER, "right");
      tag(say.right, say.density(s.ppm[1]), X + px(16), GOLD, "left");
    }
    if (s.find) {
      const W = Math.min(px(720), w - 2 * m),
        x0 = (w - W) / 2,
        y0 = h * 0.16,
        r = px(46),
        rows = Math.max(1, s.find.list.length),
        H = px(74) + (s.find.text ? rows * r + px(10) : 0);
      g.fillStyle = "rgba(14,10,6,0.86)";
      g.fillRect(x0, y0, W, H);
      g.strokeStyle = "rgba(232,191,106,0.5)";
      g.lineWidth = 1;
      g.strokeRect(x0 + 0.5, y0 + 0.5, W, H);
      const tw = this.write(
        s.find.text || say.search,
        x0 + px(24),
        y0 + px(46),
        `400 ${px(26)}px "EB Garamond", ${FACE}`,
        s.find.text ? PAPER : "rgba(243,234,214,0.4)",
      );
      g.fillStyle = GOLD;
      g.fillRect(x0 + px(24) + (s.find.text ? tw + 3 : -5), y0 + px(23), 1.5, px(30));
      if (s.find.text && !s.find.list.length)
        this.write(say.none, x0 + px(24), y0 + px(74) + px(28), `400 ${px(17)}px ${FACE}`, DIM);
      s.find.list.forEach((b, i) => {
        const Y = y0 + px(74) + i * r;
        if (i === s.find!.at) {
          g.fillStyle = "rgba(232,191,106,0.16)";
          g.fillRect(x0 + 1, Y, W - 1, r);
        }
        const f = `500 ${px(18)}px "EB Garamond", ${FACE}`;
        this.write(this.cut(b.title, f, W - px(48)), x0 + px(24), Y + px(21), f, i === s.find!.at ? GOLD : PAPER);
        this.write(
          this.cut(b.author, `400 ${px(14)}px "EB Garamond", ${FACE}`, W - px(48)),
          x0 + px(24),
          Y + px(38),
          `400 ${px(14)}px "EB Garamond", ${FACE}`,
          DIM,
        );
      });
    }
  }
}
