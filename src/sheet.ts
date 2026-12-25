// One layer of the atlas, flat: PRELUDE='globalThis.VIEW={layer:3,x:0,y:0,span:1}'
import * as THREE from "three/webgpu";
import { texture, uv, vec2, vec3, int, float, dot, normalize, sqrt, max } from "three/tsl";
import { cases } from "./plan.ts";
import { shelve, pack } from "./shelve.ts";
import { faces, glyphs } from "./glyphs.ts";
import { atlas } from "./spines.ts";
const VIEW = { layer: 0, x: 0, y: 0, span: 1, ppm: 2048, ...(globalThis as any).VIEW };
const renderer = new THREE.WebGPURenderer();
renderer.setSize(innerWidth, innerHeight);
await renderer.init();
const device = (renderer.backend as any).device as GPUDevice;
let t = performance.now();
const lap = (s: string) => {
  const n = performance.now();
  console.log(s, (n - t).toFixed(0), "ms");
  t = n;
};
const cat = await (await fetch("assets/catalog.json")).json();
lap("catalogue");
await faces();
const type = glyphs(cat);
lap("letters");
const { books } = shelve(cat, cases());
const ends = pack(books, 4096, VIEW.ppm);
lap("shelves");
const from = VIEW.layer ? ends[VIEW.layer - 1]! : 0,
  part = books.slice(from, ends[VIEW.layer]!);
const a = atlas(device, type, cat, part, [part.length], 4096, VIEW.ppm);
lap("pipelines");
a.bake(0);
lap("set");
await device.queue.onSubmittedWorkDone();
lap("a layer");
const scene = new THREE.Scene(),
  camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1),
  m = new THREE.MeshBasicNodeMaterial();
const at = vec2(uv().x, uv().y.oneMinus()).mul(VIEW.span).add(vec2(VIEW.x, VIEW.y)),
  c = texture(a.colour, at).depth(int(0)),
  n = (texture(a.normal, at).depth(int(0)) as any).rg.mul(2).sub(1);
const N = vec3(n, sqrt(max(float(1).sub(dot(n, n)), 0))),
  l = normalize(vec3(-0.5, 0.6, 0.65)),
  h = normalize(l.add(vec3(0, 0, 1)));
m.colorNode = (c as any).rgb.mul(dot(N, l).max(0).mul(1.3).add(0.25)).add(
  vec3(0.95, 0.7, 0.3)
    .mul((c as any).a)
    .mul(dot(N, h).max(0).pow(30)),
);
scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m));
renderer.toneMapping = THREE.NoToneMapping;
renderer.setAnimationLoop(() => renderer.render(scene, camera));
