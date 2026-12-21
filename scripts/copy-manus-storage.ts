// Copies every file referenced as "/manus-storage/<key>" (in the code and in
// the database content) from the live Manus site into the Supabase public
// bucket under the same key, so the redirect in server/_core/storageProxy.ts
// finds them.
//
// Usage: npx tsx scripts/copy-manus-storage.ts [--source https://jiocommerce.io]
// Safe to re-run: keys already in the bucket are skipped.

import "dotenv/config";
import { createClient } from "@supabase/supabase-js";
import { execFileSync } from "node:child_process";
import postgres from "postgres";

const sourceArg = process.argv.indexOf("--source");
const SOURCE = (sourceArg > 0 ? process.argv[sourceArg + 1] : "https://jiocommerce.io").replace(/\/+$/, "");
const BUCKET = process.env.SUPABASE_STORAGE_BUCKET || "media";
const KEY_PATTERN = /\/manus-storage\/([A-Za-z0-9._~%&+\-\/]+?)(?=["'`)\s\\?#,;<]|$)/g;
// Encrypted Editions 2027 media is private and keyed to the old JWT_SECRET.
const SKIP = (key: string) => key.endsWith("-encrypted-e1.bin");

function keysIn(text: string, into: Set<string>) {
  for (const match of text.matchAll(KEY_PATTERN)) {
    const key = decodeURIComponent(match[1]).replace(/\/+$/, "");
    if (key && !SKIP(key)) into.add(key);
  }
}

async function main() {
  const keys = new Set<string>();

  const code = execFileSync("git", ["grep", "-h", "-o", "-I", "/manus-storage/[^\"'` )]*", "--", "client", "server", "shared"], {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  keysIn(code, keys);
  const fromCode = keys.size;

  const sql = postgres(process.env.DATABASE_URL_SESSION || process.env.DATABASE_URL!, { prepare: false, max: 1 });
  const tables = await sql`select table_name, column_name from information_schema.columns
    where table_schema = 'public' and data_type in ('text', 'character varying', 'jsonb')`;
  for (const { table_name, column_name } of tables) {
    const rows = await sql.unsafe(
      `select "${column_name}"::text as v from "${table_name}" where "${column_name}"::text like '%/manus-storage/%'`
    );
    rows.forEach(r => keysIn(r.v, keys));
  }
  await sql.end();
  console.log(`${keys.size} files referenced (${fromCode} in code, ${keys.size - fromCode} more in the database)\n`);

  const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

  let copied = 0, skipped = 0;
  const failed: string[] = [];
  for (const key of keys) {
    const folder = key.includes("/") ? key.slice(0, key.lastIndexOf("/")) : "";
    const name = key.slice(key.lastIndexOf("/") + 1);
    const { data: existing } = await supabase.storage.from(BUCKET).list(folder, { search: name, limit: 1 });
    if (existing?.some(f => f.name === name)) { skipped++; continue; }

    try {
      const res = await fetch(`${SOURCE}/manus-storage/${key.split("/").map(encodeURIComponent).join("/")}`, {
        signal: AbortSignal.timeout(120_000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const body = Buffer.from(await res.arrayBuffer());
      const contentType = res.headers.get("content-type") || "application/octet-stream";
      const { error } = await supabase.storage
        .from(BUCKET)
        .upload(key, body, { contentType, upsert: true, cacheControl: "31536000" });
      if (error) throw new Error(error.message);
      copied++;
      console.log(`copied  ${key} (${(body.length / 1024).toFixed(0)} KB)`);
    } catch (error) {
      failed.push(`${key}: ${String((error as Error).message ?? error)}`);
      console.log(`FAILED  ${key}`);
    }
  }
  console.log(`\n${copied} copied, ${skipped} already there, ${failed.length} failed`);
  if (failed.length) console.log(failed.map(f => `  - ${f}`).join("\n"));
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
