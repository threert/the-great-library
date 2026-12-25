// The film: the hall in one shot of 26.5 seconds, without a cut, and ThreeRT's mark after it. tools/film.sh draws it.
import * as THREE from "three/webgpu";
import type { Pose } from "./walk.ts";

type Key = [t: number, eye: [number, number, number], look: [number, number, number], fov: number];
/** Along a shelf and out through its arch, up under the skylight, down to the floor, up to another book, and down at night. */
export const PATH: Key[] = [
  [0, [8.5, 10.66, -7.62], [8.96, 10.65, -7.52], 40],
  [1.5, [8.46, 10.66, -6.6], [8.96, 10.62, -6.65], 42],
  [2.7, [8.2, 10.35, -3.7], [9.05, 10.4, -5.4], 54],
  [3.6, [7.4, 9.95, -0.35], [7.6, 9.9, -5.5], 65],
  [4.7, [4.6, 10.8, 4.4], [2.6, 9.8, -4.5], 74],
  [6.4, [-1.8, 15.0, 8.2], [0.2, 5.6, -7], 74],
  [8.0, [-2.8, 16.4, 3.6], [0.7, 0.6, -3.4], 76],
  [9.5, [0.1, 8.6, 7.6], [0.2, 1.6, -3.6], 74],
  [10.6, [0.2, 2.1, 10.0], [0, 3.0, -8], 72],
  [11.4, [0.05, 1.42, 8.0], [0.2, 3.4, -10], 69],
  [12.3, [0.3, 1.9, 3.6], [1.2, 4.8, -11.6], 65],
  [13.6, [3.3, 6.9, -6.4], [5.2, 9.9, -14.4], 57],
  [14.5, [5.25, 10.0, -11.9], [5.55, 10.55, -14.4], 48],
  [15.2, [5.66, 10.6, -13.45], [5.62, 10.63, -14.36], 41],
  [16.2, [5.72, 10.68, -13.97], [5.62, 10.63, -14.36], 37],
  [17.6, [5.62, 10.67, -13.96], [5.55, 10.63, -14.36], 37],
  [18.6, [5.42, 10.3, -12.9], [5.3, 10.5, -14.4], 46],
  [19.6, [4.4, 9.4, -9.6], [3.6, 10.9, -14], 59],
  [21.0, [0.8, 8.2, -2.4], [0.9, 12.4, -12], 71],
  [22.4, [-2.0, 6.4, 3.8], [0.5, 10.6, -9], 74],
  [23.8, [-1.3, 3.1, 6.6], [0.6, 5.4, -8], 72],
  [25.0, [0.25, 1.6, 5.0], [1.3, 3.2, -7], 67],
  [26.5, [0.75, 1.42, 1.9], [2.0, 2.6, -8], 62],
];
/** Where the line of the comparison stands, as a part of the picture's width. */
const LINE = [
  [15.1, 0],
  [15.9, 0.72],
  [16.9, 0.72],
  [18.1, 0],
] as const;
/** How bright the picture is developed: a dark hall should look dark. */
const DIM = [
  [5.0, 1],
  [6.8, 0.85],
  [9.4, 0.85],
  [10.4, 1],
  [12.0, 0.6],
  [13.8, 0.6],
  [15.0, 1],
  [18.0, 1],
  [19.0, 0.6],
  [21.4, 0.5],
  [23.4, 0.5],
  [25.6, 1],
] as const;
const TITLE = [
  [4.3, 0],
  [4.8, 1],
  [9.2, 1],
  [9.8, 0],
] as const;

/** The day passes between these seconds. */
const DAY = [3.6, 11.9] as const;
/** The light that shows the way to the book: it glows up with the letters, flies there on Enter, and out again. */
const GUIDE: [t: number, at: [number, number, number], power: number][] = [
  [10.6, [0.1, 1.25, 1.2], 0],
  [11.5, [0.1, 1.3, 1.0], 45],
  [12.1, [0.1, 1.5, 0.2], 100],
  [12.7, [0.9, 3.0, -7.0], 130],
  [13.2, [2.3, 6.0, -10.2], 80],
  [13.7, [4.6, 9.4, -10.9], 52],
  [14.1, [5.45, 10.3, -12.6], 24],
  [14.5, [5.95, 10.85, -13.7], 14],
  [15.2, [5.98, 10.92, -13.92], 2.2],
  [16.4, [5.7, 10.98, -13.96], 1.8],
  [17.6, [5.28, 10.93, -13.92], 2],
  [18.2, [4.9, 10.85, -13.7], 4],
  [18.8, [3.6, 10.6, -13.45], 18],
  [19.5, [1.0, 10.55, -13.4], 26],
  [20.0, [-1.2, 10.4, -13.1], 34],
  [20.35, [-1.6, 10.3, -11.4], 90],
  [20.75, [-0.6, 11.2, -8.6], 260],
];
/** Where and when the lanterns come out of it. */
export const BURST = { t: 20.75, at: new THREE.Vector3(-0.6, 11.2, -8.6) };

