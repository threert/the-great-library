// The hall itself: five storeys of iron galleries round a court, under a glass roof. One bay is modelled, and cast many times.
import * as THREE from "three/webgpu";
import {
  ACROSS,
  ALONG,
  BASE,
  BAY,
  BOARD,
  CASE_H,
  CASE_W,
  DEPTH,
  GALLERY,
  L,
  ROWS,
  SKY,
  TIER,
  TIERS,
  TOP,
  W,
  baysOf,
  place,
  type Case,
} from "./plan.ts";
import { Kit, Many, type P2 } from "./kit.ts";
import { hash } from "./rng.ts";

const V = THREE.Vector3;
const SOFFIT = TIER - 0.66; // under the entablature
const PED = 1.0,
  PW = 0.19; // the pedestals between the railings

const sides = [0, 1, 2, 3] as const;
const bays = (tiers: number[], out = 0) =>
  tiers.flatMap(t => sides.flatMap(s => Array.from({ length: baysOf(s) }, (_, b) => place(s, b, t, out))));
const all = Array.from({ length: TIERS }, (_, t) => t);

function entablature(k: Kit) {
  const prof: P2[] = [
    [-0.12, -0.66],
    [0.14, -0.66],
    [0.14, -0.59],
    [0.15, -0.585],
    [0.15, -0.575],
    [0.158, -0.57],
    [0.158, -0.5],
    [0.17, -0.49],
    [0.186, -0.47],
    [0.186, -0.455],
    [0.125, -0.45],
    [0.125, -0.245],
    [0.15, -0.235],
    [0.165, -0.215],
    [0.165, -0.16],
    [0.19, -0.15],
    [0.22, -0.128],
    [0.33, -0.125],
    [0.33, -0.072],
    [0.342, -0.066],
    [0.362, -0.034],
    [0.372, -0.02],
    [0.372, 0.0],
    [-0.3, 0.0],
  ];
  const gold = new Set([3, 4, 8, 12, 15, 20]);
  k.mould(i => (i === 10 ? "frieze" : gold.has(i) ? "gold" : "iron"), prof, -BAY / 2, BAY / 2);
  for (let i = 0; i < 38; i++) {
    const x = -BAY / 2 + (i + 0.5) * (BAY / 38);
    k.box("iron", x - 0.026, x + 0.026, -0.208, -0.166, 0.16, 0.196, 0.003, 0, "bt");
  }
  for (let i = 0; i < 9; i++) {
    const x = -BAY / 2 + (i + 0.5) * (BAY / 9);
    k.box("iron", x - 0.035, x + 0.035, -0.15, -0.126, 0.18, 0.325, 0.004, 2, "b");
  }
  // Foliage along the frieze. The circles before the first and after the last are the neighbours' own.
  const n = 16,
    u = BAY / n;
  k.with([0, -0.3475, 0.125], () =>
    k.rinceau(
      "gold",
      Array.from({ length: n + 2 }, (_, i) => ({ x: (i - 0.5 - n / 2) * u, y: 0, R: 0.079, hand: i % 2 ? -1 : 1 })),
      0.0062,
      true,
    ),
  );
}

