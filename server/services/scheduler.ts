/**
 * Scheduler - Core automation cycle execution
 * Provides the low-level job execution and tracking functions
 */

import { eq, desc, and, sql } from "drizzle-orm";
import { getDb } from "../db";
import {
  automationJobs,
  detectedChanges,
  contentPages,
  scrapingSources,
} from "../../drizzle/schema";
import { scrapeSource } from "./scraper";

// ─── Automation Cycle ─────────────────────────────────────────────────────────

export interface AutomationCycleResult {
  jobId: number;
  sourcesScraped: number;
  changesDetected: number;
  errors: string[];
  duration: number;
}

/**
 * Execute a full automation cycle: scrape all sources, detect changes, store results
 */
export async function executeAutomationCycle(): Promise<AutomationCycleResult> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const startTime = Date.now();
  const errors: string[] = [];
  let sourcesScraped = 0;
  let changesDetected = 0;

  // Create job record
  const [jobResult] = await db.insert(automationJobs).values({
    actor: "scheduler",
    actionType: "Scrape & Refresh All",
    jobType: "daily_refresh",
    status: "running",
    startedAt: new Date(),
    scheduledFor: new Date(),
  } as any).returning({ id: automationJobs.id });
  const jobId = jobResult?.id || 0;

  try {
    // Get all active scraping sources
    const sources = await db
      .select()
      .from(scrapingSources)
      .where(eq(scrapingSources.isActive, true));

    // Scrape each source
    for (const source of sources) {
      try {
        const result = await scrapeSource(source);
        sourcesScraped++;

        // Count scraped pages as changes detected
        changesDetected += result.pages.length;
      } catch (err) {
        errors.push(`Scrape error for ${source.name}: ${err instanceof Error ? err.message : String(err)}`);
      }
    }

    // Mark job as completed
    await db
      .update(automationJobs)
      .set({
        status: "completed",
        completedAt: new Date(),
        summary: { sourcesScraped, changesDetected, errors },
      } as any)
      .where(eq(automationJobs.id, jobId));

  } catch (err) {
    await db
      .update(automationJobs)
      .set({
        status: "failed",
        completedAt: new Date(),
        errorMessage: err instanceof Error ? err.message : String(err),
      } as any)
      .where(eq(automationJobs.id, jobId));
    throw err;
  }

  return {
    jobId,
    sourcesScraped,
    changesDetected,
    errors,
    duration: Date.now() - startTime,
  };
}

// ─── Job Queries ──────────────────────────────────────────────────────────────

export async function getRecentJobs(limit = 20) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(automationJobs)
    .orderBy(desc(automationJobs.createdAt))
    .limit(limit);
}

export async function getPendingChanges(limit = 50) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(detectedChanges)
    .where(eq(detectedChanges.status, "pending"))
    .orderBy(desc(detectedChanges.createdAt))
    .limit(limit);
}

export async function publishChange(changeId: number): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const [change] = await db
    .select()
    .from(detectedChanges)
    .where(eq(detectedChanges.id, changeId))
    .limit(1);

  if (!change) throw new Error(`Change #${changeId} not found`);

  // Update the content page
  await db
    .update(contentPages)
    .set({
      content: change.newContent,
      publishedAt: new Date(),
    })
    .where(eq(contentPages.id, change.pageId));

  // Mark change as published
  await db
    .update(detectedChanges)
    .set({ status: "published", publishedAt: new Date() })
    .where(eq(detectedChanges.id, changeId));
}

export async function getAutomationStats() {
  const db = await getDb();
  if (!db) return { totalJobs: 0, completedJobs: 0, failedJobs: 0, pendingChanges: 0 };

  const [jobStats, pendingCount] = await Promise.all([
    db
      .select({
        status: automationJobs.status,
        count: sql<number>`COUNT(*)`,
      })
      .from(automationJobs)
      .groupBy(automationJobs.status),
    db
      .select({ count: sql<number>`COUNT(*)` })
      .from(detectedChanges)
      .where(eq(detectedChanges.status, "pending")),
  ]);

  const stats = jobStats.reduce(
    (acc, row) => {
      if (row.status !== null) acc[row.status] = Number(row.count);
      return acc;
    },
    {} as Record<string, number>
  );

  return {
    totalJobs: Object.values(stats).reduce((a, b) => a + b, 0),
    completedJobs: stats.completed || 0,
    failedJobs: stats.failed || 0,
    runningJobs: stats.running || 0,
    pendingChanges: Number(pendingCount[0]?.count || 0),
  };
}

// ─── Universal Job Logger ─────────────────────────────────────────────────────
/**
 * Log any admin action or scheduler run to the automation_jobs table.
 *
 * Usage:
 *   const jobId = await logJob({ actor: "admin", actionType: "Publish Blog Post", details: { postId, title } });
 *   // ... do work ...
 *   await completeJob(jobId, { postsPublished: 1 });
 *   // or on error:
 *   await failJob(jobId, error.message);
 */
export async function logJob(params: {
  actor: "admin" | "scheduler" | "system";
  actionType: string;
  jobType?: "daily_refresh" | "scrape_source" | "process_images" | "generate_content" | "publish_changes";
  details?: Record<string, unknown>;
}): Promise<number> {
  const db = await getDb();
  if (!db) return 0;
  try {
    const [result] = await db.insert(automationJobs).values({
      actor: params.actor,
      actionType: params.actionType,
      jobType: params.jobType ?? "generate_content",
      status: "running",
      startedAt: new Date(),
      details: params.details ?? null,
    } as any).returning({ id: automationJobs.id });
    return result?.id ?? 0;
  } catch {
    return 0;
  }
}

export async function completeJob(
  jobId: number,
  summary?: Record<string, unknown>
): Promise<void> {
  if (!jobId) return;
  const db = await getDb();
  if (!db) return;
  await db
    .update(automationJobs)
    .set({ status: "completed", completedAt: new Date(), summary: summary ?? null } as any)
    .where(eq(automationJobs.id, jobId));
}

export async function failJob(jobId: number, errorMessage: string): Promise<void> {
  if (!jobId) return;
  const db = await getDb();
  if (!db) return;
  await db
    .update(automationJobs)
    .set({ status: "failed", completedAt: new Date(), errorMessage } as any)
    .where(eq(automationJobs.id, jobId));
}
