// A small workshop: turned, moulded, bent and cast things, collected by material and drawn many at a time.
import * as THREE from "three/webgpu";

export type P2 = readonly [number, number];
const V = THREE.Vector3;
const tmp = new V(),
  nrm = new V();

export class Piece {
  p: number[] = [];
  n: number[] = [];
  t: number[] = [];
  i: number[] = [];
}
/** Things by the name of their material, in the coordinates of whatever is being made. */
/** For things some way off: every other row and column of a skin, and no broken edges. */
const thin = (n: number, least: number) => {
  const k = n - 1 >= least * 2 ? 2 : 1,
    out: number[] = [];
  for (let i = 0; i < n - 1; i += k) out.push(i);
  out.push(n - 1);
  return out;
};

export class Kit {
  coarse: boolean;
  constructor(coarse = false) {
    this.coarse = coarse;
  }
  parts = new Map<string, Piece>();
  at = new THREE.Matrix4();
  private nm = new THREE.Matrix3();
  private stack: THREE.Matrix4[] = [];
  push(m: THREE.Matrix4) {
    this.stack.push(this.at.clone());
    this.at.multiply(m);
    this.nm.getNormalMatrix(this.at);
    return this;
  }
  move(x: number, y: number, z: number, ry = 0, s = 1, rx = 0, rz = 0) {
    return this.push(
      new THREE.Matrix4().compose(
        new V(x, y, z),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
        new V(s, s, s),
      ),
    );
  }
  pop() {
    this.at.copy(this.stack.pop()!);
    this.nm.getNormalMatrix(this.at);
    return this;
  }
  with(m: [number, number, number, number?, number?, number?, number?], f: () => void) {
    this.move(...m);
    f();
    this.pop();
  }
  piece(m: string) {
    let q = this.parts.get(m);
    if (!q) this.parts.set(m, (q = new Piece()));
    return q;
  }
  vert(q: Piece, x: number, y: number, z: number, nx: number, ny: number, nz: number, u: number, v: number) {
    tmp.set(x, y, z).applyMatrix4(this.at);
    nrm.set(nx, ny, nz).applyMatrix3(this.nm).normalize();
    q.p.push(tmp.x, tmp.y, tmp.z);
    q.n.push(nrm.x, nrm.y, nrm.z);
    q.t.push(u, v);
    return q.p.length / 3 - 1;
  }
  /** A flat face with its corners in order against the clock. Its texture runs along the first side, or across. */
  face(m: string, c: readonly (readonly [number, number, number])[], across = false) {
    const q = this.piece(m),
      a = new V(...c[0]!),
      e = new V(...c[1]!).sub(a),
      f = new V(...c[c.length - 1]!).sub(a),
      n = new V().crossVectors(e, f).normalize();
    const lu = e.clone().normalize(),
      lv = new V().crossVectors(n, lu),
      base = q.p.length / 3,
      off = (a.x * 0.37 + a.y * 0.71 + a.z * 0.53) % 7;
    for (const v of c) {
      const d = new V(...v).sub(a),
        s = d.dot(lu),
        t = d.dot(lv);
      this.vert(q, v[0], v[1], v[2], n.x, n.y, n.z, (across ? t : s) + off, (across ? s : t) + off * 1.7);
    }
    for (let k = 1; k + 1 < c.length; k++) q.i.push(base, base + k, base + k + 1);
  }
  /** A box with its edges broken by `b`. `grain`: the axis along which wood grows. */
  box(
    m: string,
    x0: number,
    x1: number,
    y0: number,
    y1: number,
    z0: number,
    z1: number,
    b = 0,
    grain = x1 - x0 >= y1 - y0 && x1 - x0 >= z1 - z0 ? 0 : y1 - y0 >= z1 - z0 ? 1 : 2,
    skip = "",
  ) {
    if (this.coarse) b = 0;
    b = Math.min(b, (x1 - x0) / 2.01, (y1 - y0) / 2.01, (z1 - z0) / 2.01);
    const X0 = x0 + b,
      X1 = x1 - b,
      Y0 = y0 + b,
      Y1 = y1 - b,
      Z0 = z0 + b,
      Z1 = z1 - b;
    if (!skip.includes("f"))
      this.face(
        m,
        [
          [X0, Y0, z1],
          [X1, Y0, z1],
          [X1, Y1, z1],
          [X0, Y1, z1],
        ],
        grain === 1,
      );
    if (!skip.includes("b"))
      this.face(
        m,
        [
          [X1, Y0, z0],
          [X0, Y0, z0],
          [X0, Y1, z0],
          [X1, Y1, z0],
        ],
        grain === 1,
      );
    if (!skip.includes("r"))
      this.face(
        m,
        [
          [x1, Y0, Z1],
          [x1, Y0, Z0],
          [x1, Y1, Z0],
          [x1, Y1, Z1],
        ],
        grain === 1,
      );
    if (!skip.includes("l"))
      this.face(
        m,
        [
          [x0, Y0, Z0],
          [x0, Y0, Z1],
          [x0, Y1, Z1],
          [x0, Y1, Z0],
        ],
        grain === 1,
      );
    if (!skip.includes("t"))
      this.face(
        m,
        [
          [X0, y1, Z1],
          [X1, y1, Z1],
          [X1, y1, Z0],
          [X0, y1, Z0],
        ],
        grain === 2,
      );
    if (!skip.includes("u"))
      this.face(
        m,
        [
          [X0, y0, Z0],
          [X1, y0, Z0],
          [X1, y0, Z1],
          [X0, y0, Z1],
        ],
        grain === 2,
      );
    if (!b) return;
    const e = (a: number[], c: number[], d: number[], f: number[]) => this.face(m, [a, c, d, f] as never);
    e([X0, y1, Z1], [X0, Y1, z1], [X1, Y1, z1], [X1, y1, Z1]);
    e([X0, Y0, z1], [X0, y0, Z1], [X1, y0, Z1], [X1, Y0, z1]);
    e([X1, y1, Z0], [X1, Y1, z0], [X0, Y1, z0], [X0, y1, Z0]);
    e([X1, Y0, z0], [X1, y0, Z0], [X0, y0, Z0], [X0, Y0, z0]);
    e([X1, Y0, z1], [x1, Y0, Z1], [x1, Y1, Z1], [X1, Y1, z1]);
    e([x0, Y0, Z1], [X0, Y0, z1], [X0, Y1, z1], [x0, Y1, Z1]);
    e([x1, Y0, Z0], [X1, Y0, z0], [X1, Y1, z0], [x1, Y1, Z0]);
    e([X0, Y0, z0], [x0, Y0, Z0], [x0, Y1, Z0], [X0, Y1, z0]);
    e([x1, Y1, Z0], [X1, y1, Z0], [X1, y1, Z1], [x1, Y1, Z1]);
    e([X0, y1, Z0], [x0, Y1, Z0], [x0, Y1, Z1], [X0, y1, Z1]);
    e([X1, y0, Z0], [x1, Y0, Z0], [x1, Y0, Z1], [X1, y0, Z1]);
    e([x0, Y0, Z0], [X0, y0, Z0], [X0, y0, Z1], [x0, Y0, Z1]);
    for (const [sx, sy, sz] of [
      [1, 1, 1],
      [1, 1, 0],
      [1, 0, 1],
      [1, 0, 0],
      [0, 1, 1],
      [0, 1, 0],
      [0, 0, 1],
      [0, 0, 0],
    ]) {
      const c = [
        [sx ? x1 : x0, sy ? Y1 : Y0, sz ? Z1 : Z0],
        [sx ? X1 : X0, sy ? y1 : y0, sz ? Z1 : Z0],
        [sx ? X1 : X0, sy ? Y1 : Y0, sz ? z1 : z0],
      ];
      this.face(m, ((sx! + sy! + sz!) % 2 ? c : [c[0], c[2], c[1]]) as never);
    }
  }
  /** Rows of points as a skin. Corners sharper than `crease` (its cosine) stay corners along the rows. */
  skin(m: string, rows: THREE.Vector3[][], closed = false, uv?: (r: number, c: number) => P2, flip = false) {
    if (this.coarse) {
      const a = thin(rows.length, 2),
        b = thin(rows[0]!.length, 3),
        was = uv;
      uv = (r, c) => (was ? was(a[r]!, b[c]!) : [b[c]! / (rows0 - 1), a[r]! / (rowsN - 1)]);
      const rows0 = rows[0]!.length,
        rowsN = rows.length;
      rows = a.map(r => b.map(c => rows[r]![c]!));
    }
    const q = this.piece(m),
      R = rows.length,
      C = rows[0]!.length,
      base = q.p.length / 3,
      du = new V(),
      dv = new V(),
      n = new V();
    for (let r = 0; r < R; r++)
      for (let c = 0; c < C; c++) {
        const row = rows[r]!,
          L = closed ? row[(c + C - 2) % (C - 1)]! : row[Math.max(0, c - 1)]!,
          Q = closed ? row[(c + 1) % (C - 1)]! : row[Math.min(C - 1, c + 1)]!;
        du.subVectors(Q, L);
        dv.subVectors(rows[Math.min(R - 1, r + 1)]![c]!, rows[Math.max(0, r - 1)]![c]!);
        n.crossVectors(du, dv);
        if (n.lengthSq() < 1e-20) n.set(0, 1, 0);
        n.normalize();
        if (flip) n.negate();
        const p = row[c]!,
          t = uv ? uv(r, c) : ([c / (C - 1), r / (R - 1)] as P2);
        this.vert(q, p.x, p.y, p.z, n.x, n.y, n.z, t[0], t[1]);
      }
    for (let r = 0; r + 1 < R; r++)
      for (let c = 0; c + 1 < C; c++) {
        const a = base + r * C + c;
        if (flip) q.i.push(a, a + C, a + C + 1, a, a + C + 1, a + 1);
        else q.i.push(a, a + 1, a + C + 1, a, a + C + 1, a + C);
      }
  }
  /** Turned on a lathe: [radius, height] from the bottom up. A repeated point makes a sharp edge. `flute(angle, y)` shrinks the radius. */
  lathe(m: string | ((k: number) => string), prof: readonly P2[], seg = 24, flute?: (a: number, y: number) => number) {
    // Pieces between sharp corners are smooth within themselves.
    let run: P2[] = [prof[0]!],
      from = 0;
    const flush = (end: number) => {
      if (run.length > 1)
        this.skin(
          typeof m === "string" ? m : m(from),
          run.map(([r, y]) =>
            Array.from({ length: seg + 1 }, (_, c) => {
              const a = (-c / seg) * Math.PI * 2,
                R = r - (flute ? flute(a, y) : 0);
              return new V(Math.cos(a) * R, y, Math.sin(a) * R);
            }),
          ),
          true,
          (r, c) => [run[r]![1], (c / seg) * 6.28 * 0.12],
        );
      from = end;
    };
    for (let k = 1; k < prof.length; k++) {
      const a = run[run.length - 1]!,
        b = prof[k]!;
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-7) {
        flush(k);
        run = [b];
        continue;
      }
      if (run.length > 1) {
        const z = run[run.length - 2]!,
          l1 = Math.hypot(a[0] - z[0], a[1] - z[1]),
          l2 = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (((a[0] - z[0]) * (b[0] - a[0]) + (a[1] - z[1]) * (b[1] - a[1])) / (l1 * l2) < 0.8) {
          flush(k - 1);
          run = [a];
        }
      }
      run.push(b);
    }
    flush(prof.length);
  }
  /** A moulding: a profile of [out (z), up (y)] drawn along x. `m(k)` names the material of its k-th side. */
  mould(m: string | ((k: number) => string), prof: readonly P2[], x0: number, x1: number, ends = false) {
    const dir = prof.map((a, k) => {
      const b = prof[k + 1];
      if (!b) return null;
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] as P2;
    });
    for (let k = 0; k + 1 < prof.length; k++) {
      const a = prof[k]!,
        b = prof[k + 1]!,
        d = dir[k]!,
        q = this.piece(typeof m === "string" ? m : m(k)),
        n = [d[1], -d[0]] as const; // out of the profile that runs upwards
      const soft = (o: P2 | null | undefined) =>
        o && o[0] * d[0] + o[1] * d[1] > 0.8 ? ([(n[0] + o[1]) / 2, (n[1] - o[0]) / 2] as const) : n;
      const na = soft(dir[k - 1]),
        nb = soft(dir[k + 1]),
        w = Math.hypot(b[0] - a[0], b[1] - a[1]),
        base = q.p.length / 3,
        v = k * 0.11;
      this.vert(q, x0, a[1], a[0], 0, na[1], na[0], x0, v);
      this.vert(q, x1, a[1], a[0], 0, na[1], na[0], x1, v);
      this.vert(q, x1, b[1], b[0], 0, nb[1], nb[0], x1, v + w);
      this.vert(q, x0, b[1], b[0], 0, nb[1], nb[0], x0, v + w);
      q.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
    if (ends) {
      const M = typeof m === "string" ? m : m(0),
        s = THREE.ShapeUtils.triangulateShape(
          prof.map(([z, y]) => new THREE.Vector2(z, y)),
          [],
        );
      for (const [x, o] of [
        [x1, 1],
        [x0, -1],
      ] as const)
        for (const [a, b, c] of s) {
          const t = [a!, b!, c!].map(i => [x, prof[i]![1], prof[i]![0]] as [number, number, number]);
          const e = new V(...t[1]!).sub(new V(...t[0]!)),
            f = new V(...t[2]!).sub(new V(...t[0]!));
          this.face(M, e.cross(f).x * o > 0 ? t : [t[0]!, t[2]!, t[1]!]);
        }
    }
  }
  /** A bar bent along `path`; `r(t)` its radius. */
  tube(m: string, path: THREE.Vector3[], r: number | ((t: number) => number), sides = 6, flat = 1) {
    const N = path.length,
      rows: THREE.Vector3[][] = [],
      t = new V(),
      u = new V(),
      w = new V();
    let up = new V(0, 0, 1);
    for (let k = 0; k < N; k++) {
      t.subVectors(path[Math.min(N - 1, k + 1)]!, path[Math.max(0, k - 1)]!).normalize();
      if (Math.abs(t.dot(up)) > 0.95) up = new V(1, 0, 0);
      u.copy(up).addScaledVector(t, -up.dot(t)).normalize();
      w.crossVectors(t, u);
      up.copy(u);
      const R = typeof r === "number" ? r : r(k / (N - 1));
      rows.push(
        Array.from({ length: sides + 1 }, (_, c) => {
          const a = (c / sides) * Math.PI * 2;
          return path[k]!.clone()
            .addScaledVector(u, Math.cos(a) * R * flat)
            .addScaledVector(w, Math.sin(a) * R);
        }),
      );
    }
    this.skin(m, rows, true, (a, c) => [a * 0.05, c * 0.03]);
  }
  ring(m: string, R: number, r: number, seg = 28, sides = 6, from = 0, to = Math.PI * 2) {
    this.tube(
      m,
      Array.from({ length: seg + 1 }, (_, k) => {
        const a = from + ((to - from) * k) / seg;
        return new V(Math.cos(a) * R, Math.sin(a) * R, 0);
      }),
      r,
      sides,
    );
  }
  /** A volute in the plane z = 0: from its eye at (0, 0) outwards to radius R. */
  volute(
    m: string,
    R: number,
    turns: number,
    r: number,
    start = 0,
    hand = 1,
    seg = 40,
    sides = 6,
    tail: THREE.Vector3[] = [],
  ) {
    const path = Array.from({ length: seg + 1 }, (_, k) => {
      const t = k / seg,
        a = start - hand * (1 - t) * turns * Math.PI * 2,
        q = R * Math.pow(0.09, 1 - t);
      return new V(Math.cos(a) * q, Math.sin(a) * q, 0);
    });
    this.tube(m, [...path, ...tail], t => r * (0.55 + 0.45 * t), sides);
    this.with([0, 0, 0], () => this.dome(m, R * 0.13, R * 0.1, 10));
  }
  dome(m: string, r: number, h: number, seg = 16, rings = 4) {
    this.push(new THREE.Matrix4().makeRotationX(Math.PI / 2));
    this.lathe(
      m,
      Array.from({ length: rings + 1 }, (_, k) => {
        const a = ((k / rings) * Math.PI) / 2;
        return [Math.max(1e-5, r * Math.cos(a)), h * Math.sin(a)] as P2;
      }),
      seg,
    );
    this.pop();
  }
  /** A leaf of acanthus: it rises h, is w wide, and its tip rolls over forwards (+z). */
  acanthus(m: string, w: number, h: number, curl = 0.35, lobes = 4, S = 18, T = 10) {
    const rows: THREE.Vector3[][] = [];
    for (let r = 0; r <= S; r++) {
      const s = r / S,
        lobe = Math.abs(Math.sin(s * Math.PI * lobes)),
        W =
          w *
          0.5 *
          Math.pow(Math.sin(Math.min(1, s * 0.93 + 0.16) * Math.PI * 0.94), 0.55) *
          (0.7 + 0.3 * Math.sqrt(lobe));
      const k = Math.max(0, (s - 0.62) / 0.38),
        a = k * k * 2.7,
        y = h * (Math.min(s, 0.62) + (k > 0 ? (0.38 * curl * Math.sin(a)) / 1.1 : 0)),
        z = h * (0.05 * Math.sin(s * 2.2) + (k > 0 ? 0.38 * curl * (1 - Math.cos(a)) : 0));
      rows.push(
        Array.from({ length: T + 1 }, (_, c) => {
          const t = (c / T) * 2 - 1,
            e = Math.abs(t),
            rib = 0.045 * w * (1 - Math.min(1, e * 5)) + 0.05 * w * Math.cos(e * Math.PI * 3) * (1 - e) * 0.5;
          return new V(t * W, y - e * e * 0.05 * h * (0.4 + lobe), z - e * e * W * 0.35 + rib);
        }),
      );
    }
    this.skin(m, rows, false);
    this.skin(
      m,
      rows.map(r => r.map(p => p.clone().add(new V(0, 0, -0.0015)))),
      false,
      undefined,
      true,
    );
  }
  /** A flower cast in relief, facing +z. */
  rosette(m: string, R: number, petals = 8, depth = 0.25, rings = 8, seg = petals * 6) {
    this.skin(
      m,
      Array.from({ length: rings + 1 }, (_, r) =>
        Array.from({ length: seg + 1 }, (_, c) => {
          const t = Math.max(0.015, r / rings),
            a = (-c / seg) * Math.PI * 2,
            e = Math.abs(Math.cos((a * petals) / 2)),
            q = R * t * (0.72 + 0.28 * Math.sqrt(e));
          return new V(
            Math.cos(a) * q,
            Math.sin(a) * q,
            R *
              depth *
              (t < 0.24 ? 1.05 - t * t * 5 : (0.35 + 0.65 * e) * Math.sin(Math.min(1, t * 0.98) * Math.PI) * 0.95),
          );
        }),
      ),
      true,
    );
  }

  /** Makes something whose plainer form is its own affair. `f` hears whether the plainer one is wanted. */
  private own(f: (plain: boolean) => void) {
    const c = this.coarse;
    this.coarse = false;
    f(c);
    this.coarse = c;
  }
  /** A leaf in low relief on the plane z = 0, along a line from its stalk to its tip. */
  leaf(m: string, line: (t: number) => P2, w: number, teeth = 0, high = 0.3) {
    this.own(plain => {
      const S = plain ? 5 : teeth ? teeth * 4 : 10,
        T = plain ? 2 : 4;
      this.skin(
        m,
        Array.from({ length: S + 1 }, (_, r) => {
          const t = r / S,
            [x, y] = line(t),
            a = line(Math.max(0, t - 0.02)),
            b = line(Math.min(1, t + 0.02)),
            l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
            tx = (b[0] - a[0]) / l,
            ty = (b[1] - a[1]) / l;
          const f = (t * teeth) % 1,
            body = Math.pow(Math.sin(Math.PI * Math.pow(Math.min(1, t * 0.985 + 0.012), 0.72)), 0.8),
            W = Math.max(
              2e-4,
              w * 0.5 * body * (teeth && !plain && t < 0.98 ? 0.68 + 0.42 * Math.sin(Math.PI * Math.pow(f, 1.6)) : 1),
            );
          return Array.from({ length: T + 1 }, (_, c) => {
            const q = (c / T) * 2 - 1,
              e = Math.abs(q);
            return new V(
              x + ty * q * W + tx * e * e * W * 0.5,
              y - tx * q * W + ty * e * e * W * 0.5,
              e > 0.99 ? -0.0005 : high * w * 0.5 * body * (plain ? 1 : 0.62 + 0.38 * Math.sin(e * Math.PI)),
            );
          });
        }),
      );
    });
  }
  /** A line that starts at (x, y) with one heading and ends with another. */
  static bend(x: number, y: number, len: number, from: number, to: number): (t: number) => P2 {
    const k = Math.abs(to - from) < 1e-3 ? 1e-3 : to - from;
    return t => [
      x + (len / k) * (Math.sin(from + k * t) - Math.sin(from)),
      y - (len / k) * (Math.cos(from + k * t) - Math.cos(from)),
    ];
  }
  /** A palmette: leaves spread from one foot, which rolls into two small scrolls. It rises h along +y. */
  palmette(m: string, h: number, leaves = 7, spread = 1.0) {
    const n = (leaves - 1) / 2;
    for (let i = -n; i <= n; i++) {
      const a = i / n,
        l = h * (1 - 0.4 * Math.abs(a) ** 1.4);
      this.leaf(
        m,
        Kit.bend(a * h * 0.1, h * 0.08, l * 0.92, Math.PI / 2 - a * spread * 0.75, Math.PI / 2 - a * spread * 1.75),
        h * (0.23 - 0.05 * Math.abs(a)),
        0,
        0.42,
      );
    }
    this.own(plain => {
      for (const s of [-1, 1])
        this.with([s * h * 0.17, h * 0.03, 0], () =>
          this.volute(m, h * 0.12, 1.2, h * 0.022, Math.PI / 2, -s, plain ? 10 : 22, plain ? 3 : 5),
        );
      this.with([0, h * 0.06, 0], () => this.dome(m, h * 0.085, h * 0.07, plain ? 6 : 12, plain ? 1 : 3));
    });
  }
  /**
   * A running scroll of foliage on the plane z = 0: one stem that passes over a circle and under the next, sends a spiral into each and
   * leaves into the gaps. `hand`: -1 where the stem passes with the clock. The first and last circles are only passed if `through`.
   */
  rinceau(m: string, c: { x: number; y: number; R: number; hand: number }[], r: number, through = false) {
    const N = c.length,
      on = (o: { x: number; y: number }, q: number, a: number): P2 => [o.x + Math.cos(a) * q, o.y + Math.sin(a) * q];
    const link = c.slice(1).map((b, i) => {
      const a = c[i]!,
        d = Math.hypot(b.x - a.x, b.y - a.y),
        out = Math.atan2(b.y - a.y, b.x - a.x) - a.hand * Math.acos(Math.min(0.98, (a.R + b.R) / d)),
        p = on(a, a.R, out),
        q = on(b, b.R, out + Math.PI);
      return {
        out,
        p,
        q,
        mid: [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2] as P2,
        len: Math.hypot(q[0] - p[0], q[1] - p[1]),
        head: Math.atan2(q[1] - p[1], q[0] - p[0]),
      };
    });
    this.own(plain => {
      for (let i = through ? 1 : 0; i < (through ? N - 1 : N); i++) {
        const o = c[i]!,
          before = link[i - 1],
          after = link[i],
          h = o.hand,
          turn = (a: number) => {
            while (a < 0) a += Math.PI * 2;
            return a % (Math.PI * 2);
          },
          k = o.R / c[through ? 1 : 0]!.R,
          thick = r * (0.45 + 0.55 * k),
          z = thick * 0.4;
        const from = before ? before.out + Math.PI : after!.out - h * 1.9,
          over = before && after ? turn(h * (after.out - from)) : 1.9,
          exit = from + h * over;
        const steps = plain ? 5 : 10,
          stem = [
            ...(before ? [new V(...before.mid, z)] : []),
            ...Array.from({ length: steps + 1 }, (_, s) => new V(...on(o, o.R, from + h * over * (s / steps)), z)),
            ...(after ? [new V(...after.mid, z)] : []),
          ];
        this.tube(m, stem, t => thick * (before ? 1 : 0.35 + 0.65 * Math.min(1, t * 2)), plain ? 3 : 5);
        const turns = 1.42,
          seg = Math.round((plain ? 20 : 40) * Math.max(0.6, Math.sqrt(k)));
        this.tube(
          m,
          Array.from({ length: seg + 1 }, (_, s) => {
            const t = s / seg;
            return new V(...on(o, o.R * (0.17 + 0.83 * Math.pow(1 - t, 1.1)), exit + h * t * turns * Math.PI * 2), z);
          }),
          t => thick * (0.95 - 0.35 * t),
          plain ? 3 : 5,
        );
        this.with([o.x, o.y, 0], () =>
          plain ? this.dome(m, o.R * 0.24, o.R * 0.12, 7, 1) : this.rosette(m, o.R * 0.27, 6, 0.42, 4, 24),
        );
        this.coarse = plain;
        this.leaf(
          m,
          t => on(o, o.R * (1.0 - 0.36 * Math.pow(t, 1.3)), exit + h * (-0.3 + 1.75 * t)),
          o.R * 0.4,
          3,
          0.36,
        );
        this.leaf(m, t => on(o, o.R * (0.8 - 0.2 * t), exit + h * (2.75 + 1.15 * t)), o.R * 0.26, 0, 0.36);
        if (after)
          for (const s of [h, -h]) {
            const e = s === h ? c[i + 1]!.R : o.R,
              at = s === h ? 0.42 : 0.3;
            this.leaf(
              m,
              Kit.bend(
                after.p[0] + (after.q[0] - after.p[0]) * at,
                after.p[1] + (after.q[1] - after.p[1]) * at,
                (o.R + e) * 0.5,
                after.head + s * 0.25,
                after.head + s * 1.75,
              ),
              (o.R + e) * 0.17,
              3,
              0.36,
            );
          }
        this.coarse = false;
      }
    });
  }

  geometries() {
    const out = new Map<string, THREE.BufferGeometry>();
    for (const [m, q] of this.parts) {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(q.p, 3));
      g.setAttribute("normal", new THREE.Float32BufferAttribute(q.n, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(q.t, 2));
      g.setIndex(q.i);
      out.set(m, g);
    }
    return out;
  }
  /** Puts what was made into the scene, once for each place. */
  build(
    scene: THREE.Object3D,
    materials: Record<string, THREE.Material>,
    places?: THREE.Matrix4[],
    name = "",
    room = places?.length ?? 1,
  ) {
    return [...this.geometries()].map(([m, g]) => {
      const mat = materials[m];
      if (!mat) throw new Error(`no material ${m}`);
      const o = places ? new THREE.InstancedMesh(g, mat, room) : new THREE.Mesh(g, mat);
      if (places) {
        places.slice(0, room).forEach((p, i) => (o as THREE.InstancedMesh).setMatrixAt(i, p));
        (o as THREE.InstancedMesh).computeBoundingSphere();
      }
      o.castShadow = o.receiveShadow = true;
      if (m === "opal") o.castShadow = false;
      o.name = `${name} ${m}`;
      scene.add(o);
      return o;
    });
  }
}