/** Under a gallery: beams, a sunk panel, and an opal lamp. y = 0 is the floor above. */
function soffit(k: Kit) {
  const y = -0.3,
    z0 = -GALLERY - 0.02,
    z1 = -0.1;
  k.face("iron", [
    [-BAY / 2, y, z0],
    [BAY / 2, y, z0],
    [BAY / 2, y, z1],
    [-BAY / 2, y, z1],
  ]);
  k.face("parquet", [
    [-BAY / 2, 0.002, 0.34],
    [BAY / 2, 0.002, 0.34],
    [BAY / 2, 0.002, z0 - DEPTH],
    [-BAY / 2, 0.002, z0 - DEPTH],
  ]);
  for (const s of [-1, 1])
    k.box(
      "iron",
      (s * BAY) / 2 - (s > 0 ? 0.11 : 0),
      (s * BAY) / 2 + (s > 0 ? 0 : 0.11),
      y - 0.17,
      y,
      z0,
      z1,
      0.006,
      2,
      "tb",
    );
  k.box("iron", -BAY / 2, BAY / 2, y - 0.17, y, z1 - 0.12, z1, 0.006, 0, "t");
  k.box("iron", -BAY / 2, BAY / 2, y - 0.17, y, z0, z0 + 0.1, 0.006, 0, "tb");
  const X = BAY / 2 - 0.24,
    Z0 = z0 + 0.22,
    Z1 = z1 - 0.24,
    frame = (m: string, a: number, w: number, h: number) => {
      k.box(m, -X + a, X - a, y - h, y, Z0 + a, Z0 + a + w, 0.003, 0, "t");
      k.box(m, -X + a, X - a, y - h, y, Z1 - a - w, Z1 - a, 0.003, 0, "t");
      k.box(m, -X + a, -X + a + w, y - h, y, Z0 + a + w, Z1 - a - w, 0.003, 2, "tfb");
      k.box(m, X - a - w, X - a, y - h, y, Z0 + a + w, Z1 - a - w, 0.003, 2, "tfb");
    };
  frame("iron", 0, 0.045, 0.045);
  frame("gold", 0.055, 0.014, 0.018);
  frame("iron", 0.16, 0.02, 0.014);
  k.with([0, y, (Z0 + Z1) / 2, 0, 1, Math.PI / 2], () => {
    k.rosette("gold", 0.2, 12, 0.18);
    k.ring("iron", 0.235, 0.014, 40, 6);
  });
  k.with([0, y - 0.03, (Z0 + Z1) / 2], () => {
    k.lathe(
      "brass",
      [
        [0.011, -0.2],
        [0.011, -0.06],
        [0.03, -0.045],
        [0.05, -0.02],
        [0.05, 0],
      ],
      14,
    );
    k.lathe(
      "brass",
      [
        [0.082, -0.262],
        [0.088, -0.245],
        [0.07, -0.225],
        [0.03, -0.205],
        [0.012, -0.2],
      ],
      24,
    );
  });
}
export const LAMP_AT = new V(0, -0.3 - 0.03 - 0.262 - 0.088, (-GALLERY - 0.02 + 0.22 - 0.1 - 0.24) / 2);
function globe(k: Kit) {
  k.with([LAMP_AT.x, LAMP_AT.y, LAMP_AT.z], () =>
    k.lathe(
      "opal",
      Array.from({ length: 13 }, (_, i) => {
        const a = -Math.PI / 2 + (i / 12) * Math.PI * 0.86;
        return [Math.max(1e-4, Math.cos(a) * 0.125), Math.sin(a) * 0.125] as P2;
      }),
      24,
    ),
  );
}

function arch(k: Kit) {
  const rx = BAY / 2 - 0.115,
    spring = 2.6,
    rise = 0.5,
    N = 40,
    y = (x: number) => spring + rise * Math.sqrt(Math.max(0, 1 - (x / rx) ** 2));
  const xs = Array.from({ length: N + 1 }, (_, i) => rx * Math.sin((i / N - 0.5) * Math.PI)),
    T = 0.045;
  k.skin("iron", [xs.map(x => new V(x, y(x), T)), xs.map(x => new V(x, SOFFIT, T))]);
  k.skin("iron", [xs.map(x => new V(-x, y(x), -T)), xs.map(x => new V(-x, SOFFIT, -T))]);
  k.skin("iron", [xs.map(x => new V(x, y(x), -T)), xs.map(x => new V(x, y(x), T))]);
  const along = (o: number, z: number) =>
    xs
      .map(x => {
        const nx = x / rx ** 2,
          ny = (y(x) - spring) / rise ** 2,
          l = Math.hypot(nx, ny) || 1;
        return new V(x + (nx / l) * o, y(x) + (ny / l) * o, z);
      })
      .filter(p => p.y < SOFFIT - 0.005);
  for (const s of [1, -1]) {
    k.tube("iron", along(0.012, s * T), 0.016, 8);
    k.tube("gold", along(0.042, s * T), 0.0065, 6);
    k.tube("iron", along(0.066, s * T), 0.009, 6);
    // Foliage that grows from the column and dwindles towards the keystone.
    k.with([0, 0, s * T, s > 0 ? 0 : Math.PI], () => {
      for (const h of [-1, 1]) {
        k.rinceau(
          "gold",
          (
            [
              [1.435, 3.12, 0.13],
              [1.095, 3.176, 0.087],
              [0.83, 3.2, 0.062],
              [0.625, 3.215, 0.046],
              [0.465, 3.224, 0.035],
              [0.335, 3.23, 0.027],
            ] as const
          ).map(([x, y, R], i) => ({ x: h * x, y, R, hand: (i % 2 ? -1 : 1) * h })),
          0.0088,
        );
        k.leaf("gold", t => [h * (1.545 + 0.045 * t), 3.035 - 0.15 * t], 0.045, 3);
        k.leaf("gold", t => [h * (0.265 - 0.1 * t), 3.232 + 0.006 * Math.sin(t * 3)], 0.03, 3);
      }
    });
    // The keystone.
    k.with([0, 0, 0, s > 0 ? 0 : Math.PI], () => {
      k.box("iron", -0.075, 0.075, spring + rise - 0.035, SOFFIT, T, T + 0.05, 0.008, 1, "b");
      k.with([0, spring + rise - 0.015, T + 0.05], () => k.palmette("gold", 0.165, 7, 0.62));
    });
  }
}

