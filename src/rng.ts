/** Small numbers that are the same on every run: mulberry32. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const hash = (n: number) => rng(Math.imul(n ^ 0x9e3779b9, 0x85ebca6b))();
export const pick = <T>(r: number, list: readonly T[]) => list[Math.min(list.length - 1, Math.floor(r * list.length))]!;
/** One of `list` by its weight. */
export function weighted<T>(r: number, list: readonly (readonly [T, number])[]) {
  let sum = 0;
  for (const [, w] of list) sum += w;
  let at = r * sum;
  for (const [v, w] of list) if ((at -= w) < 0) return v;
  return list[list.length - 1]![0];
}
