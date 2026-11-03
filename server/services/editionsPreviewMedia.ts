import { posix } from "node:path";
import type { RequestHandler } from "express";
import { ENV } from "../_core/env";

// Server-only keys: never redirect to storage or put these in client bundles.
const media = new Map([
  [
    "/images/editions/2027/commerce-unfolded.png",
    "commerce-unfolded_44d87f58.png",
  ],
  ["/images/editions/2027/jiomart-splash.png", "jiomart-splash_6364b967.png"],
  [
    "/manus-storage/commerce-unfolded_44d87f58.png",
    "commerce-unfolded_44d87f58.png",
  ],
  ["/manus-storage/jiomart-splash_6364b967.png", "jiomart-splash_6364b967.png"],
]);
const TIMEOUT_MS = 10_000;
const PNG_SIGNATURE = Buffer.from("89504e470d0a1a0a", "hex");

/** Receives the gate's decoded, normalized, lowercase pathname. */
export function isEditionsPreviewStorageAlias(pathname: string) {
  return pathname.startsWith("/manus-storage/") && media.has(pathname);
}

/** Register only after the preview authentication middleware. */
export const editionsPreviewMedia: RequestHandler = async (req, res, next) => {
  const pathname = posix.normalize(decodeURIComponent(req.path)).toLowerCase();
  const key = media.get(pathname);
  if (!key) return next();
  res.set("X-Content-Type-Options", "nosniff");
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.status(405).set("Allow", "GET, HEAD").end();
    return;
  }

  try {
    if (!ENV.forgeApiUrl || !ENV.forgeApiKey) throw new Error();
    const endpoint = new URL(
      "v1/storage/presign/get",
      ENV.forgeApiUrl.replace(/\/+$/, "") + "/"
    );
    endpoint.searchParams.set("path", key);
    const presign = await fetch(endpoint, {
      headers: { Authorization: `Bearer ${ENV.forgeApiKey}` },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      redirect: "error",
    });
    if (!presign.ok) throw new Error();
    const { url } = (await presign.json()) as { url?: unknown };
    if (typeof url !== "string" || new URL(url).protocol !== "https:")
      throw new Error();
    const image = await fetch(url, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
      redirect: "error",
    });
    if (!image.ok) throw new Error();
    const bytes = Buffer.from(await image.arrayBuffer());
    if (!bytes.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE))
      throw new Error();
    res.type("png").send(bytes);
  } catch {
    // Do not expose or log signed URLs, credentials, keys or upstream errors.
    res.status(502).type("text").send("Preview media unavailable");
  }
};
