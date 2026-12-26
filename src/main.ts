// The Great Library: 78,572 books, one for every text of Project Gutenberg, each with a spine of its own, all in memory at once.
import * as THREE from "three/webgpu";
import { createWalkControls, inputScheme } from "@threert/three/controls";
import { equirectUV, pass, texture } from "three/tsl";
import { cases, L, TIER, TIERS, W } from "./plan.ts";
import { pack, shelve, type Book, type Catalog } from "./shelve.ts";
import { faces, glyphs } from "./glyphs.ts";
import { atlas } from "./spines.ts";
import * as books from "./books.ts";
import { Close } from "./close.ts";
import { FINEST, MODEST, REST, density, room } from "./fit.ts";
import { hall } from "./hall.ts";
import { furnish, subjects } from "./furnish.ts";
import { materials, lampPower, lampTiers } from "./materials.ts";
import { HOURS, Sky, moment, sunAt, type Hour } from "./sky.ts";
import { air, beams, develop, look, meter } from "./air.ts";
import { Finder } from "./find.ts";
import { Hud } from "./hud.ts";
import { Reader, TOUR, behind, type Pose } from "./walk.ts";
import { Guide, Lanterns, day } from "./show.ts";
import { BURST, Take, type Stage } from "./take.ts";
import { say } from "./words.ts";
import { lean, once } from "./lean.ts";
import type { Browser } from "./browser.ts";
declare const ThreeRT: {
  capabilities: { memory?: readonly string[] };
  memory?: { footprint(): number | null; availableGpu?(): number | null };
};
/** Only in a browser, which has no ray tracing: other light, put here by src/web.ts. */
const web: Browser | undefined = (globalThis as any).BROWSER;
if (!ThreeRT.memory?.availableGpu) throw new Error("This scene needs ThreeRT 0.6.10 or later. Please update ThreeRT.");

/**
 * The spines are as fine as the memory left on the computer allows, unless told otherwise: `ppm`, pixels for a metre of
 * spine, or `budget`, the GiB that the program may take in all.
 * `view`: a still from one place, without the tour. `pace`: layers of spines printed in a frame. `take`: the film.
 * `step`: seconds from one frame to the next, and `from`: the second it begins with, both for a film.
 */
const VIEW = {
  ppm: 0,
  budget: 0,
  hour: "morning",
  view: "" as string | number[][],
  scale: 1,
  hybrid: {},
  hud: true,
  near: 7,
  /** Pixels along a side: of a texture of spines, and at most of the other pictures. */
  size: 4096,
  images: 2048,
  /** In a browser: pixels along a side of the sun's shadows, and voxels along the hall. */
  shadow: 4096,
  voxels: 144,
  pace: 2,
  split: 0,
  glow: true,
  book: "",
  find: "",
  take: false,
  step: 0,
  from: 0,
  ...(globalThis as any).VIEW,
};
const SIZE = VIEW.size,
  still = !!VIEW.view || !!VIEW.book;
const renderer = new THREE.WebGPURenderer({
  antialias: false,
  hybrid: {
    quality: "high",
    nearLights: true,
    maxShadowLights: 4,
    ...(still || VIEW.step
      ? { renderScale: 0.67 }
      : { renderScale: 0.58, targetFps: 40, minRenderPixels: 960 * 540 /* The engine keeps to it on Vulkan only. */ }),
    ...VIEW.hybrid,
  },
} as never);
document.body.appendChild(renderer.domElement);
web?.prepare(renderer);
renderer.toneMapping = THREE.NoToneMapping;
/** The picture has at most the pixels of 1080p; the system scales it to a finer screen. */
const ratio = () => Math.min(devicePixelRatio, 2, Math.sqrt((1920 * 1080) / (innerWidth * innerHeight))) * VIEW.scale;
const fit = () => {
  renderer.setPixelRatio(ratio());
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  hud.size(innerWidth, innerHeight, web ? Math.min(devicePixelRatio, 2) : ratio());
};
const scene = new THREE.Scene(),
  camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, 0.04, 90),
  hud = new Hud(),
  reader = new Reader(camera);
