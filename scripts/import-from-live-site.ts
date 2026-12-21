// Rebuilds the public content tables from the live site's public API, for when
// the Manus database itself can't be exported. Private data (newsletter
// subscribers, campaigns, demo requests, admin settings) is not public and
// can't be recovered this way.
//
// Usage: npx tsx scripts/import-from-live-site.ts [--source https://jiocommerce.io]
// Uses DATABASE_URL_SESSION (falls back to DATABASE_URL) from .env.
// Safe to re-run: existing rows (same id) are left alone.

import "dotenv/config";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import type { PgTable } from "drizzle-orm/pg-core";
import postgres from "postgres";
import superjson from "superjson";
import {
  blogPosts,
  dynamicPages,
  homepageContent,
  navItems,
  trustedBrands,
  updateLogEntries,
} from "../drizzle/schema";

const sourceArg = process.argv.indexOf("--source");
const SOURCE = (sourceArg > 0 ? process.argv[sourceArg + 1] : "https://jiocommerce.io").replace(/\/+$/, "");
const url = process.env.DATABASE_URL_SESSION || process.env.DATABASE_URL;
if (!url) throw new Error("Set DATABASE_URL_SESSION in .env");

const client = postgres(url, { prepare: false, max: 1 });
const db = drizzle(client);

async function call<T>(procedure: string, input?: unknown): Promise<T> {
  const query = input === undefined ? "" : `?input=${encodeURIComponent(JSON.stringify(superjson.serialize(input)))}`;
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`${SOURCE}/api/trpc/${procedure}${query}`, {
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(30_000),
    });
    const body = (await res.json().catch(() => null)) as any;
    if (res.ok && body?.result?.data) return superjson.deserialize(body.result.data) as T;
    if (attempt >= 3) throw new Error(`${procedure} failed: HTTP ${res.status} ${JSON.stringify(body?.error?.json?.message ?? "").slice(0, 200)}`);
    await new Promise(r => setTimeout(r, 1000 * attempt));
  }
}

// Keeps only the table's own columns (API rows can carry extras like relatedPosts).
function pick(table: PgTable, row: Record<string, unknown>) {
  const columns = (table as any)[Symbol.for("drizzle:Columns")] as Record<string, unknown>;
  return Object.fromEntries(Object.keys(columns).filter(k => k in row).map(k => [k, row[k]]));
}

async function save(name: string, table: PgTable, rows: Record<string, unknown>[]) {
  let inserted = 0;
  for (const row of rows) {
    const result = await db.insert(table).values(pick(table, row) as any).onConflictDoNothing().returning();
    inserted += result.length;
  }
  // Keep the id sequence ahead of imported ids so new rows don't collide.
  const tableName = (table as any)[Symbol.for("drizzle:Name")] as string;
  await db.execute(
    sql.raw(`select setval(pg_get_serial_sequence('"${tableName}"', 'id'), greatest((select coalesce(max(id), 0) from "${tableName}"), 1))`)
  );
  console.log(`${name.padEnd(20)} ${String(rows.length).padStart(4)} found, ${String(inserted).padStart(4)} new`);
}

async function main() {
  console.log(`Importing public content from ${SOURCE}\n`);

  // Blog posts: list every published slug, then fetch each full post.
  const slugs: string[] = [];
  for (let page = 1; ; page++) {
    const res = await call<{ posts: { slug: string }[]; totalPages: number }>("content.getBlogPosts", { page, limit: 50 });
    slugs.push(...res.posts.map(p => p.slug));
    if (page >= res.totalPages || res.posts.length === 0) break;
  }
  const posts = [];
  for (const slug of slugs) {
    const post = await call<Record<string, unknown> | null>("content.getBlogPost", { slug });
    if (post) posts.push(post);
  }
  await save("blog_posts", blogPosts, posts);

  // Dynamic landing pages, found through every nav category.
  const pageSlugs = new Set<string>();
  for (const category of ["platform", "solutions", "resources", "editions", "company"]) {
    const list = await call<{ slug: string }[]>("content.getDynamicPagesByCategory", { category });
    list.forEach(p => pageSlugs.add(p.slug));
  }
  const pages = [];
  for (const slug of pageSlugs) {
    const page = await call<Record<string, unknown> | null>("content.getDynamicPage", { slug });
    if (page) pages.push(page);
  }
  await save("dynamic_pages", dynamicPages, pages);

  await save("nav_items", navItems, await call("content.getNavigation"));
  await save("homepage_content", homepageContent, await call("content.getHomepageSections"));
  await save("trusted_brands", trustedBrands, await call("trustedBrands.list"));

  const entries: Record<string, unknown>[] = [];
  for (let offset = 0; ; offset += 500) {
    const res = await call<{ entries: Record<string, unknown>[]; total: number }>("updateLog.list", { limit: 500, offset });
    entries.push(...res.entries);
    if (entries.length >= res.total || res.entries.length === 0) break;
  }
  await save("update_log_entries", updateLogEntries, entries);
}

main()
  .catch(error => {
    console.error(String(error).replace(/postgres(ql)?:\/\/\S+/g, "<database url>"));
    process.exitCode = 1;
  })
  .finally(() => client.end());
