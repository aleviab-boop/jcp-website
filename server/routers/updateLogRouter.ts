import { z } from "zod";
import { desc, eq, like, and, sql } from "drizzle-orm";
import { router, publicProcedure, protectedProcedure } from "../_core/trpc";
import { TRPCError } from "@trpc/server";
import { getDb } from "../db";
import { updateLogEntries, systemConfig } from "../../drizzle/schema";
import { syncSlackReleaseNotes, getUpdateLogStats } from "../services/slackUpdateLog";

const AUTO_PUBLISH_KEY = "slack_update_log_auto_publish";

// Admin guard
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
  }
  return next({ ctx });
});

export const updateLogRouter = router({
  // ── Public: list published entries ──────────────────────────────────────
  list: publicProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(500).default(20),
        offset: z.number().min(0).default(0),
        category: z.string().nullish(),
        search: z.string().nullish(),
      })
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return { entries: [], total: 0, categories: [] };

      const allEntries = await db
        .select()
        .from(updateLogEntries)
        .where(sql`${updateLogEntries.isPublished} = 1`)
        .orderBy(desc(updateLogEntries.publishedAt));

      // Filter in memory for simplicity (category + search)
      let filtered = allEntries;
      if (input.category) {
        filtered = filtered.filter((e) => e.category === input.category);
      }
      if (input.search && input.search.trim()) {
        const q = input.search.toLowerCase();
        filtered = filtered.filter(
          (e) =>
            e.title.toLowerCase().includes(q) ||
            e.summary.toLowerCase().includes(q) ||
            (e.product?.toLowerCase().includes(q) ?? false)
        );
      }

      const total = filtered.length;
      const entries = filtered.slice(input.offset, input.offset + input.limit);

      // Collect unique categories
      const categorySet = new Set(allEntries.map((e) => e.category));
      const categories = Array.from(categorySet).sort();

      return { entries, total, categories };
    }),

  // ── Public: get single entry ─────────────────────────────────────────────
  get: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "NOT_FOUND" });

      const rows = await db
        .select()
        .from(updateLogEntries)
        .where(and(eq(updateLogEntries.id, input.id), sql`${updateLogEntries.isPublished} = 1`))
        .limit(1);

      if (!rows[0]) throw new TRPCError({ code: "NOT_FOUND" });
      return rows[0];
    }),

  // ── Public: stats ────────────────────────────────────────────────────────
  stats: publicProcedure.query(async () => {
    return getUpdateLogStats();
  }),

  // ── Admin: sync from Slack ───────────────────────────────────────────────
  syncFromSlack: adminProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(200).default(50),
      })
    )
    .mutation(async ({ input }) => {
      console.log("[UpdateLog] Starting Slack sync...");
      const result = await syncSlackReleaseNotes(input.limit);
      return {
        success: true,
        fetched: result.fetched,
        inserted: result.inserted,
        skipped: result.skipped,
        errors: result.errors,
        newEntries: result.entries.filter((e) => e.isNew).map((e) => e.title),
        message: `Synced ${result.inserted} new release notes from Slack (${result.skipped} already existed, ${result.errors} errors)`,
      };
    }),

  // ── Admin: list all (including unpublished) ──────────────────────────────
  adminList: adminProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(200).default(50),
        offset: z.number().min(0).default(0),
      })
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return { entries: [], total: 0 };

      const all = await db
        .select()
        .from(updateLogEntries)
        .orderBy(desc(updateLogEntries.publishedAt))
        .limit(input.limit)
        .offset(input.offset);

      return { entries: all, total: all.length };
    }),

  // ── Admin: toggle publish ────────────────────────────────────────────────
  togglePublish: adminProcedure
    .input(z.object({ id: z.number(), isPublished: z.boolean() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

      await db
        .update(updateLogEntries)
        .set({ isPublished: input.isPublished })
        .where(eq(updateLogEntries.id, input.id));

      return { success: true };
    }),

  // ── Admin: delete entry ──────────────────────────────────────────────────
  delete: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

      await db.delete(updateLogEntries).where(eq(updateLogEntries.id, input.id));
      return { success: true };
    }),

  // ── Admin: get auto-publish setting ─────────────────────────────────────
  getAutoPublish: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) return { autoPublish: true };

    const rows = await db
      .select({ configValue: systemConfig.configValue })
      .from(systemConfig)
      .where(eq(systemConfig.configKey, AUTO_PUBLISH_KEY))
      .limit(1);

    const autoPublish = rows.length === 0 || rows[0].configValue !== "false";
    return { autoPublish };
  }),

  // ── Admin: set auto-publish setting ─────────────────────────────────────
  setAutoPublish: adminProcedure
    .input(z.object({ autoPublish: z.boolean() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

      await db
        .insert(systemConfig)
        .values({
          configKey: AUTO_PUBLISH_KEY,
          configValue: String(input.autoPublish),
          description:
            "Auto-publish Slack-synced Update Log entries. When disabled, entries are saved as drafts for manual review.",
        })
        .onDuplicateKeyUpdate({ set: { configValue: String(input.autoPublish) } });

      return { success: true, autoPublish: input.autoPublish };
    }),
});
