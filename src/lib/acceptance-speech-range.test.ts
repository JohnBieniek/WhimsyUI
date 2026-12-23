// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { onRequest } from "../../functions/impact-awards-2026/k-acceptance-speech.mp4.js";

const original = new Uint8Array([11, 22, 33, 44, 55, 66]);
function serve(headers: Record<string, string> = {}, method = "GET", status = 200) {
  const fetch = vi.fn(async (request: Request) => {
    expect(request.headers.has("Range")).toBe(false);
    expect(request.headers.has("If-Range")).toBe(false);
    return new Response(method === "HEAD" || status === 304 ? null : original, {
      status,
      headers: { "Content-Type": "video/mp4", "Content-Length": String(original.length), ETag: '"original"', "Last-Modified": "Wed, 23 Dec 2026 21:00:00 GMT" },
    });
  });
  return onRequest({ request: new Request("https://example.com/impact-awards-2026/k-acceptance-speech.mp4", { headers, method }), env: { ASSETS: { fetch } } });
}

describe("original acceptance speech delivery", () => {
  it("returns the exact original file and advertises byte ranges", async () => {
    const response = await serve();
    expect(response.status).toBe(200);
    expect(response.headers.get("Accept-Ranges")).toBe("bytes");
    expect(new Uint8Array(await response.arrayBuffer())).toEqual(original);
  });

  it.each([
    ["bytes=1-3", [22, 33, 44], "bytes 1-3/6"],
    ["bytes=3-", [44, 55, 66], "bytes 3-5/6"],
    ["bytes=-2", [55, 66], "bytes 4-5/6"],
    ["bytes=4-999", [55, 66], "bytes 4-5/6"],
    ["bytes=-999", [11, 22, 33, 44, 55, 66], "bytes 0-5/6"],
  ])("serves exact bytes for %s", async (range, bytes, contentRange) => {
    const response = await serve({ Range: range });
    expect(response.status).toBe(206);
    expect(response.headers.get("Content-Range")).toBe(contentRange);
    expect(response.headers.get("Content-Length")).toBe(String(bytes.length));
    expect([...new Uint8Array(await response.arrayBuffer())]).toEqual(bytes);
  });

  it.each(["bytes=6-", "bytes=4-2", "bytes=-0"])("rejects unsatisfiable %s", async range => {
    const response = await serve({ Range: range });
    expect(response.status).toBe(416);
    expect(response.headers.get("Content-Range")).toBe("bytes */6");
    expect((await response.arrayBuffer()).byteLength).toBe(0);
  });

  it.each(["bytes=", "bytes=-", "bytes=0-1,4-5", "items=1-3", "bytes=9007199254740993-"])("ignores unsupported %s", async range => {
    const response = await serve({ Range: range });
    expect(response.status).toBe(200);
    expect(new Uint8Array(await response.arrayBuffer())).toEqual(original);
  });

  it("honors a matching If-Range and sends the full file for a stale validator", async () => {
    expect((await serve({ Range: "bytes=1-2", "If-Range": '"original"' })).status).toBe(206);
    for (const validator of ['"old"', 'W/"original"']) {
      const response = await serve({ Range: "bytes=1-2", "If-Range": validator });
      expect(response.status).toBe(200);
      expect(new Uint8Array(await response.arrayBuffer())).toEqual(original);
    }
  });

  it("serves HEAD metadata without a body and preserves asset errors and validators", async () => {
    const head = await serve({ Range: "bytes=1-2" }, "HEAD");
    expect(head.status).toBe(200);
    expect(head.headers.get("Content-Length")).toBe("6");
    expect((await head.arrayBuffer()).byteLength).toBe(0);
    expect((await serve({}, "GET", 404)).status).toBe(404);
    expect((await serve({}, "GET", 304)).status).toBe(304);
    expect((await serve({}, "POST")).status).toBe(405);
  });

  it("requires an exact Last-Modified match for If-Range dates", async () => {
    expect((await serve({ Range: "bytes=1-2", "If-Range": "Wed, 23 Dec 2026 21:00:00 GMT" })).status).toBe(206);
    expect((await serve({ Range: "bytes=1-2", "If-Range": "Thu, 24 Dec 2026 21:00:00 GMT" })).status).toBe(200);
  });

  it("supports an asset response without Content-Length", async () => {
    const response = await onRequest({
      request: new Request("https://example.com/impact-awards-2026/k-acceptance-speech.mp4", { headers: { Range: "bytes=1-2" } }),
      env: { ASSETS: { fetch: async () => new Response(original, { headers: { "Content-Type": "video/mp4" } }) } },
    });
    expect(response.status).toBe(206);
    expect(response.headers.get("Content-Range")).toBe("bytes 1-2/6");
    expect([...new Uint8Array(await response.arrayBuffer())]).toEqual([22, 33]);
  });
});
