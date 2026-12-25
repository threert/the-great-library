// The film: the hall in one shot, eighty seconds long, without a cut. tools/film.sh draws it.
import * as THREE from "three/webgpu";
import type { Pose } from "./walk.ts";

type Key = [t: number, eye: [number, number, number], look: [number, number, number], fov: number];
/** Along a shelf, back through its arch, down to the floor, up to another book, and down again to a table at night. */
export const PATH: Key[] = [
  [0, [8.55, 10.67, -6.9], [8.96, 10.65, -7.05], 40],
  [5.5, [8.53, 10.67, -7.46], [8.96, 10.65, -7.6], 40],
  [9.5, [7.5, 10.35, -7.25], [8.96, 10.45, -7.75], 50],
  [13, [4.9, 9.8, -5.9], [7.2, 9.7, -10.5], 60],
  [18, [1.6, 7.0, 0.5], [1.2, 9.2, -11], 69],
  [25, [0.35, 1.8, 11.4], [-0.7, 8.4, -6], 72],
  [31, [0.1, 1.55, 8.4], [0, 4.0, -8], 66],
  [37, [0.3, 1.9, 2.2], [1.6, 6.0, -12], 60],
  [41.5, [3.3, 6.4, -5.6], [5.2, 9.9, -14.4], 55],
  [44.3, [5.3, 9.95, -11.7], [5.55, 10.5, -14.4], 48],
  [47.5, [5.72, 10.7, -13.93], [5.62, 10.64, -14.36], 41],
  [53, [5.7, 10.68, -14.02], [5.6, 10.63, -14.36], 34],
  [59, [5.52, 10.68, -13.9], [5.56, 10.63, -14.36], 40],
  [63.5, [5.35, 10.2, -11.7], [4.9, 10.5, -14.4], 54],
  [67.5, [2.5, 8.0, -4.8], [1.3, 11.4, -13], 67],
  [71.5, [0.9, 4.6, 1.8], [0.4, 10.6, -9], 71],
  [76, [0.75, 2.0, 4.1], [1.6, 4.6, -7], 65],
  [80, [1.0, 1.45, 3.75], [2.3, 3.1, -6], 62],
];
/** Where the line of the comparison stands, as a part of the picture's width. */
const LINE = [
  [48, 0],
  [49.8, 0.5],
  [52, 0.5],
  [54.4, 0.74],
  [57, 0.32],
  [59.2, 0],
] as const;
const TITLE = [
  [13, 0],
  [15, 1],
  [26, 1],
  [28, 0],
  [73, 0],
  [75, 1],
] as const;

export interface Stage {
  key(key: string): void;
  hour(name: string, seconds: number): void;
  book(words: string | undefined): void;
}
const typed = (from: number, words: string): [number, (s: Stage) => void][] =>
  [...words].map((c, i) => [from + i * 0.11, s => s.key(c)]);
const CUES: [t: number, cue: (s: Stage) => void][] = [
  [2.5, s => s.book("alice's adventures in wonderland")],
  [9, s => s.book(undefined)],
  [32.6, s => s.key("/")],
  ...typed(33.3, "pride and prejudice"),
  [36.6, s => s.key("Enter")],
  [61, s => s.hour("dusk", 5)],
  [62.5, s => s.book(undefined)],
  [66, s => s.hour("night", 6)],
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
    const [x, y, z, u, v, w, fov] = this.curves.map(c => c(Math.min(t, SECONDS)));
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