await renderer.init();
if (web) lean(renderer);
fit();
addEventListener("resize", fit);
const device = (renderer.backend as any).device as GPUDevice,
  /** What the program takes, and what the GPU can still take: null where nobody says, as in a browser. */
  held = () => (ThreeRT.capabilities.memory?.includes("gpu") ? ThreeRT.memory!.footprint() : null), // Without the GPU's share the number says nothing of the spines.
  left = () => ThreeRT.memory!.availableGpu!();
if (!device.features.has("texture-compression-bc"))
  throw new Error("This scene is for computers: it needs a graphics chip with BC textures.");
let t = performance.now();
const lap = (s: string) => {
  const n = performance.now();
  console.log(`${s}: ${(n - t).toFixed(0)} ms`);
  t = n;
};

// ---- What there is
const [cat] = await Promise.all([fetch("assets/catalog.json").then(r => r.json()) as Promise<Catalog>, faces()]),
  { M, T } = await materials(VIEW.images);
lap("catalogue, typefaces, materials");
const all = cases(),
  { books: list, subject } = shelve(cat, all);
subject.forEach((v, k) => subjects.set(k, v));
lap("shelves");
const place = hall(scene, M, all),
  more = await furnish(scene, M, all, place.many, VIEW.images);
lap("hall and furniture");
const type = glyphs(cat);
const free = left(),
  total = VIEW.budget * 2 ** 30 || (free === null ? MODEST : 0);
device.pushErrorScope("out-of-memory");
let ppm = VIEW.ppm || density(total ? total - REST : room(free!, held() ?? 0)),
  ends = pack(list, SIZE, ppm),
  spines = atlas(device, type, cat, list, ends, SIZE, ppm);
while ((await device.popErrorScope()) && ppm > 256) {
  // There is no room for these after all: coarser ones, then.
  spines.free();
  device.pushErrorScope("out-of-memory");
  ppm = density(spines.bytes / 3);
  ends = pack(list, SIZE, ppm);
  spines = atlas(device, type, cat, list, ends, SIZE, ppm);
}
const cover = books.material(spines, T.leather!);
console.log(
  `${ppm} pixels per metre: ${spines.layers} layers, ${(spines.bytes / 2 ** 30).toFixed(2)} GiB of spines, with ${free === null ? "?" : (free / 2 ** 30).toFixed(2)} GiB left before`,
);
lap("letters");
const finder = new Finder(cat, list, all);

// ---- Light
const sun = new THREE.DirectionalLight();
sun.castShadow = true;
sun.userData.angularDiameter = 0.8;
scene.add(sun, sun.target);
web?.sun(sun, VIEW.shadow);
const lamps: [THREE.SpotLight | THREE.PointLight, number][] = [];
const lamp = (at: THREE.Vector3, power: number, reach: number, angle: number, shadow: boolean, size: number) => {
  const c = new THREE.Color(1, 0.79, 0.57),
    s = angle ? new THREE.SpotLight(c, 1, reach, angle, 0.35, 2) : new THREE.PointLight(c, 1, reach, 2);
  s.position.copy(at);
  if (s instanceof THREE.SpotLight) {
    s.target.position.copy(at).y -= 1;
    scene.add(s.target);
  }
  s.castShadow = shadow;
  s.userData.radius = size;
  scene.add(s);
  lamps.push([s, power]);
};
for (const { at } of place.lamps) lamp(at, 34, 5.2, 1.42, true, 0.11);
for (const l of more) lamp(l.at, l.power * 34, l.reach, l.angle, l.angle > 0, 0.1);
/** A small lamp the reader holds to a book: the lowest shelves get little from the ceiling. */
const torch = new THREE.PointLight(new THREE.Color(1, 0.83, 0.64), 0, 2.4, 2);
torch.userData.radius = 0.06;
scene.add(torch);
function hold(dt: number) {
  const b = reader.at,
    on = b && !take && (still || !reader.flight || reader.flight.t > 0.6) ? 1.1 * lampPower.value : 0;
  torch.intensity += (on - torch.intensity) * (still ? 1 : 1 - Math.exp(-dt * 3));
  if (!b) return;
  const { at, out } = Finder.spine(b);
  torch.position.copy(at).addScaledVector(out, 0.46);
  torch.position.x -= out.z * 0.34;
  torch.position.z += out.x * 0.34;
  torch.position.y += 0.2;
}
const lanterns = new Lanterns(scene, place.lamps, M.brass!),
  guide = new Guide(scene);
