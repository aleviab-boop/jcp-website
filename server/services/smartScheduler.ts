/**
 * Smart Newsletter Scheduler
 *
 * Analyses historical send/open data to recommend the best day-of-week and
 * hour-of-day for the next newsletter send.
 *
 * Algorithm
 * ─────────
 * For each past campaign we have:
 *   - sentAt (when the campaign was sent)
 *   - For each recipient: firstOpenedAt (when they first opened the email)
 *
 * We bucket opens by (dayOfWeek, hourOfDay) in the recipient's local time.
 * Because we don't know the recipient's timezone, we use the server's UTC
 * timestamps and note this in the recommendation.
 *
 * Scoring
 * ───────
 * openRate(slot) = opens_in_slot / total_sends_in_slot
 * We weight recent campaigns more heavily (exponential decay with a 90-day
 * half-life) so the recommendation adapts as the audience changes.
 *
 * Fallback
 * ────────
 * When there is insufficient data (< 2 sent campaigns with open data) we
 * return a sensible default: Tuesday at 10:00 UTC.
 */

import { getDb } from "../db";
import { newsletterCampaigns, newsletterSendLog } from "../../drizzle/schema";
import { eq, and, isNotNull, gte } from "drizzle-orm";

// ─── Types ─────────────────────────────────────────────────────────────────────

export interface TimeSlot {
  dayOfWeek: number;   // 0 = Sunday … 6 = Saturday
  hour: number;        // 0–23 UTC
  openRate: number;    // 0–1
  sampleSize: number;  // number of sends in this slot
  score: number;       // weighted score used for ranking
}

export interface ScheduleRecommendation {
  bestSlot: TimeSlot;
  topSlots: TimeSlot[];           // top 5 ranked slots
  heatmap: HeatmapCell[][];       // [dayOfWeek][hour] matrix
  totalCampaignsAnalyzed: number;
  totalOpensAnalyzed: number;
  confidence: "high" | "medium" | "low";
  nextSuggestedSendAt: Date;      // concrete UTC datetime for the next send
  generatedAt: Date;
}

export interface HeatmapCell {
  dayOfWeek: number;
  hour: number;
  openRate: number;
  sampleSize: number;
}

// ─── Constants ─────────────────────────────────────────────────────────────────

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const HALF_LIFE_DAYS = 90;          // exponential decay half-life
const MIN_CAMPAIGNS_FOR_HIGH = 5;
const MIN_CAMPAIGNS_FOR_MEDIUM = 2;

// Default fallback: Tuesday 10:00 UTC
const DEFAULT_DAY = 2;  // Tuesday
const DEFAULT_HOUR = 10;

// ─── Helpers ───────────────────────────────────────────────────────────────────

function decayWeight(sentAt: Date): number {
  const ageMs = Date.now() - sentAt.getTime();
  const ageDays = ageMs / (1000 * 60 * 60 * 24);
  return Math.pow(0.5, ageDays / HALF_LIFE_DAYS);
}

function nextOccurrenceOf(dayOfWeek: number, hour: number): Date {
  const now = new Date();
  const nowDay = now.getUTCDay();
  const nowHour = now.getUTCHours();

  let daysAhead = dayOfWeek - nowDay;
  if (daysAhead < 0 || (daysAhead === 0 && hour <= nowHour)) {
    daysAhead += 7;
  }

  const next = new Date(now);
  next.setUTCDate(now.getUTCDate() + daysAhead);
  next.setUTCHours(hour, 0, 0, 0);
  return next;
}

function buildEmptyHeatmap(): number[][][] {
  // [dayOfWeek][hour] → [totalOpens, totalSends, weightedOpens, weightedSends]
  return Array.from({ length: 7 }, () =>
    Array.from({ length: 24 }, () => [0, 0, 0, 0])
  );
}

// ─── Main Analysis Function ────────────────────────────────────────────────────

