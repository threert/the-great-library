// Prints the 78,572 spines on the GPU when the program starts, compresses them there, and keeps them all.
import * as THREE from "three/webgpu";
import { FACES, HAN, ASC, LINE, PAD, isHan, type Glyphs } from "./glyphs.ts";
import { SPINE, LETTER, MIP, ENCODE } from "./spines.wgsl.ts";
import { Style, type Book, type Catalog } from "./shelve.ts";
import { rng, pick } from "./rng.ts";

type RGB = readonly [number, number, number];
const GOLD: RGB = [0.92, 0.66, 0.27],
  INK: RGB = [0.018, 0.013, 0.01],
  WHITE: RGB = [0.8, 0.77, 0.7];
interface Line {
  text: string[];
  width: number;
}

/** Sets type: letters into `out`, at a place in the atlas in texels. */
class Setter {
  readonly gold: Float32Array<ArrayBuffer>;
  readonly ink: Float32Array<ArrayBuffer>;
  golds = 0;
  inks = 0;
  constructor(
    readonly type: Glyphs,
    readonly ppmm: number,
    readonly letters: number,
  ) {
    this.gold = new Float32Array(12 * letters);
    this.ink = new Float32Array(12 * letters);
  }

  width(face: number, text: string, track = 0) {
    let w = 0;
    for (const c of text) w += (c === " " ? 0.27 : (this.type.of(face, c)?.adv ?? 0)) + track;
    return w;
  }

  /** The largest size (mm) at which `text` fits a box, and its lines. */
  fit(
    face: number,
    text: string,
    w: number,
    h: number,
    most: number,
    least: number,
    lead = 1.12,
    track = 0.02,
  ): { size: number; lines: Line[] } | undefined {
    const words = text
      .split(/\s+/)
      .filter(Boolean)
      .map(t => ({ t, w: this.width(face, t, track) }));
    for (let size = most; size >= least; size *= 0.93) {
      const lines: Line[] = [];
      let bad = false;
      for (const { t, w: ww } of words) {
        if (ww * size > w) {
          bad = true;
          break;
        }
        const last = lines[lines.length - 1],
          joined = last ? last.width + 0.27 + track + ww : 0;
        if (last && joined * size <= w) {
          last.text.push(t);
          last.width = joined;
        } else lines.push({ text: [t], width: ww });
      }
      if (!bad && lines.length * size * lead <= h) return { size, lines };
    }
    return undefined;
  }
  /** One line about (x, y) mm of a book whose lower middle is at (ox, oy) texels. `down`: read downwards. */
  put(
    ink: RGB | null,
    face: number,
    text: string,
    ox: number,
    oy: number,
    x: number,
    y: number,
    size: number,
    wear: number,
    down = false,
    track = 0.02,
  ) {
    const list = ink ? this.ink : this.gold,
      c = ink ?? GOLD,
      k = this.ppmm;
    let at = (-this.width(face, text, track) * size) / 2;
    for (const ch of text) {
      if (ch === " ") {
        at += (0.27 + track) * size;
        continue;
      }
      const g = this.type.of(face, ch);
      if (!g) continue;
      const gw = (g.adv + 2 * PAD) * size,
        gh = LINE * size,
        mid = at + (g.adv * size) / 2;
      // Capitals stand about the middle of the line: 0.35 em over the base.
      const lift = (ASC - LINE / 2 - 0.35) * size;
      const px = down ? ox + (x - lift) * k : ox + (x + mid) * k,
        py = down ? oy - (y - mid) * k : oy - (y + lift) * k;
      let o = ink ? this.inks : this.golds;
      if (o + 12 > list.length) throw new Error("a layer has too many letters");
      list[o++] = px;
      list[o++] = py;
      list[o++] = (down ? -1 : 1) * gw * k;
      list[o++] = gh * k;
      list[o++] = g.x;
      list[o++] = g.y;
      list[o++] = g.w;
      list[o++] = g.h;
      list[o++] = c[0];
      list[o++] = c[1];
      list[o++] = c[2];
      list[o++] = wear;
      if (ink) this.inks = o;
      else this.golds = o;
      at += (g.adv + track) * size;
    }
  }
}

