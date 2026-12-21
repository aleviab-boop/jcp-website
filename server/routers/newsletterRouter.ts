/**
 * Newsletter tRPC Router
 * Procedures for subscriber management, campaign management, and sending.
 */

import { z } from "zod";
import { router, protectedProcedure, publicProcedure } from "../_core/trpc";
import { TRPCError } from "@trpc/server";
import { getDb } from "../db";
import {
  newsletterSubscribers,
  newsletterCampaigns,
  newsletterSendLog,
} from "../../drizzle/schema";
import { eq, desc, and, sql } from "drizzle-orm";
import { randomBytes } from "crypto";
import { watchNewsletterChannel, parseNewsletterCsv } from "../services/newsletterSlackWatcher";
import {
  listAllHighlights,
  getNextHighlight,
  seedPlatformHighlights,
} from "../services/platformHighlights";
import { newsletterPlatformHighlights } from "../../drizzle/schema";
import { sendCampaign, renderCampaignPreview } from "../services/newsletterSender";
import { analyzeOpenRates } from "../services/smartScheduler";
import { newsletterScheduledSends } from "../../drizzle/schema";
import { lt } from "drizzle-orm";

// ─── Helpers ───────────────────────────────────────────────────────────────────

function generateToken(): string {
  return randomBytes(32).toString("hex");
}

// ─── Router ────────────────────────────────────────────────────────────────────