const heaven = new Sky();
scene.environment = heaven.map;
// As a picture that is read directly: a background is turned into a cube once, and would not follow the hours.
scene.backgroundNode = texture(heaven.map, equirectUV());
let light: Hour = HOURS[VIEW.hour]!,
  change: { from: Hour; to: Hour; t: number; seconds: number } | undefined;
function shine(o: Hour) {
  light = o;
  heaven.paint(o);
  lampPower.value = o.lamps;
  sun.color.setRGB(...o.sunColor);
  sun.intensity = o.sunPower;
  web?.hour(o);
  sun.position.copy(sunAt(o)).multiplyScalar(60);
  air.sun.value.copy(sunAt(o));
  air.light.value.set(...o.sunColor).multiplyScalar(o.sunPower * 0.13 * (o.dust ?? 1));
  air.haze.value
    .set(...o.top)
    .lerp(new THREE.Vector3(...o.low), 0.5)
    .multiplyScalar(o.sky * 0.03);
  for (const [l, p] of lamps)
    l.intensity = p * o.lamps * Math.max(0, Math.min(1, lampTiers.value - Math.floor(l.position.y / TIER)));
}
shine(light);
/** `share` of a day has passed, and it is `s` seconds since the lanterns came out of a point. */
function turn(share: number, s: number, from: THREE.Vector3) {
  const h = day(share);
  lampTiers.value = s < 0 ? (h.lamps ? TIERS : 0) : lanterns.at(s, from, camera.position);
  shine(s < 0 ? h : { ...h, lamps: HOURS.night!.lamps });
}
/** Seconds since the reader let a day pass: it ends in the dark, and then the lanterns come. */
let passing: number | undefined;
const LONG = 8.5,
  WAIT = 0.6,
  MIDDLE = new THREE.Vector3(0, 10, -1);
function show(dt: number) {
  if (passing === undefined) return;
  passing += dt;
  if (passing < 0) return;
  const s = passing - LONG - WAIT;
  turn(passing / LONG, s, MIDDLE);
  if (s < Lanterns.END) return;
  passing = undefined;
  shine(HOURS.night!);
}
const tomorrow = () => {
  at("morning", 1);
  passing = -1.1;
};
/** Another time of day comes, in some seconds. */
const at = (name: string, seconds = 3) => {
  if (passing !== undefined) {
    passing = undefined;
    lampTiers.value = lanterns.at(1e9, MIDDLE, camera.position);
  }
  change = { from: light, to: HOURS[name]!, t: 0, seconds };
};
function daylight(dt: number) {
  if (!change) return;
  const c = change;
  c.t = Math.min(1, c.t + dt / c.seconds);
  shine(c.t < 1 ? moment(c.from, c.to, c.t * c.t * (3 - 2 * c.t)) : c.to);
  if (c.t === 1) change = undefined;
}

// ---- The books come layer by layer, and the shelves fill from the ground floor up.
interface Shelf {
  mesh: THREE.Mesh;
  run: Book[];
  near?: THREE.BufferGeometry | undefined;
  far: THREE.BufferGeometry;
  box: THREE.Box3;
  fine: boolean;
}
const shelves: Shelf[] = [],
  /** So many books at most are one thing: whoever comes near gets the details of these, and not of half the library. */
  PIECE = 700;
