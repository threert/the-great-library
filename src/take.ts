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
const TITLE = [
  [4.3, 0],
  [4.8, 1],
  [9.2, 1],
  [9.8, 0],
] as const;

export interface Stage {
  key(key: string): void;
  hour(name: string, seconds: number): void;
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
  [18.2, s => s.hour("dusk", 2)],
  [18.9, s => s.book(undefined)],
  [20.2, s => s.hour("night", 2.4)],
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
  constructor() {
    const times = PATH.map(k => k[0]),
      rows = PATH.map(([, e, l, fov]) => [...e, ...l, fov]);
    this.curves = rows[0]!.map((_, i) =>
      curve(
        times,
        rows.map(r => r[i]!),
      ),
    );
  }
  pose(t: number): Pose {
    const [x, y, z, u, v, w, fov] = this.curves.map(c => c(Math.max(0, Math.min(t, SECONDS))));
    return { eye: new THREE.Vector3(x, y, z), look: new THREE.Vector3(u, v, w), fov: fov! };
  }
  line(t: number) {
    return between(LINE, t);
  }
  title(t: number) {
    return between(TITLE, t);
  }
  /** What happens until this moment. */
  play(t: number, stage: Stage) {
    while (this.next < CUES.length && CUES[this.next]![0] <= t) CUES[this.next++]![1](stage);
  }
}