function column(k: Kit) {
  // The pedestal, panelled, with a gilt flower.
  k.box("iron", -PW - 0.03, PW + 0.03, 0, 0.09, -PW - 0.03, PW + 0.03, 0.006, 0, "u");
  k.box("iron", -PW, PW, 0.09, PED - 0.1, -PW, PW, 0.004, 1, "tu");
  k.box("gold", -PW - 0.008, PW + 0.008, 0.09, 0.105, -PW - 0.008, PW + 0.008, 0.003, 0, "tu");
  k.box("gold", -PW - 0.01, PW + 0.01, PED - 0.125, PED - 0.1, -PW - 0.01, PW + 0.01, 0.004, 0, "tu");
  k.box("iron", -PW - 0.032, PW + 0.032, PED - 0.1, PED - 0.035, -PW - 0.032, PW + 0.032, 0.01, 0);
  k.box("iron", -PW - 0.02, PW + 0.02, PED - 0.035, PED, -PW - 0.02, PW + 0.02, 0.006, 0);
  for (let q = 0; q < 4; q++)
    k.with([0, 0, 0, (q * Math.PI) / 2], () => {
      const X = PW - 0.045,
        y0 = 0.16,
        y1 = PED - 0.18,
        z = PW;
      for (const [m, a, w, h] of [
        ["iron", 0, 0.018, 0.014],
        ["gold", 0.024, 0.006, 0.007],
      ] as const) {
        k.box(m, -X + a, X - a, y0 + a, y0 + a + w, z, z + h, 0.002, 0, "b");
        k.box(m, -X + a, X - a, y1 - a - w, y1 - a, z, z + h, 0.002, 0, "b");
        k.box(m, -X + a, -X + a + w, y0 + a + w, y1 - a - w, z, z + h, 0.002, 1, "btu");
        k.box(m, X - a - w, X - a, y0 + a + w, y1 - a - w, z, z + h, 0.002, 1, "btu");
      }
      k.with([0, (y0 + y1) / 2, z], () => {
        k.rosette("gold", 0.062, 8, 0.3);
        for (const s of [-1, 1]) {
          k.with([0, s * 0.082, 0, 0, 1, 0, s > 0 ? 0 : Math.PI], () => k.palmette("gold", 0.15, 7, 0.85));
        }
      });
    });
  // Base, fluted shaft, and a capital of acanthus.
  const r = 0.108,
    y0 = PED,
    cap = SOFFIT - 0.36,
    torus = (R: number, h: number, y: number, m = 8): P2[] =>
      Array.from({ length: m + 1 }, (_, i) => {
        const a = -Math.PI / 2 + (i / m) * Math.PI;
        return [R - h / 2 + (Math.cos(a) * h) / 2, y + h / 2 + (Math.sin(a) * h) / 2] as P2;
      });
  k.lathe("iron", torus(0.168, 0.05, y0), 40);
  k.lathe("gold", torus(0.147, 0.012, y0 + 0.05, 4), 40);
  k.lathe(
    "iron",
    [
      [0.142, y0 + 0.062],
      [0.13, y0 + 0.074],
      [0.127, y0 + 0.086],
    ],
    40,
  );
  k.lathe("iron", torus(0.145, 0.034, y0 + 0.086), 40);
  k.lathe("gold", torus(0.123, 0.01, y0 + 0.12, 4), 40);
  const H = cap - y0 - 0.13,
    shaft = Array.from({ length: 22 }, (_, i) => {
      const t = i / 21;
      return [r * (1 - 0.13 * t ** 1.8), y0 + 0.13 + H * t] as P2;
    });
  k.lathe("iron", shaft, 80, (a, y) => {
    const t = (y - y0 - 0.13) / H,
      e = Math.min(1, Math.min(t, 1 - t) * 22);
    return 0.01 * Math.pow(Math.max(0, Math.cos(a * 16)), 0.6) * e;
  });
  // A collar of leaves round the foot of the shaft, as cast iron has it.
  for (let i = 0; i < 10; i++)
    k.with([0, 0, 0, (i / 10) * Math.PI * 2], () =>
      k.with([0, y0 + 0.13, r - 0.001, 0, 1, 0.05], () => k.leaf("gold", t => [0, 0.17 * t], 0.06, 4, 0.4)),
    );
  k.lathe("gold", torus(0.106, 0.016, cap - 0.01, 6), 40);
  k.lathe(
    "iron",
    [
      [0.09, cap],
      [0.088, cap + 0.1],
      [0.098, cap + 0.2],
      [0.128, cap + 0.27],
      [0.15, cap + 0.292],
    ],
    32,
  );
  for (let i = 0; i < 8; i++) {
    k.with([0, 0, 0, (i / 8) * Math.PI * 2], () =>
      k.with([0, cap + 0.004, 0.094], () => k.acanthus("gold", 0.08, 0.165, 0.55, 4, 14, 8)),
    );
    k.with([0, 0, 0, ((i + 0.5) / 8) * Math.PI * 2], () =>
      k.with([0, cap + 0.02, 0.092], () => k.acanthus("gold", 0.072, 0.265, 0.5, 5, 16, 8)),
    );
  }
  for (let q = 0; q < 4; q++)
    k.with([0, 0, 0, Math.PI / 4 + (q * Math.PI) / 2], () => {
      for (const s of [-1, 1])
        k.with([s * 0.022, cap + 0.255, 0.165, s * 1.15], () =>
          k.volute("gold", 0.036, 1.6, 0.0065, Math.PI / 2, s, 30, 6),
        );
    });
  k.box("iron", -0.172, 0.172, cap + 0.3, cap + 0.33, -0.172, 0.172, 0.006, 0);
  k.box("gold", -0.165, 0.165, cap + 0.292, cap + 0.302, -0.165, 0.165, 0.002, 0);
  k.box("iron", -0.185, 0.185, cap + 0.33, SOFFIT, -0.185, 0.185, 0.006, 0, "t");
  for (let q = 0; q < 4; q++)
    k.with([0, cap + 0.315, 0, (q * Math.PI) / 2], () =>
      k.with([0, 0, 0.173], () => k.rosette("gold", 0.03, 6, 0.4, 6)),
    );
}