let printed = 0,
  close: Close | undefined,
  /** The shelves that leave some of their books to `close`. */
  pieces: Shelf[] = [];
function fill() {
  const from = shelved();
  spines.bake(printed++);
  for (let i = from; i < shelved(); i += PIECE) {
    const run = list.slice(i, Math.min(i + PIECE, shelved())),
      far = books.geometry(run, SIZE, ppm, false);
    if (web) once(far);
    const mesh = new THREE.Mesh(far, cover);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.name = `books ${shelves.length}`;
    scene.add(mesh);
    shelves.push({ mesh, run, far, box: far.boundingBox!, fine: false });
  }
  if (printed === spines.layers) {
    void device.queue.onSubmittedWorkDone().then(() => {
      spines.done();
      if (web && ppm < FINEST) close = new Close(scene, device, type, cat, T.leather!);
      type.free();
      lap("all spines printed and shelved");
    });
  }
}
/** Near books have their bands and curves, made when one comes near; those farther off are plain. */
function detail(dt: number, most = 1) {
  const without = (s: Shelf) => {
    const near = s.near;
    s.near = books.geometry(close ? s.run.filter(b => !close!.shown.has(b)) : s.run, SIZE, ppm, true);
    if (web) once(s.near);
    if (s.mesh.geometry === near) s.mesh.geometry = s.near;
    near?.dispose();
  };
  if (close) {
    // Where one looks: at a book, or at what is before one in a gallery.
    const b = reader.at,
      p = b
        ? Finder.spine(b).at
        : camera.position.clone().add(new THREE.Vector3(0, 0, -0.7).applyQuaternion(camera.quaternion)),
      about = shelves.filter(s => s.box.distanceToPoint(p) < 1.2),
      was = pieces;
    if ((b || behind(camera.position) > 0) && close.look(p, dt, () => about.flatMap(s => s.run))) {
      pieces = about.filter(s => s.run.some(b => close!.shown.has(b)));
      for (const s of new Set([...was, ...pieces])) if (s.near) without(s);
    }
    close.mesh.visible = pieces.length > 0 && pieces.every(s => s.fine);
  }
  for (const s of shelves) {
    const d = s.box.distanceToPoint(camera.position),
      fine = d < (s.fine ? VIEW.near + 2 : VIEW.near);
    if (fine && !s.near) {
      if (most-- <= 0) continue;
      without(s);
    }
    if (fine !== s.fine) {
      s.fine = fine;
      s.mesh.geometry = fine ? s.near! : s.far;
    } else if (!fine && s.near && d > VIEW.near + 6) {
      s.near.dispose();
      s.near = undefined;
    }
  }
}
const shelved = () => (printed ? ends[printed - 1]! : 0);

// ---- What the reader does
const VIEWS: Record<string, [number[], number[], number?]> = {
  court: [[0.4, 1.75, L / 2 - 0.4], [-0.8, 8.2, -6], 72],
  high: [[W / 2 - 0.55, 3 * TIER + 1.72, L / 2 - 1.6], [-W / 2, TIER * 1.7, -L / 2 + 4], 66],
  gallery: [[-W / 2 - 0.85, TIER + 1.65, 6.6], [-W / 2 - 1.2, TIER + 1.5, -8], 55],
  shelf: [[-W / 2 - 0.55, TIER + 1.55, 1.2], [-W / 2 - 1.75, TIER + 1.5, 0.4], 50],
  spine: [[-W / 2 - 1.33, TIER + 1.62, 0.3], [-W / 2 - 1.75, TIER + 1.6, 0.22], 40],
  across: [[-W / 2 - 0.25, 2 * TIER + 1.65, 0.7], [W / 2, 2 * TIER + 1.2, -1.5], 50],
  table: [[0.6, 1.5, 3.2], [3.6, 0.75, 1.0], 48],
  up: [[0, 1.6, 3], [0, 20, -1.5], 84],
  column: [[-W / 2 + 1.4, TIER + 2.6, 1.0], [-W / 2, TIER + 2.75, 0], 48],
  desk: [[1.9, 1.32, 2.7], [2.5, 0.8, 1.7], 40],
  corner: [[W / 2 - 3.5, TIER * 2 + 1.8, L / 2 - 4], [W / 2 + 1.5, TIER * 2 + 1.2, L / 2 + 1.5], 55],
  plate: [[-W / 2 - 0.2, TIER + 2.4, 0.5], [-W / 2 - 1.75, TIER + 2.95, 0], 40],
};
const pose = ([e, l, fov]: [number[], number[], number?]): Pose => ({
  eye: new THREE.Vector3(...e),
  look: new THREE.Vector3(...l),
  fov: fov ?? 58,
});
let pointed: Book | undefined,
  search: { text: string; list: Book[]; at: number } | undefined,
  compare = VIEW.split,
  split = VIEW.split,
  tour = still ? -1 : 0,
  rest = 0,
  title = 1;