/** The same thing in many places: a few near ones in full, the others plainer. A place keeps its number while it is near. */
export class Many {
  private near: THREE.InstancedMesh[];
  private far: THREE.InstancedMesh[];
  private slot: Int16Array;
  private free: number[];
  private middle: THREE.Vector3[];
  private static gone = (m: THREE.Matrix4) => m.clone().scale(new V(1e-4, 1e-4, 1e-4));
  constructor(
    scene: THREE.Object3D,
    materials: Record<string, THREE.Material>,
    readonly name: string,
    make: (k: Kit) => void,
    readonly places: THREE.Matrix4[],
    room = 34,
  ) {
    room = Math.min(room, places.length);
    const fine = new Kit(),
      plain = new Kit(true);
    make(fine);
    make(plain);
    const hidden = places.slice(0, room).map(Many.gone);
    this.near = fine.build(scene, materials, hidden, `${name} near`, room) as THREE.InstancedMesh[];
    this.far = plain.build(scene, materials, places, name) as THREE.InstancedMesh[];
    for (const o of this.near) o.frustumCulled = false;
    this.slot = new Int16Array(places.length).fill(-1);
    this.free = Array.from({ length: room }, (_, i) => room - 1 - i);
    const mid = this.near
      .reduce((b, o) => {
        o.geometry.computeBoundingBox();
        return b.union(o.geometry.boundingBox!);
      }, new THREE.Box3())
      .getCenter(new V());
    this.middle = places.map(p => mid.clone().applyMatrix4(p));
  }
  update(eye: THREE.Vector3, reach = 11.5) {
    let changed = false;
    const d = this.middle.map(p => p.distanceTo(eye));
    const set = (list: THREE.InstancedMesh[], i: number, m: THREE.Matrix4) => {
      for (const o of list) o.setMatrixAt(i, m);
      changed = true;
    };
    this.places.forEach((p, i) => {
      const s = this.slot[i]!;
      if (s >= 0 && d[i]! > reach + 1.5) {
        set(this.near, s, Many.gone(p));
        set(this.far, i, p);
        this.free.push(s);
        this.slot[i] = -1;
      }
    });
    const want = this.places
      .map((_, i) => i)
      .filter(i => this.slot[i]! < 0 && d[i]! < reach)
      .sort((a, b) => d[a]! - d[b]!);
    for (const i of want) {
      const s = this.free.pop();
      if (s === undefined) break;
      this.slot[i] = s;
      set(this.near, s, this.places[i]!);
      set(this.far, i, Many.gone(this.places[i]!));
    }
    if (changed) for (const o of [...this.near, ...this.far]) o.instanceMatrix.needsUpdate = true;
  }
}
