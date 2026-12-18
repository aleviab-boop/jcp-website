import { createDecipheriv, hkdfSync } from "node:crypto";
import { posix } from "node:path";
import type { RequestHandler } from "express";
import { ENV } from "../_core/env";

// Server-only keys: never redirect to storage or put these in client bundles.
const media = new Map([
  ["/api/editions/2027/media/commerce-unfolded", "editions2027-commerce-unfolded-encrypted-e1.bin"],
  ["/api/editions/2027/media/jiomart-splash", "editions2027-jiomart-splash-encrypted-e1.bin"],
  [
    "/images/editions/2027/commerce-unfolded.png",
    "editions2027-commerce-unfolded-encrypted-e1.bin",
  ],
  ["/images/editions/2027/jiomart-splash.png", "editions2027-jiomart-splash-encrypted-e1.bin"],
  [
    "/manus-storage/editions2027-commerce-unfolded-encrypted-e1.bin",
    "editions2027-commerce-unfolded-encrypted-e1.bin",
  ],
  ["/manus-storage/editions2027-jiomart-splash-encrypted-e1.bin", "editions2027-jiomart-splash-encrypted-e1.bin"],
]);
const TIMEOUT_MS = 10_000;
const PNG_SIGNATURE = Buffer.from("89504e470d0a1a0a", "hex");
const STORAGE_MAGIC = Buffer.from("JCP27M1");

/** Receives the gate's decoded, normalized, lowercase pathname. */
export function isEditionsPreviewStorageAlias(pathname: string) {
  return pathname.startsWith("/manus-storage/") && media.has(pathname);
}

/** Serves the 2027 edition images (stored encrypted in Manus storage). */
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
    if (!process.env.JWT_SECRET || !ENV.forgeApiUrl || !ENV.forgeApiKey)
      throw new Error();
    const storageKey = Buffer.from(
      hkdfSync(
        "sha256",
        Buffer.from(process.env.JWT_SECRET),
        Buffer.from("jcp-editions-2027"),
        Buffer.from("preview-media-storage-v1"),
        32
      )
    );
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
    const payload = Buffer.from(await image.arrayBuffer());
    if (payload.length < 35 || !payload.subarray(0, 7).equals(STORAGE_MAGIC))
      throw new Error();
    const decipher = createDecipheriv(
      "aes-256-gcm",
      storageKey,
      payload.subarray(7, 19)
    );
    decipher.setAuthTag(payload.subarray(19, 35));
    const bytes = Buffer.concat([
      decipher.update(payload.subarray(35)),
      decipher.final(),
    ]);
    if (!bytes.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE))
      throw new Error();
    res.set("X-JCP-Preview-Media", "authenticated-ciphertext-v1");
    res.type("png").send(bytes);
  } catch {
    // Do not expose or log signed URLs, credentials, keys or upstream errors.
    res.status(502).type("text").send("Preview media unavailable");
  }
};
