// The books before the reader, as sharp as in the full library, wherever the rest is coarser: a phone has no room for
// 78,572 fine spines, but for the two hundred that fill its screen.
import * as THREE from "three/webgpu";
import * as books from "./books.ts";
import { Finder } from "./find.ts";
import { FINEST } from "./fit.ts";
import { once } from "./lean.ts";
import type { Glyphs } from "./glyphs.ts";
import { pack, type Book, type Catalog } from "./shelve.ts";
import { atlas } from "./spines.ts";

const SIZE = 2048,
  /** Textures for one print, and there are two prints: the one that is seen, and the next. */
  SHEETS = 2,
  /** More than the thinnest books that fit on a sheet. */
  MOST = 300;

export class Close {
  readonly mesh: THREE.Mesh;
  /** The books that this shows, and that the shelves leave out. */
  shown = new Set<Book>();
  private readonly spines;
  private print = 1;
  private readonly at = new THREE.Vector3(1e9, 0, 0);
  private rest = 0;
  constructor(scene: THREE.Scene, device: GPUDevice, type: Glyphs, cat: Catalog, leather: THREE.Texture) {
    const ends = Array.from({ length: SHEETS * 2 }, (_, i) => (i + 1) * MOST);
    this.spines = atlas(device, type, cat, [], ends, SIZE, FINEST);
    this.mesh = new THREE.Mesh(new THREE.BufferGeometry(), books.material(this.spines, leather));
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.name = "books before the reader";
    this.mesh.visible = false;
    scene.add(this.mesh);
  }
  /** Prints the books about a point, from those that are near it. False if the last print is still good. */
  look(at: THREE.Vector3, dt: number, near: () => Book[]) {
    this.rest -= dt;
    if (this.rest > 0 || at.distanceTo(this.at) < 0.3) return false;
    this.rest = 0.4;
    this.at.copy(at);
    const far = new Map(near().map(b => [b, Finder.spine(b).at.distanceToSquared(at)])),
      list = [...far.keys()].sort((a, b) => far.get(a)! - far.get(b)!).slice(0, SHEETS * MOST),
      // They keep their places in the library's own textures.
      copies = list.map(b => ({ ...b })),
      ends = pack(copies, SIZE, FINEST).slice(0, SHEETS),
      from = (this.print ^= 1) * SHEETS;
    ends.forEach((end, i) => this.spines.bake(from + i, copies.slice(ends[i - 1] ?? 0, end)));
    const run = copies.slice(0, ends[ends.length - 1] ?? 0);
    for (const b of run) b.layer += from;
    this.shown = new Set(list.slice(0, run.length));
    this.mesh.geometry.dispose();
    this.mesh.geometry = books.geometry(run, SIZE, FINEST, true);
    once(this.mesh.geometry);
    return true;
  }
}
