// The same hall in a browser, which has no ray tracing. three.js lights it instead: a shadow map for the sun, the lamps
// sorted into clusters, and the light that books, iron and floor throw back followed through a grid of voxels.
// That is worked out anew whenever a light changes, so nothing is baked here either. src/web.ts puts this in place.
import * as THREE from "three/webgpu";
import {
  Fn,
  If,
  Loop,
  builtinAOContext,
  builtinIndirectDiffuseContext,
  countOneBits,
  dot,
  float,
  getDistanceAttenuation,
  instanceIndex,
  max,
  mrt,
  normalView,
  packNormalToRGB,
  pass,
  PI,
  sample,
  screenUV,
  select,
  smoothstep,
  storage,
  texture,
  textureStore,
  uint,
  uniform,
  uniformArray,
  unpackRGBToNormal,
  vec2,
  vec3,
  vec4,
  velocity,
} from "three/tsl";
import { ClusteredLighting } from "three/addons/lighting/ClusteredLighting.js";
import { VXGIVolume } from "three/addons/lighting/vxgi/VXGIVolume.js";
import { createConeTracer } from "three/addons/lighting/vxgi/VXGIConeTracer.js";
import { vxgi } from "three/addons/lighting/vxgi/VXGINode.js";
import { taau } from "three/addons/tsl/display/TAAUNode.js";
import { COVE } from "./hall.ts";
import { DEPTH, GALLERY, L, SKY, W } from "./plan.ts";
import type { Book } from "./shelve.ts";
import type { Hour } from "./sky.ts";

const ROOF = SKY + 1.9,
  MOST = 256;
/** What the sky gives through the roof, as light from a pane that covers the opening. */
const sky = uniform(new THREE.Color());

/** 1 while the light stays the same: see tools/web.ts. */
const hold = uniform(1);

