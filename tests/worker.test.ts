// node --test tests/worker.test.ts: the parts of the film that web/worker.ts gives. Needs a build of the page: node tools/web.ts
import assert from "node:assert/strict";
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
