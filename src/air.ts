// The air of the hall: sunlight through the glass roof that dust makes visible; and how the picture is developed.
import * as THREE from "three/webgpu";
import { bloom } from "three/addons/tsl/display/BloomNode.js";
import {
  Fn,
  Loop,
  abs,
  clamp,
  dot,
  float,
  fract,
  max,
  min,
  mix,
  pow,
  renderOutput,
  log2,
  rtt,
  vec2,
  screenCoordinate,
  sin,
  smoothstep,
  uniform,
  uv,
  vec3,
  vec4,
} from "three/tsl";
import { L, SKY, W } from "./plan.ts";
import { COVE } from "./hall.ts";

export const air = {
  sun: uniform(new THREE.Vector3(0, 1, 0)),
  light: uniform(new THREE.Vector3()),
  haze: uniform(new THREE.Vector3()),
  dust: uniform(0.0055),
};
const HX = W / 2 - COVE,
  HZ = L / 2 - COVE,
  STEPS = 40;

type F = THREE.Node<"float">;
/** The picture as light, with the beams in it. */
export function beams(view: any, camera: THREE.PerspectiveCamera) {
  const world = uniform(camera.matrixWorld),
    lens = uniform(new THREE.Vector2()),
    depth = view.getViewZNode() as F;
  lens.onRenderUpdate(() => {
    lens.value.set(camera.aspect * Math.tan((camera.fov * Math.PI) / 360), Math.tan((camera.fov * Math.PI) / 360));
  });
  // Haze is soft: half the lines and columns are enough.
  const haze = rtt(
    Fn(() => {
      const q = (uv() as any).mul(2).sub(1),
        ray = vec3(q.x.mul(lens.x), q.y.negate().mul(lens.y), -1).toVar(),
        far = min(depth.negate(), 60).toVar();
      const eye = world.mul(vec4(0, 0, 0, 1)).xyz.toVar(),
        dir = world.mul(vec4(ray, 0)).xyz.toVar();
      // Only the part of the ray in the court: a box, above which is the sky.
      const lo = vec3(-W / 2, 0, -L / 2)
          .sub(eye)
          .div(dir),
        hi = vec3(W / 2, SKY, L / 2)
          .sub(eye)
          .div(dir),
        near3 = min(lo, hi),
        far3 = max(lo, hi);
      const t0 = max(max(max(near3.x, near3.y), near3.z), 0).toVar(),
        t1 = min(min(min(far3.x, far3.y), far3.z), far).toVar(),
        span = max(t1.sub(t0), 0).toVar();
      // Interleaved gradient noise hides the steps.
      const jitter = fract(fract(dot(screenCoordinate.xy, vec3(0.06711056, 0.00583715, 0).xy)).mul(52.9829189));
      const sum = float(0).toVar(),
        step = span.div(STEPS),
        s = air.sun;
      Loop(STEPS, ({ i }: { i: any }) => {
        const p = eye.add(dir.mul(t0.add(step.mul(float(i).add(jitter))))),
          up = float(SKY).sub(p.y).div(max(s.y, 0.05)),
          g = p.xz.add(s.xz.mul(up)),
          soft = up.mul(0.012).add(0.03);
        const inside = smoothstep(soft.negate(), soft, float(HX).sub(abs(g.x))).mul(
          smoothstep(soft.negate(), soft, float(HZ).sub(abs(g.y))),
        );
        // The rafters divide the light, and clouds of dust hang in it.
        const bay = (2 * HZ) / 12,
          bar = abs(fract(g.y.add(HZ).div(bay).add(0.5)).sub(0.5)).mul(bay),
          shade = smoothstep(0, up.mul(0.018).add(0.12), bar).mul(0.62).add(0.38),
          ridge = smoothstep(0, up.mul(0.02).add(0.16), abs(g.x)).mul(0.5).add(0.5);
        const drift = sin(p.x.mul(0.9).add(p.y.mul(0.37)))
          .mul(sin(p.z.mul(0.7).sub(p.y.mul(0.5))))
          .mul(0.16)
          .add(sin(g.y.mul(1.3)).mul(0.14))
          .add(0.86);
        sum.addAssign(inside.mul(shade).mul(ridge).mul(drift));
      });
      // Dust throws light forwards: brightest towards the sun.
      const cos = dot(dir.normalize() as any, s as any) as any,
        phase = float(0.75).div(pow(float(1.36).sub((cos as any).mul(0.72)), 1.2)),
        length = dir.length(),
        along = span.mul(length as any).mul(air.dust);
      const lit = (air.light as any).mul(sum.div(STEPS)).mul(phase).add(air.haze).mul(along),
        thin = along.mul(0.8).negate().exp();
      return vec4(lit, thin);
    })() as any,
    null,
    null,
    { resolutionScale: 0.5 } as never,
  ) as any;
  return view.getTextureNode().rgb.mul(haze.a).add(haze.rgb);
}