/** The voxels of the hall. Unlike three.js's own, they take hundreds of lights, and let the sky in by the roof. */
class Hall extends (VXGIVolume as any) {
  private readonly model: THREE.Scene;
  private readonly now = new Float32Array(MOST * 12);
  private readonly rows = Array.from({ length: MOST * 3 }, () => new THREE.Vector4());
  private readonly table: any = uniformArray(this.rows, "vec4");
  private readonly count = uniform(0, "uint");
  private readonly was = new THREE.Color();
  private turn = 0;
  private wait = 0;
  private settle = 0;
  constructor(model: THREE.Scene, resolution: number) {
    super(resolution);
    this.model = model;
    const X = W / 2 + GALLERY + DEPTH + 0.1,
      Z = L / 2 + GALLERY + DEPTH + 0.1;
    this.bounds.min.set(-X, -0.15, -Z);
    this.bounds.max.set(X, ROOF + 0.3, Z);
    this.bounces = 1;
  }
  _voxelize(renderer: unknown) {
    this.model.updateMatrixWorld(true);
    super._voxelize(renderer, this.model);
    // Made once, and only the voxels are needed from here on: the lights ask the card for the triangles.
    this.model.clear();
    (this as any)._triangleAttribute.array = new Float32Array(0);
  }
  /** Names the present state of the lights: a new name makes the volume take them in again. */
  _collectLights(_: unknown, scene: THREE.Scene) {
    let n = 0,
      changed = false;
    const p = new THREE.Vector3(),
      q = new THREE.Vector3(),
      { now, rows } = this;
    const put = (...v: number[]) => {
      v.forEach((x, i) => {
        const k = n * 12 + i;
        if (Math.abs(now[k]! - x) > 1e-3 * Math.max(1, Math.abs(x))) {
          now[k] = x;
          changed = true;
        }
      });
      for (let r = 0; r < 3; r++) rows[n * 3 + r]!.fromArray(now, n * 12 + r * 4);
      n++;
    };
    let shadow = "-";
    scene.traverseVisible(o => {
      const l = o as THREE.SpotLight;
      if (!l.isLight || l.intensity < 1e-3 || n >= MOST) return;
      const c = l.color,
        e = l.intensity;
      p.setFromMatrixPosition(l.matrixWorld);
      if ((l as unknown as THREE.DirectionalLight).isDirectionalLight) {
        q.setFromMatrixPosition(l.target.matrixWorld);
        p.sub(q).normalize();
        const map = l.shadow.map?.depthTexture;
        if (!map) return;
        shadow = map.uuid;
        this.sunMap = map;
        this.sunMatrix.value.copy(l.shadow.matrix);
        put(p.x, p.y, p.z, 0, c.r * e, c.g * e, c.b * e, 0, 0, 0, 0, 0);
        return;
      }
      if (l.isSpotLight) q.setFromMatrixPosition(l.target.matrixWorld).sub(p).normalize();
      else q.set(0, 0, 0);
      put(
        p.x,
        p.y,
        p.z,
        l.isSpotLight ? 2 : 1,
        c.r * e,
        c.g * e,
        c.b * e,
        l.distance,
        q.x,
        q.y,
        q.z,
        l.isSpotLight ? Math.cos(l.angle) : 0,
      );
    });
    if (n !== this.count.value) {
      this.count.value = n;
      changed = true;
    }
    const s = sky.value;
    if (Math.abs(s.r - this.was.r) + Math.abs(s.g - this.was.g) + Math.abs(s.b - this.was.b) > 1e-3) {
      this.was.copy(s);
      changed = true;
    }
    // Every other frame is enough while lights move; and the sun's shadows come a frame after the sun.
    if (changed) {
      this.settle = 3;
      hold.value = 0;
    } else hold.value = Math.min(1, hold.value + 0.02);
    if (this.settle && ++this.wait >= 2) {
      this.wait = 0;
      this.settle--;
      this.turn++;
    }
    this._lightsKey = shadow;
    return `${this.turn}`;
  }
  private sunMap: THREE.DepthTexture | null = null;
  private readonly sunMatrix = uniform(new THREE.Matrix4());
  _createInjectKernel(_: unknown, index: number) {
    const v = this as any,
      occupancy = (storage as any)(v._occupancyAttribute, "uint").toReadOnly(),
      ids = (storage as any)(v._triangleIdAttribute, "uint").toReadOnly(),
      size = v._getLevelSize(0),
      voxel = v.voxelSizeNode,
      trace = createConeTracer(v, { maxSteps: 64 } as never) as any,
      tan = Math.tan((9 * Math.PI) / 180),
      { table, count, sunMap, sunMatrix } = this;
    return (Fn as any)(() => {
      If(instanceIndex.lessThan(v._voxelCountNode), () => {
        const at = v._coords(instanceIndex, size).toConst(),
          bits = occupancy.element(instanceIndex).toConst(),
          result = vec4(0).toVar();
        If(bits.notEqual(uint(0)), () => {
          const { position, normal, albedo, emissive } = v._surface(at, ids.element(instanceIndex)),
            sum = vec3(0).toVar(),
            from = position.add(normal.mul(voxel.mul(1.5))).toConst();
          Loop({ start: uint(0), end: count, type: "uint", condition: "<" } as never, ({ i }: any) => {
            const a = table.element(i.mul(3)).toConst(),
              b = table.element(i.mul(3).add(1)).toConst(),
              c = table.element(i.mul(3).add(2)).toConst();
            If(a.w.lessThan(0.5), () => {
              const ndl = dot(normal, a.xyz).toConst();
              If(ndl.greaterThan(0), () => {
                const clip = sunMatrix.mul(vec4(position.add(normal.mul(voxel)), 1)).toConst(),
                  p = clip.xyz.div(clip.w).toConst();
                const seen = sunMap
                  ? select(p.z.sub(0.002).lessThanEqual((texture as any)(sunMap, vec2(p.x, p.y.oneMinus())).r), 1, 0)
                  : float(0);
                sum.addAssign(b.xyz.mul(ndl).mul(seen));
              });
            }).Else(() => {
              const to = a.xyz.sub(position).toConst(),
                far = to.length().toConst();
              If(far.lessThan(b.w), () => {
                const dir = to.div(max(far, 1e-3)).toConst(),
                  ndl = dot(normal, dir).toConst(),
                  cone = select(a.w.greaterThan(1.5), smoothstep(c.w, c.w.add(0.3), dot(c.xyz, dir.negate())), 1);
                If(ndl.greaterThan(0), () => {
                  const falls = getDistanceAttenuation({
                      lightDistance: far,
                      cutoffDistance: b.w,
                      decayExponent: float(2),
                    } as never) as any,
                    hidden = trace(from, dir, float(tan), far.sub(voxel.mul(2))).alpha;
                  sum.addAssign(b.xyz.mul(falls.mul(ndl).mul(cone).mul(hidden.oneMinus())));
                });
              });
            });
          });
          // The pane in the roof shines by itself.
          const lit = select(emissive.x.lessThan(0), vec3(sky as any), albedo.mul(sum).div(PI)),
            full = float(countOneBits(bits) as any).div(8);
          result.assign(vec4((lit as any).mul(full), full));
        });
        (textureStore as any)(v._directTexture, at, result);
        (textureStore as any)(v._getRadianceTexture(index), at, result);
      });
    })()
      .compute(v._voxelCount)
      .setName("the hall's lights");
  }
}

