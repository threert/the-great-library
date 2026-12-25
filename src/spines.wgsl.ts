// What the spines look like: leather, cloth and paper, bands, labels, gilding and wear, all worked out in millimetres.
export const SPINE = /* wgsl */ `
struct Spine { rect: vec4f, mm: vec4f, cover: vec4f, label: vec4f, label2: vec4f, t: vec4f }
struct Frame { size: f32, ppmm: f32, pad: vec2f }
@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> spines: array<Spine>;
struct V { @builtin(position) at: vec4f, @location(0) p: vec2f, @location(1) @interpolate(flat) i: u32 }
@vertex fn vs(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> V {
  let s = spines[i]; let c = vec2f(f32(v & 1u), f32(v >> 1u));
  // Two texels more all round, so that the filter never reaches a neighbour.
  let px = s.rect.xy - 2.0 + c * (s.rect.zw + 4.0);
  var o: V; o.at = vec4f(px / frame.size * 2.0 - 1.0, 0.0, 1.0); o.at.y = -o.at.y;
  o.p = vec2f((px.x - s.rect.x - s.rect.z * 0.5) / frame.ppmm, (s.rect.y + s.rect.w - px.y) / frame.ppmm); o.i = i; return o;
}
fn h11(n: f32) -> f32 { return fract(sin(n * 127.1) * 43758.5453); }
fn h21(p: vec2f) -> f32 { var q = fract(vec3f(p.xyx) * vec3f(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
fn h22(p: vec2f) -> vec2f { var q = fract(vec3f(p.xyx) * vec3f(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
fn noise(p: vec2f) -> f32 { let i = floor(p); let f = fract(p); let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2f(1, 0)), u.x), mix(h21(i + vec2f(0, 1)), h21(i + vec2f(1, 1)), u.x), u.y); }
fn fbm(q: vec2f) -> f32 { var p = q; var a = 0.5; var s = 0.0; for (var k = 0; k < 5; k++) { s += a * noise(p); p = mat2x2f(1.6, 1.2, -1.2, 1.6) * p + 17.3; a *= 0.5; } return s; }
fn cells(p: vec2f) -> vec2f { let i = floor(p); let f = fract(p); var a = 9.0; var b = 9.0;
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) { let g = vec2f(f32(x), f32(y)); let d = g + h22(i + g) - f; let l = dot(d, d); if (l < a) { b = a; a = l; } else if (l < b) { b = l; } } }
  return sqrt(vec2f(a, b)); }
fn line(d: f32, w: f32) -> f32 { let aa = 0.5 / frame.ppmm; return 1.0 - smoothstep(w * 0.5 - aa, w * 0.5 + aa, abs(d)); }
fn disc(d: f32) -> f32 { let aa = 0.5 / frame.ppmm; return 1.0 - smoothstep(-aa, aa, d); }
fn rot(a: f32) -> mat2x2f { return mat2x2f(cos(a), sin(a), -sin(a), cos(a)); }

/** A tooled ornament about the origin, some r millimetres across. */
fn ln(aa: f32, d: f32, w: f32) -> f32 { return 1.0 - smoothstep(w * 0.5 - aa, w * 0.5 + aa, abs(d)); }
fn ds(aa: f32, d: f32) -> f32 { return 1.0 - smoothstep(-aa, aa, d); }
fn flower(q: vec2f, r: f32, kind: i32) -> f32 {
  let p = vec2f(abs(q.x), abs(q.y)) / r; let l = length(p); let a = atan2(p.y, p.x); var g = 0.0; let w = 0.42 / r; let z = 0.5 / frame.ppmm / r;
  if (kind == 0) { // a rose of four petals
    let e = 0.52 + 0.26 * cos(4.0 * a); g = max(ln(z, l - e, w * 1.3), ds(z, l - 0.13)); g = max(g, ln(z, l - e * 0.62, w)); g = max(g, ds(z, length(p - vec2f(0.62, 0.62)) - 0.075));
  } else if (kind == 1) { // a lozenge with dots
    let d = p.x * 1.25 + p.y; g = max(ln(z, d - 0.95, w * 1.4), ln(z, d - 0.78, w)); g = max(g, ds(z, length(p - vec2f(0.0, 0.42)) - 0.09)); g = max(g, ds(z, length(p - vec2f(0.34, 0.0)) - 0.09)); g = max(g, ds(z, l - 0.12));
  } else if (kind == 2) { // a spray: stems that curl away from the middle
    let c = vec2f(0.34, 0.42); let v = p - c; let t = atan2(v.y, v.x); let s = length(v);
    g = ln(z, s - (0.10 + 0.035 * (t + 3.14159)), w * 1.5); g = max(g, ds(z, length(p - vec2f(0.0, 0.80)) - 0.10)); g = max(g, ds(z, length(p * vec2f(2.4, 1.0) - vec2f(0.0, 0.30)) - 0.30)); g = max(g, ds(z, length(p - vec2f(0.78, 0.0)) - 0.07));
  } else if (kind == 3) { // a fleuron of leaves
    let e = abs(sin(2.0 * a)); let o = 0.22 + 0.62 * e * e * e; g = ds(z, l - o) * (1.0 - ln(z, p.y - p.x, w * 1.1)); g = max(g, ln(z, l - 0.93, w));
  } else { // a star
    let e = 0.30 + 0.42 * pow(abs(cos(4.0 * a)), 6.0); g = max(ds(z, l - e) * (1.0 - ds(z, l - 0.12)), ln(z, l - 0.86, w * 1.2));
  }
  return g;
}
struct Out { @location(0) color: vec4f, @location(1) height: f32 }

@fragment fn fs(v: V) -> Out {
  let s = spines[v.i]; let p = v.p; let w = s.mm.x; let H = s.mm.y; let style = i32(s.mm.z); let bands = i32(s.mm.w); let seed = s.cover.w; let gilt = s.label.w; let wear = s.label2.w;
  let hw = w * 0.5; let edge = hw - abs(p.x); let o = vec2f(seed * 917.0, seed * 411.0); let P = p + o; let one = f32(v.i) * 0.37 + seed * 31.0;
  var c = s.cover.rgb; c = c * c * (0.35 + 0.65 * c) + c * 0.06; // to linear light, near enough
  var h = 0.0; var gold = 0.0; let big = fbm(P * 0.035); let mid = fbm(P * 0.16 + 7.0); let fine = noise(P * 1.9);
  let raised = style <= 2 || style == 6; let bare = s.t.x < -1.0; let cloth = style == 3 || style == 4;
  // How much hands and light have taken: at the joints, the head, the tail and what stands out.
  let rub = smoothstep(2.6, 0.0, edge) * 0.75 + smoothstep(5.0, 0.0, min(p.y, H - p.y)) * 0.8;
  var worn = clamp(rub * (0.25 + 1.1 * wear) * smoothstep(0.30, 0.75, mid + 0.25 * wear), 0.0, 1.0);
  var near = 99.0; var k0 = 0;
  if (raised) {
    if (style == 2) { // vellum: smooth, yellowed, a little cockled
      c *= mix(vec3f(0.80, 0.70, 0.52), vec3f(1.05), smoothstep(0.25, 0.7, big)); c *= 0.90 + 0.2 * mid; h += (big - 0.5) * 0.9;
      c *= mix(vec3f(1.0), vec3f(0.62, 0.50, 0.34), smoothstep(0.62, 0.86, fbm(P * 0.09 + 31.0)) * 0.7);
    } else {
      let g = cells(P * vec2f(0.62, 0.55)); let grain = smoothstep(0.02, 0.34, g.y - g.x);
      c *= 0.58 + 0.62 * big + 0.22 * mid; c *= 0.80 + 0.24 * grain; h += (grain - 0.6) * (0.055 + 0.05 * f32(style != 0));
      if (style == 0) { // calf: marbled with acid, and it cracks along the joints
        let tree = fbm(vec2f(P.x * 0.22, P.y * 0.055) + 3.0 * vec2f(fbm(P * 0.05), 0.0)); c *= mix(vec3f(0.50, 0.40, 0.32), vec3f(1.12, 1.06, 1.0), smoothstep(0.32, 0.58, tree));
        c *= 1.0 - 0.45 * smoothstep(0.78, 0.92, noise(P * 0.55 + 90.0)) * h11(one);
      }
      let crack = 1.0 - smoothstep(0.0, 0.035 + 0.02 * wear, abs(noise(vec2f(P.x * 0.75, P.y * 0.045)) - 0.5) / (0.25 + abs(p.x) / hw));
      let cracked = crack * smoothstep(0.45, 0.8, wear + 0.4 * mid); c *= 1.0 - 0.5 * cracked; h -= 0.10 * cracked;
    }
    // Bands: cords under the leather.
    for (var k = 1; k <= bands; k++) { let y = H * (0.06 + 0.94 * f32(k) / f32(bands + 1)); let d = p.y - y; if (abs(d) < abs(near)) { near = d; k0 = k; } }
    let bw = 2.1 + 0.02 * w; let b = 1.0 - smoothstep(bw * 0.45, bw, abs(near));
    h += b * 0.35; worn = max(worn, b * smoothstep(0.50, 0.92, mid + 0.40 * wear) * 0.8); c *= 1.0 - 0.38 * smoothstep(bw + 1.6, bw, abs(near)) * (1.0 - b);
    // Labels between the bands.
    var on = 0.0;
    for (var k = 0; k < 2; k++) {
      let r = select(s.t.xy, s.t.zw, k == 1); let has = r.y > r.x && s.t.y > 0.0;
      if (has) {
        let m = min(p.y - r.x, r.y - p.y); let l = disc(-m - 0.02) * smoothstep(0.1, 0.5, edge + (mid - 0.5) * 0.7 - 0.1);
        var lc = select(s.label.rgb, s.label2.rgb, k == 1); lc = lc * lc * 1.05 + 0.004;
        let chip = 1.0 - smoothstep(0.70, 0.76, fbm(P * 0.13 + f32(k) * 50.0) + 0.28 * wear - 0.12 + 0.3 * smoothstep(1.6, 0.0, m));
        let la = l * max(chip, 0.0) * f32(style != 1 || gilt > 0.45);
        c = mix(c, lc * (0.7 + 0.6 * big) * (0.85 + 0.3 * fine), la); h += la * 0.10; on = max(on, l);
        gold = max(gold, max(line(m - 1.0, 0.42), line(m - 1.9, 0.26)) * l);
      }
    }
    if (style != 2 || gilt > 0.3) {
      // Fillets beside the bands, a roll at the head and the tail.
      if (bands > 0) { let e = abs(near) - bw; gold = max(gold, line(e - 0.55, 0.40)); if (gilt > 0.18) { gold = max(gold, line(e - 1.35, 0.24)); } if (gilt > 0.5) { gold = max(gold, b * line(fract(p.x * 0.42 + near * 0.42) - 0.5, 0.20)); } }
      let q = min(p.y - 2.2, H - 2.2 - p.y); gold = max(gold, line(q, 0.4));
      if (gilt > 0.25) { let z = min(p.y - 5.0, H - 5.0 - p.y); let u = (fract(p.x / 2.9 + 0.5) - 0.5) * 2.9; gold = max(gold, line(length(vec2f(u, z + 0.9)) - 1.35, 0.34)); gold = max(gold, disc(length(vec2f(u, z - 1.0)) - 0.33)); gold = max(gold, line(z - 2.2, 0.28)); }
      // An ornament in every field without a label.
      if (bands > 0 && on < 0.5 && gilt > 0.12) {
        let step = 0.94 * H / f32(bands + 1); let field = floor((p.y - 0.06 * H) / step); var lo = 0.06 * H + field * step; var hi = lo + step; if (field < 0.0) { lo = 0.0; hi = 0.06 * H + step; } if (p.y < 0.06 * H + step) { lo = 6.0; hi = 0.06 * H + step; }
        let q2 = vec2f(p.x, p.y - (lo + hi) * 0.5); let r = min(hw * 0.74, (hi - lo) * 0.5 - bw - 2.2); if (r > 2.0) { gold = max(gold, flower(q2, r, i32(seed * 97.0) % 5)); 
          if (gilt > 0.42) { let cn = vec2f(hw - 1.4, (hi - lo) * 0.5 - bw - 2.0) - abs(q2); gold = max(gold, max(line(min(cn.x, cn.y), 0.3) * f32(min(cn.x, cn.y) > -0.3), disc(length(cn - 2.3) - 0.7))); } }
      }
    }
  } else if (cloth) {
    let k = select(1.15, 0.95, style == 4); var weave = 0.0; let kind = i32(seed * 53.0) % 4;
    if (style == 4 || kind == 0) { weave = 0.5 + 0.25 * (sin(p.x * 6.28 * k) + sin(p.y * 6.28 * k)); } // canvas
    else if (kind == 1) { weave = 0.5 + 0.5 * sin((p.x + p.y) * 5.0) * sin((p.x - p.y) * 1.3 + 2.0 * fine); } // ribbed
    else if (kind == 2) { let g = cells(P * 1.05); weave = smoothstep(0.0, 0.5, g.y - g.x); } // pebbled
    else { weave = 0.5 + 0.5 * sin(p.y * 7.0 + 0.7 * sin(p.x * 1.7)); }
    c *= 0.84 + 0.26 * weave * (0.7 + 0.6 * fine); h += (weave - 0.5) * 0.055;
    c *= 0.72 + 0.56 * big; // the sun takes the colour, unevenly
    let fade = smoothstep(0.35, 0.75, big + 0.35 * wear - 0.1) * (0.12 + 0.5 * wear); let grey = dot(c, vec3f(0.3, 0.6, 0.1)); c = mix(c, vec3f(grey) * vec3f(1.45, 1.25, 0.9), fade * 0.6);
    let q = min(p.y, H - p.y); let r = min(hw, 26.0);
    if (style == 3 && bare) { gold = max(gold, max(line(q - 3.0, 0.6), line(q - 4.4, 0.25))); } else if (style == 3) {
      let d = i32(seed * 131.0) % 5; // blocked in gold and blind
      gold = max(gold, line(q - 3.0, 0.7)); 
      if (d == 0) { gold = max(gold, line(q - 4.6, 0.3)); gold = max(gold, line(q - 12.5, 0.3)); let u = (fract(p.x / 6.4 + 0.5) - 0.5) * 6.4; gold = max(gold, flower(vec2f(u, q - 8.5), 3.1, 3) * f32(q < 12.4)); }
      if (d == 1) { let z = (q - 9.0); gold = max(gold, line(z - 3.2 * sin(p.x * 6.2832 / max(7.0, w / 3.0)), 0.55) * f32(q < 15.0)); gold = max(gold, line(q - 14.5, 0.5)); h -= 0.12 * line(q - 17.0, 0.8); }
      if (d == 2) { gold = max(gold, max(line(edge - 2.2, 0.45), line(edge - 3.4, 0.25)) * f32(q > 3.0)); gold = max(gold, flower(vec2f(p.x, p.y - H * 0.27), min(r * 0.7, H * 0.10), 2)); }
      if (d == 3) { gold = max(gold, flower(vec2f(p.x, p.y - H * 0.24), min(r * 0.62, H * 0.09), 0)); h -= 0.16 * (line(q - 6.0, 0.9) + line(q - 8.0, 0.5)); let u = (fract(p.y / 7.0) - 0.5) * 7.0; h -= 0.10 * line(length(vec2f(edge - 3.0, u)) - 1.6, 0.4) ; }
      if (d == 4) { let u = vec2f(p.x, p.y - H * 0.25); let l = length(u); let a = atan2(u.y, u.x); gold = max(gold, line(l - min(r * 0.62, 12.0), 0.5)); gold = max(gold, line(fract(a * 16.0 / 6.28318) - 0.5, 0.22) * f32(l < min(r * 0.62, 12.0) - 1.2 && l > min(r * 0.62, 12.0) * 0.45)); gold = max(gold, disc(l - min(r * 0.62, 12.0) * 0.32)); }
    } else { gold = max(gold, max(line(q - 4.0, 0.5), line(q - 5.6, 0.25))); }
    worn = max(worn, 0.8 * smoothstep(0.66, 0.9, mid + 0.2 * wear) * rub);
  } else { // paper: browned, foxed, creased
    c *= mix(vec3f(0.70, 0.56, 0.38), vec3f(1.0), smoothstep(0.0, 0.62, big + 0.012 * edge)); c *= 0.90 + 0.2 * fine; c *= 1.0 - 0.5 * smoothstep(0.80, 0.90, noise(P * 0.42)) * vec3f(0.3, 0.6, 0.9);
    let crease = 1.0 - smoothstep(0.0, 0.03, abs(noise(vec2f(P.x * 0.5, P.y * 0.03)) - 0.5)); c *= 1.0 - 0.35 * crease; h -= 0.12 * crease;
    let q = min(p.y, H - p.y); let ink = max(line(q - 6.0, 0.8), line(q - 7.4, 0.3)); c *= 1.0 - 0.9 * ink; 
  }
  // Rubbed places show what is under the surface.
  let under = select(select(vec3f(0.36, 0.20, 0.10), vec3f(0.62, 0.55, 0.42), style == 2), c * 1.7 + 0.035, !raised);
  worn *= select(1.0, 0.75 * smoothstep(0.35, 0.65, noise(P * 0.6 + 40.0) + 0.3 * rub), cloth);
  c = mix(c, under * (0.55 + 0.7 * fine), worn * 0.72); h -= worn * 0.05;
  // Gold goes first where the hand was, then in specks.
  gold *= 1.0 - smoothstep(0.52, 0.80, mid + 0.38 * wear + 0.35 * worn - 0.06); gold *= smoothstep(0.10, 0.30, noise(P * 1.1 + 5.0) + 0.5 - 0.42 * wear);
  let leaf = vec3f(0.89, 0.62, 0.24) * (0.80 + 0.35 * fine); c = mix(c, leaf, gold); h -= gold * 0.05;
  c *= 0.55 + 0.45 * smoothstep(0.0, 1.6, edge); // the joint lies in the shade of the boards
  c *= 1.0 - 0.35 * smoothstep(0.55, 0.9, fbm(P * 0.07 + 60.0)) * smoothstep(H * 0.5, H, p.y); // dust and soot from above
  return Out(vec4f(clamp(c, vec3f(0.0), vec3f(1.0)), gold), h);
}
/** The library's shelf mark: a piece of aged paper at the tail. */
struct M { @builtin(position) at: vec4f, @location(0) p: vec2f, @location(1) @interpolate(flat) b: vec4f }
struct Mark { rect: vec4f, mm: vec4f }
@group(0) @binding(2) var<storage, read> marks: array<Mark>;
@vertex fn mv(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> M {
  let s = marks[i]; let c = vec2f(f32(v & 1u), f32(v >> 1u)); let px = s.rect.xy + c * s.rect.zw;
  var o: M; o.at = vec4f(px / frame.size * 2.0 - 1.0, 0.0, 1.0); o.at.y = -o.at.y; o.p = (c - 0.5) * s.rect.zw / frame.ppmm; o.b = s.mm; return o;
}
@fragment fn mf(v: M) -> Out {
  let q = abs(v.p) - v.b.xy * 0.5 + 1.4; let d = length(max(q, vec2f(0.0))) + min(max(q.x, q.y), 0.0) - 1.4 + (noise(v.p * 0.9 + v.b.z * 99.0) - 0.5) * 0.35;
  if (d > 0.0) { discard; }
  let P = v.p + v.b.z * 777.0; var c = mix(vec3f(0.50, 0.38, 0.21), vec3f(0.76, 0.68, 0.52), smoothstep(0.2, 0.65, fbm(P * 0.12))) * (0.9 + 0.15 * noise(P * 2.0));
  c *= 1.0 - 0.55 * line(d + 1.3, 0.3); c *= 0.75 + 0.25 * smoothstep(0.0, -0.8, d);
  return Out(vec4f(c, 0.0), 0.16);
}
`;

