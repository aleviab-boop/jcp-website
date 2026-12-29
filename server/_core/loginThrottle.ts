import { sql } from "drizzle-orm";
import { getDb } from "../db";

/**
 * Limits failed admin sign-in attempts (VAPT JCP-008).
 *
 * Counts live in Postgres so the limit holds across every serverless instance.
 * If the database can't be reached, an in-memory counter is used instead so
 * sign-in is never left completely unthrottled.
 */

const WINDOW_MS = 15 * 60 * 1000;
/** Failed attempts allowed per client IP in the window. */
const MAX_PER_IP = 10;
/** Failed attempts allowed per account in the window (all IPs together). */
const MAX_PER_ACCOUNT = 30;

type Bucket = { count: number; windowStart: number };
const memory = new Map<string, Bucket>();

let tableReady: Promise<void> | null = null;

async function ensureTable() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  tableReady ??= db
    .execute(
      sql`CREATE TABLE IF NOT EXISTS auth_login_attempts (
        key varchar(320) PRIMARY KEY,
        count integer NOT NULL,
        window_start timestamptz NOT NULL
      )`
    )
    // Keep the table out of Supabase's public REST API; the server's own
    // database role owns the table and is not affected.
    .then(() => db.execute(sql`ALTER TABLE auth_login_attempts ENABLE ROW LEVEL SECURITY`))
    .then(() => undefined)
    .catch((error) => {
      tableReady = null;
      throw error;
    });
  await tableReady;
  return db;
}

function keysFor(ip: string, email: string) {
  return [
    { key: `ip:${ip}`, max: MAX_PER_IP },
    { key: `acct:${email}`, max: MAX_PER_ACCOUNT },
  ];
}

function memoryCount(key: string, now: number) {
  const bucket = memory.get(key);
  if (!bucket || now - bucket.windowStart >= WINDOW_MS) return 0;
  return bucket.count;
}

/** Seconds to wait before trying again, or 0 when the attempt may proceed. */
export async function loginRetryAfter(ip: string, email: string): Promise<number> {
  const now = Date.now();
  const checks = keysFor(ip, email);
  try {
    const db = await ensureTable();
    const rows = (await db.execute(
      sql`SELECT key, count, window_start FROM auth_login_attempts
          WHERE key IN (${checks[0].key}, ${checks[1].key})
            AND window_start > now() - (${WINDOW_MS} * interval '1 millisecond')`
    )) as unknown as Array<{ key: string; count: number; window_start: Date | string }>;
    let wait = 0;
    for (const row of rows) {
      const limit = checks.find((c) => c.key === row.key)?.max ?? MAX_PER_IP;
      if (Number(row.count) >= limit) {
        const ends = new Date(row.window_start).getTime() + WINDOW_MS;
        wait = Math.max(wait, Math.ceil((ends - now) / 1000));
      }
    }
    return wait;
  } catch (error) {
    console.warn("[Auth] Login throttle using memory fallback:", (error as Error).message);
    let wait = 0;
    for (const { key, max } of checks) {
      if (memoryCount(key, now) >= max) {
        const ends = memory.get(key)!.windowStart + WINDOW_MS;
        wait = Math.max(wait, Math.ceil((ends - now) / 1000));
      }
    }
    return wait;
  }
}

/** Records one failed attempt against the IP and the account. */
export async function recordLoginFailure(ip: string, email: string): Promise<void> {
  const now = Date.now();
  const checks = keysFor(ip, email);
  try {
    const db = await ensureTable();
    for (const { key } of checks) {
      await db.execute(
        sql`INSERT INTO auth_login_attempts (key, count, window_start)
            VALUES (${key}, 1, now())
            ON CONFLICT (key) DO UPDATE SET
              count = CASE WHEN auth_login_attempts.window_start <= now() - (${WINDOW_MS} * interval '1 millisecond')
                           THEN 1 ELSE auth_login_attempts.count + 1 END,
              window_start = CASE WHEN auth_login_attempts.window_start <= now() - (${WINDOW_MS} * interval '1 millisecond')
                           THEN now() ELSE auth_login_attempts.window_start END`
      );
    }
  } catch {
    for (const { key } of checks) {
      const count = memoryCount(key, now);
      memory.set(key, count === 0 ? { count: 1, windowStart: now } : { count: count + 1, windowStart: memory.get(key)!.windowStart });
    }
  }
}

/** Clears the IP's failures after a successful sign-in. */
export async function clearLoginFailures(ip: string): Promise<void> {
  const key = `ip:${ip}`;
  memory.delete(key);
  try {
    const db = await ensureTable();
    await db.execute(sql`DELETE FROM auth_login_attempts WHERE key = ${key}`);
  } catch {
    // Nothing else to clear.
  }
}
