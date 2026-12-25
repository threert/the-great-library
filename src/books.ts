// The books as solid things: every spine with its own curve, bands, boards and leaves.
import * as THREE from "three/webgpu";
import {
  Fn,
  attribute,
  dFdx,
  dFdy,
  dot,
  float,
  floor,
  int,
  length,
  max,
  mix,
  normalMap,
  screenUV,
  select,
  sqrt,
  texture,
  uniform,
  varying,
  vec2,
  vec3,
} from "three/tsl";
import { Style, type Book } from "./shelve.ts";
import type { Atlas } from "./spines.ts";
import { texelsWide } from "./spines.ts";
import { hash } from "./rng.ts";

const ROUGH: Record<Style, number> = {
  [Style.Calf]: 3,
  [Style.Morocco]: 2,
  [Style.Vellum]: 2,
  [Style.Victorian]: 6,
  [Style.Buckram]: 7,
  [Style.Wrapper]: 7,
  [Style.Quarter]: 3,
};

class Soup {
  p: Float32Array;
  n: Float32Array;
  t: Float32Array;
  c: Float32Array;
  i: Uint32Array;
  v = 0;
  k = 0;
  constructor(verts: number, idx: number) {
    this.p = new Float32Array(verts * 3);
    this.n = new Float32Array(verts * 3);
    this.t = new Float32Array(verts * 2);
    this.c = new Float32Array(verts * 3);
    this.i = new Uint32Array(idx);
  }
}
const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

