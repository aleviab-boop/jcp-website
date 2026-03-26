import { router, protectedProcedure, adminProcedure } from "../_core/trpc";
import { z } from "zod";
import {
  executeAutomationCycle,
  getRecentJobs,
  getPendingChanges,
  publishChange,
  getAutomationStats,
} from "../services/scheduler";
import {
  getSchedulerStatus,
  triggerManualCycle,
  triggerManualBlogCycle,
  startDailyScheduler,
  stopDailyScheduler,
  seedScrapingSources,
} from "../services/dailyScheduler";
import {
  extractTopicsFromScrapedContent,
  runBlogGenerationPipeline,
  refreshExistingBlogs,
} from "../services/blogEngine";
import {
  refreshHomepageContent,
  generateLandingPagesFromScrapedContent,
  refreshLandingPages,
  syncNavigation,
} from "../services/dynamicContent";
import { getDb } from "../db";
import {
  scrapingSources,
  detectedChanges,
  automationJobs,
  systemConfig,
  blogPosts,
  dynamicPages,
  navItems,
  contentTopics,
} from "../../drizzle/schema";
import { eq, desc } from "drizzle-orm";

export const automationRouter = router({
  /**
   * Get automation statistics
   */
  stats: protectedProcedure.query(async () => {
    return getAutomationStats();
  }),

  /**
   * Get recent automation jobs
   */
  recentJobs: protectedProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(100).default(50),
      })
    )
    .query(async ({ input }) => {
      return getRecentJobs(input.limit);
    }),

  /**
   * Get pending changes awaiting review
   */
  pendingChanges: protectedProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(100).default(50),
      })
    )
    .query(async ({ input }) => {
      return getPendingChanges(input.limit);
    }),

  /**
   * Get all scraping sources
   */
  sources: protectedProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];

    return db.select().from(scrapingSources);
  }),

  /**
   * Create a new scraping source
   */
  createSource: adminProcedure
    .input(
      z.object({
        name: z.string().min(1).max(255),
        sourceType: z.enum([
          "jiocommerce",
          "fynd",
          "shopify",
          "bigcommerce",
          "woocommerce",
          "other",
        ]),
        baseUrl: z.string().url(),
        frequency: z.enum(["daily", "weekly", "monthly"]).default("daily"),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database connection failed");

      const result = await db.insert(scrapingSources).values({
        name: input.name,
        sourceType: input.sourceType,
        baseUrl: input.baseUrl,
        frequency: input.frequency,
        isActive: true,
      });

      return result;
    }),

  /**
   * Update a scraping source
   */
  updateSource: adminProcedure
    .input(
      z.object({
        id: z.number(),
        name: z.string().min(1).max(255).optional(),
        baseUrl: z.string().url().optional(),
        frequency: z.enum(["daily", "weekly", "monthly"]).optional(),
        isActive: z.boolean().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database connection failed");

      const updates: Record<string, unknown> = {};
      if (input.name) updates.name = input.name;
      if (input.baseUrl) updates.baseUrl = input.baseUrl;
      if (input.frequency) updates.frequency = input.frequency;
      if (input.isActive !== undefined) updates.isActive = input.isActive;
      if (Object.keys(updates).length === 0) return null;

      await db
        .update(scrapingSources)
        .set(updates)
        .where(eq(scrapingSources.id, input.id));

      return { success: true };
    }),

  /**
   * Delete a scraping source
   */
  deleteSource: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database connection failed");

      await db
        .delete(scrapingSources)
        .where(eq(scrapingSources.id, input.id));

      return { success: true };
    }),

  /**
   * Trigger a manual automation cycle
   */
  triggerCycle: adminProcedure
    .input(
      z.object({
        sourceIds: z.array(z.number()).min(1),
      })
    )
    .mutation(async ({ input }) => {
      const execution = await executeAutomationCycle();
      return execution;
    }),

  /**
   * Approve and publish a pending change
   */
  publishChange: adminProcedure
    .input(
      z.object({
        changeId: z.number(),
      })
    )
    .mutation(async ({ input }) => {
      await publishChange(input.changeId);

      return { success: true };
    }),

  /**
   * Reject a pending change
   */
  rejectChange: adminProcedure
    .input(
      z.object({
        changeId: z.number(),
        reason: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database connection failed");

      await db
        .update(detectedChanges)
        .set({
          status: "rejected",
        })
        .where(eq(detectedChanges.id, input.changeId));

      return { success: true };
    }),

  /**
   * Get detailed change information
   */
  getChange: protectedProcedure
    .input(z.object({ changeId: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return null;

      const result = await db
        .select()
        .from(detectedChanges)
        .where(eq(detectedChanges.id, input.changeId))
        .limit(1);

      return result.length > 0 ? result[0] : null;
    }),

  /**
   * Get automation job details
   */
  getJob: protectedProcedure
    .input(z.object({ jobId: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return null;

      const result = await db
        .select()
        .from(automationJobs)
        .where(eq(automationJobs.id, input.jobId))
        .limit(1);

      return result.length > 0 ? result[0] : null;
    }),

  /**
   * Get automation configuration
   */
  getConfig: protectedProcedure.query(async () => {
    const db = await getDb();
    if (!db) return null;

    // Return default configuration
    return {
      dailyRefreshEnabled: true,
      refreshTime: "02:00", // 2 AM UTC
      timezone: "UTC",
      emailNotifications: true,
      autoPublishThreshold: 80, // Auto-publish if confidence > 80%
    };
  }),

  /**
   * Update automation configuration
   */
  updateConfig: adminProcedure
    .input(
      z.object({
        dailyRefreshEnabled: z.boolean().optional(),
        refreshTime: z.string().optional(),
        timezone: z.string().optional(),
        emailNotifications: z.boolean().optional(),
        autoPublishThreshold: z.number().min(0).max(100).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database connection failed");

      // Update each config value in the database
      if (input.dailyRefreshEnabled !== undefined) {
        await db.insert(systemConfig).values({
          configKey: "scheduler_enabled",
          configValue: String(input.dailyRefreshEnabled),
          description: "Whether the daily automation scheduler is enabled",
        }).onDuplicateKeyUpdate({
          set: { configValue: String(input.dailyRefreshEnabled) },
        });
      }
      if (input.autoPublishThreshold !== undefined) {
        await db.insert(systemConfig).values({
          configKey: "auto_publish_threshold",
          configValue: String(input.autoPublishThreshold),
          description: "Quality score threshold for auto-publishing (0-100)",
        }).onDuplicateKeyUpdate({
          set: { configValue: String(input.autoPublishThreshold) },
        });
      }

      return { success: true, config: input };
    }),

  /**
   * Get scheduler status (active, running, next run, etc.)
   */
  schedulerStatus: protectedProcedure.query(async () => {
    return getSchedulerStatus();
  }),

  /**
   * Manually trigger a full automation cycle
   */
  triggerManualRun: adminProcedure.mutation(async () => {
    // Run in background, don't await
    triggerManualCycle().catch((err) => {
      console.error("[Automation] Manual trigger failed:", err);
    });
    return { success: true, message: "Manual cycle triggered" };
  }),

  /**
   * Start the scheduler
   */
  startScheduler: adminProcedure.mutation(async () => {
    await startDailyScheduler();
    return { success: true, status: getSchedulerStatus() };
  }),

  /**
   * Stop the scheduler
   */
  stopScheduler: adminProcedure.mutation(async () => {
    stopDailyScheduler();
    return { success: true, status: getSchedulerStatus() };
  }),

  /**
   * Seed default scraping sources
   */
  seedSources: adminProcedure.mutation(async () => {
    const result = await seedScrapingSources();
    return { success: true, ...result };
  }),

  // ─── Blog Engine Controls ───────────────────────────────────────

  /**
   * Trigger blog generation pipeline manually
   */
  triggerBlogGeneration: adminProcedure
    .input(
      z.object({
        count: z.number().min(1).max(10).default(3),
        autoPublish: z.boolean().default(true),
      })
    )
    .mutation(async ({ input }) => {
      // Run in background
      runBlogGenerationPipeline({
        count: input.count,
        autoPublish: input.autoPublish,
      }).catch((err) => {
        console.error("[Automation] Blog generation failed:", err);
      });
      return { success: true, message: `Blog generation triggered (${input.count} posts)` };
    }),

  /**
   * Trigger the full weekly blog cycle (topics + generation + refresh)
   */
  triggerWeeklyBlogCycle: adminProcedure.mutation(async () => {
    triggerManualBlogCycle().catch((err) => {
      console.error("[Automation] Weekly blog cycle failed:", err);
    });
    return { success: true, message: "Weekly blog cycle triggered" };
  }),

  /**
   * Extract trending topics from competitor content
   */
  extractTopics: adminProcedure.mutation(async () => {
    const topics = await extractTopicsFromScrapedContent();
    return { success: true, topicsExtracted: topics.length, topics };
  }),

  /**
   * Refresh stale blog posts
   */
  refreshBlogs: adminProcedure.mutation(async () => {
    const result = await refreshExistingBlogs();
    return { success: true, ...result };
  }),

  /**
   * Get blog stats
   */
  blogStats: protectedProcedure.query(async () => {
    const db = await getDb();
    if (!db) return { total: 0, published: 0, draft: 0, review: 0, topics: 0, unusedTopics: 0 };

    const allBlogs = await db.select().from(blogPosts);
    const allTopics = await db.select().from(contentTopics);

    return {
      total: allBlogs.length,
      published: allBlogs.filter((b) => b.status === "published").length,
      draft: allBlogs.filter((b) => b.status === "draft").length,
      review: allBlogs.filter((b) => b.status === "review").length,
      topics: allTopics.length,
      unusedTopics: allTopics.filter((t) => !t.isUsed).length,
      avgSeoScore: allBlogs.length > 0
        ? Math.round(allBlogs.reduce((sum, b) => sum + (b.seoScore || 0), 0) / allBlogs.length)
        : 0,
      avgWordCount: allBlogs.length > 0
        ? Math.round(allBlogs.reduce((sum, b) => sum + (b.wordCount || 0), 0) / allBlogs.length)
        : 0,
    };
  }),

  /**
   * List all blog posts (admin view)
   */
  listBlogs: protectedProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(100).default(50),
        status: z.enum(["draft", "review", "published", "archived"]).optional(),
      })
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];

      let query = db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt)).limit(input.limit);
      if (input.status) {
        return db.select().from(blogPosts).where(eq(blogPosts.status, input.status)).orderBy(desc(blogPosts.createdAt)).limit(input.limit);
      }
      return query;
    }),

  /**
   * Update blog post status
   */
  updateBlogStatus: adminProcedure
    .input(
      z.object({
        id: z.number(),
        status: z.enum(["draft", "review", "published", "archived"]),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database connection failed");

      const updates: Record<string, unknown> = { status: input.status };
      if (input.status === "published") {
        updates.publishedAt = new Date();
      }

      await db.update(blogPosts).set(updates).where(eq(blogPosts.id, input.id));
      return { success: true };
    }),

  /**
   * Delete a blog post
   */
  deleteBlog: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database connection failed");

      await db.delete(blogPosts).where(eq(blogPosts.id, input.id));
      return { success: true };
    }),

  // ─── Content & Landing Page Controls ────────────────────────────

  /**
   * Trigger homepage content refresh
   */
  refreshHomepage: adminProcedure.mutation(async () => {
    const result = await refreshHomepageContent();
    return { success: true, ...result };
  }),

  /**
   * Trigger landing page generation from scraped content
   */
  generateLandingPages: adminProcedure.mutation(async () => {
    const result = await generateLandingPagesFromScrapedContent();
    return { success: true, ...result };
  }),

  /**
   * Refresh existing landing pages
   */
  refreshPages: adminProcedure.mutation(async () => {
    const result = await refreshLandingPages();
    return { success: true, ...result };
  }),

  /**
   * Sync navigation items
   */
  syncNav: adminProcedure.mutation(async () => {
    const result = await syncNavigation();
    return { success: true, ...result };
  }),

  /**
   * Get dynamic pages stats
   */
  pageStats: protectedProcedure.query(async () => {
    const db = await getDb();
    if (!db) return { totalPages: 0, published: 0, draft: 0, navItems: 0 };

    const allPages = await db.select().from(dynamicPages);
    const allNav = await db.select().from(navItems);

    return {
      totalPages: allPages.length,
      published: allPages.filter((p) => p.status === "published").length,
      draft: allPages.filter((p) => p.status === "draft").length,
      navItems: allNav.length,
      categories: Array.from(new Set(allPages.map((p) => p.navCategory).filter(Boolean))),
    };
  }),

  /**
   * List dynamic pages (admin view)
   */
  listPages: protectedProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(100).default(50),
      })
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];

      return db.select().from(dynamicPages).orderBy(desc(dynamicPages.createdAt)).limit(input.limit);
    }),

  /**
   * Update dynamic page status
   */
  updatePageStatus: adminProcedure
    .input(
      z.object({
        id: z.number(),
        status: z.enum(["draft", "published", "archived"]),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database connection failed");

      await db.update(dynamicPages).set({ status: input.status }).where(eq(dynamicPages.id, input.id));
      return { success: true };
    }),

  /**
   * Delete a dynamic page
   */
  deletePage: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database connection failed");

      await db.delete(dynamicPages).where(eq(dynamicPages.id, input.id));
      return { success: true };
    }),
});