function railing(k: Kit) {
  const X = BAY / 2 - PW,
    n = 8,
    u = (2 * X) / n;
  k.box("iron", -X, X, 0.055, 0.095, -0.022, 0.022, 0.005, 0, "lr");
  k.box("iron", -X, X, 0.86, 0.892, -0.022, 0.022, 0.005, 0, "lr");
  k.box("iron", -X, X, 0.755, 0.772, -0.012, 0.012, 0.003, 0, "lr");
  k.box("gold", -X, X, 0.095, 0.103, -0.016, 0.016, 0.002, 0, "lru");
  k.mould(
    "walnut",
    [
      [-0.045, 0.892],
      [0.045, 0.892],
      [0.052, 0.905],
      [0.058, 0.925],
      [0.054, 0.945],
      [0.04, 0.958],
      [0.016, 0.966],
      [-0.016, 0.966],
      [-0.04, 0.958],
      [-0.054, 0.945],
      [-0.058, 0.925],
      [-0.052, 0.905],
      [-0.045, 0.892],
    ],
    -X,
    X,
  );
  for (let i = 0; i <= n; i++)
    k.tube("iron", [new V(-X + i * u, 0.09, 0), new V(-X + i * u, 0.48, 0), new V(-X + i * u, 0.86, 0)], 0.0105, 8);
  for (let i = 0; i < n; i++)
    k.with([-X + (i + 0.5) * u, 0.43, 0], () => {
      k.ring("iron", u / 2 - 0.013, 0.0095, 36, 6);
      k.ring("iron", 0.062, 0.006, 24, 6);
      for (let q = 0; q < 4; q++)
        k.with([0, 0, 0, 0, 1, 0, (q * Math.PI) / 2 + Math.PI / 4], () => {
          k.with([0, 0.118, 0], () => k.ring("iron", 0.05, 0.006, 22, 6));
        });
      for (let q = 0; q < 4; q++)
        k.with([0, 0, 0, 0, 1, 0, (q * Math.PI) / 2], () => {
          for (const f of [0, Math.PI])
            k.with([0, 0, 0, f], () => k.leaf("gold", t => [0, 0.04 + 0.13 * t], 0.046, 3, 0.4));
        });
      for (const s of [0, Math.PI])
        k.with([0, 0, 0, s], () => k.with([0, 0, 0.004], () => k.rosette("gold", 0.05, 8, 0.35, 6)));
      for (const a of [-1, 1])
        for (const b of [-1, 1])
          k.with([a * (u / 2 - 0.052), b * 0.262 + (b > 0 ? 0.01 : 0), 0], () =>
            k.volute("iron", 0.04, 1.4, 0.0065, a > 0 ? 0 : Math.PI, a * b, 26, 6),
          );
      // The little arcade under the rail.
      for (const a of [-1, 0, 1]) k.with([a * u * 0.31, 0.384, 0], () => k.ring("iron", 0.038, 0.0055, 20, 6));
    });
}

