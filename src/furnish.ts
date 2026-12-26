// What stands in the hall for its readers: tables with lamps, chairs, open books, busts, and the names of the subjects.
import * as THREE from "three/webgpu";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { shrink } from "./lean.ts";
import { CASE_H, GALLERY, DEPTH, L, TIER, TIERS, W, type Case } from "./plan.ts";
import { Kit, Many, type P2 } from "./kit.ts";
import { hash } from "./rng.ts";

const V = THREE.Vector3,
  at = (x: number, y: number, z: number, ry = 0, s = 1) =>
    new THREE.Matrix4().compose(
      new V(x, y, z),
      new THREE.Quaternion().setFromAxisAngle(new V(0, 1, 0), ry),
      new V(s, s, s),
    );
const LONG = 3.3,
  DEEP = 1.3,
  HIGH = 0.765;

function table(k: Kit) {
  const X = LONG / 2,
    Z = DEEP / 2,
    y = HIGH;
  k.mould(
    "walnut",
    [
      [-Z, y - 0.042],
      [Z, y - 0.042],
      [Z + 0.006, y - 0.036],
      [Z + 0.016, y - 0.03],
      [Z + 0.02, y - 0.018],
      [Z + 0.014, y - 0.006],
      [Z + 0.004, y],
      [Z - 0.1, y],
    ],
    -X,
    X,
    false,
  );
  k.push(new THREE.Matrix4().makeRotationY(Math.PI));
  k.mould(
    "walnut",
    [
      [0, y - 0.042],
      [Z, y - 0.042],
      [Z + 0.006, y - 0.036],
      [Z + 0.016, y - 0.03],
      [Z + 0.02, y - 0.018],
      [Z + 0.014, y - 0.006],
      [Z + 0.004, y],
      [Z - 0.1, y],
    ],
    -X,
    X,
  );
  k.pop();
  for (const s of [-1, 1])
    k.box("walnut", s > 0 ? X - 0.001 : -X - 0.014, s > 0 ? X + 0.014 : -X + 0.001, y - 0.042, y, -Z, Z, 0.006, 2);
  for (const s of [-1, 1])
    k.box("walnut", s > 0 ? X - 0.1 : -X, s > 0 ? X : -X + 0.1, y - 0.01, y, -Z + 0.1, Z - 0.1, 0, 2, "ulrfb");
  k.face("desk", [
    [-X + 0.1, y - 0.0015, Z - 0.1],
    [X - 0.1, y - 0.0015, Z - 0.1],
    [X - 0.1, y - 0.0015, -Z + 0.1],
    [-X + 0.1, y - 0.0015, -Z + 0.1],
  ]);
  for (const [a, w] of [
    [0.113, 0.005],
    [0.124, 0.0016],
  ] as const) {
    for (const s of [-1, 1]) {
      k.box("gold", -X + a, X - a, y - 0.003, y - 0.001, s * (Z - a) - w / 2, s * (Z - a) + w / 2, 0, 0, "ulr");
      k.box("gold", s * (X - a) - w / 2, s * (X - a) + w / 2, y - 0.003, y - 0.001, -Z + a, Z - a, 0, 2, "ufb");
    }
  }
  for (const s of [-1, 1]) {
    k.box(
      "walnut",
      -X + 0.12,
      X - 0.12,
      y - 0.15,
      y - 0.04,
      s * (Z - 0.13) - 0.013,
      s * (Z - 0.13) + 0.013,
      0.003,
      0,
      "tlr",
    );
    k.box(
      "walnut",
      s * (X - 0.13) - 0.013,
      s * (X - 0.13) + 0.013,
      y - 0.15,
      y - 0.04,
      -Z + 0.12,
      Z - 0.12,
      0.003,
      2,
      "tfb",
    );
  }
  // Drawers for the readers.
  for (const s of [-1, 1])
    for (const i of [-1, 0, 1])
      k.with([i * 0.98, y - 0.095, s * (Z - 0.117), s > 0 ? 0 : Math.PI], () => {
        k.box("walnut", -0.3, 0.3, -0.04, 0.04, 0, 0.007, 0.004, 0, "b");
        k.with([0, 0, 0.007], () => k.dome("brass", 0.011, 0.014, 14));
      });
  const leg: P2[] = [
    [0.026, 0.0],
    [0.034, 0.012],
    [0.034, 0.03],
    [0.022, 0.052],
    [0.024, 0.075],
    [0.046, 0.13],
    [0.05, 0.17],
    [0.04, 0.22],
    [0.031, 0.27],
    [0.031, 0.285],
    [0.042, 0.295],
    [0.042, 0.312],
    [0.03, 0.325],
    [0.034, 0.44],
    [0.044, 0.52],
    [0.03, 0.555],
    [0.03, 0.565],
    [0.043, 0.575],
    [0.043, 0.6],
  ];
  for (const x of [-X + 0.13, 0, X - 0.13])
    for (const s of [-1, 1]) {
      const z = s * (Z - 0.13);
      k.with([x, 0, z], () => {
        k.lathe("walnut", leg, 24);
        k.lathe(
          "brass",
          [
            [0.02, 0],
            [0.036, 0.004],
            [0.036, 0.022],
          ],
          20,
        );
        k.box("walnut", -0.048, 0.048, 0.6, y - 0.04, -0.048, 0.048, 0.004, 1, "t");
      });
    }
  for (const s of [-1, 1])
    k.box("walnut", -X + 0.16, X - 0.16, 0.15, 0.19, s * 0.0 - 0.03, s * 0.0 + 0.03, 0.006, 0, "lr");
  for (const x of [-X + 0.13, 0, X - 0.13])
    k.box("walnut", x - 0.026, x + 0.026, 0.146, 0.186, -Z + 0.15, Z - 0.15, 0.006, 2, "fb");
}
/** A brass lamp with a green shade over each side of the table. */
function lamp(k: Kit) {
  k.lathe(
    i => (i === 3 ? "gold" : "brass"),
    [
      [0.001, 0.0],
      [0.098, 0.0],
      [0.102, 0.006],
      [0.098, 0.016],
      [0.08, 0.022],
      [0.04, 0.03],
      [0.02, 0.046],
      [0.014, 0.075],
      [0.022, 0.095],
      [0.022, 0.108],
      [0.012, 0.125],
      [0.0095, 0.2],
      [0.0095, 0.34],
      [0.018, 0.352],
      [0.018, 0.366],
      [0.008, 0.38],
      [0.006, 0.4],
      [0.012, 0.412],
      [0.001, 0.426],
    ],
    28,
  );
  for (const s of [-1, 1]) {
    k.tube(
      "brass",
      Array.from({ length: 13 }, (_, i) => {
        const a = (i / 12) * Math.PI * 0.62;
        return new V(0, 0.355 + 0.055 * Math.sin(a * 1.6), s * (0.01 + 0.175 * (i / 12)));
      }),
      0.0055,
      10,
    );
    const half = 0.165,
      R = 0.088,
      N = 18,
      y = 0.33,
      z = s * 0.185,
      arc = (r: number, x: number, i: number, f = 1) => {
        const a = (i / N) * Math.PI * 1.02 - 0.03;
        return new V(x * f, y + Math.sin(a) * r * 0.8, z + Math.cos(a) * r);
      };
    // The shade: green outside, white inside, closed at its ends, rounded like a loaf.
    const xs = [-1, -0.985, -0.94, -0.85, 0, 0.85, 0.94, 0.985, 1],
      r = (t: number) => R * (0.05 + 0.95 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), 9)), 0.45));
    k.skin(
      "shade",
      xs.map(t => Array.from({ length: N + 1 }, (_, i) => arc(r(t), t * half, i))),
      false,
      undefined,
      true,
    );
    k.skin(
      "glow",
      xs.map(t => Array.from({ length: N + 1 }, (_, i) => arc(r(t) * 0.955, t * half, i, 0.985))),
    );
    k.tube(
      "brass",
      [0, 1]
        .flatMap(e =>
          Array.from(
            { length: 2 },
            (_, i) => new V((e ? 1 - i * 2 : -1 + i * 2) * half * 0.9, y - 0.001, z + (e ? -1 : 1) * R * 0.985),
          ),
        )
        .concat([new V(-half * 0.9, y - 0.001, z + R * 0.985)]),
      0.0032,
      6,
    );
    k.with([0, y + 0.055, z], () =>
      k.lathe(
        "bulb",
        Array.from({ length: 9 }, (_, i) => {
          const a = -Math.PI / 2 + (i / 8) * Math.PI;
          return [Math.max(1e-4, Math.cos(a) * 0.019), Math.sin(a) * 0.026 - 0.02] as P2;
        }),
        14,
      ),
    );
    k.tube("brass", [new V(0.055, 0.328, z), new V(0.055, 0.29, z), new V(0.055, 0.252, z)], 0.0012, 5);
    k.with([0.055, 0.246, z], () =>
      k.lathe(
        "brass",
        [
          [0.001, -0.007],
          [0.005, -0.004],
          [0.005, 0.003],
          [0.001, 0.007],
        ],
        10,
      ),
    );
  }
}
/** Lies open at about its middle. The pages' picture runs over both. */
function open(k: Kit) {
  const w = 0.165,
    h = 0.245,
    N = 14,
    lift = (t: number, s: number) =>
      0.004 +
      0.021 *
        Math.pow(Math.sin(Math.min(1, t * 1.06 + 0.1) * Math.PI * 0.93), 0.8) *
        (s > 0 ? 1 : 0.82) *
        (1 - 0.35 * t);
  for (const s of [-1, 1]) {
    const row = (z: number) =>
      Array.from({ length: N + 1 }, (_, i) => {
        const t = s > 0 ? i / N : 1 - i / N;
        return new V(s * t * w, lift(t, s), z);
      });
    k.skin("page", [row(h / 2), row(-h / 2)], false, (r, c) => [s > 0 ? 0.5 + (c / N) * 0.5 : (c / N) * 0.5, r]);
    const low = (z: number) => row(z).map(p => new V(p.x, 0.003, p.z));
    k.skin("leaves", [low(h / 2), row(h / 2)]);
    k.skin("leaves", [row(-h / 2), low(-h / 2)]);
    const e = s > 0 ? row(h / 2)[N]! : row(h / 2)[0]!,
      f = s > 0 ? row(-h / 2)[N]! : row(-h / 2)[0]!;
    k.face(
      "leaves",
      s > 0
        ? [
            [e.x, 0.003, e.z],
            [f.x, 0.003, f.z],
            [f.x, f.y, f.z],
            [e.x, e.y, e.z],
          ]
        : [
            [f.x, 0.003, f.z],
            [e.x, 0.003, e.z],
            [e.x, e.y, e.z],
            [f.x, f.y, f.z],
          ],
    );
    k.box(
      "cloth",
      s > 0 ? 0.004 : -w - 0.005,
      s > 0 ? w + 0.005 : -0.004,
      0,
      0.003,
      -h / 2 - 0.004,
      h / 2 + 0.004,
      0.0008,
      2,
    );
  }
  k.box("cloth", -0.006, 0.006, 0, 0.002, -h / 2 - 0.004, h / 2 + 0.004, 0, 2);
}
function plinth(k: Kit) {
  const s = 0.21;
  k.box("stone", -s - 0.05, s + 0.05, 0, 0.09, -s - 0.05, s + 0.05, 0.005);
  k.box("stone", -s - 0.025, s + 0.025, 0.09, 0.125, -s - 0.025, s + 0.025, 0.012);
  k.box("stone", -s, s, 0.125, 1.1, -s, s, 0.004, 1);
  k.box("gold", -s - 0.004, s + 0.004, 0.125, 0.133, -s - 0.004, s + 0.004, 0.002);
  k.box("stone", -s - 0.02, s + 0.02, 1.1, 1.125, -s - 0.02, s + 0.02, 0.008);
  k.box("stone", -s - 0.045, s + 0.045, 1.125, 1.175, -s - 0.045, s + 0.045, 0.006);
  for (let q = 0; q < 4; q++)
    k.with([0, 0, 0, (q * Math.PI) / 2], () => {
      for (const [a, b, c, d] of [
        [-0.15, 0.15, 0.2, 0.206],
        [-0.15, 0.15, 1.02, 1.026],
        [-0.15, -0.144, 0.2, 1.026],
        [0.144, 0.15, 0.2, 1.026],
      ] as const)
        k.box("gold", a, b, c, d, s, s + 0.002, 0, 0, "b");
    });
}
/** On the wall of a stair well: an opal globe on a brass arm. */
function sconce(k: Kit) {
  k.lathe(
    "brass",
    [
      [0.001, -0.1],
      [0.04, -0.095],
      [0.055, -0.07],
      [0.055, 0.07],
      [0.04, 0.095],
      [0.001, 0.1],
    ],
    18,
  );
  k.tube(
    "brass",
    Array.from({ length: 14 }, (_, i) => {
      const t = i / 13;
      return new V(0, -0.02 - 0.1 * Math.sin(t * Math.PI), 0.04 + 0.22 * t);
    }),
    0.011,
    10,
  );
  k.with([0, 0.02, 0.26], () => {
    k.lathe(
      "brass",
      [
        [0.012, -0.05],
        [0.05, -0.02],
        [0.062, 0.0],
        [0.058, 0.012],
      ],
      20,
    );
  });
}
export interface Light {
  at: THREE.Vector3;
  power: number;
  reach: number;
  angle: number;
}