/** Writes a book into `s`; `fine`: with the bands and curves that one sees from near. */
function solid(s: Soup, b: Book, size: number, ppm: number, fine: boolean) {
  const m = b.at.frame.elements,
    cos = Math.cos(b.turn),
    sin = Math.sin(b.turn);
  const { w, h, d, round } = b,
    tw = texelsWide(b, ppm),
    th = h * ppm,
    rough = ROUGH[b.style];
  const lr = lin(b.cover[0]) * 0.8,
    lg = lin(b.cover[1]) * 0.8,
    lb = lin(b.cover[2]) * 0.8;
  const side = b.style === Style.Quarter ? 0.35 + 0.5 * hash(b.seed) : 1,
    age = 0.75 + 0.3 * hash(b.own);
  const put = (
    x: number,
    y: number,
    z: number,
    nx: number,
    ny: number,
    nz: number,
    u: number,
    v: number,
    r: number,
    g: number,
    bl: number,
  ) => {
    const X = b.x + x * cos - y * sin,
      Y = b.y + x * sin + y * cos,
      Z = z - b.back,
      NX = nx * cos - ny * sin,
      NY = nx * sin + ny * cos;
    const o = s.v * 3;
    s.p[o] = m[0]! * X + m[4]! * Y + m[8]! * Z + m[12]!;
    s.p[o + 1] = m[1]! * X + m[5]! * Y + m[9]! * Z + m[13]!;
    s.p[o + 2] = m[2]! * X + m[6]! * Y + m[10]! * Z + m[14]!;
    s.n[o] = m[0]! * NX + m[4]! * NY + m[8]! * nz;
    s.n[o + 1] = m[1]! * NX + m[5]! * NY + m[9]! * nz;
    s.n[o + 2] = m[2]! * NX + m[6]! * NY + m[10]! * nz;
    s.t[s.v * 2] = u;
    s.t[s.v * 2 + 1] = v;
    s.c[o] = r;
    s.c[o + 1] = g;
    s.c[o + 2] = bl;
    return s.v++;
  };
  const quad = (a: number, c: number, e: number, f: number) => {
    const i = s.i;
    i[s.k++] = a;
    i[s.k++] = c;
    i[s.k++] = e;
    i[s.k++] = a;
    i[s.k++] = e;
    i[s.k++] = f;
  };
  // The spine: rows from the tail to the head, each a curve from joint to joint.
  const rows: [y: number, out: number, slope: number][] = [];
  if (fine) {
    rows.push([0, -0.0012, -0.6], [0.0025, 0, 0]);
    const bw = 0.0021 + 0.02 * w * 0.1;
    for (let k = 1; k <= b.bands; k++) {
      const y = h * (0.06 + (0.94 * k) / (b.bands + 1));
      rows.push([y - bw, 0, -0.35], [y - bw * 0.45, 0.0013, -0.45], [y + bw * 0.45, 0.0013, 0.45], [y + bw, 0, 0.35]);
    }
    rows.push([h - 0.0025, 0, 0], [h, -0.0012, 0.6]);
  } else rows.push([0, 0, 0], [h, 0, 0]);
  const S = fine ? 6 : 2,
    base = s.v;
  for (const [y, out, slope] of rows)
    for (let j = 0; j <= S; j++) {
      const t = j / S,
        q = 2 * t - 1,
        e = out * (1 - q ** 6),
        x = w * t + 0.0004 * -q,
        z = round * (1 - q * q) - round + e;
      const sx = (4 * round * q) / w,
        l = 1 / Math.hypot(sx, slope, 1);
      put(
        x,
        y,
        z,
        sx * l,
        slope * l,
        l,
        b.layer + (b.u + t * tw) / size,
        rough + (b.v + th - (y / h) * th) / size,
        lr,
        lg,
        lb,
      );
    }
  for (let r = 0; r + 1 < rows.length; r++)
    for (let j = 0; j < S; j++) {
      const a = base + r * (S + 1) + j;
      quad(a, a + 1, a + S + 2, a + S + 1);
    }
  // The boards, the leaves between them and the hollow behind the spine. `u` below 0: no print there.
  const bt = b.style === Style.Wrapper ? 0.0006 : 0.0026,
    z0 = -round,
    z1 = -d,
    top = h,
    leaf = h - (b.style === Style.Wrapper ? 0.0004 : 0.0034);
  const br = lr * side,
    bg = lg * side,
    bb = lb * side,
    pr = 0.52 * age,
    pg = 0.43 * age,
    pb = 0.29 * age;
  const flat = (q: number[][], n: [number, number, number], c: [number, number, number], u = -1) => {
    const a = s.v;
    for (const [x, y, z] of q) put(x!, y!, z!, ...n, u - 0.5, 0, ...c);
    quad(a, a + 1, a + 2, a + 3);
  };
  flat(
    [
      [0, 0, z1],
      [0, 0, z0],
      [0, top, z0],
      [0, top, z1],
    ],
    [-1, 0, 0],
    [br, bg, bb],
  );
  flat(
    [
      [w, 0, z0],
      [w, 0, z1],
      [w, top, z1],
      [w, top, z0],
    ],
    [1, 0, 0],
    [br, bg, bb],
  );
  if (!fine) {
    flat(
      [
        [0, top, z0],
        [w, top, z0],
        [w, top, z1],
        [0, top, z1],
      ],
      [0, 1, 0],
      [pr * 0.8, pg * 0.8, pb * 0.8],
      -2,
    );
    return;
  }
  flat(
    [
      [0, top, z0],
      [bt, top, z0],
      [bt, top, z1],
      [0, top, z1],
    ],
    [0, 1, 0],
    [br, bg, bb],
  );
  flat(
    [
      [w - bt, top, z0],
      [w, top, z0],
      [w, top, z1],
      [w - bt, top, z1],
    ],
    [0, 1, 0],
    [br, bg, bb],
  );
  flat(
    [
      [bt, leaf, z0 + round * 0.3],
      [w - bt, leaf, z0 + round * 0.3],
      [w - bt, leaf, z1 + 0.003],
      [bt, leaf, z1 + 0.003],
    ],
    [0, 1, 0],
    [pr, pg, pb],
    -2,
  );
  flat(
    [
      [bt, leaf, z1],
      [bt, leaf, z0],
      [bt, top, z0],
      [bt, top, z1],
    ],
    [1, 0, 0],
    [br * 0.7, bg * 0.7, bb * 0.7],
  );
  flat(
    [
      [w - bt, leaf, z0],
      [w - bt, leaf, z1],
      [w - bt, top, z1],
      [w - bt, top, z0],
    ],
    [-1, 0, 0],
    [br * 0.7, bg * 0.7, bb * 0.7],
  );
  // The cap at the head of the spine.
  const last = rows.length - 1,
    c0 = s.v;
  for (let j = 0; j <= S; j++) {
    const o = (base + last * (S + 1) + j) * 3,
      t = j / S,
      q = 2 * t - 1;
    void o;
    put(w * t, h, round * (1 - q * q) - round - 0.0012 * (1 - q ** 6), 0, 1, 0, -1.5, 0, lr * 0.7, lg * 0.7, lb * 0.7);
    put(
      w * t,
      h - 0.001,
      Math.min(-round, round * (1 - q * q) - round - 0.0022),
      0,
      1,
      0,
      -1.5,
      0,
      lr * 0.35,
      lg * 0.35,
      lb * 0.35,
    );
  }
  for (let j = 0; j < S; j++) quad(c0 + j * 2, c0 + j * 2 + 2, c0 + j * 2 + 3, c0 + j * 2 + 1);
}