const FACE_OF: Record<Style, number[]> = {
  [Style.Calf]: [0, 7, 1, 4],
  [Style.Morocco]: [0, 2, 4, 3],
  [Style.Vellum]: [7, 5, 1, 0],
  [Style.Victorian]: [2, 0, 8, 4, 3, 5],
  [Style.Buckram]: [3, 6, 1, 8],
  [Style.Wrapper]: [2, 4, 3, 6],
  [Style.Quarter]: [0, 1, 4, 2],
};

/** The title as a binder sets it, who leaves words out before the letters get too small. */
function short(set: Setter, face: number, title: string, w: number, h: number, most: number, lead: number) {
  const words = title.split(/\s+/);
  for (let k = words.length; k > 0; k--) {
    while (
      k > 1 &&
      /^(OF|THE|A|AN|AND|IN|TO|FOR|WITH|DE|LA|LE|DER|DIE|DAS|UND|ET|BY|ON|FROM|OR|&)$/i.test(words[k - 1]!)
    )
      k--;
    const f = set.fit(
      face,
      words
        .slice(0, k)
        .join(" ")
        .replace(/[,;:]$/, ""),
      w,
      h,
      most,
      k > 1 ? 3 : 1.7,
      lead,
    );
    if (f) return f;
  }
  return undefined;
}

