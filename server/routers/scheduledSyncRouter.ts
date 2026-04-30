/**
 * scheduledSyncRouter.ts
 *
 * Exposes POST /api/scheduled/sync-update-log
 * Called by the Manus scheduled task agent which runs in a session where
 * Slack MCP IS connected.  The agent fetches release notes from #general,
 * structures them, and POSTs them here.  This endpoint deduplicates by
 * slackMessageTs, respects the auto-publish config flag, and logs the job
 * in the Admin Dashboard job history.
 *
 * Auth: requires a valid session cookie (user role is sufficient — the
 * platform auto-injects a scheduled-task-level cookie with role="user").
 */

import { Router } from "express";
import type { Express } from "express";
import { createContext } from "../_core/context";
import { getDb } from "../db";
import { updateLogEntries, systemConfig } from "../../drizzle/schema";
import type { InsertUpdateLogEntry } from "../../drizzle/schema";
import { eq, desc } from "drizzle-orm";
import { logJob, completeJob, failJob } from "../services/scheduler";

// ─── Payload schema (validated manually — no zod dep at runtime here) ────────

interface ReleaseNotePayload {
  /** Slack message timestamp string, e.g. "1712345678.123456" */
  slackMessageTs: string;
  slackChannelId?: string;
  slackPermalink?: string | null;
  title: string;
  summary: string;
  fullContent: string;
  category?: string;
  product?: string | null;
  version?: string | null;
  author?: string;
  authorSlackId?: string;
  team?: Array<{ role: string; name: string }>;
  links?: Array<{ label: string; url: string }>;
  tags?: string[];
  /** ISO-8601 string or Unix timestamp (seconds) */
  publishedAt?: string | number;
}

interface SyncPayload {
  entries: ReleaseNotePayload[];
}

function isValidPayload(body: unknown): body is SyncPayload {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  if (!Array.isArray(b.entries)) return false;
  return true;
}

// ─── Route registration ───────────────────────────────────────────────────────

export function registerScheduledSyncRoutes(app: Express) {
  const scheduledRouter = Router();

  /**
   * POST /api/scheduled/sync-update-log
   *
   * Body: { entries: ReleaseNotePayload[] }
   * Returns: { success, inserted, skipped, errors, message }
   */
  scheduledRouter.post("/sync-update-log", async (req, res) => {
    const start = Date.now();

    // ── 1. Auth check (user role is enough) ────────────────────────────────
    let ctx;
    try {
      ctx = await createContext({ req, res } as any);
    } catch {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }
    if (!ctx.user) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    // ── 2. Validate body ───────────────────────────────────────────────────
    if (!isValidPayload(req.body)) {
      res.status(400).json({ error: "Invalid payload: expected { entries: [...] }" });
      return;
    }

    const { entries } = req.body as SyncPayload;
    if (entries.length === 0) {
      res.status(200).json({ success: true, inserted: 0, skipped: 0, errors: 0, message: "No entries provided" });
      return;
    }

    // ── 3. Log job ─────────────────────────────────────────────────────────
    const jobId = await logJob({
      actor: "scheduler",
      actionType: "Scheduled Slack Sync (Update Log)",
      jobType: "scrape_source",
      details: { submittedBy: ctx.user.openId, entryCount: entries.length },
    });

    let inserted = 0;
    let skipped = 0;
    let errors = 0;

    try {
      const db = await getDb();
      if (!db) throw new Error("Database unavailable");

      // Read auto-publish config
      let autoPublish = true;
      try {
        const configRows = await db
          .select({ configValue: systemConfig.configValue })
          .from(systemConfig)
          .where(eq(systemConfig.configKey, "slack_update_log_auto_publish"))
          .limit(1);
        if (configRows.length > 0) {
          autoPublish = configRows[0].configValue === "true";
        }
      } catch {
        // Fall back to auto-publish on config read failure
      }

      for (const entry of entries) {
        // Basic field validation
        if (!entry.slackMessageTs || !entry.title || !entry.summary) {
          errors++;
          continue;
        }

        try {
          // Deduplicate by slackMessageTs
          const existing = await db
            .select({ id: updateLogEntries.id })
            .from(updateLogEntries)
            .where(eq(updateLogEntries.slackMessageTs, entry.slackMessageTs))
            .limit(1);

          if (existing.length > 0) {
            skipped++;
            continue;
          }

          // Resolve publishedAt
          let publishedAt: Date;
          if (entry.publishedAt) {
            if (typeof entry.publishedAt === "number") {
              // Unix seconds
              publishedAt = new Date(entry.publishedAt * 1000);
            } else {
              publishedAt = new Date(entry.publishedAt);
            }
          } else {
            // Fall back to parsing the Slack ts
            publishedAt = new Date(parseFloat(entry.slackMessageTs) * 1000);
          }

          const row: InsertUpdateLogEntry = {
            slackMessageTs: entry.slackMessageTs,
            slackChannelId: entry.slackChannelId ?? "C024F70G3",
            slackPermalink: entry.slackPermalink ?? null,
            title: entry.title.substring(0, 512),
            summary: entry.summary,
            fullContent: entry.fullContent,
            category: entry.category ?? "Product Update",
            product: entry.product ?? null,
            version: entry.version ?? null,
            author: entry.author ?? "Unknown",
            authorSlackId: entry.authorSlackId ?? "unknown",
            team: (entry.team ?? []) as unknown as null,
            links: (entry.links ?? []) as unknown as null,
            tags: (entry.tags ?? []) as unknown as null,
            publishedAt,
            isPublished: autoPublish,
          };

          await db.insert(updateLogEntries).values(row);
          inserted++;
          console.log(`[ScheduledSync] Inserted: "${entry.title}"`);
        } catch (err) {
          console.error(`[ScheduledSync] Error inserting entry ${entry.slackMessageTs}:`, err);
          errors++;
        }
      }

      const durationMs = Date.now() - start;
      await completeJob(jobId, { inserted, skipped, errors, durationMs });

      const message = `Scheduled sync: ${inserted} inserted, ${skipped} skipped, ${errors} errors`;
      console.log(`[ScheduledSync] ${message}`);
      res.status(200).json({ success: true, inserted, skipped, errors, message });
    } catch (err: any) {
      await failJob(jobId, err?.message ?? "Unknown error");
      console.error("[ScheduledSync] Fatal error:", err);
      res.status(500).json({ error: "Internal server error", details: err?.message });
    }
  });

  app.use("/api/scheduled", scheduledRouter);
}