export interface Stage {
  key(key: string): void;
  book(words: string | undefined): void;
}
const typed = (from: number, words: string): [number, (s: Stage) => void][] =>
  [...words].map((c, i) => [from + i * 0.055, s => s.key(c)]);
const CUES: [t: number, cue: (s: Stage) => void][] = [
  [0.3, s => s.book("alice's adventures in wonderland")],
  [1.9, s => s.book(undefined)],
  [10.3, s => s.key("/")],
  ...typed(10.6, "pride and prejudice"),
  [12.1, s => s.key("Enter")],
  [18.9, s => s.book(undefined)],
];

export const SECONDS = PATH[PATH.length - 1]![0];
const ease = (t: number) => t * t * t * (t * (6 * t - 15) + 10);
const between = (keys: readonly (readonly [number, number])[], t: number) => {
  const i = keys.findIndex(k => k[0] > t);
  if (i === 0) return keys[0]![1];
  if (i < 0) return keys[keys.length - 1]![1];
  const [a, x] = keys[i - 1]!,
    [b, y] = keys[i]!;
  return x + (y - x) * ease((t - a) / (b - a));
};

/** A curve through values at given times whose speed and acceleration have no jumps (a natural cubic spline). */
function curve(times: number[], values: number[]) {
  const n = times.length,
    bend = new Array<number>(n).fill(0),
    c = new Array<number>(n).fill(0),
    slope = (i: number) => (values[i + 1]! - values[i]!) / (times[i + 1]! - times[i]!);
  for (let i = 1; i < n - 1; i++) {
    const a = times[i]! - times[i - 1]!,
      b = times[i + 1]! - times[i]!,
      p = 2 * (a + b) - a * c[i - 1]!;
    c[i] = b / p;
    bend[i] = (6 * (slope(i) - slope(i - 1)) - a * bend[i - 1]!) / p;
  }
  for (let i = n - 2; i > 0; i--) bend[i]! -= c[i]! * bend[i + 1]!;
  return (t: number) => {
    let i = 0;
    while (i < n - 2 && t > times[i + 1]!) i++;
    const h = times[i + 1]! - times[i]!,
      b = (t - times[i]!) / h,
      a = 1 - b;
    return (
      a * values[i]! + b * values[i + 1]! + ((a ** 3 - a) * bend[i]! + (b ** 3 - b) * bend[i + 1]!) * ((h * h) / 6)
    );
  };
}

export class Take {
  private next = 0;
  private curves: ((t: number) => number)[];
  private guides: ((t: number) => number)[];
  constructor() {
    const times = PATH.map(k => k[0]),
      rows = PATH.map(([, e, l, fov]) => [...e, ...l, fov]);
    this.curves = rows[0]!.map((_, i) =>
      curve(
        times,
        rows.map(r => r[i]!),
      ),
    );
    const lights = GUIDE.map(([, at, power]) => [...at, Math.log(1 + power)]);
    this.guides = lights[0]!.map((_, i) =>
      curve(
        GUIDE.map(k => k[0]),
        lights.map(r => r[i]!),
      ),
    );
  }
  /** How much of the day has passed. */
  day(t: number) {
    return (t - DAY[0]) / (DAY[1] - DAY[0]);
  }
  /** Where the light is that shows the way, and how strong. */
  guide(t: number) {
    const [x, y, z, power] = this.guides.map(c => c(t)),
      on = t > GUIDE[0]![0] && t < BURST.t + 0.12;
    return { at: new THREE.Vector3(x, y, z), power: on ? Math.exp(power!) - 1 : 0 };
  }
  pose(t: number): Pose {
    const [x, y, z, u, v, w, fov] = this.curves.map(c => c(Math.max(0, Math.min(t, SECONDS))));
    return { eye: new THREE.Vector3(x, y, z), look: new THREE.Vector3(u, v, w), fov: fov! };
  }
  line(t: number) {
    return between(LINE, t);
  }
  dim(t: number) {
    return between(DIM, t);
  }
  title(t: number) {
    return between(TITLE, t);
  }
  /** What happens until this moment. */
  play(t: number, stage: Stage) {
    while (this.next < CUES.length && CUES[this.next]![0] <= t) CUES[this.next++]![1](stage);
  }
}