export async function analyzeOpenRates(): Promise<ScheduleRecommendation> {
  const db = await getDb();

  const fallback = buildFallbackRecommendation();
  if (!db) return fallback;

  // Load all sent campaigns (with their sentAt timestamp)
  const campaigns = await db
    .select({
      id: newsletterCampaigns.id,
      sentAt: newsletterCampaigns.sentAt,
      sentCount: newsletterCampaigns.sentCount,
    })
    .from(newsletterCampaigns)
    .where(
      and(
        eq(newsletterCampaigns.status, "sent"),
        isNotNull(newsletterCampaigns.sentAt)
      )
    );

  if (campaigns.length < MIN_CAMPAIGNS_FOR_MEDIUM) {
    return fallback;
  }

  // For each campaign, load its send-log rows that have been opened
  const heatmap = buildEmptyHeatmap();
  let totalOpens = 0;

  for (const campaign of campaigns) {
    if (!campaign.sentAt) continue;
    const weight = decayWeight(campaign.sentAt);

    // All send-log rows for this campaign
    const logs = await db
      .select({
        status: newsletterSendLog.status,
        firstOpenedAt: newsletterSendLog.firstOpenedAt,
      })
      .from(newsletterSendLog)
      .where(eq(newsletterSendLog.campaignId, campaign.id));

    if (logs.length === 0) continue;

    // Bucket each open by the hour it occurred
    for (const log of logs) {
      const sentDay = campaign.sentAt.getUTCDay();
      const sentHour = campaign.sentAt.getUTCHours();

      // Count this send in the sent-at slot
      heatmap[sentDay][sentHour][1] += 1;          // raw sends
      heatmap[sentDay][sentHour][3] += weight;      // weighted sends

      if (log.firstOpenedAt) {
        const openDay = log.firstOpenedAt.getUTCDay();
        const openHour = log.firstOpenedAt.getUTCHours();
        heatmap[openDay][openHour][0] += 1;         // raw opens
        heatmap[openDay][openHour][2] += weight;    // weighted opens
        totalOpens++;
      }
    }
  }

  // Build ranked slot list
  const slots: TimeSlot[] = [];

  for (let d = 0; d < 7; d++) {
    for (let h = 0; h < 24; h++) {
      const [rawOpens, rawSends, wOpens, wSends] = heatmap[d][h];
      if (rawSends === 0 && rawOpens === 0) continue;

      const openRate = rawSends > 0 ? rawOpens / rawSends : 0;
      const score = wSends > 0 ? wOpens / wSends : 0;

      slots.push({
        dayOfWeek: d,
        hour: h,
        openRate,
        sampleSize: rawSends,
        score,
      });
    }
  }

  // Sort by weighted score descending
  slots.sort((a, b) => b.score - a.score);

  const topSlots = slots.slice(0, 5);
  const bestSlot = topSlots[0] ?? { dayOfWeek: DEFAULT_DAY, hour: DEFAULT_HOUR, openRate: 0, sampleSize: 0, score: 0 };

  const confidence: "high" | "medium" | "low" =
    campaigns.length >= MIN_CAMPAIGNS_FOR_HIGH
      ? "high"
      : campaigns.length >= MIN_CAMPAIGNS_FOR_MEDIUM
      ? "medium"
      : "low";

  // Build heatmap output (all 7×24 cells)
  const heatmapOutput: HeatmapCell[][] = Array.from({ length: 7 }, (_, d) =>
    Array.from({ length: 24 }, (_, h) => ({
      dayOfWeek: d,
      hour: h,
      openRate: heatmap[d][h][1] > 0 ? heatmap[d][h][0] / heatmap[d][h][1] : 0,
      sampleSize: heatmap[d][h][1],
    }))
  );

  return {
    bestSlot,
    topSlots,
    heatmap: heatmapOutput,
    totalCampaignsAnalyzed: campaigns.length,
    totalOpensAnalyzed: totalOpens,
    confidence,
    nextSuggestedSendAt: nextOccurrenceOf(bestSlot.dayOfWeek, bestSlot.hour),
    generatedAt: new Date(),
  };
}

function buildFallbackRecommendation(): ScheduleRecommendation {
  const bestSlot: TimeSlot = {
    dayOfWeek: DEFAULT_DAY,
    hour: DEFAULT_HOUR,
    openRate: 0,
    sampleSize: 0,
    score: 0,
  };
  return {
    bestSlot,
    topSlots: [bestSlot],
    heatmap: Array.from({ length: 7 }, (_, d) =>
      Array.from({ length: 24 }, (_, h) => ({ dayOfWeek: d, hour: h, openRate: 0, sampleSize: 0 }))
    ),
    totalCampaignsAnalyzed: 0,
    totalOpensAnalyzed: 0,
    confidence: "low",
    nextSuggestedSendAt: nextOccurrenceOf(DEFAULT_DAY, DEFAULT_HOUR),
    generatedAt: new Date(),
  };
}

// ─── Scheduled Send Runner ─────────────────────────────────────────────────────

/**
 * Check for pending scheduled sends and fire any that are due.
 * Called every minute by the server startup loop.
 */
export async function runScheduledSends(): Promise<void> {
  const db = await getDb();
  if (!db) return;

  const { newsletterScheduledSends } = await import("../../drizzle/schema");
  const { sendCampaign } = await import("./newsletterSender");
  const { lt } = await import("drizzle-orm");

  const now = new Date();

  const pending = await db
    .select()
    .from(newsletterScheduledSends)
    .where(
      and(
        eq(newsletterScheduledSends.status, "pending"),
        lt(newsletterScheduledSends.scheduledFor, now)
      )
    );

  for (const schedule of pending) {
    console.log(
      `[SmartScheduler] Firing scheduled send #${schedule.id} for campaign #${schedule.campaignId}`
    );

    try {
      // Mark as fired immediately to prevent double-sends
      await db
        .update(newsletterScheduledSends)
        .set({ status: "fired", firedAt: now })
        .where(eq(newsletterScheduledSends.id, schedule.id));

      await sendCampaign(schedule.campaignId);
    } catch (err) {
      console.error(`[SmartScheduler] Scheduled send #${schedule.id} failed:`, err);
    }
  }
}

// ─── Utility ───────────────────────────────────────────────────────────────────

export { DAY_NAMES, nextOccurrenceOf };
