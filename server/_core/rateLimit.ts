import { sql } from "drizzle-orm";
import { getDb } from "../db";

/**
 * Fixed-window rate limiter shared by every serverless instance (VAPT JCP-008,
 * JCP-119). Counts live in Postgres; if the database can't be reached an
 * in-memory counter is used so limits never switch off entirely.
 */

type Bucket = { count: number; windowStart: number };
const memory = new Map<string, Bucket>();

let tableReady: Promise<void> | null = null;

async function ensureTable() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  tableReady ??= db
    .execute(
      sql`CREATE TABLE IF NOT EXISTS rate_limit_hits (
        key varchar(400) PRIMARY KEY,
        count integer NOT NULL,
        window_start timestamptz NOT NULL
      )`
    )
    // Keep the table out of Supabase's public REST API; the server's own
    // database role owns the table and is not affected.
    .then(() => db.execute(sql`ALTER TABLE rate_limit_hits ENABLE ROW LEVEL SECURITY`))
    .then(() => undefined)
    .catch(error => {
      tableReady = null;
      throw error;
    });
  await tableReady;
  return db;
}

function memoryBucket(key: string, windowMs: number, now: number): Bucket | null {
  const bucket = memory.get(key);
  if (!bucket || now - bucket.windowStart >= windowMs) return null;
  return bucket;
}

function secondsLeft(windowStart: number, windowMs: number, now: number) {
  return Math.max(1, Math.ceil((windowStart + windowMs - now) / 1000));
}

/** Seconds until `key` may be used again, or 0 if it is under `max` in the window. */
export async function retryAfter(key: string, max: number, windowMs: number): Promise<number> {
  const now = Date.now();
  try {
    const db = await ensureTable();
    const rows = (await db.execute(
      sql`SELECT count, window_start FROM rate_limit_hits
          WHERE key = ${key} AND window_start > now() - (${windowMs} * interval '1 millisecond')`
    )) as unknown as Array<{ count: number; window_start: Date | string }>;
    const row = rows[0];
    if (!row || Number(row.count) < max) return 0;
    return secondsLeft(new Date(row.window_start).getTime(), windowMs, now);
  } catch (error) {
    console.warn("[RateLimit] Using memory fallback:", (error as Error).message);
    const bucket = memoryBucket(key, windowMs, now);
    return bucket && bucket.count >= max ? secondsLeft(bucket.windowStart, windowMs, now) : 0;
  }
}

/** Counts one use of `key` in the current window. */
export async function recordHit(key: string, windowMs: number): Promise<void> {
  try {
    const db = await ensureTable();
    await db.execute(
      sql`INSERT INTO rate_limit_hits (key, count, window_start)
          VALUES (${key}, 1, now())
          ON CONFLICT (key) DO UPDATE SET
            count = CASE WHEN rate_limit_hits.window_start <= now() - (${windowMs} * interval '1 millisecond')
                         THEN 1 ELSE rate_limit_hits.count + 1 END,
            window_start = CASE WHEN rate_limit_hits.window_start <= now() - (${windowMs} * interval '1 millisecond')
                         THEN now() ELSE rate_limit_hits.window_start END`
    );
  } catch {
    const now = Date.now();
    const bucket = memoryBucket(key, windowMs, now);
    memory.set(key, bucket ? { count: bucket.count + 1, windowStart: bucket.windowStart } : { count: 1, windowStart: now });
  }
}

/** Checks the limit and, when allowed, counts the use. Returns seconds to wait (0 = allowed). */
export async function consume(key: string, max: number, windowMs: number): Promise<number> {
  const wait = await retryAfter(key, max, windowMs);
  if (wait === 0) await recordHit(key, windowMs);
  return wait;
}

export async function clearHits(key: string): Promise<void> {
  memory.delete(key);
  try {
    const db = await ensureTable();
    await db.execute(sql`DELETE FROM rate_limit_hits WHERE key = ${key}`);
  } catch {
    // Nothing else to clear.
  }
}
