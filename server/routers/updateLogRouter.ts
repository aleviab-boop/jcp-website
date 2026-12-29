import { z } from "zod";
import { desc, eq, like, and, sql } from "drizzle-orm";
import { router, publicProcedure, adminProcedure } from "../_core/trpc";
import { TRPCError } from "@trpc/server";
import { getDb } from "../db";
import { updateLogEntries, systemConfig } from "../../drizzle/schema";
import { syncSlackReleaseNotes, getUpdateLogStats } from "../services/slackUpdateLog";
import { invokeLLM } from "../_core/llm";
import { logJob, completeJob, failJob } from "../services/scheduler";

const AUTO_PUBLISH_KEY = "slack_update_log_auto_publish";

// Fields safe to show the public. Slack IDs, permalinks, authors and team
// names stay internal (VAPT JCP-009).
const publicEntryFields = {
  id: updateLogEntries.id,
  title: updateLogEntries.title,
  summary: updateLogEntries.summary,
  fullContent: updateLogEntries.fullContent,
  displayTitle: updateLogEntries.displayTitle,
  displaySummary: updateLogEntries.displaySummary,
  category: updateLogEntries.category,
  product: updateLogEntries.product,
  version: updateLogEntries.version,
  links: updateLogEntries.links,
  tags: updateLogEntries.tags,
  publishedAt: updateLogEntries.publishedAt,
};

/** Drops links that point into Slack (internal workspace URLs). */
function publicLinks(links: unknown) {
  if (!Array.isArray(links)) return [];
  return links.filter((link) => {
    const url = typeof link?.url === "string" ? link.url : "";
    try {
      const host = new URL(url).hostname;
      return !(host === "slack.com" || host.endsWith(".slack.com"));
    } catch {
      return false;
    }
  });
}

function toPublicEntry<T extends { links: unknown }>(entry: T) {
  return { ...entry, links: publicLinks(entry.links) };
}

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

      const allEntries = (
        await db
          .select(publicEntryFields)
          .from(updateLogEntries)
          .where(sql`${updateLogEntries.isPublished} = true`)
          .orderBy(desc(updateLogEntries.publishedAt))
      ).map(toPublicEntry);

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
        .select(publicEntryFields)
        .from(updateLogEntries)
        .where(and(eq(updateLogEntries.id, input.id), sql`${updateLogEntries.isPublished} = true`))
        .limit(1);

      if (!rows[0]) throw new TRPCError({ code: "NOT_FOUND" });
      return toPublicEntry(rows[0]);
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
      const jobId = await logJob({ actor: "admin", actionType: "Sync Update Log from Slack", jobType: "scrape_source", details: { limit: input.limit } });
      let result;
      try {
        result = await syncSlackReleaseNotes(input.limit);
        await completeJob(jobId, { fetched: result.fetched, inserted: result.inserted, skipped: result.skipped, errors: result.errors });
      } catch (err: any) {
        await failJob(jobId, err.message);
        throw err;
      }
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
      const actionLabel = input.isPublished ? "Publish Update Log Entry" : "Unpublish Update Log Entry";
      const jobId = await logJob({ actor: "admin", actionType: actionLabel, jobType: "publish_changes", details: { entryId: input.id, isPublished: input.isPublished } });
      await db
        .update(updateLogEntries)
        .set({ isPublished: input.isPublished })
        .where(eq(updateLogEntries.id, input.id));
      await completeJob(jobId, { entryId: input.id, isPublished: input.isPublished });
      return { success: true };
    }),

  // ── Admin: delete entry ──────────────────────────────────────────────────
  delete: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const jobId = await logJob({ actor: "admin", actionType: "Delete Update Log Entry", jobType: "publish_changes", details: { entryId: input.id } });
      await db.delete(updateLogEntries).where(eq(updateLogEntries.id, input.id));
      await completeJob(jobId, { entryId: input.id });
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
        .onConflictDoUpdate({ target: systemConfig.configKey, set: { configValue: String(input.autoPublish) } });

      return { success: true, autoPublish: input.autoPublish };
    }),

  // ── Admin: AI-rewrite display titles and summaries ───────────────────────
  aiRewriteAll: adminProcedure
    .input(z.object({ force: z.boolean().default(false) }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const jobId = await logJob({ actor: "admin", actionType: "AI Rewrite Update Log Entries", jobType: "generate_content", details: { force: input.force } });

      // Fetch entries that need rewriting (null displayTitle or force=true)
      const rows = await db
        .select()
        .from(updateLogEntries)
        .where(input.force ? sql`true` : sql`${updateLogEntries.displayTitle} IS NULL`)
        .orderBy(desc(updateLogEntries.publishedAt))
        .limit(50);

      let updated = 0;
      for (const row of rows) {
        try {
          const resp = await invokeLLM({
            messages: [
              {
                role: "system",
                content:
                  "You are a product marketing writer for the JioCommerce Platform team. " +
                  "Your job is to rewrite raw Slack release notes into polished public-facing product update cards. " +
                  "Rules:\n" +
                  "1. Title: concise, action-oriented headline (max 80 chars). Start with a verb or the feature name. No 'Release Note:' prefix.\n" +
                  "2. Summary: 2-3 complete sentences (60-180 chars total) describing WHAT changed, WHY it matters, and the key benefit. Must be a full, readable paragraph — not a bullet list, not a fragment.\n" +
                  "3. NEVER mention any individual person's name, Slack handle, team name, or internal codename.\n" +
                  "4. Write in third-person present tense ('The platform now supports...', 'Users can now...').\n" +
                  "5. Remove all emoji, bullet points, and markdown formatting from the output.\n" +
                  "Return ONLY valid JSON: {\"title\": \"...\", \"summary\": \"...\"}",
              },
              {
                role: "user",
                content: `Product: ${row.product ?? "JioCommerce"}\nRaw title: ${row.title}\nRaw content:\n${row.summary.slice(0, 800)}`,
              },
            ],
            response_format: {
              type: "json_schema",
              json_schema: {
                name: "rewrite",
                strict: true,
                schema: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    summary: { type: "string" },
                  },
                  required: ["title", "summary"],
                  additionalProperties: false,
                },
              },
            },
          });
          const content = resp.choices?.[0]?.message?.content;
          if (content) {
            const parsed = JSON.parse(typeof content === "string" ? content : JSON.stringify(content));
            await db
              .update(updateLogEntries)
              .set({
                displayTitle: parsed.title?.slice(0, 512) ?? row.title,
                displaySummary: parsed.summary?.slice(0, 600) ?? row.summary.slice(0, 300),
              })
              .where(eq(updateLogEntries.id, row.id));
            updated++;
          }
        } catch {
          // Skip individual failures
        }
      }
      await completeJob(jobId, { updated, total: rows.length });
      return { success: true, updated, total: rows.length };
    }),
});