/** Of a thing only the faces that a voxel can tell from nothing: leaves and beads are far smaller than one. */
function large(g: THREE.BufferGeometry, least = 0.05) {
  const p = g.getAttribute("position"),
    ix = g.index!,
    keep: number[] = [],
    v = [0, 1, 2].map(() => new THREE.Vector3());
  for (let i = 0; i < ix.count; i += 3) {
    const at = [0, 1, 2].map(k => ix.getX(i + k));
    at.forEach((k, j) => v[j]!.fromBufferAttribute(p, k));
    const area = v[1]!.sub(v[0]!).cross(v[2]!.sub(v[0]!)).length() / 2;
    if (area > least * least) keep.push(...at);
  }
  if (!keep.length) return undefined;
  const o = new THREE.BufferGeometry();
  for (const k of ["position", "uv"]) if (g.hasAttribute(k)) o.setAttribute(k, g.getAttribute(k));
  o.setIndex(keep);
  return o;
}

/** The hall for the voxels: whole colours in place of the shaders, and of each book the front. */
function model(scene: THREE.Scene, list: Book[]) {
  const to = new THREE.Scene(),
    made = new Map<THREE.Material, THREE.Material>();
  const plain = (m: THREE.MeshStandardMaterial, name: string) => {
    let q = made.get(m) as THREE.MeshStandardMaterial | undefined;
    if (!q) {
      q = new THREE.MeshStandardMaterial({ color: m.color, map: m.map, side: m.side });
      if (name.endsWith("floor")) q.color.setRGB(0.42, 0.4, 0.36);
      if (m.metalness > 0.5) q.color.multiplyScalar(0.6);
      // So the inside of closed things is not looked for, which takes long.
      q.transparent = true;
      made.set(m, q);
    }
    return q;
  };
  scene.traverse(o => {
    const m = o as THREE.InstancedMesh;
    if (!m.isMesh || /^(books|lanterns|guide|plates)|near |opal$/.test(m.name)) return;
    const mat = plain(m.material as THREE.MeshStandardMaterial, m.name);
    const kept = large(m.geometry);
    if (!kept) return;
    let c: THREE.Mesh;
    if (m.isInstancedMesh) {
      c = new THREE.InstancedMesh(kept, mat, m.count);
      (c as THREE.InstancedMesh).instanceMatrix.copy(m.instanceMatrix);
    } else c = new THREE.Mesh(kept, mat);
    c.matrixAutoUpdate = false;
    c.matrix.copy(m.matrixWorld);
    to.add(c);
  });
  // The colour of each cover is a texel of its own.
  const side = Math.ceil(Math.sqrt(list.length)),
    tints = new Uint8Array(side * side * 4),
    p = new Float32Array(list.length * 12),
    u = new Float32Array(list.length * 8),
    ix = new Uint32Array(list.length * 6),
    v = new THREE.Vector3();
  list.forEach((b, i) => {
    b.cover.forEach((c, k) => {
      tints[i * 4 + k] = Math.round((c * 0.85 + b.label[k]! * 0.15) * 255);
    });
    tints[i * 4 + 3] = 255;
    [
      [0, 0],
      [b.w, 0],
      [b.w, b.h],
      [0, b.h],
    ].forEach(([x, y], k) => {
      v.set(b.x + x!, b.y + y!, -b.back).applyMatrix4(b.at.frame);
      v.toArray(p, i * 12 + k * 3);
      u[i * 8 + k * 2] = ((i % side) + 0.5) / side;
      u[i * 8 + k * 2 + 1] = (Math.floor(i / side) + 0.5) / side;
    });
    [0, 1, 2, 0, 2, 3].forEach((k, j) => {
      ix[i * 6 + j] = i * 4 + k;
    });
  });
  const g = new THREE.BufferGeometry(),
    map = new THREE.DataTexture(tints, side, side);
  map.colorSpace = THREE.SRGBColorSpace;
  g.setAttribute("position", new THREE.BufferAttribute(p, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(u, 2));
  g.setIndex(new THREE.BufferAttribute(ix, 1));
  to.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map, transparent: true })));
  const pane = new THREE.Mesh(
    new THREE.PlaneGeometry(W - 2 * COVE, L - 2 * COVE).rotateX(Math.PI / 2),
    new THREE.MeshStandardMaterial({ transparent: true }),
  );
  (pane.material as THREE.MeshStandardMaterial).emissive.setRGB(-1, -1, -1);
  pane.position.y = ROOF;
  to.add(pane);
  return to;
}