export async function furnish(
  scene: THREE.Scene,
  M: Record<string, THREE.Material>,
  cases: Case[],
  many: Many[],
  images: number,
): Promise<Light[]> {
  const lights: Light[] = [],
    loader = new GLTFLoader();
  const made = (name: string, f: (k: Kit) => void, places: THREE.Matrix4[]) => {
    if (name === "lamp" || name === "table") {
      many.push(new Many(scene, M, name, f, places, 8));
      return;
    }
    const k = new Kit();
    f(k);
    k.build(scene, M, places, name);
  };
  const model = async (name: string, places: THREE.Matrix4[], change?: (m: THREE.MeshStandardMaterial) => void) => {
    const { scene: g } = await loader.loadAsync(`assets/models/${name}/${name}.gltf`);
    g.updateMatrixWorld(true);
    const maps = new Set<THREE.Texture | null>();
    g.traverse(o => {
      const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
      for (const t of m ? [m.map, m.normalMap, m.roughnessMap, m.metalnessMap, m.aoMap] : []) maps.add(t);
    });
    await Promise.all([...maps].map(t => shrink(t, images)));
    g.traverse(o => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      const mat = m.material as THREE.MeshStandardMaterial;
      for (const t of [mat.map, mat.normalMap, mat.roughnessMap]) if (t) t.anisotropy = 8;
      change?.(mat);
      const i = new THREE.InstancedMesh(m.geometry, mat, places.length);
      places.forEach((p, n) => i.setMatrixAt(n, p.clone().multiply(m.matrixWorld)));
      i.computeBoundingSphere();
      i.castShadow = i.receiveShadow = true;
      i.name = name;
      scene.add(i);
    });
  };
  const tables: THREE.Matrix4[] = [],
    lamps: THREE.Matrix4[] = [],
    chairs: THREE.Matrix4[] = [],
    books: THREE.Matrix4[] = [];
  for (let r = 0; r < 6; r++)
    for (const s of [-1, 1]) {
      const m = at(s * 3.05, 0, (r - 2.5) * 3.35),
        n = r * 2 + (s > 0 ? 1 : 0);
      tables.push(m);
      const on = (x: number, y: number, z: number, a = 0, q = 1) => m.clone().multiply(at(x, y, z, a, q));
      for (const x of [-0.82, 0.82]) {
        lamps.push(on(x, HIGH, 0, 0));
      }
      lights.push({ at: new V(0, HIGH + 0.62, 0).applyMatrix4(m), power: 0.26, reach: 3.6, angle: 1.45 });
      for (const x of [-1.02, 0, 1.02])
        for (const z of [-1, 1]) {
          const q = hash(n * 31 + x * 7 + z * 3),
            out = q < 0.25 ? 0.34 : 0.12;
          chairs.push(
            on(
              x + (q - 0.5) * 0.1,
              0,
              z * (DEEP / 2 + out),
              (z > 0 ? Math.PI : 0) + (hash(n * 17 + x + z * 5) - 0.5) * (q < 0.25 ? 0.7 : 0.1),
            ),
          );
          if (hash(n * 13 + x * 5 + z * 9) < 0.4)
            books.push(
              on(
                x + (q - 0.5) * 0.2,
                HIGH,
                z * 0.36,
                (z > 0 ? 0 : Math.PI) + (q - 0.5) * 0.5,
                0.92 + 0.3 * hash(n + x * 3 + z),
              ),
            );
        }
    }
  made("table", table, tables);
  made("lamp", lamp, lamps);
  made("open book", open, books);
  const busts = [-1, 1].flatMap(x =>
    [-1, 1].map(z => at(x * (W / 2 - 1.15), 0, z * (L / 2 - 1.15), Math.atan2(-x, -z))),
  );
  made("plinth", plinth, busts);
  // Lamps in the wells of the stairs.
  const wx = W / 2 + GALLERY + DEPTH,
    wz = L / 2 + GALLERY + DEPTH,
    wells: THREE.Matrix4[] = [];
  for (let t = 0; t < TIERS; t++)
    for (const x of [-1, 1])
      for (const z of [-1, 1]) wells.push(at(x * (wx - 0.13), t * TIER + 2.75, z * (wz - 0.13), Math.atan2(-x, -z)));
  made("sconce", sconce, wells);
  made(
    "sconce globe",
    k =>
      k.with([0, 0.115, 0.26], () =>
        k.lathe(
          "opal",
          Array.from({ length: 13 }, (_, i) => {
            const a = -Math.PI * 0.4 + (i / 12) * Math.PI * 0.9;
            return [Math.max(1e-4, Math.cos(a) * 0.11), Math.sin(a) * 0.11] as P2;
          }),
          22,
        ),
      ),
    wells,
  );
  for (const m of wells) lights.push({ at: new V(0, 0.115, 0.3).applyMatrix4(m), power: 0.8, reach: 5.2, angle: 0 });
  plates(scene, M, cases);
  await Promise.all([
    model("gallinera_chair", chairs, m => {
      m.color.setRGB(3.4, 2.5, 1.9);
      m.roughness = 0.75;
    }),
    model(
      "marble_bust_01",
      busts.map(m => m.clone().multiply(at(0, 1.175 + 0.03 * 1.35, 0, 0, 1.35))),
    ),
  ]);
  return lights;
}