export const look = { contrast: uniform(1.0), saturation: uniform(1.08), exposure: uniform(1) };
/** From light to the picture on the screen: glow, film, a little more contrast than AgX gives, darker corners. */
export function develop(light: any, overlay?: any, glowing = true, also?: any) {
  const glow = bloom(vec4(light, 1) as any, 0.07, 0.6, 2.0);
  (glow as any).setResolutionScale(0.25);
  const c = renderOutput(
    vec4(glowing ? light.add(glow.rgb) : light, 1) as any,
    THREE.AgXToneMapping,
    THREE.SRGBColorSpace,
  ) as any;
  return Fn(() => {
    const p = clamp(also ? c.rgb.add(also.r.mul(0)) : c.rgb, 0, 1).toVar() as any,
      luma = dot(p, vec3(0.2126, 0.7152, 0.0722)),
      a = (max as any)(mix(vec3(luma as any), p, look.saturation), 0).toVar();
    const s = mix(a, a.mul(a).mul(float(3).sub(a.mul(2))), look.contrast.mul(0.72)).toVar(),
      edge = (uv() as any).sub(0.5).length().pow(2).mul(0.42).oneMinus();
    s.mulAssign(edge);
    if (overlay) s.assign(s.mul(float(1).sub(overlay.a)).add(overlay.rgb));
    return vec4(s as any, 1);
  })();
}

/** A light meter: the picture as 32 by 18 logarithms of its brightness, more for the middle. Read it now and then. */
export function meter(view: any) {
  const COLS = 32,
    ROWS = 18,
    small = rtt(
      Fn(() => {
        const sum = float(0).toVar();
        for (const x of [-0.375, -0.125, 0.125, 0.375])
          for (const y of [-0.375, -0.125, 0.125, 0.375])
            sum.addAssign(
              (log2 as any)(
                max(
                  dot(
                    view.getTextureNode().sample((uv() as any).add(vec2(x / COLS, y / ROWS))).rgb,
                    vec3(0.2126, 0.7152, 0.0722),
                  ),
                  1e-4,
                ),
              ),
            );
        return vec4(sum.div(16), 0, 0, 1);
      })() as any,
      COLS,
      ROWS,
    ) as any;
  let busy = false;
  return {
    node: small,
    read(renderer: THREE.WebGPURenderer, done: (mean: number) => void) {
      if (busy) return;
      busy = true;
      void renderer.readRenderTargetPixelsAsync(small.renderTarget, 0, 0, COLS, ROWS).then(
        a => {
          let sum = 0,
            all = 0;
          for (let y = 0; y < ROWS; y++)
            for (let x = 0; x < COLS; x++) {
              const v = THREE.DataUtils.fromHalfFloat((a as Uint16Array)[(y * COLS + x) * 4]!),
                w = Math.exp(-3 * ((x / 31.5 - 0.5) ** 2 + (y / 17.5 - 0.5) ** 2));
              if (v > -13) {
                sum += v * w;
                all += w;
              }
            }
          busy = false;
          if (all) done(2 ** (sum / all));
        },
        () => {
          busy = false;
        },
      );
    },
  };
}