export function geometry(run: Book[], size: number, ppm: number, fine: boolean) {
  let v = 0,
    i = 0;
  for (const b of run) {
    const rows = fine ? 4 + b.bands * 4 : 2,
      S = fine ? 6 : 2;
    v += rows * (S + 1) + (fine ? 7 * 4 + 14 : 12);
    i += ((rows - 1) * S + (fine ? 7 + 6 : 3)) * 6;
  }
  const s = new Soup(v, i);
  for (const b of run) solid(s, b, size, ppm, fine);
  if (s.v !== v || s.k !== i) throw new Error(`a book of another size: ${s.v}/${v} ${s.k}/${i}`);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(s.p, 3));
  g.setAttribute("normal", new THREE.BufferAttribute(s.n, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(s.t, 2));
  g.setAttribute("color", new THREE.BufferAttribute(s.c, 3));
  g.setIndex(new THREE.BufferAttribute(s.i, 1));
  g.computeBoundingBox();
  g.computeBoundingSphere();
  return g;
}

/** What one can change while looking: how small a budget the left part of the picture plays, and where it ends. */
export const budget = { mip: uniform(0), split: uniform(0) };

export function material(a: Atlas, leather: THREE.Texture) {
  const m = new THREE.MeshStandardNodeMaterial({ vertexColors: true, roughness: 0.62, metalness: 0 });
  const st = attribute<"vec2">("uv", "vec2"),
    layer = floor(st.x),
    at = vec2(st.x.sub(layer), st.y.fract()),
    printed = st.x.greaterThanEqual(0);
  const rough = floor(st.y).div(8).add(0.12);
  // No level under the one that fits the budget: each axis of the pixel's footprint covers that many texels at least.
  const least = budget.mip
    .exp2()
    .mul(select(screenUV.x.lessThan(budget.split), 1, 0))
    .div(a.size);
  const wide = (d: any) => d.mul(max(1, least.div(max(length(d), 1e-9))));
  const dx = wide(dFdx(at)),
    dy = wide(dFdy(at));
  const read = (t: THREE.Texture) => (texture(t, at) as any).depth(int(max(layer, 0))).grad(dx, dy);
  const print = read(a.colour),
    relief = read(a.normal),
    tint = max(varying(attribute<"vec3">("color", "vec3")), vec3(0.002));
  const gold = select(printed, print.a, 0);
  // three.js multiplies by the vertex colour, which rays read alone; the print has its own.
  m.colorNode = select(printed, print.rgb.div(tint), vec3(1)) as any;
  m.metalnessNode = gold.mul(0.92);
  m.roughnessNode = mix(select(printed, rough, 0.85), 0.34, gold);
  const grain = (texture(leather, at.mul(a.size / 2048 / 0.16)) as any).xy
    .mul(2)
    .sub(1)
    .mul(float(0.3).mul(gold.oneMinus()));
  m.normalNode = Fn(() => {
    const xy = relief.rg.mul(2).sub(1).add(grain).toVar(),
      z = sqrt(max(float(1).sub(dot(xy, xy)), 0.05));
    return normalMap(select(printed, vec3(xy, z).mul(0.5).add(0.5), vec3(0.5, 0.5, 1)));
  })();
  return m;
}