/** The subjects, engraved on the brass plate over each bookcase. */
export const subjects = new Map<Case, string>();
function plates(scene: THREE.Scene, M: Record<string, THREE.Material>, cases: Case[]) {
  const w = 1024,
    h = 118,
    rows = Math.ceil(cases.length / 4),
    c = document.createElement("canvas");
  c.width = w * 4;
  c.height = h * rows;
  const g = c.getContext("2d")!;
  g.fillStyle = "#fff";
  g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = "#000";
  g.textAlign = "center";
  g.textBaseline = "middle";
  cases.forEach((k, i) => {
    let s = (subjects.get(k) ?? "").replace(/:.*$/, "").toUpperCase(),
      size = 56;
    const x = (i % 4) * w + w / 2,
      y = Math.floor(i / 4) * h + h / 2;
    const roman = ["I", "II", "III", "IV", "V"][k.tier];
    do {
      size -= 2;
      g.font = `600 ${size}px Cinzel`;
    } while (g.measureText(s).width > w * 0.8 && size > 26);
    while (g.measureText(s).width > w * 0.82) s = s.replace(/\s*\S+$/, "");
    g.fillText(s, x, y + 2);
    g.font = "500 24px Cinzel";
    g.fillText(roman!, x - w * 0.455, y + 2);
    g.fillText(String(cases.filter(q => q.tier === k.tier).indexOf(k) + 1), x + w * 0.455, y + 2);
  });
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 8;
  t.colorSpace = THREE.SRGBColorSpace;
  const m = M.plate as THREE.MeshStandardNodeMaterial;
  m.map = t;
  m.needsUpdate = true;
  const p: number[] = [],
    n: number[] = [],
    u: number[] = [],
    ix: number[] = [],
    v = new V(),
    q = new V();
  cases.forEach((k, i) => {
    const x0 = (i % 4) / 4,
      y0 = 1 - (Math.floor(i / 4) + 1) / rows,
      b = p.length / 3;
    q.set(0, 0, 1).transformDirection(k.frame);
    for (const [x, y] of [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ] as const) {
      v.set((x - 0.5) * 1.19, CASE_H + 0.0375 + y * 0.131, 0.0475).applyMatrix4(k.frame);
      p.push(v.x, v.y, v.z);
      n.push(q.x, q.y, q.z);
      u.push(x0 + x / 4, y0 + y / rows);
    }
    ix.push(b, b + 1, b + 2, b, b + 2, b + 3);
  });
  const o = new THREE.BufferGeometry();
  o.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  o.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3));
  o.setAttribute("uv", new THREE.Float32BufferAttribute(u, 2));
  o.setIndex(ix);
  const mesh = new THREE.Mesh(o, m);
  mesh.name = "plates";
  mesh.receiveShadow = true;
  scene.add(mesh);
}
