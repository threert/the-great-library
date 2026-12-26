// What keeps the program small: nothing stays in the scripts' memory that only the graphics card needs.
import * as THREE from "three/webgpu";

const passing = new WeakSet<THREE.BufferAttribute>();
/** The scripts' copy of these is let go once the card has its own. They cannot be changed or read afterwards. */
export function once(g: THREE.BufferGeometry | THREE.BufferAttribute) {
  if ("itemSize" in g) return void passing.add(g);
  for (const a of Object.values(g.attributes)) passing.add(a as THREE.BufferAttribute);
  if (g.index) passing.add(g.index);
}
/** three.js's renderer for WebGPU keeps every copy, and has no call for this. */
export function lean(renderer: THREE.WebGPURenderer) {
  const b = renderer.backend as any;
  for (const f of ["createAttribute", "createIndexAttribute", "createStorageAttribute"]) {
    const make = b[f];
    b[f] = (a: THREE.BufferAttribute) => {
      make.call(b, a);
      if (passing.delete(a)) a.array = new (a.array.constructor as Float32ArrayConstructor)(0);
    };
  }
}

/** A picture of no more than `most` pixels a side. */
export async function shrink(t: THREE.Texture | null, most: number) {
  const i = t?.image as HTMLImageElement | undefined;
  if (!i || Math.max(i.width, i.height) <= most) return;
  const k = most / Math.max(i.width, i.height);
  t!.image = await createImageBitmap(i, {
    resizeWidth: Math.round(i.width * k),
    resizeHeight: Math.round(i.height * k),
    resizeQuality: "high",
    premultiplyAlpha: "none",
    colorSpaceConversion: "none",
  });
  t!.needsUpdate = true;
}
