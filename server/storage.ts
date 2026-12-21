// File storage on Supabase Storage (replaces the Manus storage proxy).
// Files live in a public bucket (SUPABASE_STORAGE_BUCKET, default "media") under
// the same keys Manus used, so existing "/manus-storage/<key>" links keep working.

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { ENV } from "./_core/env";

let client: SupabaseClient | null = null;

function getClient(): SupabaseClient {
  if (!ENV.supabaseUrl || !ENV.supabaseServiceRoleKey) {
    throw new Error(
      "Storage is not configured: set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY"
    );
  }
  client ??= createClient(ENV.supabaseUrl, ENV.supabaseServiceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}

function normalizeKey(relKey: string): string {
  return relKey.replace(/^\/+/, "");
}

/** Public URL for a stored file. Needs no network call. */
export function storagePublicUrl(relKey: string): string {
  const base = ENV.supabaseUrl.replace(/\/+$/, "");
  const key = normalizeKey(relKey).split("/").map(encodeURIComponent).join("/");
  return `${base}/storage/v1/object/public/${ENV.supabaseBucket}/${key}`;
}

export async function storagePut(
  relKey: string,
  data: Buffer | Uint8Array | string,
  contentType = "application/octet-stream"
): Promise<{ key: string; url: string }> {
  const key = normalizeKey(relKey);
  const body = typeof data === "string" ? Buffer.from(data) : data;
  const { error } = await getClient()
    .storage.from(ENV.supabaseBucket)
    .upload(key, body, { contentType, upsert: true, cacheControl: "31536000" });
  if (error) {
    throw new Error(`Storage upload failed: ${error.message}`);
  }
  return { key, url: storagePublicUrl(key) };
}

export async function storageGet(relKey: string): Promise<{ key: string; url: string }> {
  const key = normalizeKey(relKey);
  return { key, url: storagePublicUrl(key) };
}

/** Downloads a file from the private bucket (SUPABASE_PRIVATE_BUCKET). */
export async function storageDownloadPrivate(relKey: string, timeoutMs = 10_000): Promise<Buffer> {
  const { data, error } = await getClient()
    .storage.from(ENV.supabasePrivateBucket)
    .download(normalizeKey(relKey), { signal: AbortSignal.timeout(timeoutMs) } as any);
  if (error || !data) {
    throw new Error(`Storage download failed: ${error?.message ?? "empty"}`);
  }
  return Buffer.from(await data.arrayBuffer());
}