/** Fills in one spine: where its labels are, and what stands on them. */
function compose(b: Book, cat: Catalog, set: Setter, ppm: number, marks: number[]) {
  const w = b.w * 1000,
    H = b.h * 1000,
    ppmm = ppm / 1000,
    r = rng(b.seed * 3 + 7),
    t = [0, 0, 0, 0];
  const tw = texelsWide(b, ppm),
    th = b.h * ppm,
    ox = b.u + tw / 2,
    oy = b.v + th,
    wide = tw / ppmm;
  let face = pick(r(), FACE_OF[b.style]);
  if (face === 8 && w < 40) face = 0;
  const a = cat.author[b.n]!,
    vol = cat.volume[b.n];
  let title = cat.titles[b.n]!,
    who = cat.surnames[a]!.replace(/^(Various|Anonymous|Unknown)$/i, "");
  const han = isHan(title.codePointAt(0)!);
  if (han) face = HAN;
  else if (face !== 5) {
    title = title.toUpperCase();
    who = who.toUpperCase();
  }
  if (/[\u0370-\u052f\u1f00-\u1fff]/.test(title)) face = 1;
  const ink: RGB | null =
      b.style === Style.Wrapper
        ? INK
        : b.style === Style.Vellum && b.gilt < 0.55
          ? INK
          : b.style === Style.Buckram && r() < 0.35
            ? WHITE
            : null,
    wear = b.wear;
  const inner = wide - (b.style === Style.Wrapper ? 1.6 : 3.4),
    foot = 0.06 * H,
    n = b.bands,
    step = (0.94 * H) / (n + 1);
  const mark = w > 17 && rng(b.own * 5 + 1)() < 0.62;
  if (mark) {
    const mw = Math.min(19, w * 0.74),
      mh = 15.5,
      my = n ? Math.max(12.5, (foot + step) * 0.5) : 16;
    const q = rng(b.own * 5 + 2);
    marks.push(ox - (mw * ppmm) / 2, oy - (my + mh / 2) * ppmm, mw * ppmm, mh * ppmm, mw - 0.3, mh - 0.3, q(), 0);
    const lines = [
      cat.classes[cat.cls[b.n]!]![0],
      String(cat.id[b.n]),
      "." +
        (cat.surnames[a]!.normalize("NFD")
          .replace(/[^A-Za-z]/g, "")
          .slice(0, 1)
          .toUpperCase() || "A") +
        (1 + (b.own % 9)) +
        (vol ? " v" + vol.slice(0, 3).toLowerCase() : ""),
    ];
    const size = Math.min(3.9, (mw - 3) / Math.max(...lines.map(l => set.width(3, l))));
    lines.forEach((l, i) => set.put(INK, 3, l, ox, oy, 0, my + (1 - i) * 4.1, size, 0));
  }
  if (han || w < 21 || (n === 0 && w < 26 && title.length > 16)) {
    // Too thin to set type across: along the spine, or one sign under the other.
    const lo = mark ? 27 : 12,
      hi = H - 12,
      room = hi - lo;
    if (han) {
      const signs = [...title.replace(/\s/g, "")].slice(0, 14),
        size = Math.min(inner * 0.62, 13, (room * (who ? 0.72 : 0.95)) / signs.length / 1.12);
      signs.forEach((c, i) => set.put(ink, face, c, ox, oy, 0, hi - (i + 0.6) * size * 1.12, size, wear, false, 0));
      const by = [...who].filter(c => isHan(c.codePointAt(0)!)).slice(0, 5),
        s2 = Math.min(size * 0.7, 7);
      by.forEach((c, i) => set.put(ink, face, c, ox, oy, 0, lo + (by.length - i) * s2 * 1.12, s2, wear, false, 0));
    } else {
      const two = who && room > 90 ? 0.68 : 1,
        one = set.fit(
          face,
          title,
          room * two - 4,
          inner * (inner > 14 ? 0.92 : 0.86),
          Math.min(9.5, inner * 0.72),
          2.3,
        );
      if (one)
        one.lines.forEach((l, i) =>
          set.put(
            ink,
            face,
            l.text.join(" "),
            ox,
            oy,
            ((one.lines.length - 1) / 2 - i) * one.size * 1.12,
            hi - (room * two) / 2,
            one.size,
            wear,
            true,
          ),
        );
      if (two < 1) {
        const s = set.fit(face, who, room * 0.28, inner * 0.7, Math.min(6.5, inner * 0.55), 2);
        if (s)
          set.put(
            ink,
            face,
            s.lines
              .map(l => l.text.join(" "))
              .join(" ")
              .slice(0, 26),
            ox,
            oy,
            0,
            lo + room * 0.15,
            s.size,
            wear,
            true,
          );
      }
    }
    return [-9, -9, 0, 0];
  }
  if (n) {
    // The second field from the top has the title, the fourth the author or the number of the volume.
    const field = (k: number) => [foot + step * k + 2.7, foot + step * (k + 1) - 2.7] as const; // k = n is the top one
    const [y0, y1] = field(n - 1);
    t[0] = y0;
    t[1] = y1;
    const f = short(set, face, title, inner - 2.4, y1 - y0 - 5.2, 7.2, 1.12);
    if (f)
      f.lines.forEach((l, i) =>
        set.put(
          ink,
          face,
          l.text.join(" "),
          ox,
          oy,
          0,
          (y0 + y1) / 2 + ((f.lines.length - 1) / 2 - i) * f.size * 1.12,
          f.size,
          wear,
        ),
      );
    const [a0, a1] = field(n - 3),
      second = vol && b.seed !== b.own ? `VOL. ${vol}` : who;
    if (second && n > 3) {
      t[2] = a0;
      t[3] = a1;
      const s = set.fit(face, second, inner - 2.4, a1 - a0 - 5, 6, 1.8);
      if (s)
        s.lines.forEach((l, i) =>
          set.put(
            ink,
            face,
            l.text.join(" "),
            ox,
            oy,
            0,
            (a0 + a1) / 2 + ((s.lines.length - 1) / 2 - i) * s.size * 1.12,
            s.size,
            wear,
          ),
        );
    }
  } else {
    const top = H * (0.78 + 0.08 * r()),
      f = short(set, face, title, inner - 1.5, H * 0.3, Math.min(11, w * 0.27), 1.18);
    if (f) {
      const h = f.lines.length * f.size * 1.18;
      f.lines.forEach((l, i) =>
        set.put(ink, face, l.text.join(" "), ox, oy, 0, top + 4 - (i + 0.5) * f.size * 1.18, f.size, wear),
      );
      const s = who ? set.fit(face, who, inner - 2, H * 0.1, Math.min(6.4, f.size * 0.85), 1.8) : undefined;
      const y = top - h - H * 0.045;
      if (s)
        s.lines.forEach((l, i) =>
          set.put(ink, face, l.text.join(" "), ox, oy, 0, y - (i + 0.5) * s.size * 1.15, s.size, wear),
        );
      if (vol) set.put(ink, face, vol, ox, oy, 0, H * 0.4, 6, wear);
    }
  }
  return t;
}
/** A shader module whose mistakes are told. */
export function shader(device: GPUDevice, code: string) {
  const m = device.createShaderModule({ code });
  void m.getCompilationInfo().then(i => {
    for (const e of i.messages)
      if (e.type === "error")
        console.error(
          `shader ${e.lineNum}:${e.linePos} ${e.message}\n${code.split("\n")[e.lineNum - 1]?.slice(0, 400)}`,
        );
  });
  return m;
}
export const texelsWide = (b: Book, ppm: number) => (b.w + (b.round * b.round * 8) / (3 * b.w)) * ppm;