const any = () => list[Math.floor(Math.random() * list.length)]!;
const visit = (b: Book, time?: number) => {
  pointed = b;
  reader.open(b, time);
};
/** The program shows itself around until somebody touches it: the court, a gallery, then books at random. */
function wander(dt: number) {
  if (tour < 0 || reader.flight) return;
  if (tour < TOUR.length - 1) {
    const s = TOUR[++tour]!;
    reader.go(pose([s.eye, s.look, s.fov]), s.time);
    return;
  }
  if (shelved() < list.length || (rest += dt) < 3.5) return;
  rest = 0;
  reader.at = undefined;
  tour++;
  visit(tour === TOUR.length ? finder.search("pride and prejudice")[0]! : any());
}
const mine = () => {
  tour = -1;
};
if (Array.isArray(VIEW.view)) reader.set(pose(VIEW.view as never));
else reader.set(pose(VIEWS[VIEW.view || "court"]!));
if (VIEW.book) {
  const b = finder.search(VIEW.book)[0];
  if (b) {
    reader.set(Reader.before(b));
    reader.at = pointed = b;
    const layer = (spines.bytes / spines.layers) * b.layer;
    console.log(
      `"${cat.titles[b.n]}" is in layer ${b.layer} of ${spines.layers}, ${(layer / 2 ** 30).toFixed(2)} GiB into the spines, ${((b.layer * 1.3333 * 2 ** 24) / 2 ** 30).toFixed(2)} GiB into each texture`,
    );
  }
}
if (VIEW.find) search = { text: VIEW.find, list: finder.search(VIEW.find), at: 0 };

