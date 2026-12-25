// Light that moves, which no light worked out beforehand could follow: a day that passes in some seconds, one small
// light that shows the way through the dark hall, and lanterns that fly about the court and become the lamps again.
import * as THREE from "three/webgpu";
import { normalView, positionViewDirection, uniform, vec3 } from "three/tsl";
import { L, TIER, TIERS, W } from "./plan.ts";
import { HOURS, moment, type Hour } from "./sky.ts";

const V = THREE.Vector3,
  clamp = (x: number) => Math.max(0, Math.min(1, x)),
  smooth = (x: number) => ((u: number) => u * u * (3 - 2 * u))(clamp(x)),
  mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** The sun's way over the roof: it leans south as in the morning, so the day begins where the morning stands. */
const LEAN = (66.4 * Math.PI) / 180;
/** `angle` is 0 where the sun rises, 90 at its highest, 180 where it sets. */
export function sunOn(angle: number): Hour["sun"] {
  const a = (angle * Math.PI) / 180,
    x = Math.cos(a),
    y = Math.sin(a) * Math.sin(LEAN),
    z = Math.sin(a) * Math.cos(LEAN);
  return [(Math.atan2(x, z) * 180) / Math.PI, (Math.asin(y) * 180) / Math.PI];
}
const out = { lamps: 0, dust: 0.3 };
/** Shares of the day, the angle of the sun, and its light. */
const DAY: [at: number, angle: number, hour: Hour][] = [
  [0, 53, HOURS.morning!],
  [0.17, 65, { ...HOURS.morning!, ...out, sunPower: 27, sky: 3 }],
  [0.36, 84, { ...HOURS.noon!, ...out, sunColor: [1, 0.85, 0.62], sunPower: 36, sky: 1.8 }],
  [0.5, 99, { ...HOURS.noon!, ...out, sunColor: [1, 0.76, 0.46], sunPower: 38, sky: 1.5 }],
  [0.65, 114, { ...HOURS.dusk!, ...out, sunColor: [1, 0.58, 0.26], sunPower: 40, sky: 1.1, dust: 0.45 }],
  [0.84, 131, { ...HOURS.dusk!, ...out, sunColor: [1, 0.35, 0.11], sunPower: 40, sky: 0.8, dust: 0.8 }],
  [0.94, 145, { ...HOURS.dusk!, ...out, sunColor: [1, 0.22, 0.06], sunPower: 22, sky: 0.45, dust: 0.8 }],
  [1, 157, { ...HOURS.night!, ...out, sunColor: [1, 0.18, 0.05], sunPower: 0 }],
];
/** The day from the morning to the dark, `t` from 0 to 1. */
export function day(t: number): Hour {
  t = clamp(t);
  const i = Math.max(
      1,
      DAY.findIndex(k => k[0] >= t),
    ),
    [a, x, from] = DAY[i - 1]!,
    [b, y, to] = DAY[i]!,
    k = (t - a) / (b - a),
    sun = sunOn(mix(x, y, k));
  return { ...moment({ ...from, sun }, { ...to, sun }, k), sun };
}

/** The brass over the globe: radius and height, from the rim up to the eye. */
const CAP = [
  [0.047, 0.056],
  [0.052, 0.06],
  [0.046, 0.068],
  [0.026, 0.08],
  [0.012, 0.086],
  [0.009, 0.098],
  [0.015, 0.104],
  [0.009, 0.112],
  [0.0001, 0.114],
] as const;
const LAMP = new THREE.Color(1, 0.79, 0.57);
/** The colours of the lanterns, as light. */
const HUES = [
  new THREE.Color(1, 0.4, 0.06),
  new THREE.Color(1, 0.1, 0.2),
  new THREE.Color(0.2, 0.2, 1),
  new THREE.Color(0.04, 0.6, 0.75),
];
const SIZE = 0.075;
/** A glass globe with a flame in it: white in the middle, its colour towards the rim. */
const globe = (light: any, rim: number, core: number) => {
  const m = new THREE.MeshStandardNodeMaterial({ color: 0x40352a, roughness: 0.25 });
  m.emissiveNode = light.mul(normalView.dot(positionViewDirection).max(0).pow(5).mul(core).add(rim));
  return m;
};