export const newsletterRouter = router({
  // ── Subscriber Management ──────────────────────────────────────────────────

  listSubscribers: protectedProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

    return db
      .select()
      .from(newsletterSubscribers)
      .orderBy(desc(newsletterSubscribers.createdAt));
  }),

  addSubscriber: protectedProcedure
    .input(
      z.object({
        email: z.string().email(),
        name: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

      const token = generateToken();
      await db.insert(newsletterSubscribers).values({
        email: input.email,
        name: input.name,
        isActive: true,
        unsubscribeToken: token,
      });

      return { success: true };
    }),

  addSubscribersBulk: protectedProcedure
    .input(
      z.object({
        emails: z.array(z.string().email()),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

      let added = 0;
      let skipped = 0;

      for (const email of input.emails) {
        try {
          const token = generateToken();
          await db.insert(newsletterSubscribers).values({
            email,
            isActive: true,
            unsubscribeToken: token,
          });
          added++;
        } catch {
          skipped++; // duplicate
        }
      }

      return { added, skipped };
    }),

  toggleSubscriber: protectedProcedure
    .input(z.object({ id: z.number(), isActive: z.boolean() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

      await db
        .update(newsletterSubscribers)
        .set({ isActive: input.isActive })
        .where(eq(newsletterSubscribers.id, input.id));

      return { success: true };
    }),

  deleteSubscriber: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

      await db.delete(newsletterSubscribers).where(eq(newsletterSubscribers.id, input.id));
      return { success: true };
    }),

  // ── Unsubscribe (public) ───────────────────────────────────────────────────

  unsubscribe: publicProcedure
    .input(z.object({ token: z.string() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

      const [sub] = await db
        .select()
        .from(newsletterSubscribers)
        .where(eq(newsletterSubscribers.unsubscribeToken, input.token))
        .limit(1);

      if (!sub) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Invalid unsubscribe token" });
      }

      await db
        .update(newsletterSubscribers)
        .set({ isActive: false, unsubscribedAt: new Date() })
        .where(eq(newsletterSubscribers.id, sub.id));

      return { success: true, email: sub.email };
    }),

  // ── Campaign Management ────────────────────────────────────────────────────

  listCampaigns: protectedProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

    return db
      .select()
      .from(newsletterCampaigns)
      .orderBy(desc(newsletterCampaigns.createdAt));
  }),

  getCampaign: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

      const [campaign] = await db
        .select()
        .from(newsletterCampaigns)
        .where(eq(newsletterCampaigns.id, input.id))
        .limit(1);

      if (!campaign) throw new TRPCError({ code: "NOT_FOUND", message: "Campaign not found" });
      return campaign;
    }),

  updateCampaignSubject: protectedProcedure
    .input(z.object({ id: z.number(), subject: z.string().min(1) }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

      await db
        .update(newsletterCampaigns)
        .set({ subject: input.subject })
        .where(eq(newsletterCampaigns.id, input.id));

      return { success: true };
    }),

  deleteCampaign: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

      await db.delete(newsletterCampaigns).where(eq(newsletterCampaigns.id, input.id));
      return { success: true };
    }),

  // ── Slack Watcher ──────────────────────────────────────────────────────────

  syncFromSlack: protectedProcedure.mutation(async () => {
    const result = await watchNewsletterChannel();
    return result;
  }),

  // ── Sending ────────────────────────────────────────────────────────────────

  sendTest: protectedProcedure
    .input(z.object({ campaignId: z.number(), testEmail: z.string().email() }))
    .mutation(async ({ input }) => {
      const result = await sendCampaign(input.campaignId, input.testEmail);
      return result;
    }),

  sendToAll: protectedProcedure
    .input(z.object({ campaignId: z.number() }))
    .mutation(async ({ input }) => {
      const result = await sendCampaign(input.campaignId);
      return result;
    }),

  getPreviewHtml: protectedProcedure
    .input(z.object({ campaignId: z.number() }))
    .query(async ({ input }) => {
      const html = await renderCampaignPreview(input.campaignId);
      if (!html) throw new TRPCError({ code: "NOT_FOUND", message: "Campaign not found" });
      return { html };
    }),

  // ── Send Log ───────────────────────────────────────────────────────────────

  getSendLog: protectedProcedure
    .input(z.object({ campaignId: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

      return db
        .select()
        .from(newsletterSendLog)
        .where(eq(newsletterSendLog.campaignId, input.campaignId))
        .orderBy(desc(newsletterSendLog.sentAt));
    }),

  // ── Stats ──────────────────────────────────────────────────────────────────

  getStats: protectedProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

    const [subCount] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(newsletterSubscribers)
      .where(eq(newsletterSubscribers.isActive, true));

    const [campCount] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(newsletterCampaigns);

    const [sentCount] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(newsletterCampaigns)
      .where(eq(newsletterCampaigns.status, "sent"));

    return {
      activeSubscribers: Number(subCount?.count ?? 0),
      totalCampaigns: Number(campCount?.count ?? 0),
      sentCampaigns: Number(sentCount?.count ?? 0),
    };
    }),

  // ── Smart Scheduling ───────────────────────────────────────────────────────

  /**
   * Analyse historical open-rate data and return the best send-time recommendation.
   */
  getScheduleRecommendation: protectedProcedure.query(async () => {
    return analyzeOpenRates();
  }),

  /**
   * Schedule a campaign to be sent at a specific UTC datetime.
   */
  scheduleNewsletter: protectedProcedure
    .input(
      z.object({
        campaignId: z.number(),
        scheduledFor: z.string(), // ISO 8601 UTC string
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

      const scheduledFor = new Date(input.scheduledFor);
      if (isNaN(scheduledFor.getTime())) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid scheduledFor datetime" });
      }
      if (scheduledFor <= new Date()) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Scheduled time must be in the future" });
      }

      // Cancel any existing pending schedule for this campaign
      await db
        .update(newsletterScheduledSends)
        .set({ status: "cancelled", cancelledAt: new Date() })
        .where(
          and(
            eq(newsletterScheduledSends.campaignId, input.campaignId),
            eq(newsletterScheduledSends.status, "pending")
          )
        );

      const [inserted] = await db
        .insert(newsletterScheduledSends)
        .values({ campaignId: input.campaignId, scheduledFor })
        .returning({ id: newsletterScheduledSends.id });

      return { success: true, scheduleId: inserted.id, scheduledFor: scheduledFor.toISOString() };
    }),

  /**
   * Cancel a pending scheduled send.
   */
  cancelSchedule: protectedProcedure
    .input(z.object({ scheduleId: z.number() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

      await db
        .update(newsletterScheduledSends)
        .set({ status: "cancelled", cancelledAt: new Date() })
        .where(
          and(
            eq(newsletterScheduledSends.id, input.scheduleId),
            eq(newsletterScheduledSends.status, "pending")
          )
        );

      return { success: true };
    }),

  /**
   * List all scheduled sends (pending + recent history).
   */
  getScheduledSends: protectedProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

    return db
      .select()
      .from(newsletterScheduledSends)
      .orderBy(desc(newsletterScheduledSends.scheduledFor));
  }),

  /**
   * Get open-rate stats for a specific campaign (for the send-log detail view).
   */
  getCampaignOpenStats: protectedProcedure
    .input(z.object({ campaignId: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

      const logs = await db
        .select({
          status: newsletterSendLog.status,
          openCount: newsletterSendLog.openCount,
          firstOpenedAt: newsletterSendLog.firstOpenedAt,
          sentAt: newsletterSendLog.sentAt,
        })
        .from(newsletterSendLog)
        .where(eq(newsletterSendLog.campaignId, input.campaignId));

      const totalSent = logs.filter((l) => l.status === "sent").length;
      const totalOpened = logs.filter((l) => (l.openCount ?? 0) > 0).length;
      const openRate = totalSent > 0 ? totalOpened / totalSent : 0;

      // Time-to-open distribution (hours after send)
      const timeToOpen: number[] = [];
      for (const log of logs) {
        if (log.firstOpenedAt && log.sentAt) {
          const hours = (log.firstOpenedAt.getTime() - log.sentAt.getTime()) / (1000 * 60 * 60);
          if (hours >= 0 && hours < 168) timeToOpen.push(Math.round(hours));
        }
      }

      return { totalSent, totalOpened, openRate, timeToOpen };
    }),

  /**
   * Upload raw CSV text for a placeholder campaign.
   * Parses the CSV, populates parsedData, and updates the subject line.
   */
  uploadCsvForCampaign: protectedProcedure
    .input(z.object({ campaignId: z.number(), csvContent: z.string().min(1) }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

      let metrics;
      try {
        metrics = parseNewsletterCsv(input.csvContent);
      } catch (e) {
        throw new TRPCError({ code: "BAD_REQUEST", message: `CSV parse error: ${(e as Error).message}` });
      }

      const periodLabel =
        (metrics as { period?: string }).period ||
        `Uploaded ${new Date().toLocaleDateString("en-GB", { month: "short", year: "numeric" })}`;
      const subject = `JCP Newsletter — ${periodLabel}`;

      await db
        .update(newsletterCampaigns)
        .set({
          parsedData: metrics as unknown as Record<string, unknown>,
          periodLabel,
          subject,
          status: "draft",
        })
        .where(eq(newsletterCampaigns.id, input.campaignId));

      return { ok: true, subject, periodLabel };
    }),

  // ── Platform Highlights ──────────────────────────────────────────────────────

  listHighlights: protectedProcedure.query(async () => {
    return listAllHighlights();
  }),

  getNextHighlight: protectedProcedure.query(async () => {
    return getNextHighlight();
  }),

  seedHighlights: protectedProcedure.mutation(async () => {
    const count = await seedPlatformHighlights();
    return { inserted: count };
  }),

  toggleHighlight: protectedProcedure
    .input(z.object({ id: z.number(), isActive: z.boolean() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });
      await db
        .update(newsletterPlatformHighlights)
        .set({ isActive: input.isActive })
        .where(eq(newsletterPlatformHighlights.id, input.id));
      return { ok: true };
    }),

  updateHighlight: protectedProcedure
    .input(z.object({
      id: z.number(),
      title: z.string().optional(),
      subtitle: z.string().optional(),
      description: z.string().optional(),
      imageUrl: z.string().optional(),
      ctaText: z.string().optional(),
      ctaUrl: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });
      const { id, ...updates } = input;
      await db
        .update(newsletterPlatformHighlights)
        .set(updates)
        .where(eq(newsletterPlatformHighlights.id, id));
      return { ok: true };
    }),

  previewHighlightEmail: protectedProcedure
    .input(z.object({ highlightId: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });
      const [h] = await db
        .select()
        .from(newsletterPlatformHighlights)
        .where(eq(newsletterPlatformHighlights.id, input.highlightId))
        .limit(1);
      if (!h) throw new TRPCError({ code: "NOT_FOUND", message: "Highlight not found" });
      const { generateNewsletterHtml } = await import("../services/newsletterEmailTemplate");
      const html = generateNewsletterHtml(
        null,
        `Platform Spotlight: ${h.title}`,
        "#",
        "https://jiocommerce.io",
        undefined,
        {
          title: h.title,
          subtitle: h.subtitle,
          description: h.description,
          imageUrl: h.imageUrl,
          ctaText: h.ctaText,
          ctaUrl: h.ctaUrl,
        }
      );
      return { html };
    }),
});
