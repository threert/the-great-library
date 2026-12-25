// The sky over the glass roof: one picture all round for each time of day, worked out here.
import * as THREE from "three/webgpu";
export interface Hour {
  sun: [azimuth: number, height: number];
  sunColor: [number, number, number];
  sunPower: number;
  top: [number, number, number];
  low: [number, number, number];
  cloud: [number, number, number];
  cover: number;
  sky: number;
  lamps: number;
  exposure: number;
  /** How much the sunbeams show in the air. */
  dust?: number;
}
export const HOURS: Record<string, Hour> = {
  morning: {
    sun: [62, 47],
    sunColor: [1, 0.86, 0.66],
    sunPower: 19,
    top: [0.2, 0.42, 0.86],
    low: [0.72, 0.8, 0.88],
    cloud: [1.5, 1.42, 1.32],
    cover: 0.5,
    sky: 4.6,
    lamps: 0.55,
    exposure: 1.12,
  },
  noon: {
    sun: [20, 68],
    sunColor: [1, 0.95, 0.86],
    sunPower: 24,
    top: [0.17, 0.4, 0.9],
    low: [0.68, 0.8, 0.92],
    cloud: [1.6, 1.58, 1.55],
    cover: 0.42,
    sky: 5.4,
    lamps: 0.38,
    exposure: 0.98,
  },
  dusk: {
    sun: [80, 24],
    sunColor: [1, 0.55, 0.26],
    sunPower: 13,
    top: [0.16, 0.22, 0.5],
    low: [1.0, 0.56, 0.34],
    cloud: [1.35, 0.72, 0.5],
    cover: 0.52,
    sky: 1.7,
    lamps: 0.9,
    exposure: 1.15,
  },
  night: {
    sun: [-50, 52],
    sunColor: [0.45, 0.6, 1],
    sunPower: 0.55,
    top: [0.012, 0.022, 0.06],
    low: [0.03, 0.04, 0.08],
    cloud: [0.05, 0.06, 0.1],
    cover: 0.5,
    sky: 1.0,
    lamps: 0.8,
    exposure: 1.5,
  },
};
const h = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const noise = (x: number, y: number) => {
  const i = Math.floor(x),
    j = Math.floor(y),
    f = x - i,
    g = y - j,
    u = f * f * (3 - 2 * f),
    v = g * g * (3 - 2 * g);
  return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v;
};
const fbm = (x: number, y: number) => {
  let s = 0,
    a = 0.5;
  for (let k = 0; k < 6; k++) {
    s += a * noise(x, y);
    const t = x * 1.6 - y * 1.2;
    y = x * 1.2 + y * 1.6;
    x = t + 5.1;
    a *= 0.5;
  }
  return s;
};
/** The picture of the sky. The clouds stay where they are, and the hour gives them their light. */
export class Sky {
  readonly map: THREE.DataTexture;
  private data: Float32Array;
  /** For each pixel above the horizon: how thick the cloud is, how much light it gets, how near the horizon it stands. */
  private field: Float32Array;
  constructor(w = 1024) {
    const h = w / 2;
    this.data = new Float32Array(w * h * 4).fill(1);
    this.field = new Float32Array((w * h * 3) / 2);
    for (let j = 0, n = 0; j < h / 2; j++)
      for (let i = 0; i < w; i++) {
        const el = (0.5 - (j + 0.5) / h) * Math.PI,
          a = ((i + 0.5) / w - 0.5) * 2 * Math.PI,
          far = Math.cos(el) / (Math.max(0.02, Math.sin(el)) + 0.16),
          x = Math.cos(a) * far * 1.7,
          z = Math.sin(a) * far * 1.7,
          thick = fbm(x + 3, z + 9);
        this.field[n++] = thick;
        this.field[n++] = 0.62 + 0.5 * Math.min(1, Math.max(0, (fbm(x + 3.16, z + 9.1) - thick) * -4 + 0.5));
        this.field[n++] = (1 - Math.sin(el)) ** 3;
      }
    const t = (this.map = new THREE.DataTexture(this.data, w, h, THREE.RGBAFormat, THREE.FloatType));
    t.mapping = THREE.EquirectangularReflectionMapping;
    t.minFilter = t.magFilter = THREE.LinearFilter;
    t.wrapS = THREE.RepeatWrapping;
    t.colorSpace = THREE.LinearSRGBColorSpace;
    t.flipY = true;
  }
  paint(o: Hour) {
    const { data, field } = this,
      above = field.length / 3;
    for (let q = 0; q < 3; q++) {
      const top = o.top[q]! * o.sky,
        low = o.low[q]! * o.sky,
        cloud = o.cloud[q]! * o.sky;
      for (let i = 0; i < above; i++) {
        const c = Math.min(1, Math.max(0, (field[i * 3]! - o.cover) / 0.17)),
          k = field[i * 3 + 2]!;
        data[i * 4 + q] = (top * (1 - k) + low * k) * (1 - c) + cloud * field[i * 3 + 1]! * c;
      }
      for (let i = above; i < above * 2; i++) data[i * 4 + q] = low * 0.25;
    }
    this.map.needsUpdate = true;
  }
}
/** A moment between two hours. A sun that stands somewhere else then does not cross the sky: one goes down, the other comes up. */
export function moment(a: Hour, b: Hour, t: number): Hour {
  const mix = (x: number, y: number) => x + (y - x) * t,
    all = (x: number[], y: number[]) => x.map((v, i) => mix(v, y[i]!)) as [number, number, number],
    apart = Math.abs(a.sun[0] - b.sun[0]) > 60,
    one = t < 0.5 ? a : b,
    up = Math.abs(1 - 2 * t);
  return {
    sun: apart ? [one.sun[0], one.sun[1] * (0.4 + 0.6 * up)] : [mix(a.sun[0], b.sun[0]), mix(a.sun[1], b.sun[1])],
    sunColor: apart ? one.sunColor : all(a.sunColor, b.sunColor),
    sunPower: apart ? one.sunPower * up : mix(a.sunPower, b.sunPower),
    top: all(a.top, b.top),
    low: all(a.low, b.low),
    cloud: all(a.cloud, b.cloud),
    cover: mix(a.cover, b.cover),
    sky: mix(a.sky, b.sky),
    lamps: mix(a.lamps, b.lamps),
    exposure: mix(a.exposure, b.exposure),
    dust: mix(a.dust ?? 1, b.dust ?? 1),
  };
}
export const sunAt = (o: Hour) =>
  new THREE.Vector3().setFromSphericalCoords(1, Math.PI / 2 - (o.sun[1] * Math.PI) / 180, (o.sun[0] * Math.PI) / 180);
