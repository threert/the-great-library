// What static files on Cloudflare do not do by themselves: the film in parts, and the package for ThreeRT's apps byte for
// byte. Everything else is served without this Worker.
import sizes from "../out/sizes.json" with { type: "json" };

export interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}
/** Workers take the length of an answer from its stream, not from its headers. Node, where the test runs, has no such class. */
declare const FixedLengthStream: (new (length: number) => TransformStream<Uint8Array, Uint8Array>) | undefined;

const cors = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "*",
  "access-control-expose-headers": "Content-Length, ETag",
};
const TYPES: Record<string, string> = {
  html: "text/html; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  json: "application/json",
  gltf: "application/json",
  txt: "text/plain; charset=utf-8",
  jpg: "image/jpeg",
  ttf: "font/ttf",
};

/**
 * The apps check every file against its digest in files.json, and ask for its length first. So no page is redirected or
 * has something put into it, and nothing is compressed on the way: tools/web.ts gives the files names that say nothing.
 */
async function packed(request: Request, env: Env): Promise<Response> {
  const { pathname, origin } = new URL(request.url),
    size = (sizes as Record<string, number>)[pathname.slice(1)];
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (size === undefined) return new Response(null, { status: 404, headers: cors });
  const version = request.headers.get("if-none-match"),
    file = await env.ASSETS.fetch(
      new Request(`${origin}${pathname}.data`, {
        method: request.method,
        headers: version ? { "if-none-match": version } : {},
      }),
    ),
    headers = new Headers({
      ...cors,
      "content-type": TYPES[pathname.split(".").at(-1)!] ?? "application/octet-stream",
      "cache-control": "no-cache, no-transform",
    }),
    etag = file.headers.get("etag");
  if (etag) headers.set("etag", etag);
  if (file.status === 200) headers.set("content-length", String(size));
  return new Response(file.body, { status: file.status, headers });
}

/** Safari does not play a film that it cannot read in parts. From EdinburghRT's. */
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (new URL(request.url).pathname.startsWith("/threert/")) return packed(request, env);
    const whole = await env.ASSETS.fetch(request);
    if (whole.status !== 200) return whole;
    const size = sizes["film.mp4"],
      headers = new Headers(whole.headers);
    headers.set("accept-ranges", "bytes");
    const range = /^bytes=(\d*)-(\d*)$/i.exec(request.headers.get("range") ?? ""),
      version = request.headers.get("if-range");
    if (
      !whole.body ||
      request.method !== "GET" ||
      !range ||
      !(range[1] || range[2]) ||
      (version && version !== headers.get("etag"))
    )
      return new Response(whole.body, { headers });
    const from = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2])),
      to = range[1] && range[2] ? Math.min(size - 1, Number(range[2])) : size - 1;
    if (from > to) {
      await whole.body.cancel();
      return new Response(null, { status: 416, headers: { "content-range": `bytes */${size}` } });
    }
    const length = to - from + 1;
    headers.set("content-range", `bytes ${from}-${to}/${size}`);
    headers.set("content-length", String(length));
    let at = 0,
      body = whole.body.pipeThrough(
        new TransformStream<Uint8Array, Uint8Array>({
          transform(chunk, control) {
            const next = at + chunk.byteLength;
            if (next > from) control.enqueue(chunk.subarray(Math.max(0, from - at), to + 1 - at));
            if (next > to) control.terminate();
            at = next;
          },
        }),
      );
    if (typeof FixedLengthStream !== "undefined") body = body.pipeThrough(new FixedLengthStream(length));
    return new Response(body, { status: 206, headers });
  },
};
