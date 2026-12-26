import * as THREE from "three/webgpu";
import {
  Fn,
  abs,
  clamp,
  color,
  float,
  floor,
  fract,
  max,
  min,
  mix,
  positionWorld,
  select,
  smoothstep,
  step,
  texture,
  uniform,
  uv,
  vec2,
  vec3,
} from "three/tsl";
import { shrink } from "./lean.ts";
import { L, TIER, W } from "./plan.ts";

const load = async (name: string, srgb: boolean, most: number) => {
  const t = await new THREE.TextureLoader().loadAsync(`assets/tex/${name}.jpg`);
  await shrink(t, most);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  return t;
};
export const lampPower = uniform(1),
  /** How many storeys have their lamps lit, from the floor up. */
  lampTiers = uniform(5);
const lampLight = lampPower.mul(clamp(lampTiers.sub(floor(positionWorld.y.div(TIER))), 0, 1));

/** `most`: pixels along a side of a picture. */
export async function materials(most: number) {
  const names = ["walnut_veneer_02", "european_walnut_veneer_04", "herringbone_parquet"],
    T: Record<string, THREE.Texture> = {};
  await Promise.all([
    ...names.flatMap(n =>
      [
        ["diff", true],
        ["nor", false],
        ["rough", false],
      ].map(async ([m, s]) => {
        T[`${n}_${m}`] = await load(`${n}_${m}`, s as boolean, most);
      }),
    ),
    (async () => {
      T.leather = await load("leather_red_03_nor", false, most);
    })(),
    (async () => {
      T.marble_01_diff = await load("marble_01_diff", true, most);
    })(),
  ]);
  const std = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardNodeMaterial(o);
  const wood = (n: string, size: number, tint: number, rough: number) => {
    const m = std({ color: tint });
    const maps = ["diff", "nor", "rough"].map(k => {
      const t = T[`${n}_${k}`]!.clone();
      t.repeat.set(1 / size, 1 / size);
      t.needsUpdate = true;
      return t;
    });
    m.map = maps[0]!;
    m.normalMap = maps[1]!;
    m.roughnessMap = maps[2]!;
    m.roughness = rough;
    m.normalScale.set(0.6, 0.6);
    return m;
  };
  const floorM = std({ roughness: 0.16 });
  {
    // Black and white marble on the diagonal, a border round the court, and a slab's own cut of the stone for every tile.
    const p = positionWorld.xz,
      s = 0.62,
      d = vec2(p.x.add(p.y), p.x.sub(p.y)).div(s * Math.SQRT2),
      q = vec2(p.x, p.y).div(s),
      inside = min(float(W / 2 - 1.05).sub(abs(p.x)), float(L / 2 - 1.05).sub(abs(p.y)));
    const court = step(0, inside),
      cell = mix(floor(q), floor(d), court),
      f = mix(fract(q), fract(d), court),
      dark = cell.x.add(cell.y).mod(2).abs();
    const band = step(-0.3, inside).mul(step(inside, 0)),
      line = step(-0.4, inside).mul(step(inside, -0.34)),
      edge = min(min(f.x, f.x.oneMinus()), min(f.y, f.y.oneMinus())).mul(s);
    const at = p.div(1.9).add(vec2(cell.x.mul(0.37).add(cell.y.mul(0.11)), cell.y.mul(0.29).add(cell.x.mul(0.17)))),
      stone = texture(T.marble_01_diff!, at).rgb,
      grey = stone.r.mul(0.3).add(stone.g.mul(0.6)).add(stone.b.mul(0.1));
    const white = stone.mul(vec3(0.98, 0.94, 0.86)).mul(0.92),
      vein = smoothstep(0.62, 0.4, grey),
      black = mix(vec3(0.012, 0.012, 0.013), vec3(0.26, 0.24, 0.21), vein.mul(0.55));
    const isDark = clamp(
        max(select(inside.lessThan(0).and(inside.greaterThan(-0.4)), 0, dark), max(band, 0)).sub(line),
        0,
        1,
      ),
      joint = smoothstep(0.0008, 0.0026, edge).max(step(-0.4, inside).mul(step(inside, 0)));
    floorM.colorNode = mix(white, black, isDark).mul(joint.mul(0.6).add(0.4));
    floorM.roughnessNode = mix(
      float(0.42),
      mix(float(0.13), float(0.09), isDark).add(grey.oneMinus().mul(0.08)),
      joint,
    );
  }
  const opal = new THREE.MeshStandardNodeMaterial({ color: 0xfff1dc, roughness: 0.35 });
  opal.emissiveNode = vec3(1.0, 0.76, 0.5).mul(lampLight).mul(9);
  void Fn;
  void color;
  void uv;
  const desk = std({ color: 0x14322a, roughness: 0.66 });
  {
    const t = T.leather!.clone();
    t.repeat.set(4, 4);
    t.needsUpdate = true;
    desk.normalMap = t;
    desk.normalScale.set(0.7, 0.7);
  }
  const stone = std({ roughness: 0.34, color: 0xe9e2d4 });
  {
    const t = T.marble_01_diff!.clone();
    t.repeat.set(0.7, 0.7);
    t.needsUpdate = true;
    stone.map = t;
  }
  const lit = (r: number, g: number, b: number, power: number, o: THREE.MeshStandardMaterialParameters = {}) => {
    const m = std({ roughness: 0.3, ...o });
    m.emissiveNode = vec3(r, g, b).mul(lampLight).mul(power);
    return m;
  };
  const M: Record<string, THREE.Material> = {
    iron: std({ color: 0xdcd2bb, roughness: 0.46 }),
    frieze: std({ color: 0x1d3a3b, roughness: 0.6 }),
    cove: std({ color: 0x3c6068, roughness: 0.75 }),
    frame: std({ color: 0x59625c, roughness: 0.5 }),
    gold: std({ color: new THREE.Color(0.95, 0.68, 0.3), roughness: 0.34, metalness: 1 }),
    brass: std({ color: new THREE.Color(0.78, 0.55, 0.24), roughness: 0.24, metalness: 1 }),
    walnut: wood("walnut_veneer_02", 0.9, 0x9a8172, 0.62),
    dark: wood("european_walnut_veneer_04", 1.2, 0x5a2e17, 1.0),
    parquet: wood("herringbone_parquet", 2.2, 0xa8957e, 0.7),
    desk,
    stone,
    plate: std({ color: new THREE.Color(0.8, 0.58, 0.28), roughness: 0.36, metalness: 0.85 }),
    leaves: std({ color: 0xcdbb95, roughness: 0.9 }),
    cloth: std({ color: 0x4a1614, roughness: 0.7 }),
    page: std({ map: pages(), roughness: 0.86, side: THREE.DoubleSide }),
    shade: lit(0.01, 0.085, 0.03, 0.55, { color: 0x07301b, roughness: 0.1 }),
    glow: lit(1.0, 0.78, 0.5, 5, { color: 0xfff4e0 }),
    bulb: lit(1.0, 0.7, 0.38, 22, { color: 0xffffff }),
    floor: floorM,
    wall: std({ color: 0x3b2a22, roughness: 0.9, side: THREE.DoubleSide }),
    opal,
  };
  return { M, T };
}

