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
import { sendCampaign, renderCampaignPreview } from "../services/newsletterSender";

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
      .select({ count: sql<number>`count(*)` })
      .from(newsletterSubscribers)
      .where(eq(newsletterSubscribers.isActive, true));

    const [campCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(newsletterCampaigns);

    const [sentCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(newsletterCampaigns)
      .where(eq(newsletterCampaigns.status, "sent"));

    return {
      activeSubscribers: Number(subCount?.count ?? 0),
      totalCampaigns: Number(campCount?.count ?? 0),
      sentCampaigns: Number(sentCount?.count ?? 0),
    };
  }),
});
