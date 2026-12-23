// Pages ignores Range on static assets. Serve ranges of the supplied MP4 so
// native video controls can seek without transcoding or changing media bytes.
export async function onRequest({ request, env }) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  }

  const assetRequest = new Request(request);
  assetRequest.headers.delete("Range");
  assetRequest.headers.delete("If-Range");
  assetRequest.headers.set("Accept-Encoding", "identity");
  const asset = await env.ASSETS.fetch(assetRequest);
  if (asset.status !== 200) return asset;

  const headers = new Headers(asset.headers);
  headers.set("Accept-Ranges", "bytes");
  const full = () => new Response(asset.body, { status: 200, headers });
  if (request.method === "HEAD") return full();

  const range = request.headers.get("Range");
  const match = range?.match(/^bytes=(\d*)-(\d*)$/);
  // Ignore unsupported multipart ranges and malformed headers per HTTP rules.
  if (!match || (!match[1] && !match[2])) return full();

  const ifRange = request.headers.get("If-Range");
  if (ifRange) {
    const etag = headers.get("ETag");
    const modified = headers.get("Last-Modified");
    const matchesTag = !ifRange.startsWith("W/") && ifRange === etag;
    const matchesDate = modified && !ifRange.startsWith('"') && !ifRange.startsWith("W/") && Number.isFinite(Date.parse(ifRange)) && Date.parse(modified) === Date.parse(ifRange);
    if (!matchesTag && !matchesDate) return full();
  }

  const first = match[1] ? Number(match[1]) : null;
  const last = match[2] ? Number(match[2]) : null;
  if ((first !== null && !Number.isSafeInteger(first)) || (last !== null && !Number.isSafeInteger(last))) return full();

  // This route serves one fixed, roughly six-megabyte original. Derive its
  // length from the unchanged bytes: the local asset server omits the header.
  const bytes = await asset.arrayBuffer();
  const size = bytes.byteLength;
  headers.delete("Content-Encoding");
  const start = first === null ? Math.max(size - last, 0) : first;
  const end = first === null || last === null ? size - 1 : Math.min(last, size - 1);
  if (start >= size || end < start) {
    headers.set("Content-Range", `bytes */${size}`);
    headers.set("Content-Length", "0");
    return new Response(null, { status: 416, headers });
  }

  // Slicing original bytes is lossless and requires no codec.
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(bytes.slice(start, end + 1), { status: 206, headers });
}
