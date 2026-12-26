// node tools/web.ts [--serve]: the library for a browser, and its package for ThreeRT's apps, in out/web.
import { build, context, type BuildOptions, type Plugin } from "esbuild";
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const root = join(import.meta.dirname, ".."),
  out = join(root, "out/web");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, "assets"), join(out, "assets"), { recursive: true });
cpSync(join(root, "web/index.html"), join(out, "index.html"));
// For browsers that cannot run it: tools/film.sh draws the film, tools/web-film.sh makes it small.
for (const f of ["film.mp4", "card.jpg"])
  if (existsSync(join(root, "out/page", f))) cpSync(join(root, "out/page", f), join(out, f));
  else console.log(`without ${f}`);
// The Worker has to know how long the film and the files of the package are (web/worker.ts).
const film = statSync(join(out, "film.mp4"), { throwIfNoEntry: false }),
  sizes: Record<string, number> = { "film.mp4": film?.size ?? 0 };
/** Where the apps look for the package: threert.json has the same address. */
const PACKAGE = "threert/v1",
  made = join(root, "out/package");
execFileSync(process.execPath, [join(root, "engine/cli/threert.ts"), "package", "--project", root, "--out", made]);
for (const f of readdirSync(made, { recursive: true, withFileTypes: true })) {
  if (!f.isFile()) continue;
  const from = join(f.parentPath, f.name),
    name = `${PACKAGE}/${relative(made, from).replaceAll("\\", "/")}`;
  sizes[name] = statSync(from).size;
  cpSync(from, join(out, `${name}.data`));
}
writeFileSync(join(root, "out/sizes.json"), JSON.stringify(sizes));
/**
 * three.js's upscaler keeps the colour of fine details from earlier pictures, whatever the light does meanwhile: while
 * it changes, the old light stays behind as grains. `hold` (src/browser.ts) lets go of them as long as that lasts.
 */
const upscaler: Plugin = {
  name: "upscaler",
  setup(b) {
    b.onLoad({ filter: /TAAUNode\.js$/ }, ({ path }) => {
      const s = readFileSync(path, "utf8"),
        line = "canLock.select( thinFeature, float( 0 ) )";
      if (s.split(line).length !== 2) throw new Error("another version of three.js: look at TAAUNode's lock again");
      return {
        contents: s.replace(
          line,
          "canLock.select( thinFeature.mul( this.hold ).mul( motionFactor.mul( 48 ).oneMinus().max( 0 ) ), float( 0 ) )",
        ),
      };
    });
  },
};
const o: BuildOptions = {
  plugins: [upscaler],
  absWorkingDir: root,
  entryPoints: { app: "src/web.ts" },
  outdir: out,
  bundle: true,
  splitting: true,
  format: "esm",
  target: "es2022",
  minify: !process.argv.includes("--plain"),
  legalComments: "linked",
  logLevel: "info",
};
if (process.argv.includes("--serve")) {
  const c = await context(o);
  await c.watch();
  const { port } = await c.serve({ servedir: out, port: 8321, host: "127.0.0.1" });
  console.log(`http://127.0.0.1:${port}/`);
} else await build(o);
