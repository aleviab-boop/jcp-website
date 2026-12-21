// Moves assets off the Manus CDN (d2xsxph8kpxj0f.cloudfront.net) into the
// Supabase public bucket under "cdn/<original path>", then (with --rewrite)
// points every reference in the code and the database at the Supabase copy.
//
// Usage: npx tsx scripts/copy-manus-cdn.ts [--rewrite]
// Safe to re-run: files already in the bucket are skipped, rewrites are idempotent.

import "dotenv/config";
import { createClient } from "@supabase/supabase-js";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import postgres from "postgres";

const OLD_HOST = "https://d2xsxph8kpxj0f.cloudfront.net/";
const BUCKET = process.env.SUPABASE_STORAGE_BUCKET || "media";
const SUPABASE_URL = process.env.SUPABASE_URL!.replace(/\/+$/, "");
const NEW_HOST = `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/cdn/`;
const URL_PATTERN = /https:\/\/d2xsxph8kpxj0f\.cloudfront\.net\/[^"'`)\s\\,<]+/g;
const rewrite = process.argv.includes("--rewrite");

const clean = (url: string) => url.replace(/[.;:]+$/, "");

async function main() {
  const urls = new Set<string>();
  const files = execFileSync("git", ["grep", "-l", "-I", "d2xsxph8kpxj0f.cloudfront.net", "--", "client", "server", "shared"], {
    encoding: "utf8",
  }).trim().split("\n").filter(Boolean);
  for (const file of files) for (const m of fs.readFileSync(file, "utf8").matchAll(URL_PATTERN)) urls.add(clean(m[0]));

  const sql = postgres(process.env.DATABASE_URL_SESSION || process.env.DATABASE_URL!, { prepare: false, max: 1 });
  const columns = await sql`select table_name, column_name, data_type from information_schema.columns
    where table_schema = 'public' and data_type in ('text', 'character varying', 'jsonb')`;
  for (const { table_name, column_name } of columns) {
    const rows = await sql.unsafe(
      `select "${column_name}"::text as v from "${table_name}" where "${column_name}"::text like '%d2xsxph8kpxj0f.cloudfront.net%'`
    );
    for (const r of rows) for (const m of r.v.matchAll(URL_PATTERN)) urls.add(clean(m[0]));
  }
  console.log(`${urls.size} assets on the Manus CDN (${files.length} code files reference it)\n`);

  const supabase = createClient(SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  let copied = 0, skipped = 0;
  const failed: string[] = [];
  const goneUpstream: string[] = []; // already broken on the Manus CDN (403/404)
  for (const url of urls) {
    const key = "cdn/" + decodeURIComponent(url.slice(OLD_HOST.length).split(/[?#]/)[0]);
    const folder = key.slice(0, key.lastIndexOf("/"));
    const name = key.slice(key.lastIndexOf("/") + 1);
    const { data: existing } = await supabase.storage.from(BUCKET).list(folder, { search: name, limit: 1 });
    if (existing?.some(f => f.name === name)) { skipped++; continue; }
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(120_000) });
      if (res.status === 403 || res.status === 404) { goneUpstream.push(url); continue; }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const body = Buffer.from(await res.arrayBuffer());
      const { error } = await supabase.storage.from(BUCKET).upload(key, body, {
        contentType: res.headers.get("content-type") || "application/octet-stream",
        upsert: true,
        cacheControl: "31536000",
      });
      if (error) throw new Error(error.message || JSON.stringify(error));
      copied++;
    } catch (error) {
      failed.push(`${url}: ${(error as Error).message}`);
    }
  }
  console.log(`${copied} copied, ${skipped} already there, ${failed.length} failed`);
  if (goneUpstream.length) {
    console.log(`${goneUpstream.length} already missing on the Manus CDN (links stay broken):`);
    console.log(goneUpstream.map(u => `  - ${u}`).join("\n"));
  }
  if (failed.length) {
    console.log(failed.map(f => `  - ${f}`).join("\n"));
    console.log("\nNot rewriting while copies are missing.");
    await sql.end();
    process.exitCode = 1;
    return;
  }

  if (rewrite) {
    for (const file of files) {
      const text = fs.readFileSync(file, "utf8");
      fs.writeFileSync(file, text.split(OLD_HOST).join(NEW_HOST).split("https://d2xsxph8kpxj0f.cloudfront.net").join(SUPABASE_URL));
    }
    let rows = 0;
    for (const { table_name, column_name, data_type } of columns) {
      const cast = data_type === "jsonb" ? "::jsonb" : "";
      const result = await sql.unsafe(
        `update "${table_name}" set "${column_name}" = replace("${column_name}"::text, $1, $2)${cast}
         where "${column_name}"::text like '%d2xsxph8kpxj0f.cloudfront.net%'`,
        [OLD_HOST, NEW_HOST]
      );
      rows += result.count;
    }
    console.log(`Rewrote ${files.length} code files and ${rows} database values to Supabase URLs.`);
  }
  await sql.end();
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
