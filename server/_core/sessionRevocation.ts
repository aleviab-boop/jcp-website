import { sql } from "drizzle-orm";
import { getDb } from "../db";

/**
 * Server-side record of signed-out sessions (VAPT JCP-116). A session cookie
 * whose id is listed here is refused even though its signature is still valid.
 * Rows are kept only until the session would have expired anyway.
 */

let tableReady: Promise<void> | null = null;

async function ensureTable() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  tableReady ??= db
    .execute(
      sql`CREATE TABLE IF NOT EXISTS auth_revoked_sessions (
        jti varchar(64) PRIMARY KEY,
        expires_at timestamptz NOT NULL
      )`
    )
    // Keep the table out of Supabase's public REST API.
    .then(() => db.execute(sql`ALTER TABLE auth_revoked_sessions ENABLE ROW LEVEL SECURITY`))
    .then(() => undefined)
    .catch(error => {
      tableReady = null;
      throw error;
    });
  await tableReady;
  return db;
}

export async function revokeSession(jti: string, expiresAt: Date): Promise<void> {
  const db = await ensureTable();
  await db.execute(
    sql`INSERT INTO auth_revoked_sessions (jti, expires_at) VALUES (${jti}, ${expiresAt.toISOString()})
        ON CONFLICT (jti) DO NOTHING`
  );
  // Housekeeping: drop records for sessions that have expired anyway.
  await db.execute(sql`DELETE FROM auth_revoked_sessions WHERE expires_at < now()`);
}

/**
 * True when the session was signed out. If the database is configured but the
 * check fails, the session is treated as revoked, so an outage can't keep a
 * signed-out cookie alive.
 */
export async function isSessionRevoked(jti: string): Promise<boolean> {
  // No database configured (local tooling, tests): there is no sign-out record to check.
  if (!(await getDb())) return false;
  try {
    const db = await ensureTable();
    const rows = (await db.execute(
      sql`SELECT 1 FROM auth_revoked_sessions WHERE jti = ${jti} LIMIT 1`
    )) as unknown as unknown[];
    return rows.length > 0;
  } catch (error) {
    console.error("[Auth] Session revocation check failed:", (error as Error).message);
    return true;
  }
}