export const LETTER = /* wgsl */ `
struct Frame { size: f32, ppmm: f32, pad: vec2f }
struct Letter { at: vec4f, uv: vec4f, ink: vec4f }
@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> letters: array<Letter>;
@group(0) @binding(2) var atlas: texture_2d<f32>;
@group(0) @binding(3) var smooth_: sampler;
struct V { @builtin(position) at: vec4f, @location(0) uv: vec2f, @location(1) p: vec2f, @location(2) @interpolate(flat) ink: vec4f }
@vertex fn vs(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> V {
  let l = letters[i]; let c = vec2f(f32(v & 1u), f32(v >> 1u)); let turned = l.at.z < 0.0; let s = abs(l.at.zw); let q = (c - 0.5) * s;
  // Turned letters read downwards.
  let px = l.at.xy + select(q, vec2f(-q.y, q.x), turned);
  var o: V; o.at = vec4f(px / frame.size * 2.0 - 1.0, 0.0, 1.0); o.at.y = -o.at.y; o.uv = l.uv.xy + c * l.uv.zw; o.p = px / frame.ppmm; o.ink = l.ink; return o;
}
fn h21(p: vec2f) -> f32 { var q = fract(vec3f(p.xyx) * vec3f(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
fn noise(p: vec2f) -> f32 { let i = floor(p); let f = fract(p); let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2f(1, 0)), u.x), mix(h21(i + vec2f(0, 1)), h21(i + vec2f(1, 1)), u.x), u.y); }
struct Out { @location(0) color: vec4f, @location(1) height: f32 }
@fragment fn fs(v: V) -> Out {
  var a = smoothstep(0.30, 0.70, textureSampleBias(atlas, smooth_, v.uv, -0.6).r);
  let gone = smoothstep(0.62, 0.86, 0.6 * noise(v.p * 0.33) + 0.4 * noise(v.p * 1.7) + 0.24 * v.ink.w); a *= 1.0 - 0.85 * gone;
  let leaf = v.ink.rgb * (0.82 + 0.32 * noise(v.p * 1.9)); return Out(vec4f(leaf * a, a), -0.10 * a);
}
`;

