// node tools/outro.ts directory seconds: ThreeRT's mark, turning, over its name, as pictures for the end of the film.
// What the mark looks like and how it turns comes from the engine's own brand/.
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";

const engine = new URL("../engine/", import.meta.url),
  { COLOR, MOVING, TURN, inscribed, lightAxis, turning } = await import(new URL("brand/mark.ts", engine).href),
  { WORD } = await import(new URL("brand/word.ts", engine).href),
  sharp = createRequire(new URL("package.json", engine))("sharp"),
  [dir, seconds] = [process.argv[2]!, Number(process.argv[3])],
  FPS = 60,
  W = 1920,
  H = 1080,
  SIZE = 6.8, // pixels for a unit of the mark's box of 64
  TYPE = 6.35;
/** When the turns begin, and how long they take. The first one ends on the last chord. */
const TURNS = [
  [0.05, 1.75],
  [1.8, 1.25],
] as const;

const path = (t: readonly (readonly [number, number])[]) =>
    `M${t.map(p => p.map(n => n.toFixed(3)).join(" ")).join("L")}Z`,
  smooth = (t: number) => ((u: number) => u * u * (3 - 2 * u))(Math.max(0, Math.min(1, t))),
  [from, to] = lightAxis(MOVING.mesh),
  ramp = (id: string, x1: number, y1: number, x2: number, y2: number, to = COLOR.filament) =>
    `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">` +
    `<stop offset="0" stop-color="${COLOR.ember}"/><stop offset=".5" stop-color="${COLOR.tungsten}"/><stop offset="1" stop-color="${to}"/></linearGradient>`;

function picture(t: number) {
  const [begin, long] = TURNS.findLast(([b]) => t >= b) ?? TURNS[0],
    at = turning((t - begin) / long),
    ray = (u: number, width: number, opacity: number) =>
      `<path d="${path(inscribed(MOVING.mesh, u))}" stroke="url(#ray)" stroke-width="${width}" opacity="${opacity.toFixed(3)}"/>`,
    grow = 0.94 + 0.06 * smooth(t / 0.7),
    word = smooth((t - 0.15) / 0.4);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>
    ${ramp("ray", from[0], from[1], to[0], to[1])}${ramp("rt", 51, -4, 75, -10)}
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter></defs>
    <rect width="${W}" height="${H}" fill="#050608"/>
    <g opacity="${smooth(t / 0.25).toFixed(3)}" fill="none" stroke-linejoin="round"
      transform="translate(${W / 2} 440) scale(${(SIZE * grow).toFixed(4)}) translate(-32 -32)">
      <path d="${path(inscribed(MOVING.mesh, at.u))}" stroke="${COLOR.glow}" stroke-width="3" opacity=".4" filter="url(#glow)"/>
      ${at.ghosts.map((g: { u: number; opacity: number }) => ray(g.u, MOVING.pathLine * TURN.ghostLine, g.opacity)).join("")}
      <path d="${path(MOVING.mesh)}" stroke="${COLOR.bone}" stroke-width="${MOVING.meshLine}"/>
      ${ray(at.u, MOVING.pathLine, 1)}
    </g>
    <g opacity="${word.toFixed(3)}" transform="translate(${W / 2 - (WORD.width * TYPE) / 2} ${800 + 10 * (1 - word)}) scale(${TYPE})">
      <path d="${WORD.three}" fill="${COLOR.bone}"/><path d="${WORD.rt}" fill="url(#rt)"/>
    </g></svg>`;
}

mkdirSync(dir, { recursive: true });
const frames = Array.from({ length: Math.round(seconds * FPS) }, (_, i) => i);
for (let i = 0; i < frames.length; i += 8)
  await Promise.all(
    frames.slice(i, i + 8).map(n =>
      sharp(Buffer.from(picture(n / FPS)))
        .png({ compressionLevel: 3 })
        .toFile(`${dir}/${String(n).padStart(5, "0")}.png`),
    ),
  );