/** Two pages of a book: the opening of "Pride and Prejudice". */
function pages() {
  const c = document.createElement("canvas");
  c.width = 1536;
  c.height = 1140;
  const g = c.getContext("2d")!;
  g.fillStyle = "#e6d9ba";
  g.fillRect(0, 0, 1536, 1140);
  for (const [x, w] of [
    [0, 90],
    [700, 68],
    [768, 80],
    [1450, 86],
  ] as const) {
    const q = g.createLinearGradient(x, 0, x + w, 0),
      a = x === 0 || x === 768 ? 1 : 0;
    q.addColorStop(a ? 0 : 1, "rgba(120,84,40,0.26)");
    q.addColorStop(a ? 1 : 0, "rgba(120,84,40,0)");
    g.fillStyle = q;
    g.fillRect(x, 0, w, 1140);
  }
  g.fillStyle = "#1d1712";
  const words =
    "It is a truth universally acknowledged, that a single man in possession of a good fortune must be in want of a wife. However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered as the rightful property of some one or other of their daughters. “My dear Mr. Bennet,” said his lady to him one day, “have you heard that Netherfield Park is let at last?” Mr. Bennet replied that he had not. “But it is,” returned she; “for Mrs. Long has just been here, and she told me all about it.” Mr. Bennet made no answer. “Do not you want to know who has taken it?” cried his wife, impatiently. “You want to tell me, and I have no objection to hearing it.” This was invitation enough. “Why, my dear, you must know, Mrs. Long says that Netherfield is taken by a young man of large fortune from the north of England; that he came down on Monday in a chaise and four to see the place, and was so much delighted with it that he agreed with Mr. Morris immediately; that he is to take possession before Michaelmas, and some of his servants are to be in the house by the end of next week.” “What is his name?” “Bingley.” “Is he married or single?” “Oh, single, my dear, to be sure! A single man of large fortune; four or five thousand a year. What a fine thing for our girls!”".split(
      " ",
    );
  let k = 0;
  const set = (x: number, y: number, w: number, lines: number) => {
    g.font = '400 25px "EB Garamond"';
    for (let l = 0; l < lines; l++) {
      const row: string[] = [];
      while (g.measureText([...row, words[k % words.length]!].join(" ")).width < w)
        row.push(words[k++ % words.length]!);
      const gap = (w - row.reduce((a, b) => a + g.measureText(b).width, 0)) / Math.max(1, row.length - 1);
      let X = x;
      for (const r of row) {
        g.fillText(r, X, y + l * 32.5);
        X += g.measureText(r).width + gap;
      }
    }
  };
  g.textAlign = "center";
  g.font = '600 40px "EB Garamond"';
  g.fillText("CHAPTER I", 394, 250);
  g.fillRect(334, 282, 120, 2);
  g.font = '400 21px "EB Garamond"';
  g.fillText("PRIDE AND PREJUDICE", 1146, 92);
  g.fillText("2", 1146, 1088);
  g.textAlign = "left";
  set(118, 352, 552, 21);
  set(866, 146, 552, 27);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
