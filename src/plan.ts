// The measures of the hall, in metres. Y is up, the hall's long side runs along Z.
import * as THREE from "three/webgpu";
import { hash } from "./rng.ts";

export const BAY = 3.6; // from one column to the next
export const ACROSS = 4,
  ALONG = 7; // bays of the atrium
export const W = BAY * ACROSS,
  L = BAY * ALONG;
export const TIERS = 5,
  TIER = 3.95; // storeys, and the height of one
export const GALLERY = 1.75; // from the columns back to the bookcases
export const DEPTH = 0.36; // of a bookcase
export const TOP = TIERS * TIER; // under the cove
export const SKY = TOP + 2.6; // the skylight

export const CASE_W = BAY - 0.34; // clear width of a case's shelves
export const BASE = 0.42; // the cupboard under the shelves
export const BOARD = 0.026; // a shelf's thickness
/** Clear heights of the shelves from the bottom up. */
export const ROWS = [0.415, 0.362, 0.338, 0.318, 0.312, 0.3, 0.278, 0.262];
export const CASE_H = BASE + ROWS.reduce((a, b) => a + b + BOARD, BOARD);

export interface Case {
  tier: number;
  side: 0 | 1 | 2 | 3;
  bay: number;
  /** Middle of the case's front at the floor of its tier; x along the shelves, z out of them. */
  frame: THREE.Matrix4;
  /** A door stands here in place of shelves. */
  door: boolean;
}

/** The place of a bay on a side of the hall, `out` metres behind the line of columns. */
export function place(side: number, bay: number, tier: number, out: number) {
  const m = new THREE.Matrix4();
  const y = tier * TIER;
  const t = (n: number) => (bay - (n - 1) / 2) * BAY;
  // x along the shelves to the right as one looks at them, z towards the middle of the hall.
  if (side === 0) return m.makeRotationY(Math.PI / 2).setPosition(-W / 2 - out, y, -t(ALONG));
  if (side === 1) return m.makeRotationY(0).setPosition(t(ACROSS), y, -L / 2 - out);
  if (side === 2) return m.makeRotationY(-Math.PI / 2).setPosition(W / 2 + out, y, t(ALONG));
  return m.makeRotationY(Math.PI).setPosition(-t(ACROSS), y, L / 2 + out);
}

export const baysOf = (side: number) => (side % 2 ? ACROSS : ALONG);

export function cases(): Case[] {
  const list: Case[] = [];
  for (let tier = 0; tier < TIERS; tier++)
    for (const side of [0, 1, 2, 3] as const)
      for (let bay = 0; bay < baysOf(side); bay++)
        list.push({ tier, side, bay, frame: place(side, bay, tier, GALLERY), door: false });
  return list;
}

/** Where the ladders stand: to one side of a case, out of the way of whoever looks at its books. */
export const ladders = (list: Case[]) =>
  list
    .filter((_, i) => hash(i * 7 + 2) < 0.13)
    .map((c, i) => {
      const x = (hash(i + 40) < 0.5 ? -1 : 1) * (0.95 + 0.3 * hash(i + 90));
      return c.frame.clone().multiply(new THREE.Matrix4().makeTranslation(x, 0, 0));
    });

/** The middle of a gallery's lamp, from the edge of the floor above it. */
export const LAMP_AT = new THREE.Vector3(0, -0.3 - 0.03 - 0.262 - 0.088, (-GALLERY - 0.02 + 0.22 - 0.1 - 0.24) / 2);
export interface Lamp {
  at: THREE.Vector3;
  tier: number;
}
/** The lamps of the galleries, storey by storey. */
export const lamps = (): Lamp[] =>
  cases().map(({ side, bay, tier }) => ({ at: LAMP_AT.clone().applyMatrix4(place(side, bay, tier + 1, 0)), tier }));
