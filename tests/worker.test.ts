// node --test tests/worker.test.ts: what web/worker.ts gives. Needs a build of the page: node tools/web.ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import worker from "../web/worker.ts";

const film = readFileSync(new URL("../out/web/film.mp4", import.meta.url)),
  ASSETS = { fetch: async () => new Response(new Blob([film]).stream(), { headers: { etag: '"a"' } }) },
  ask = (headers: Record<string, string> = {}, method = "GET") =>
    worker.fetch(new Request("https://library.threert.app/film.mp4", { method, headers }), { ASSETS });

test("the film comes in the parts that are asked for", async () => {
  const last = film.length - 1;
  for (const [range, from, to] of [
    ["bytes=0-1", 0, 1],
    ["bytes=16-47", 16, 47],
    ["bytes=70000-9000000", 70000, 9000000],
    [`bytes=${last - 9}-`, last - 9, last],
    ["bytes=-10", last - 9, last],
    [`bytes=5-${last + 100}`, 5, last],
  ] as const) {
    const r = await ask({ range });
    assert.equal(r.status, 206, range);
    assert.equal(r.headers.get("content-range"), `bytes ${from}-${to}/${film.length}`);
    assert.ok(Buffer.from(await r.arrayBuffer()).equals(film.subarray(from, to + 1)), range);
  }
  assert.equal((await ask({ range: `bytes=${film.length}-` })).status, 416);
  for (const r of [await ask(), await ask({ range: "bytes=0-1", "if-range": '"b"' })]) {
    assert.equal(r.status, 200);
    assert.equal(r.headers.get("accept-ranges"), "bytes");
    assert.equal((await r.arrayBuffer()).byteLength, film.length);
  }
});

test("the apps get every file of the package as files.json has it", async () => {
  const folder = new URL("../out/web", import.meta.url),
    /** Like Cloudflare's: no length for a HEAD, and nothing where there is no file. */
    ASSETS = {
      fetch: async (r: Request) => {
        const data = readFileSync(folder.pathname + new URL(r.url).pathname);
        return r.headers.get("if-none-match") === '"a"'
          ? new Response(null, { status: 304, headers: { etag: '"a"' } })
          : new Response(r.method === "HEAD" ? null : data, { headers: { etag: '"a"', "content-type": "x/y" } });
      },
    },
    ask = (file: string, init?: RequestInit) =>
      worker.fetch(new Request(`https://library.threert.app/threert/v1/${file}`, init), { ASSETS });
  const project = JSON.parse(readFileSync(new URL("../threert.json", import.meta.url), "utf8")),
    plan = (await (await ask("files.json")).json()) as { files: Record<string, { bytes: number; sha256: string }> };
  assert.equal(project.package, "https://library.threert.app/threert/v1/");
  assert.ok(plan.files["index.html"] && plan.files["game.js"] && plan.files["assets/catalog.json"]);
  for (const [file, { bytes, sha256 }] of Object.entries(plan.files)) {
    const r = await ask(file);
    assert.equal(
      createHash("sha256")
        .update(Buffer.from(await r.arrayBuffer()))
        .digest("hex"),
      sha256,
      file,
    );
    assert.match(r.headers.get("cache-control")!, /no-transform/);
    assert.equal((await ask(file, { method: "HEAD" })).headers.get("content-length"), String(bytes), file);
  }
  assert.equal((await ask("files.json", { headers: { "if-none-match": '"a"' } })).status, 304);
  for (const file of ["", "none.js", "game.js.data", "../v1"]) assert.equal((await ask(file)).status, 404, file);
});