export interface Atlas {
  colour: THREE.Texture;
  normal: THREE.Texture;
  layers: number;
  size: number;
  bytes: number;
  /** Prints a layer: with the books that `ends` gives it, or others. */
  bake(layer: number, run?: Book[]): void;
  /** All are printed: gives back what was only for the printing. */
  done(): void;
  free(): void;
}

/** Makes the two arrays (colour with gold in alpha, normal) and what prints a layer of them. */
export function atlas(
  device: GPUDevice,
  type: Glyphs,
  cat: Catalog,
  books: Book[],
  ends: number[],
  size: number,
  ppm: number,
): Atlas {
  const layers = ends.length,
    levels = Math.log2(size) - 1,
    T = GPUTextureUsage,
    ppmm = ppm / 1000;
  const array = (format: GPUTextureFormat, label: string) =>
    device.createTexture({
      label,
      size: [size, size, layers],
      format,
      mipLevelCount: levels,
      usage: T.TEXTURE_BINDING | T.COPY_DST,
    });
  const outColour = array("bc7-rgba-unorm-srgb", "spines: colour and gold"),
    outNormal = array("bc5-rg-unorm", "spines: normal");
  let bytes = 0;
  for (let l = 0; l < levels; l++) bytes += 2 * layers * ((size >> l) / 4) ** 2 * 16;
  const work = (format: GPUTextureFormat) =>
    device.createTexture({
      size: [size, size],
      format,
      mipLevelCount: levels,
      usage: T.TEXTURE_BINDING | T.RENDER_ATTACHMENT,
    });
  const colour = work("rgba8unorm-srgb"),
    height = work("r16float");
  const smooth = device.createSampler({ magFilter: "linear", minFilter: "linear", mipmapFilter: "linear" });
  const buffer = (n: number, usage: number) => device.createBuffer({ size: n, usage: usage | GPUBufferUsage.COPY_DST });
  const frame = buffer(16, GPUBufferUsage.UNIFORM);
  device.queue.writeBuffer(frame, 0, new Float32Array([size, ppmm, 0, 0]));
  const S = GPUBufferUsage.STORAGE,
    // The coarser the spines, the more of them share a texture.
    most = Math.max(...ends.map((e, i) => e - (ends[i - 1] ?? 0))),
    letterRoom = Math.max(90000, most * 80),
    spines = buffer(most * 96, S),
    marks = buffer(most * 32, S),
    gold = buffer(48 * letterRoom, S),
    ink = buffer(48 * letterRoom, S);

  // The letters, with their smaller sizes.
  const n = type.size,
    letters = device.createTexture({
      size: [n, n],
      format: "r8unorm",
      mipLevelCount: 5,
      usage: T.TEXTURE_BINDING | T.COPY_DST | T.RENDER_ATTACHMENT,
    });
  device.queue.writeTexture({ texture: letters }, type.pixels, { bytesPerRow: n, rowsPerImage: n }, [n, n]);
  const mipModule = shader(device, MIP),
    mips = new Map<string, GPURenderPipeline>();
  const shrink = (e: GPUCommandEncoder, tex: GPUTexture, binds: GPUBindGroup[], from: number, to: number) => {
    for (let l = from; l < to; l++) {
      const p = e.beginRenderPass({
        colorAttachments: [
          { view: tex.createView({ baseMipLevel: l, mipLevelCount: 1 }), loadOp: "clear", storeOp: "store" },
        ],
      });
      p.setPipeline(mips.get(tex.format)!);
      p.setBindGroup(0, binds[l - 1]!);
      p.draw(3);
      p.end();
    }
  };
  const shrinker = (tex: GPUTexture, count: number) => {
    const pipe = device.createRenderPipeline({
      layout: "auto",
      vertex: { module: mipModule, entryPoint: "vs" },
      fragment: { module: mipModule, entryPoint: "fs", targets: [{ format: tex.format }] },
      primitive: { topology: "triangle-list" },
    });
    mips.set(tex.format, pipe);
    return Array.from({ length: count - 1 }, (_, l) =>
      device.createBindGroup({
        layout: pipe.getBindGroupLayout(0),
        entries: [
          { binding: 0, resource: tex.createView({ baseMipLevel: l, mipLevelCount: 1 }) },
          { binding: 1, resource: smooth },
        ],
      }),
    );
  };
  {
    const e = device.createCommandEncoder();
    shrink(e, letters, shrinker(letters, 5), 1, 5);
    device.queue.submit([e.finish()]);
  }
  const colourMips = shrinker(colour, levels),
    heightMips = shrinker(height, levels);

  const sm = shader(device, SPINE),
    lm = shader(device, LETTER);
  const strip: GPUPrimitiveState = { topology: "triangle-strip" },
    formats: GPUTextureFormat[] = ["rgba8unorm-srgb", "r16float"];
  const plain = formats.map(format => ({ format }));
  const spinePipe = device.createRenderPipeline({
    layout: "auto",
    vertex: { module: sm, entryPoint: "vs" },
    fragment: { module: sm, entryPoint: "fs", targets: plain },
    primitive: strip,
  });
  const add: GPUBlendComponent = { srcFactor: "one", dstFactor: "one" },
    over: GPUBlendComponent = { srcFactor: "one", dstFactor: "one-minus-src-alpha" };
  const markPipe = device.createRenderPipeline({
    layout: "auto",
    vertex: { module: sm, entryPoint: "mv" },
    fragment: { module: sm, entryPoint: "mf", targets: plain },
    primitive: strip,
  });
  const letterPipe = (alpha: GPUBlendComponent) =>
    device.createRenderPipeline({
      layout: "auto",
      vertex: { module: lm, entryPoint: "vs" },
      fragment: {
        module: lm,
        entryPoint: "fs",
        targets: [
          { format: formats[0]!, blend: { color: over, alpha } },
          { format: formats[1]!, blend: { color: add, alpha: add } },
        ],
      },
      primitive: strip,
    });
  const goldPipe = letterPipe(over),
    inkPipe = letterPipe({ srcFactor: "zero", dstFactor: "one-minus-src-alpha" });
  const bind = (p: GPURenderPipeline, list: [number, GPUBindingResource][]) =>
    device.createBindGroup({
      layout: p.getBindGroupLayout(0),
      entries: list.map(([binding, resource]) => ({ binding, resource })),
    });
  const spineBind = bind(spinePipe, [
      [0, { buffer: frame }],
      [1, { buffer: spines }],
    ]),
    markBind = bind(markPipe, [
      [0, { buffer: frame }],
      [2, { buffer: marks }],
    ]);
  const goldBind = bind(goldPipe, [
      [0, { buffer: frame }],
      [1, { buffer: gold }],
      [2, letters.createView()],
      [3, smooth],
    ]),
    inkBind = bind(inkPipe, [
      [0, { buffer: frame }],
      [1, { buffer: ink }],
      [2, letters.createView()],
      [3, smooth],
    ]);

  // Where each level's blocks go in the buffer they are copied from (rows of a multiple of 256 bytes).
  const encode = device.createComputePipeline({
    layout: "auto",
    compute: { module: shader(device, ENCODE), entryPoint: "main" },
  });
  let end = 0;
  const steps = Array.from({ length: levels }, (_, l) => {
    const blocks = (size >> l) / 4,
      row = Math.max(16, blocks);
    const s = { blocks, row, colour: end, normal: end + row * blocks };
    end += 2 * row * blocks;
    return s;
  });
  const packed = device.createBuffer({ size: end * 16, usage: S | GPUBufferUsage.COPY_SRC });
  const encodeBinds = steps.map((s, l) => {
    const u = buffer(32, GPUBufferUsage.UNIFORM),
      d = new DataView(new ArrayBuffer(32));
    [s.blocks, s.row, s.colour, s.normal].forEach((v, i) => d.setUint32(i * 4, v, true));
    d.setFloat32(16, (ppmm / 2 ** l / 2) * 1.35, true);
    device.queue.writeBuffer(u, 0, d.buffer);
    return device.createBindGroup({
      layout: encode.getBindGroupLayout(0),
      entries: [
        { binding: 0, resource: { buffer: u } },
        { binding: 1, resource: colour.createView({ baseMipLevel: l, mipLevelCount: 1 }) },
        { binding: 2, resource: height.createView({ baseMipLevel: l, mipLevelCount: 1 }) },
        { binding: 3, resource: { buffer: packed } },
      ],
    });
  });

  const wrap = (t: GPUTexture, format: THREE.AnyPixelFormat, space: string) => {
    const m = new THREE.ExternalTexture(t as never) as THREE.ExternalTexture & { isArrayTexture: boolean };
    m.isArrayTexture = true;
    m.format = format;
    m.colorSpace = space;
    m.generateMipmaps = false;
    m.minFilter = THREE.LinearMipmapLinearFilter;
    m.magFilter = THREE.LinearFilter;
    m.anisotropy = 8;
    m.image = { width: size, height: size, depth: layers } as never;
    return m;
  };
  let set = new Setter(type, ppmm, letterRoom),
    data = new Float32Array(most * 24);
  return {
    colour: wrap(outColour, THREE.RGBA_BPTC_Format, THREE.SRGBColorSpace),
    normal: wrap(outNormal, THREE.RED_GREEN_RGTC2_Format, THREE.NoColorSpace),
    layers,
    size,
    bytes,
    bake(layer, run = books.slice(layer ? ends[layer - 1]! : 0, ends[layer]!)) {
      const paper: number[] = [];
      set.golds = set.inks = 0;
      run.forEach((b, i) => {
        const t = compose(b, cat, set, ppm, paper),
          cloth = b.style === Style.Quarter ? Style.Quarter : b.style;
        data.set(
          [
            b.u,
            b.v,
            texelsWide(b, ppm),
            b.h * ppm,
            texelsWide(b, ppm) / ppmm,
            b.h * 1000,
            cloth,
            b.bands,
            ...b.cover,
            (b.seed % 9973) / 9973,
            ...b.label,
            Math.min(1, b.gilt),
            ...b.label2,
            b.wear,
            ...t,
          ],
          i * 24,
        );
      });
      const q = device.queue;
      q.writeBuffer(spines, 0, data, 0, run.length * 24);
      if (paper.length) q.writeBuffer(marks, 0, new Float32Array(paper));
      if (set.golds) q.writeBuffer(gold, 0, set.gold, 0, set.golds);
      if (set.inks) q.writeBuffer(ink, 0, set.ink, 0, set.inks);
      const e = device.createCommandEncoder({ label: "spines" });
      const p = e.beginRenderPass({
        colorAttachments: [
          {
            view: colour.createView({ baseMipLevel: 0, mipLevelCount: 1 }),
            clearValue: [0.05, 0.03, 0.02, 0],
            loadOp: "clear",
            storeOp: "store",
          },
          {
            view: height.createView({ baseMipLevel: 0, mipLevelCount: 1 }),
            clearValue: [0, 0, 0, 0],
            loadOp: "clear",
            storeOp: "store",
          },
        ],
      });
      p.setPipeline(spinePipe);
      p.setBindGroup(0, spineBind);
      p.draw(4, run.length);
      if (paper.length) {
        p.setPipeline(markPipe);
        p.setBindGroup(0, markBind);
        p.draw(4, paper.length / 8);
      }
      if (set.golds) {
        p.setPipeline(goldPipe);
        p.setBindGroup(0, goldBind);
        p.draw(4, set.golds / 12);
      }
      if (set.inks) {
        p.setPipeline(inkPipe);
        p.setBindGroup(0, inkBind);
        p.draw(4, set.inks / 12);
      }
      p.end();
      shrink(e, colour, colourMips, 1, levels);
      shrink(e, height, heightMips, 1, levels);
      const c = e.beginComputePass();
      c.setPipeline(encode);
      steps.forEach((s, l) => {
        c.setBindGroup(0, encodeBinds[l]!);
        c.dispatchWorkgroups(Math.ceil(s.blocks / 8), Math.ceil(s.blocks / 8));
      });
      c.end();
      steps.forEach((s, l) => {
        for (const [texture, at] of [
          [outColour, s.colour],
          [outNormal, s.normal],
        ] as const)
          e.copyBufferToTexture(
            { buffer: packed, offset: at * 16, bytesPerRow: s.row * 16, rowsPerImage: s.blocks },
            { texture, mipLevel: l, origin: [0, 0, layer] },
            [size >> l, size >> l, 1],
          );
      });
      q.submit([e.finish()]);
    },
    free() {
      this.done();
      outColour.destroy();
      outNormal.destroy();
    },
    done() {
      set = new Setter(type, ppmm, 0);
      data = new Float32Array(0);
      for (const t of [colour, height, letters]) t.destroy();
      for (const b of [spines, marks, gold, ink, packed, frame]) b.destroy();
    },
  };
}
export const faces = FACES;