function bookcase(k: Kit) {
  const X = CASE_W / 2,
    B = BAY / 2,
    m = "walnut",
    top = CASE_H;
  k.face("dark", [
    [-B, 0, -DEPTH],
    [B, 0, -DEPTH],
    [B, TIER - 0.3, -DEPTH],
    [-B, TIER - 0.3, -DEPTH],
  ]);
  let y = BASE;
  for (let r = 0; r <= ROWS.length; r++) {
    k.box(m, -X, X, y, y + BOARD, -DEPTH, -0.001, 0.003, 0, "lrb");
    k.tube(
      m,
      [new V(-X, y + BOARD * 0.5, -0.001), new V(0, y + BOARD * 0.5, -0.001), new V(X, y + BOARD * 0.5, -0.001)],
      0.0075,
      6,
    );
    y += BOARD + (ROWS[r] ?? 0);
  }
  for (const s of [-1, 1]) {
    const a = s < 0 ? -B : X,
      b = s < 0 ? -X : B,
      mid = s * B;
    k.box(m, a, b, BASE, top, -DEPTH, 0.03, 0.003, 1, "tub" + (s < 0 ? "l" : "r"));
    void mid;
    for (const x of [0.035, 0.085, 0.135])
      k.tube(
        m,
        [0, 0.33, 0.66, 1].map(t => new V(s * (X + x), BASE + 0.16 + (top - BASE - 0.42) * t, 0.03)),
        0.013,
        8,
      );
    k.box(m, a, b, BASE, BASE + 0.13, 0.03, 0.046, 0.004, 0, "b" + (s < 0 ? "l" : "r"));
    k.box("gold", a, b, BASE + 0.13, BASE + 0.138, 0.03, 0.043, 0.002, 0, "b");
    k.box("gold", a, b, top - 0.235, top - 0.225, 0.03, 0.043, 0.002, 0, "b");
    k.with([s * (X + 0.085), top - 0.205, 0.031], () => k.palmette("gold", 0.165, 7, 0.75));
  }
  // The cupboard below: a plinth, a ledge, three doors with raised panels.
  k.box(m, -B, B, 0, 0.085, -DEPTH, 0.085, 0.004, 0, "lrbu");
  k.box(m, -B, B, 0.085, BASE - 0.03, -DEPTH, 0.065, 0.002, 0, "lrbu");
  k.mould(
    m,
    [
      [0.065, BASE - 0.055],
      [0.075, BASE - 0.05],
      [0.085, BASE - 0.035],
      [0.098, BASE - 0.03],
      [0.098, BASE - 0.008],
      [0.09, BASE],
      [-0.02, BASE],
    ],
    -B,
    B,
  );
  for (const i of [-1, 0, 1]) {
    const w = 0.52,
      x = i * 1.15;
    for (const [o, d, mm] of [
      [0, 0.012, m],
      [0.045, 0.02, m],
    ] as const)
      k.box(mm, x - w + o, x + w - o, 0.115 + o, BASE - 0.075 - o, 0.065, 0.065 + d, o ? 0.012 : 0.003, 0, "b");
    k.with([x + w - 0.022, 0.25, 0.077], () => {
      k.dome("brass", 0.011, 0.012, 12);
    });
  }
  // Frieze, cornice and a plate for the subject.
  k.mould(
    i => (i === 1 || i === 6 ? "gold" : m),
    [
      [0.03, top - 0.01],
      [0.052, top + 0.004],
      [0.052, top + 0.014],
      [0.036, top + 0.022],
      [0.036, top + 0.185],
      [0.052, top + 0.2],
      [0.066, top + 0.212],
      [0.066, top + 0.222],
      [0.1, top + 0.245],
      [0.135, top + 0.27],
      [0.145, top + 0.275],
      [0.145, top + 0.3],
      [0.05, top + 0.31],
      [-DEPTH, top + 0.31],
    ],
    -B,
    B,
  );
  for (let i = 0; i < 46; i++) {
    const x = -B + (i + 0.5) * (BAY / 46);
    k.box(m, x - 0.022, x + 0.022, top + 0.225, top + 0.25, 0.066, 0.094, 0.002, 0, "bt");
  }
  k.box("brass", -0.6, 0.6, top + 0.034, top + 0.172, 0.036, 0.047, 0.004, 0, "b");
  for (const s of [-1, 1])
    k.with([0, top + 0.103, 0.036], () =>
      k.rinceau(
        "gold",
        [0.735, 0.895, 1.045, 1.185, 1.31, 1.42, 1.515].map((x, i) => ({
          x: s * x,
          y: 0,
          R: 0.058 - i * 0.0055,
          hand: (i % 2 ? -1 : 1) * s,
        })),
        0.0046,
      ),
    );
  // The rail for the ladders.
  k.tube("brass", [new V(-B, top - 0.06, 0.085), new V(0, top - 0.06, 0.085), new V(B, top - 0.06, 0.085)], 0.013, 10);
  for (const x of [-B + 0.085, B - 0.085])
    k.tube("brass", [new V(x, top - 0.06, 0.03), new V(x, top - 0.06, 0.085)], 0.01, 8);
}

