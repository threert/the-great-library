// Parts of the film. Static files on Cloudflare answer a request for some bytes with all of them, and Safari does not
// play a film that it cannot read in parts. Everything else is served without this Worker. From EdinburghRT's.
import film from "../out/film.json" with { type: "json" };

export interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}
/** Workers take the length of an answer from its stream, not from its headers. Node, where the test runs, has no such class. */
declare const FixedLengthStream: (new (length: number) => TransformStream<Uint8Array, Uint8Array>) | undefined;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const whole = await env.ASSETS.fetch(request);
    if (whole.status !== 200) return whole;
    const size = film.bytes,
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
