import { Express, Request, Response } from "express";
import { getDb } from "../db";
import { newsletterSendLog } from "../../drizzle/schema";
import { eq, sql } from "drizzle-orm";

/**
 * 1x1 transparent GIF — the canonical open-tracking pixel
 */
const TRANSPARENT_GIF = Buffer.from(
  "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
  "base64"
);

/**
 * Register the open-tracking pixel endpoint on the Express app.
 *
 * GET /api/newsletter/track/:token
 *
 * When an email client loads this URL, we:
 *   1. Look up the send-log row by trackingToken
 *   2. Increment openCount and record firstOpenedAt / lastOpenedAt
 *   3. Return a 1×1 transparent GIF so the email renders normally
 */
export function registerNewsletterTrackingRoute(app: Express): void {
  app.get("/api/newsletter/track/:token", async (req: Request, res: Response) => {
    // Always respond immediately with the pixel — never block the email render
    res.set({
      "Content-Type": "image/gif",
      "Content-Length": String(TRANSPARENT_GIF.length),
      "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
      Pragma: "no-cache",
      Expires: "0",
    });
    res.end(TRANSPARENT_GIF);

    // Record the open asynchronously so we don't slow down the response
    const { token } = req.params;
    if (!token) return;

    try {
      const db = await getDb();
      if (!db) return;

      const now = new Date();

      // Find the send-log row
      const [row] = await db
        .select({ id: newsletterSendLog.id, openCount: newsletterSendLog.openCount, firstOpenedAt: newsletterSendLog.firstOpenedAt })
        .from(newsletterSendLog)
        .where(eq(newsletterSendLog.trackingToken, token))
        .limit(1);

      if (!row) return;

      await db
        .update(newsletterSendLog)
        .set({
          openCount: sql`${newsletterSendLog.openCount} + 1`,
          firstOpenedAt: row.firstOpenedAt ?? now,
          lastOpenedAt: now,
        })
        .where(eq(newsletterSendLog.trackingToken, token));
    } catch (err) {
      // Silently swallow — tracking errors must never surface to the user
      console.error("[NewsletterTracking] Failed to record open:", err);
    }
  });
}