export const MIP = /* wgsl */ `
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var smooth_: sampler;
struct V { @builtin(position) at: vec4f, @location(0) uv: vec2f }
@vertex fn vs(@builtin(vertex_index) v: u32) -> V { let c = vec2f(f32((v << 1u) & 2u), f32(v & 2u)); return V(vec4f(c.x * 2.0 - 1.0, 1.0 - c.y * 2.0, 0.0, 1.0), c); }
@fragment fn fs(v: V) -> @location(0) vec4f { return textureSampleLevel(source, smooth_, v.uv, 0.0); }
`;

/** BC7 (mode 6) of colour and gold, and BC5 of the normal that the height gives, a block of 4 × 4 texels at a time. */
export const ENCODE = /* wgsl */ `
struct Step { blocks: u32, row: u32, colour: u32, normal: u32, slope: f32, a: u32, b: u32, c: u32 }
@group(0) @binding(0) var<uniform> step_: Step;
@group(0) @binding(1) var colour: texture_2d<f32>;
@group(0) @binding(2) var height: texture_2d<f32>;
@group(0) @binding(3) var<storage, read_write> out: array<vec4u>;
fn srgb(c: vec3f) -> vec3f { return select(1.055 * pow(max(c, vec3f(1e-6)), vec3f(1.0 / 2.4)) - 0.055, c * 12.92, c < vec3f(0.0031308)); }
fn bc4(v: ptr<function, array<f32, 16>>) -> vec2u {
  var lo = 255.0; var hi = 0.0; for (var i = 0; i < 16; i++) { lo = min(lo, (*v)[i]); hi = max(hi, (*v)[i]); }
  let r1 = u32(floor(lo)); let r0 = u32(ceil(hi)); if (r0 == r1) { return vec2u(r0 | (r1 << 8u), 0u); }
  let k = 7.0 / f32(r0 - r1); var w = vec2u(r0 | (r1 << 8u), 0u);
  for (var i = 0u; i < 16u; i++) { let t = u32(round((f32(r0) - (*v)[i]) * k)); let code = select(select(t + 1u, 1u, t >= 7u), 0u, t == 0u); let at = 16u + i * 3u;
    if (at < 32u) { w.x |= code << at; if (at > 29u) { w.y |= code >> (32u - at); } } else { w.y |= code << (at - 32u); } }
  return w;
}
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= step_.blocks || id.y >= step_.blocks) { return; }
  let last = vec2i(i32(step_.blocks) * 4 - 1); let base = vec2i(id.xy) * 4;
  var t: array<vec4f, 16>; var mean = vec4f(0.0); var nx: array<f32, 16>; var ny: array<f32, 16>;
  for (var i = 0; i < 16; i++) {
    let p = base + vec2i(i & 3, i >> 2); let c = textureLoad(colour, p, 0); t[i] = vec4f(srgb(c.rgb), c.a) * 255.0; mean += t[i];
    let gx = textureLoad(height, clamp(p + vec2i(1, 0), vec2i(0), last), 0).r - textureLoad(height, clamp(p - vec2i(1, 0), vec2i(0), last), 0).r;
    let gy = textureLoad(height, clamp(p + vec2i(0, 1), vec2i(0), last), 0).r - textureLoad(height, clamp(p - vec2i(0, 1), vec2i(0), last), 0).r;
    let n = normalize(vec3f(-gx * step_.slope, gy * step_.slope, 1.0)); nx[i] = (n.x * 0.5 + 0.5) * 255.0; ny[i] = (n.y * 0.5 + 0.5) * 255.0;
  }
  mean /= 16.0;
  // The axis along which the block varies most, by a few steps of power iteration.
  var m0 = vec4f(0.0); var m1 = vec4f(0.0); var m2 = vec4f(0.0); var m3 = vec4f(0.0);
  for (var i = 0; i < 16; i++) { let d = t[i] - mean; m0 += d * d.x; m1 += d * d.y; m2 += d * d.z; m3 += d * d.w; }
  var axis = vec4f(1.0, 1.0, 1.0, 0.7); for (var k = 0; k < 5; k++) { let v = m0 * axis.x + m1 * axis.y + m2 * axis.z + m3 * axis.w; let l = max(max(abs(v.x), abs(v.y)), max(abs(v.z), abs(v.w))); if (l < 1e-3) { break; } axis = v / l; }
  axis = normalize(axis); var lo = 1e9; var hi = -1e9; for (var i = 0; i < 16; i++) { let d = dot(t[i] - mean, axis); lo = min(lo, d); hi = max(hi, d); }
  let inset = (hi - lo) / 48.0; var e0 = clamp(mean + axis * (lo + inset), vec4f(0.0), vec4f(255.0)); var e1 = clamp(mean + axis * (hi - inset), vec4f(0.0), vec4f(255.0));
  // 7 bits and one shared bit for each end: whichever is nearer.
  var q0: vec4u; var q1: vec4u; var b0 = 0u; var b1 = 0u;
  { let a = round((e0 - 0.0) / 2.0); let b = round((e0 - 1.0) / 2.0); let da = e0 - a * 2.0; let db = e0 - b * 2.0 - 1.0; b0 = select(0u, 1u, dot(db, db) < dot(da, da)); q0 = vec4u(clamp(select(a, b, b0 == 1u), vec4f(0.0), vec4f(127.0))); }
  { let a = round((e1 - 0.0) / 2.0); let b = round((e1 - 1.0) / 2.0); let da = e1 - a * 2.0; let db = e1 - b * 2.0 - 1.0; b1 = select(0u, 1u, dot(db, db) < dot(da, da)); q1 = vec4u(clamp(select(a, b, b1 == 1u), vec4f(0.0), vec4f(127.0))); }
  let f0 = vec4f(q0 * 2u + b0); let f1 = vec4f(q1 * 2u + b1); let d = f1 - f0; let len = max(dot(d, d), 1e-3);
  var idx: array<u32, 16>; for (var i = 0; i < 16; i++) { idx[i] = u32(clamp(round(dot(t[i] - f0, d) / len * 15.0), 0.0, 15.0)); }
  if (idx[0] >= 8u) { let q = q0; q0 = q1; q1 = q; let b = b0; b0 = b1; b1 = b; for (var i = 0; i < 16; i++) { idx[i] = 15u - idx[i]; } }
  var w = vec4u(64u | (q0.x << 7u) | (q1.x << 14u) | (q0.y << 21u) | (q1.y << 28u), (q1.y >> 4u) | (q0.z << 3u) | (q1.z << 10u) | (q0.w << 17u) | (q1.w << 24u) | (b0 << 31u), b1 | (idx[0] << 1u), 0u);
  for (var i = 1u; i < 8u; i++) { w.z |= idx[i] << (4u * i); } for (var i = 8u; i < 16u; i++) { w.w |= idx[i] << (4u * (i - 8u)); }
  let at = id.y * step_.row + id.x; out[step_.colour + at] = w; out[step_.normal + at] = vec4u(bc4(&nx), bc4(&ny));
}
`;
