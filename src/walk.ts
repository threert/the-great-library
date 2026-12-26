// The reader: walks and flies about the hall, and is carried to a book and back.
import * as THREE from "three/webgpu";
import { ALONG, BAY, GALLERY, L, TIER, TIERS, TOP, W } from "./plan.ts";
import { Finder } from "./find.ts";
import type { Book } from "./shelve.ts";
import type { Wish } from "@threert/three/controls";

const V = THREE.Vector3,
  smooth = (t: number) => t * t * t * (t * (6 * t - 15) + 10);
export interface Pose {
  eye: THREE.Vector3;
  look: THREE.Vector3;
  fov: number;
}
interface Flight {
  path: THREE.CatmullRomCurve3;
  from: THREE.Quaternion;
  to: THREE.Quaternion;
  mid?: THREE.Quaternion;
  fov: [number, number];
  t: number;
  time: number;
  done?: () => void;
}

const facing = (eye: THREE.Vector3, look: THREE.Vector3) =>
  new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(eye, look, new V(0, 1, 0)));
/** How far behind the line of columns a point is: below 0 in the court. */
export const behind = (p: THREE.Vector3) => Math.max(Math.abs(p.x) - W / 2, Math.abs(p.z) - L / 2);

const STILL: Wish = { move: { x: 0, y: 0 }, rise: 0, fast: false, look: { dx: 0, dy: 0 } };
export class Reader {
  speed = new V();
  flight?: Flight | undefined;
  home?: Pose | undefined;
  at?: Book | undefined;
  yaw = 0;
  pitch = 0;
  busy = 0;
  fov = 58;
  readonly camera: THREE.PerspectiveCamera;
  constructor(camera: THREE.PerspectiveCamera) {
    this.camera = camera;
  }
  set(p: Pose) {
    this.flight = undefined;
    this.camera.position.copy(p.eye);
    this.camera.quaternion.copy(facing(p.eye, p.look));
    this.fov = p.fov;
    this.lens(p.fov);
    this.read();
  }
  private lens(f: number) {
    if (Math.abs(this.camera.fov - f) > 1e-4) {
      this.camera.fov = f;
      this.camera.updateProjectionMatrix();
    }
  }
  private read() {
    const e = new THREE.Euler().setFromQuaternion(this.camera.quaternion, "YXZ");
    this.yaw = e.y;
    this.pitch = e.x;
  }
  /** Less for a lens that shows less. */
  private turn({ dx, dy }: Wish["look"]) {
    const k = this.camera.fov / 58;
    this.yaw -= dx * k;
    this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch - dy * k));
    this.camera.quaternion.setFromEuler(new THREE.Euler(this.pitch, this.yaw, 0, "YXZ"));
  }

  /** Goes to a pose without passing through the ironwork: out by the nearest arch, across the court, in by the other. */
  go(p: Pose, time?: number, done?: () => void) {
    const a = this.camera.position.clone(),
      b = p.eye,
      pts = [a];
    const door = (q: THREE.Vector3, out: number) => {
      const side = Math.abs(q.x) - W / 2 > Math.abs(q.z) - L / 2,
        n = side ? ALONG : 4,
        t = side ? q.z : q.x,
        bay = Math.max(-(n - 1) / 2, Math.min((n - 1) / 2, Math.round(t / BAY + (n - 1) / 2) - (n - 1) / 2)) * BAY,
        s = Math.sign(side ? q.x : q.z),
        tier = Math.max(0, Math.min(TIERS - 1, Math.floor(q.y / TIER)));
      const y = Math.max(q.y, tier * TIER + 1.75),
        r = (side ? W : L) / 2 - out;
      return side
        ? new V(s * r, Math.min(y, tier * TIER + 2.4), bay)
        : new V(bay, Math.min(y, tier * TIER + 2.4), s * r);
    };
    const ia = behind(a) > -0.3,
      ib = behind(b) > -0.3,
      side = (q: THREE.Vector3) =>
        Math.abs(q.x) - W / 2 > Math.abs(q.z) - L / 2 ? Math.sign(q.x) : 2 * Math.sign(q.z),
      near =
        ia === ib &&
        a.distanceTo(b) < 7 &&
        (!ia || (Math.floor(a.y / TIER) === Math.floor(b.y / TIER) && side(a) === side(b)));
    if (!near) {
      if (ia) pts.push(door(a, 0.0), door(a, 1.6));
      if (ib) pts.push(door(b, 1.9), door(b, 0.0));
    }
    pts.push(b.clone());
    const kept = pts.filter((q, i) => !i || q.distanceTo(pts[i - 1]!) > 0.05);
    if (kept.length < 2) kept.push(b.clone().addScalar(1e-3));
    const path = new THREE.CatmullRomCurve3(kept, false, "centripetal"),
      len = path.getLength();
    // On the way one looks to where one goes, a little ahead of the turn.
    const mid = !near && len > 6 ? facing(kept[Math.floor((kept.length - 1) / 2)]!, p.look) : undefined;
    this.flight = {
      path,
      from: this.camera.quaternion.clone(),
      to: facing(p.eye, p.look),
      ...(mid ? { mid } : {}),
      fov: [this.camera.fov, p.fov],
      t: 0,
      time: time ?? Math.min(6.5, Math.max(1.2, 1.4 + len * 0.17)),
      ...(done ? { done } : {}),
    };
  }
  /** Before a spine, close enough to read it. */
  static before(b: Book, away = 0.42): Pose {
    const { at, out } = Finder.spine(b),
      eye = at.clone().addScaledVector(out, away);
    eye.y += 0.05;
    eye.x += out.z * 0.1;
    eye.z -= out.x * 0.1;
    return { eye, look: at, fov: 42 };
  }
  pose(): Pose {
    const c = this.camera;
    return {
      eye: c.position.clone(),
      look: c.position.clone().add(new V(0, 0, -5).applyQuaternion(c.quaternion)),
      fov: c.fov,
    };
  }
  open(b: Book, time?: number) {
    if (!this.at) this.home = this.pose();
    this.at = b;
    this.go(Reader.before(b), time);
  }
  back() {
    if (this.home) {
      this.go(this.home);
      this.home = undefined;
      this.at = undefined;
    }
  }

  step(dt: number, { move, rise, fast, look }: Wish = STILL) {
    // Whoever wants to go or look somewhere does so at once, also in the middle of a flight.
    if (this.flight && (move.x || move.y || rise || look.dx || look.dy)) {
      this.flight = this.at = this.home = undefined;
      this.fov = 58;
      this.read();
    }
    const f = this.flight,
      c = this.camera;
    if (f) {
      f.t = Math.min(1, f.t + dt / f.time);
      const s = smooth(f.t);
      f.path.getPointAt(s, c.position);
      if (f.mid) {
        const q = smooth(Math.min(1, s / 0.62)),
          r = smooth(Math.max(0, (s - 0.3) / 0.7));
        c.quaternion.slerpQuaternions(f.from, f.mid, q).slerp(f.to, r);
      } else c.quaternion.slerpQuaternions(f.from, f.to, s);
      this.lens(f.fov[0] + (f.fov[1] - f.fov[0]) * s);
      if (f.t >= 1) {
        this.flight = undefined;
        this.fov = f.fov[1];
        this.read();
        f.done?.();
      }
      return;
    }
    if (look.dx || look.dy) this.turn(look);
    const w = new V(move.x, 0, -move.y);
    if (w.lengthSq() || rise) {
      this.at = undefined;
      this.home = undefined;
    }
    w.applyQuaternion(c.quaternion);
    w.y += rise;
    if (w.lengthSq() > 1) w.normalize();
    // Slower near the books, to look at them.
    const pace = 2.6 * (fast ? 3 : 1) * (behind(c.position) > 0.9 ? 0.45 : 1);
    this.speed.lerp(w.multiplyScalar(pace), 1 - Math.exp(-dt * 7));
    const was = c.position.clone();
    c.position.addScaledVector(this.speed, dt);
    this.hold(was);
    if (!this.at && Math.abs(c.fov - this.fov) > 0.01) this.lens(c.fov + (this.fov - c.fov) * (1 - Math.exp(-dt * 6)));
  }
  /** Walls, floors, columns and railings. */
  private hold(was: THREE.Vector3) {
    const p = this.camera.position,
      m = GALLERY - 0.22;
    p.x = Math.max(-W / 2 - m, Math.min(W / 2 + m, p.x));
    p.z = Math.max(-L / 2 - m, Math.min(L / 2 + m, p.z));
    p.y = Math.max(0.35, Math.min(TOP + 1.2, p.y));
    if (behind(p) > -0.25) {
      const tier = Math.min(TIERS - 1, Math.floor(p.y / TIER)),
        y = tier * TIER;
      p.y = Math.max(y + 0.35, Math.min(y + (behind(p) > 0.15 ? 3.25 : 2.75), p.y));
      if (Math.abs(behind(p)) < 0.25) {
        // In an arch: over the railing, between the columns.
        const side = Math.abs(p.x) - W / 2 > Math.abs(p.z) - L / 2,
          t = side ? p.z : p.x,
          half = (side ? ALONG : 4) % 2 ? 0.5 : 0,
          q = (((t / BAY + half + 100) % 1) + 1) % 1,
          d = Math.min(q, 1 - q) * BAY;
        if (d < 0.34 && behind(was) * behind(p) !== 0) p.copy(was);
        else if (tier) p.y = Math.max(p.y, y + 1.12);
      }
    }
  }
}
/** The tour: what one sees who does nothing. */
export const TOUR: { eye: number[]; look: number[]; fov: number; time: number }[] = [
  { eye: [0.4, 1.75, L / 2 - 0.6], look: [-0.8, 8.2, -6], fov: 72, time: 0 },
  { eye: [1.6, 11.2, 5.0], look: [-3.6, 7.6, -9], fov: 64, time: 11 },
  { eye: [-W / 2 - 0.8, TIER * 2 + 1.7, 6.4], look: [-W / 2 - 1.15, TIER * 2 + 1.5, -6], fov: 56, time: 8 },
  { eye: [-W / 2 - 0.62, TIER * 2 + 1.62, 1.4], look: [-W / 2 - 1.8, TIER * 2 + 1.58, 0.1], fov: 46, time: 6 },
];