function ladder(k: Kit) {
  const H = CASE_H + 0.02,
    foot = 0.62,
    a = Math.atan2(foot, H),
    len = Math.hypot(H, foot);
  k.with([0, 0, 0.1 + foot, 0, 1, -a], () => {
    for (const s of [-1, 1]) {
      k.box("walnut", s * 0.21 - 0.014, s * 0.21 + 0.014, 0.05, len, -0.035, 0.035, 0.006, 1);
      k.with([s * 0.21, 0.045, 0, Math.PI / 2], () =>
        k.lathe(
          "brass",
          [
            [0.02, -0.045],
            [0.024, 0.03],
          ],
          12,
        ),
      );
    }
    for (let i = 0; i < 11; i++)
      k.box("walnut", -0.2, 0.2, 0.27 + i * 0.27, 0.292 + i * 0.27, -0.042, 0.042, 0.005, 0, "lr");
    for (const s of [-1, 1])
      k.tube(
        "brass",
        [
          new V(s * 0.21, len - 0.02, 0),
          new V(s * 0.21, len + 0.03, -0.01),
          new V(s * 0.21, len + 0.045, -0.05),
          new V(s * 0.21, len + 0.01, -0.075),
        ],
        0.009,
        8,
      );
  });
}

/** Round the corner in 24 steps from one gallery to the next. */
function stairs(k: Kit) {
  const n = 22,
    R = 0.78;
  k.lathe(
    "iron",
    [
      [0.055, 0],
      [0.055, TIER],
    ],
    20,
  );
  k.lathe(
    "gold",
    [
      [0.055, 0.98],
      [0.07, 1.0],
      [0.055, 1.02],
    ],
    20,
  );
  const rail: THREE.Vector3[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2,
      y = ((i + 1) / n) * TIER;
    k.with([0, y, 0, -a], () => {
      k.box("iron", 0.05, R, -0.03, 0, -0.13, 0.13, 0.004, 0);
      k.box("walnut", 0.06, R, 0, 0.022, -0.14, 0.14, 0.004, 0);
      k.tube("iron", [new V(R - 0.03, 0, 0), new V(R - 0.03, 0.5, 0), new V(R - 0.03, 0.95, 0)], 0.009, 6);
      k.with([R - 0.03, 0.5, 0], () =>
        k.lathe(
          "gold",
          [
            [0.009, -0.03],
            [0.022, 0],
            [0.009, 0.03],
          ],
          10,
        ),
      );
    });
  }
  for (let i = 0; i <= 90; i++) {
    const a = (i / 90) * Math.PI * 2;
    rail.push(new V(Math.cos(a) * (R - 0.03), TIER / n + (i / 90) * TIER + 0.95, Math.sin(a) * (R - 0.03)));
  }
  k.tube("walnut", rail, 0.022, 8);
}

export const COVE = 1.7; // how far the cove comes in
const RISE = SKY - TOP - 0.35;
export const PITCH = 1.15; // of the glass roof's ridge over its sides
const coveAt = (s: number): P2 => [COVE * (1 - Math.cos((s * Math.PI) / 2)), 0.35 + RISE * Math.sin((s * Math.PI) / 2)];