const caster = new THREE.Raycaster(),
  /** The book at a point of the page. */
  under = (x: number, y: number) => {
    caster.setFromCamera(new THREE.Vector2((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2), camera);
    return finder.pick(caster.ray);
  };
const canvas = renderer.domElement;
/** The line of the comparison is taken before anything else. */
let line: number | undefined;
canvas.addEventListener("pointerdown", e => {
  if (split <= 0.01 || Math.abs(e.clientX - split * innerWidth) > 16) return;
  line = e.pointerId;
  e.preventDefault();
});
addEventListener("pointermove", e => {
  if (e.pointerId === line) compare = split = Math.max(0.03, Math.min(0.97, e.clientX / innerWidth));
  else if (!e.buttons && !reader.flight && !reader.at && tour < 0) pointed = under(e.clientX, e.clientY);
});
for (const over of ["pointerup", "pointercancel"] as const)
  addEventListener(over, e => {
    if (e.pointerId === line) line = undefined;
  });
canvas.addEventListener(
  "wheel",
  e => {
    mine();
    reader.fov = Math.max(14, Math.min(80, camera.fov * Math.exp(e.deltaY * 0.0012)));
    if (!reader.flight) {
      camera.fov = reader.fov;
      camera.updateProjectionMatrix();
    }
    e.preventDefault();
  },
  { passive: false },
);
const take = VIEW.take ? new Take() : undefined;
/** The film presses the keys that a reader would. */
const stage: Stage = {
  key: key => dispatchEvent(new KeyboardEvent("keydown", { key })),
  book: words => {
    reader.at = pointed = words ? finder.search(words)[0] : undefined;
  },
};
const hours = Object.keys(HOURS);
addEventListener("keydown", e => {
  if (e.metaKey || e.ctrlKey) return;
  if (search) {
    if (e.key === "Escape") search = undefined;
    else if (e.key === "Enter") {
      const b = search.list[search.at];
      if (b) {
        search = undefined;
        visit(b);
      }
    } else if (e.key === "ArrowDown") search.at = Math.min(search.list.length - 1, search.at + 1);
    else if (e.key === "ArrowUp") search.at = Math.max(0, search.at - 1);
    else {
      if (e.key === "Backspace") search.text = [...search.text].slice(0, -1).join("");
      else if ([...e.key].length === 1) search.text += e.key;
      else return;
      search.list = finder.search(search.text);
      search.at = 0;
    }
    e.preventDefault();
    return;
  }
  mine();
  if (e.key === "/") {
    search = { text: "", list: [], at: 0 };
    e.preventDefault();
  } else if (e.code === "Space") visit(any());
  else if (e.key === "Escape") {
    if (reader.at) {
      reader.back();
      pointed = undefined;
    }
  } else if (e.code === "KeyC" && level) compare = compare ? 0 : 0.5;
  else if (e.code === "KeyH") hud.visible = !hud.visible;
  else if (e.code === "KeyT") tomorrow();
  else if (/^Digit[1-4]$/.test(e.code)) at(hours[+e.code[5]! - 1]!);
});
/** After the page's own keys: what is typed into the search is not for walking. */
const controls = createWalkControls(canvas, {
  tap(x, y) {
    mine();
    const b = under(x, y);
    if (b && b !== reader.at) visit(b);
    else if (reader.at) {
      reader.back();
      pointed = undefined;
    }
  },
});

/** How coarse the spines are at best in a process of 4 GiB. That is generous: it leaves out that the hall, the rays and the frame take 2.7 GiB. */
let level = 0;
while (spines.bytes / 4 ** level > 4 * 2 ** 30) level++;

// ---- Every frame
const view = web ? web.view(scene, camera, list, VIEW.voxels) : pass(scene, camera);
if ("renderTarget" in view) view.renderTarget.texture.userData.threeRTMainView = true; // The engine does not look into Fn for it.
const gauge = meter(view),
  pipeline = new THREE.RenderPipeline(
    renderer,
    develop(beams(view, camera).mul(look.exposure), VIEW.hud && !web ? hud.node : undefined, VIEW.glow, gauge.node),
  );
pipeline.outputColorTransform = false;
let last = 0,
  n = 0,
  clock = VIEW.from,
  used = held(),
  spare = free,
  eye = 0,
  bright = 0,
  seen = false,
  told = 0;
const times: number[] = [];
if (still || take) {
  while (printed < spines.layers) {
    fill();
    if (printed % 8 === 0) await device.queue.onSubmittedWorkDone();
  }
}
if ("compile" in view) {
  if (!printed) fill(); // For the books' own shaders.
  await view.compile(renderer);
  lap("shaders");
}
web?.show({
  hud: VIEW.hud ? hud.canvas : undefined,
  ppm,
  day: tomorrow,
  book: () => (mine(), visit(any())),
  touched: () => tour < 0,
});
renderer.setAnimationLoop(() => {
  const now = performance.now(),
    dt = VIEW.step || Math.min(0.1, (now - (last || now)) / 1000);
  last = now;
  times.push(dt * 1000);
  web?.pace(now, printed === spines.layers);
  web?.reading(!!reader.at);
  if (times.length > 120) times.shift();
  for (let k = 0; k < VIEW.pace && printed < spines.layers; k++) fill();
  clock += dt;
  if (take) {
    take.play(clock, stage);
    reader.set(take.pose(clock));
    compare = split = take.line(clock);
    title = take.title(clock);
    const { at, power } = take.guide(clock);
    guide.at(at, power);
    turn(take.day(clock), clock - BURST.t, BURST.at);
  } else {
    const wish = controls.read(dt);
    if (wish.move.x || wish.move.y || wish.rise) {
      mine();
      pointed = undefined;
    } else if (wish.look.dx || wish.look.dy) mine();
    wander(dt);
    reader.step(dt, wish);
  }
  daylight(dt);
  show(dt);
  hold(dt);
  detail(dt, still ? 1e9 : 1);
  if (n % 3 === 0) place.many[(n / 3) % place.many.length]!.update(camera.position);
  if (!n) for (const m of place.many) m.update(camera.position);
  // The eye gets used to the light: most of the way, so that a gallery stays dimmer than the court. Sooner to brightness than to the dark.
  if (n % 6 === 3)
    gauge.read(renderer, mean => {
      bright = mean;
    });
  const { exposure } = light,
    want = bright ? exposure * Math.min(2.6, Math.max(0.42, (0.088 / (bright * exposure)) ** 0.72)) : exposure;
  eye = eye && bright && seen ? eye + (want - eye) * (1 - Math.exp(-dt * (want < eye ? 6 : 2))) : want;
  seen ||= !!bright;
  look.exposure.value = eye * (take?.dim(clock) ?? 1);
  split += (compare - split) * (1 - Math.exp(-dt * 6));
  if (compare === 0 && split < 0.002) split = 0;
  books.budget.split.value = split;
  if (n % 15 === 0) [used, spare] = [held(), left()];
  if (printed === spines.layers) books.budget.mip.value = level;
  if (!take)
    title = Math.max(0, title - (printed === spines.layers && (tour < 0 || tour >= TOUR.length) ? dt / 1.5 : 0));
  if (still) title = VIEW.view === "court" ? 1 : 0;
  const info = (b: Book) => ({ title: cat.titles[b.n]!, author: cat.authors[cat.author[b.n]!] ?? "" }),
    b = pointed,
    w = b && finder.where(b);
  hud.draw({
    bytes: used,
    left: spare,
    spines: (spines.bytes * printed) / spines.layers,
    full: spines.bytes,
    layers: spines.layers,
    size: SIZE,
    books: list.length,
    shelved: shelved(),
    book: b && w && { ...info(b), place: say.place(w.tier, w.press, w.shelf, cat.id[b.n]!) },
    near: !!reader.at && !take,
    split,
    ppm: [ppm / 2 ** level, ppm],
    find: search && { text: search.text, list: search.list.map(info), at: search.at },
    keys: tour < 0 && !take,
    touch: inputScheme() === "touch",
    small: !level,
    title,
  });
  pipeline.render();
  n++;
  if (now - told > 5000 && n > 30) {
    told = now;
    const s = (renderer as any).getHybridStats?.(),
      sorted = [...times].sort((a, b) => a - b);
    console.log(`light ${bright.toFixed(3)}, exposure ${eye.toFixed(2)}`);
    console.log(
      `frame ${sorted[sorted.length >> 1]!.toFixed(1)} ms, slowest ${sorted[sorted.length - 1]!.toFixed(0)} ms, memory ${used ? (used / 2 ** 30).toFixed(2) : "?"} GiB, ${spare === null ? "?" : (spare / 2 ** 30).toFixed(2)} left, mip ${level}`,
      JSON.stringify(
        s && {
          active: s.active,
          why: s.rasterReason,
          tri: s.triangles,
          lights: s.lights,
          skipped: s.skippedMeshes,
          partial: s.partialMaterials,
          fallback: s.fallbackMaterials,
          gpu: s.viewGpuMs,
          dyn: s.dynamicResolution,
          level: s.rayBudgetLevel,
          rw: s.renderWidth,
        },
      ),
    );
  }
});