/** Where their circles begin to be dealt out: chosen so that none comes near the camera of the film. */
const SEED = [0.977, 0.38] as const;
interface Lantern {
  at: THREE.Vector3;
  /** Before the arch and under the lamp: it flies in low, and rises to its place. */
  gate: THREE.Vector3;
  under: THREE.Vector3;
  /** When it is home, its angle at the start, its circle as a share of the court, its height. */
  arrive: number;
  turn: number;
  far: number;
  high: number;
  hue: number;
  slot: number;
}
/** One light for each lamp of the galleries. They come out of one point, circle in the court, and go home by storeys. */
export class Lanterns {
  readonly lights: THREE.PointLight[] = [];
  private readonly bodies: THREE.InstancedMesh[];
  private readonly caps: THREE.InstancedMesh;
  private readonly tint = HUES.map(() => uniform(new THREE.Color()));
  private readonly list: Lantern[];
  private readonly p = new V();
  private readonly q = new V();
  private readonly m = new THREE.Matrix4();
  /** Seconds from the burst until the first storey is lit, and from one storey to the next. */
  static readonly HOME = 3.5;
  static readonly STOREY = 0.41;
  /** How long the way home takes, and how fast they circle. */
  static readonly WAY = 1.7;
  static readonly SPEED = 1.05;
  /** When the last lamp is lit. */
  static readonly END = Lanterns.HOME + (TIERS - 1) * Lanterns.STOREY + 0.2;
  constructor(scene: THREE.Scene, homes: { at: THREE.Vector3; tier: number }[], brass: THREE.Material) {
    const used = HUES.map(() => 0);
    this.list = homes.map(({ at, tier }, i) => {
      const side = Math.abs(at.x) - W / 2 > Math.abs(at.z) - L / 2,
        gate = at.clone(),
        under = at.clone().setY(tier * TIER + 2),
        arrive = Lanterns.HOME + tier * Lanterns.STOREY;
      if (side) gate.x = Math.sign(at.x) * (W / 2 - 2.4);
      else gate.z = Math.sign(at.z) * (L / 2 - 2.4);
      gate.y = tier * TIER + 1.9;
      // Each circles so that it stands before its lamp when it has to go. Neighbours have one colour, so the walls get it pure.
      const turn = Math.atan2(at.z / L, at.x / W) - Lanterns.SPEED * (arrive - Lanterns.WAY / 2),
        hue = Math.floor(((turn / (2 * Math.PI)) % 1) * HUES.length + 2 * HUES.length) % HUES.length;
      return {
        at,
        gate,
        under,
        arrive,
        turn,
        far: 0.24 + 0.7 * Math.sqrt((i * 0.61803 + SEED[0]) % 1),
        high: Math.max(1.8, Math.min(TIERS * TIER - 0.6, at.y - 1 + 8 * (((i * 0.7548777 + SEED[1]) % 1) - 0.5))),
        hue,
        slot: used[hue]!++,
      };
    });
    const ball = new THREE.SphereGeometry(SIZE, 24, 16);
    this.bodies = this.tint.map((tint, h) => {
      const o = new THREE.InstancedMesh(ball, globe(vec3(tint as any), 1.6, 14), used[h]!);
      o.frustumCulled = false;
      o.name = `lanterns ${h}`;
      scene.add(o);
      return o;
    });
    this.caps = new THREE.InstancedMesh(
      new THREE.LatheGeometry(
        CAP.map(([r, y]) => new THREE.Vector2(r, y)),
        20,
      ),
      brass,
      homes.length,
    );
    this.caps.frustumCulled = false;
    this.caps.receiveShadow = true;
    this.caps.name = "lanterns' caps";
    scene.add(this.caps);
    for (const _ of homes) {
      const l = new THREE.PointLight(LAMP.clone(), 0, 0.01, 2);
      l.castShadow = true;
      l.userData.radius = SIZE;
      this.lights.push(l);
      scene.add(l);
    }
    this.at(-1, new V(), new V());
  }
  /** `s` seconds after they came out of `from`. They keep off the `eye`. Returns how many storeys have their lamps lit. */
  at(s: number, from: THREE.Vector3, eye: THREE.Vector3, power = 30) {
    const { p, q, m } = this,
      { HOME, STOREY, WAY, SPEED } = Lanterns,
      warm = smooth((s - HOME + 0.7) / 1.4);
    this.tint.forEach((t, h) => (t.value as THREE.Color).copy(HUES[h]!).lerp(LAMP, warm));
    this.list.forEach((o, i) => {
      const light = this.lights[i]!;
      light.intensity = 0;
      light.distance = 0.01;
      m.makeScale(1e-4, 1e-4, 1e-4).setPosition(o.at);
      if (s > 0 && s < o.arrive) {
        const a = o.turn + s * SPEED,
          open = 1 - (1 - clamp(s / 1.5)) ** 3,
          v = 1 - smooth((s - o.arrive + WAY) / WAY);
        q.set(
          Math.cos(a) * o.far * (W / 2 - 0.6),
          o.high + Math.sin(s * 1.3 + i) * 0.25,
          Math.sin(a) * o.far * (L / 2 - 1),
        );
        p.copy(from).lerp(q, open);
        if (v < 1)
          p.multiplyScalar(v ** 3)
            .addScaledVector(o.gate, 3 * (1 - v) * v * v)
            .addScaledVector(o.under, 3 * (1 - v) ** 2 * v)
            .addScaledVector(o.at, (1 - v) ** 3);
        // Not into the reader's face.
        const d = q.copy(p).sub(eye).length();
        if (d < 0.8) p.addScaledVector(q.normalize(), 0.8 - d);
        light.position.copy(p);
        light.color.copy(HUES[o.hue]!).lerp(LAMP, warm);
        light.intensity = power * smooth(s / 0.35);
        light.distance = 7;
        // Small at first, or they would hide each other.
        const size = mix(0.35, 1, open);
        m.makeScale(size, size, size).setPosition(p);
      }
      this.bodies[o.hue]!.setMatrixAt(o.slot, m);
      this.caps.setMatrixAt(i, m);
    });
    for (const b of [...this.bodies, this.caps]) b.instanceMatrix.needsUpdate = true;
    const n = (s - HOME) / STOREY,
      lit = Math.floor(n);
    return n < 0 ? 0 : Math.min(TIERS, lit + clamp(((n - lit) * STOREY) / 0.12));
  }
}

/** The light that shows the way. */
export class Guide {
  readonly light = new THREE.PointLight(new THREE.Color(1, 0.68, 0.34), 0, 34, 2);
  private readonly body: THREE.Mesh;
  private readonly glow = uniform(0);
  constructor(scene: THREE.Scene) {
    this.body = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 32, 20),
      globe(vec3(1, 0.68, 0.34).mul(this.glow), 0.15, 1),
    );
    this.body.name = "guide";
    this.light.castShadow = true;
    this.light.userData.radius = 0.06;
    scene.add(this.light, this.body);
    this.at(new V(), 0);
  }
  at(p: THREE.Vector3, power: number) {
    this.light.position.copy(p);
    this.light.intensity = power;
    this.body.position.copy(p);
    this.body.scale.setScalar(power > 0.01 ? 1 : 1e-4);
    this.glow.value = Math.min(40, 8 + power * 0.3);
  }
}