function roof(k: Kit) {
  for (const s of sides) {
    const half = (s % 2 ? W : L) / 2,
      m = place(s, 0, 0, 0);
    m.setPosition(s === 0 ? -W / 2 : s === 2 ? W / 2 : 0, TOP, s === 1 ? -L / 2 : s === 3 ? L / 2 : 0);
    k.push(m);
    k.mould(
      "iron",
      [
        [0.02, 0],
        [0.02, 0.33],
        [0, 0.35],
      ],
      -half,
      half,
    );
    const N = 18,
      rows = Array.from({ length: N + 1 }, (_, i) => {
        const [z, y] = coveAt(i / N);
        return Array.from({ length: 41 }, (_, c) => new V((c / 40 - 0.5) * 2 * (half - z), y, z));
      });
    k.skin("cove", rows, false, (r, c) => [rows[r]![c]!.x, (r / N) * 3.2]);
    const n = baysOf(s) * 2;
    for (let b = 0; b <= n; b++) {
      const x0 = (b / n - 0.5) * 2 * half;
      const pts = Array.from({ length: 15 }, (_, i) => {
        const [z, y] = coveAt(i / 14),
          lim = half - z;
        return new V(Math.max(-lim, Math.min(lim, x0)), y - 0.01, z);
      }).filter((p, i, l) => i === 0 || Math.abs(p.x) < half - p.z + 1e-6 || l.length < 3);
      k.tube("iron", pts, 0.045, 8, 1);
      k.tube(
        "gold",
        pts.map(p => p.clone().add(new V(0, -0.028, 0.03))),
        0.012,
        6,
      );
    }
    for (const t of [0.27, 0.52, 0.76]) {
      const [z, y] = coveAt(t);
      k.tube(
        "iron",
        [-1, 0, 1].map(q => new V(q * (half - z), y - 0.008, z)),
        0.03,
        8,
      );
      k.tube(
        "gold",
        [-1, 0, 1].map(q => new V(q * (half - z), y - 0.03, z + 0.022)),
        0.009,
        6,
      );
    }
    // A flower in every coffer.
    for (let b = 0; b < n; b++)
      for (const [t, r] of [
        [0.13, 0.17],
        [0.39, 0.17],
        [0.64, 0.16],
        [0.88, 0.14],
      ] as const) {
        const [z, y] = coveAt(t),
          x = ((b + 0.5) / n - 0.5) * 2 * half;
        if (Math.abs(x) > half - z - 0.45) continue;
        const a = (t * Math.PI) / 2;
        k.with(
          [x, y - 0.012, z + 0.006, 0, 1, Math.atan2(RISE * Math.cos(a), COVE * Math.sin(a)) - Math.PI / 2 + Math.PI],
          () => k.with([0, 0, 0, Math.PI], () => k.rosette("gold", r, 10, 0.22, 7)),
        );
      }
    k.mould(
      i => (i % 2 ? "gold" : "iron"),
      [
        [COVE - 0.02, SKY - TOP - 0.02],
        [COVE + 0.1, SKY - TOP - 0.05],
        [COVE + 0.115, SKY - TOP - 0.03],
        [COVE + 0.16, SKY - TOP - 0.02],
        [COVE + 0.165, SKY - TOP + 0.1],
        [COVE + 0.0, SKY - TOP + 0.12],
      ],
      -(half - COVE),
      half - COVE,
    );
    k.pop();
  }
  // The glass roof: rafters from both sides to a ridge, with purlins and thin bars.
  const hx = W / 2 - COVE,
    hz = L / 2 - COVE,
    y = (x: number) => SKY + 0.05 + PITCH * (1 - Math.abs(x) / hx),
    nz = 12,
    big = (2 * hz) / nz,
    slope = Math.atan2(PITCH, hx),
    len = Math.hypot(PITCH, hx);
  k.box("frame", -0.06, 0.06, y(0) - 0.2, y(0) + 0.05, -hz, hz, 0.01, 2);
  for (const s of [-1, 1])
    k.with([s * hx, y(hx), 0, 0, 1, 0, s > 0 ? Math.PI - slope : slope], () => {
      const f = s > 0 ? -1 : 1,
        box = (m: string, x0: number, x1: number, h0: number, h1: number, z0: number, z1: number) =>
          k.box(
            m,
            x0,
            x1,
            Math.min(h0 * f, h1 * f),
            Math.max(h0 * f, h1 * f),
            z0,
            z1,
            0.004,
            x1 - x0 > z1 - z0 ? 0 : 2,
          );
      for (let i = 0; i <= nz; i++) box("frame", 0, len, -0.16, 0.04, -hz + i * big - 0.035, -hz + i * big + 0.035);
      for (let i = 0; i < nz; i++)
        for (let j = 1; j < 4; j++)
          box("frame", 0, len, -0.02, 0.025, -hz + (i + j / 4) * big - 0.009, -hz + (i + j / 4) * big + 0.009);
      for (let i = 1; i < 5; i++) box("frame", (i / 5) * len - 0.022, (i / 5) * len + 0.022, -0.09, 0.03, -hz, hz);
    });
  for (const s of [-1, 1])
    k.face(
      "iron",
      s > 0
        ? [
            [hx, SKY, hz],
            [-hx, SKY, hz],
            [0, y(0), hz],
          ]
        : [
            [-hx, SKY, -hz],
            [hx, SKY, -hz],
            [0, y(0), -hz],
          ],
    );
}