/** What the page shows over the picture, and does when it is told to. */
export interface Page {
  hud?: HTMLCanvasElement | undefined;
  ppm: number;
  day(): void;
  book(): void;
  /** Somebody has taken over from the tour. */
  touched(): boolean;
}
/** How much of the full size is drawn: what the graphics card keeps up with. The rest comes from the pictures before. */
const SCALES = [0.8, 0.67, 0.58, 0.5, 0.42];
let resize = (_: number) => {},
  step = 1,
  since = 0,
  frames = 0,
  before = 0,
  sure = 0;

export const browser = {
  /** Looks at the time that frames take, and changes the size when it is needed. */
  pace(now: number, ready: boolean) {
    const was = step;
    this.judge(now, ready);
    if (step !== was) resize(SCALES[step]!);
  },
  judge(now: number, ready: boolean) {
    // A page in the background gets no frames, and that says nothing.
    if (!ready || now - before > 400) since = 0;
    before = now;
    if (!since) {
      since = now;
      frames = 0;
      return;
    }
    frames++;
    if (now - since < 1500) return;
    const ms = (now - since) / frames;
    since = 0;
    if (ms > 29 && step < SCALES.length - 1) {
      step += ms > 50 && step < SCALES.length - 2 ? 2 : 1;
      sure = 0;
      return;
    }
    // Back up only where there is much room, and not for ever to and fro.
    if (ms < 17.5 && step && ++sure > 6) {
      step--;
      sure = -20;
    }
  },
  show: (_: Page) => {},
  /** There is a book before the reader, or there is not. */
  reading: (_: boolean) => {},
  prepare(renderer: THREE.WebGPURenderer) {
    (renderer as any).lighting = new ClusteredLighting(MOST, 32, 24, 48);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
  },
  sun(l: THREE.DirectionalLight, size: number) {
    const c = l.shadow.camera,
      r = 20;
    c.left = c.bottom = -r;
    c.right = c.top = r;
    c.near = 20;
    c.far = 85;
    l.target.position.y = 10;
    l.shadow.mapSize.set(size, size);
    l.shadow.bias = -0.0004;
    l.shadow.normalBias = 0.03;
    l.shadow.radius = 2.5;
  },
  hour(o: Hour) {
    const c = (k: number) => (0.45 * (0.7 * o.top[k]! + 0.3 * o.low[k]!) + 0.5 * o.cloud[k]!) * o.sky;
    sky.value.setRGB(c(0), c(1), c(2));
  },
  /** Draws the scene. The result has what the rest of the film takes from three.js's own pass. */
  view(scene: THREE.Scene, camera: THREE.PerspectiveCamera, list: Book[], voxels: number) {
    scene.traverse(o => {
      const l = o as THREE.PointLight;
      if (l.isLight && !(l as unknown as THREE.DirectionalLight).isDirectionalLight) l.castShadow = false;
    });
    const first = pass(scene, camera);
    first.name = "shapes";
    first.setMRT(mrt({ output: vec4(packNormalToRGB(normalView) as any, 1), velocity }));
    const shape = first.getTextureNode(),
      normals = sample((uv: any) => unpackRGBToNormal(shape.sample(uv).rgb) as any) as any,
      depth = first.getTextureNode("depth");
    const gi = vxgi(depth, normals, scene, camera) as any;
    gi.volume = new Hall(model(scene, list), voxels);
    gi.aoDistance.value = 0;
    const main = pass(scene, camera);
    const ao = gi.getAONode().sample(screenUV).r;
    (main as any).contextNode = builtinIndirectDiffuseContext(
      vec4(gi.getGINode().sample(screenUV).rgb, 1) as any,
      // It has only the sky's reflection left to darken: indoors most of that is hidden.
      builtinAOContext(ao.mul(ao)) as any,
    );
    const smooth = taau(main.getTextureNode(), depth, first.getTextureNode("velocity"), camera) as any,
      size = gi.setSize;
    smooth.hold = hold;
    let share = 1;
    gi.setSize = (w: number, h: number) => size.call(gi, Math.floor(w * share), Math.floor(h * share));
    resize = s => {
      share = s;
      first.setResolutionScale(s);
      main.setResolutionScale(s);
    };
    resize(SCALES[step]!);
    return {
      gi,
      getTextureNode: () => smooth.getTextureNode(),
      getViewZNode: () => first.getViewZNode(),
      /**
       * Compiles the shaders of all things that are in the scene, while the page goes on. A phone that has never seen
       * them needs half a minute, and would stand still that long if the first picture asked for all of them at once.
       */
      async compile(renderer: THREE.WebGPURenderer) {
        for (const p of [first, main]) await (p as any).compileAsync(renderer);
      },
    };
  },
};
export type Browser = typeof browser;