function shell(k: Kit) {
  const X = W / 2 + GALLERY + DEPTH + 0.02,
    Z = L / 2 + GALLERY + DEPTH + 0.02,
    Y = TOP + 0.02;
  k.face("wall", [
    [-X, 0, -Z],
    [X, 0, -Z],
    [X, Y, -Z],
    [-X, Y, -Z],
  ]);
  k.face("wall", [
    [X, 0, Z],
    [-X, 0, Z],
    [-X, Y, Z],
    [X, Y, Z],
  ]);
  k.face("wall", [
    [-X, 0, Z],
    [-X, 0, -Z],
    [-X, Y, -Z],
    [-X, Y, Z],
  ]);
  k.face("wall", [
    [X, 0, -Z],
    [X, 0, Z],
    [X, Y, Z],
    [X, Y, -Z],
  ]);
  k.face("floor", [
    [-X, 0, Z],
    [X, 0, Z],
    [X, 0, -Z],
    [-X, 0, -Z],
  ]);
  // The galleries' floors over the corners, round the wells of the stairs; and all that is above the top floor.
  for (const sx of [-1, 1])
    for (const sz of [-1, 1])
      for (let t = 1; t <= TIERS; t++) {
        const y = t * TIER,
          x0 = W / 2,
          x1 = X,
          z0 = L / 2,
          z1 = Z,
          bx = (a: number, b: number, c: number, d: number) =>
            k.box(
              "iron",
              Math.min(sx * a, sx * b),
              Math.max(sx * a, sx * b),
              y - 0.3,
              y,
              Math.min(sz * c, sz * d),
              Math.max(sz * c, sz * d),
              0,
              0,
            );
        if (t === TIERS) bx(x0, x1, z0, z1);
        else {
          bx(x0, x0 + 0.3, z0, z1);
          bx(x0 + 0.3, x1, z0, z0 + 0.3);
        }
      }
}

export interface Lamp {
  at: THREE.Vector3;
  tier: number;
}

export function hall(scene: THREE.Scene, M: Record<string, THREE.Material>, cases: Case[]) {
  const many: Many[] = [],
    made = (name: string, f: (k: Kit) => void, places?: THREE.Matrix4[]) => {
      if (places && places.length > 40) {
        many.push(new Many(scene, M, name, f, places));
        return;
      }
      const k = new Kit();
      f(k);
      k.build(scene, M, places, name);
    };
  const lift = (list: THREE.Matrix4[]) =>
    list.map(m => m.clone().multiply(new THREE.Matrix4().makeTranslation(0, TIER, 0)));
  made("entablature", entablature, lift(bays(all)));
  made("soffit", soffit, lift(bays(all)));
  made("globe", globe, lift(bays(all)));
  made("arch", arch, bays(all));
  made("railing", railing, bays(all.slice(1)));
  const posts = all.flatMap(t =>
    sides.flatMap(s =>
      Array.from({ length: baysOf(s) }, (_, b) =>
        place(s, b, t, 0).multiply(new THREE.Matrix4().makeTranslation(-BAY / 2, 0, 0)),
      ),
    ),
  );
  made("column", column, posts);
  made(
    "bookcase",
    bookcase,
    cases.map(c => c.frame),
  );
  // They stand to one side of a case, out of the way of whoever looks at its books.
  made(
    "ladder",
    ladder,
    cases
      .filter((c, i) => hash(i * 7 + 2) < 0.13)
      .map((c, i) =>
        c.frame
          .clone()
          .multiply(
            new THREE.Matrix4().makeTranslation((hash(i + 40) < 0.5 ? -1 : 1) * (0.95 + 0.3 * hash(i + 90)), 0, 0),
          ),
      ),
  );
  const off = GALLERY + DEPTH - 0.88;
  made(
    "stairs",
    stairs,
    all
      .slice(0, TIERS - 1)
      .flatMap(t =>
        [-1, 1].flatMap(x =>
          [-1, 1].map(z =>
            new THREE.Matrix4()
              .makeRotationY(Math.atan2(-x, -z))
              .setPosition(x * (W / 2 + off), t * TIER, z * (L / 2 + off)),
          ),
        ),
      ),
  );
  made("roof", roof);
  made("shell", shell);
  const lamps: Lamp[] = lift(bays(all)).map((m, i) => ({
    at: LAMP_AT.clone().applyMatrix4(m),
    tier: Math.floor(i / (2 * (ACROSS + ALONG))),
  }));
  return { lamps, many };
}
