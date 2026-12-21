import { router, protectedProcedure, adminProcedure } from "../_core/trpc";
import { scrapeAllSources } from "./scraper";
import { z } from "zod";
import {
  executeAutomationCycle,
  getRecentJobs,
  getPendingChanges,
  publishChange,
  getAutomationStats,
  logJob,
  completeJob,
  failJob,
} from "../services/scheduler";
import {
  getSchedulerStatus,
  triggerManualCycle,
  triggerManualBlogCycle,
  triggerManualNewsletterCycle,
  triggerManualMondayBlogCycle,
  triggerManualMonthlyContentRefresh,
  triggerManualFridaySlackSync,
  startDailyScheduler,
  stopDailyScheduler,
  seedScrapingSources,
  setScheduleEnabled,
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
import { eq, desc, asc } from "drizzle-orm";
import { homepageContent } from "../../drizzle/schema";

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
      const jobId = await logJob({ actor: "admin", actionType: "Publish Change", jobType: "publish_changes", details: { changeId: input.changeId } });
      try {
        await publishChange(input.changeId);
        await completeJob(jobId, { changeId: input.changeId });
      } catch (err: any) {
        await failJob(jobId, err.message);
        throw err;
      }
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
      const jobId = await logJob({ actor: "admin", actionType: "Reject Change", jobType: "publish_changes", details: { changeId: input.changeId, reason: input.reason } });
      await db
        .update(detectedChanges)
        .set({ status: "rejected" })
        .where(eq(detectedChanges.id, input.changeId));
      await completeJob(jobId, { changeId: input.changeId });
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
        }).onConflictDoUpdate({
          target: systemConfig.configKey,
          set: { configValue: String(input.dailyRefreshEnabled) },
        });
      }
      if (input.autoPublishThreshold !== undefined) {
        await db.insert(systemConfig).values({
          configKey: "auto_publish_threshold",
          configValue: String(input.autoPublishThreshold),
          description: "Quality score threshold for auto-publishing (0-100)",
        }).onConflictDoUpdate({
          target: systemConfig.configKey,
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
    const jobId = await logJob({ actor: "admin", actionType: "Manual Automation Cycle", jobType: "daily_refresh" });
    triggerManualCycle()
      .then(() => completeJob(jobId, { triggered: true }))
      .catch((err) => { failJob(jobId, err.message); console.error("[Automation] Manual trigger failed:", err); });
    return { success: true, message: "Manual cycle triggered" };
  }),

  /**
   * Manually trigger the Monday blog cycle
   */
  triggerMondayBlogCycle: adminProcedure.mutation(async () => {
    const jobId = await logJob({ actor: "admin", actionType: "Run Now: Monday Blog Cycle", jobType: "generate_content" });
    triggerManualMondayBlogCycle()
      .then(() => completeJob(jobId, { triggered: true }))
      .catch((err) => { failJob(jobId, err.message); console.error("[Automation] Monday blog trigger failed:", err); });
    return { success: true, message: "Monday blog cycle triggered" };
  }),

  /**
   * Manually trigger the monthly content refresh
   */
  triggerMonthlyContentRefresh: adminProcedure.mutation(async () => {
    const jobId = await logJob({ actor: "admin", actionType: "Run Now: Monthly Content Refresh", jobType: "daily_refresh" });
    triggerManualMonthlyContentRefresh()
      .then(() => completeJob(jobId, { triggered: true }))
      .catch((err) => { failJob(jobId, err.message); console.error("[Automation] Monthly content refresh trigger failed:", err); });
    return { success: true, message: "Monthly content refresh triggered" };
  }),

  /**
   * Manually trigger the Friday Slack sync
   */
  triggerFridaySlackSync: adminProcedure.mutation(async () => {
    const jobId = await logJob({ actor: "admin", actionType: "Run Now: Friday Slack Sync", jobType: "generate_content" });
    triggerManualFridaySlackSync()
      .then(() => completeJob(jobId, { triggered: true }))
      .catch((err) => { failJob(jobId, err.message); console.error("[Automation] Friday Slack sync trigger failed:", err); });
    return { success: true, message: "Friday Slack sync triggered" };
  }),

  /**
   * Toggle a per-schedule enabled/disabled state
   */
  setScheduleEnabled: adminProcedure
    .input(z.object({
      schedule: z.enum(["fridaySlackSync", "mondayBlogSync", "monthlyContentRefresh"]),
      enabled: z.boolean(),
    }))
    .mutation(async ({ input }) => {
      setScheduleEnabled(input.schedule, input.enabled);
      const jobId = await logJob({ actor: "admin", actionType: `Schedule ${input.enabled ? "Enabled" : "Disabled"}: ${input.schedule}`, jobType: "daily_refresh", details: { schedule: input.schedule, enabled: input.enabled } });
      await completeJob(jobId, { schedule: input.schedule, enabled: input.enabled });
      return { success: true, status: getSchedulerStatus() };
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

  /**
   * Full seed: sources + system config + content topics + homepage sections
   */
  seedDefaults: adminProcedure.mutation(async () => {
    const db = await getDb();
    if (!db) return { success: false, message: "Database unavailable" };

    const results: string[] = [];

    // 1. Seed scraping sources
    const sourcesResult = await seedScrapingSources();
    results.push(`Sources: ${sourcesResult.seeded} seeded, ${sourcesResult.existing} existing`);

    // 2. Seed system config
    const configDefaults = [
      { configKey: "scheduler_enabled", configValue: "true", description: "Enable/disable the daily automation scheduler" },
      { configKey: "refresh_interval_hours", configValue: "24", description: "How often to run the daily cycle (hours)" },
      { configKey: "blog_posts_per_week", configValue: "5", description: "Number of blog posts to generate per week" },
      { configKey: "blog_auto_publish", configValue: "false", description: "Auto-publish generated blog posts" },
      { configKey: "auto_publish_threshold", configValue: "75", description: "Minimum SEO score to auto-publish" },
      { configKey: "max_landing_pages", configValue: "50", description: "Maximum number of dynamic landing pages" },
      { configKey: "slack_update_log_auto_publish", configValue: "true", description: "Auto-publish Slack-synced Update Log entries. When disabled, entries are saved as drafts for manual review." },
    ];
    let configSeeded = 0;
    for (const cfg of configDefaults) {
      const existing = await db.select().from(systemConfig).where(eq(systemConfig.configKey, cfg.configKey)).limit(1);
      if (existing.length === 0) {
        await db.insert(systemConfig).values(cfg);
        configSeeded++;
      }
    }
    results.push(`Config: ${configSeeded} keys seeded`);

    // 3. Seed content topics for blog generation
    const defaultTopics = [
      { topic: "AI-Powered Commerce: How Machine Learning is Transforming Retail", category: "ai", keywords: ["AI commerce", "machine learning retail", "personalization"], relevanceScore: 95 },
      { topic: "Omnichannel Retail Strategy: Unifying Online and In-Store Experiences", category: "omnichannel", keywords: ["omnichannel", "unified commerce", "BOPIS"], relevanceScore: 92 },
      { topic: "Inventory Aggregation: The Key to Never Running Out of Stock", category: "inventory", keywords: ["inventory management", "stock aggregation", "supply chain"], relevanceScore: 90 },
      { topic: "OmniPOS: The Future of Point-of-Sale Systems for Modern Retailers", category: "pos", keywords: ["POS system", "point of sale", "retail technology"], relevanceScore: 88 },
      { topic: "How to Reduce Cart Abandonment with Smart Checkout Optimization", category: "ecommerce", keywords: ["cart abandonment", "checkout optimization", "conversion rate"], relevanceScore: 87 },
      { topic: "Enterprise E-Commerce Platform Selection Guide for 2025", category: "ecommerce", keywords: ["enterprise ecommerce", "platform comparison", "B2B commerce"], relevanceScore: 85 },
      { topic: "Supply Chain Visibility: Real-Time Tracking for Modern Retailers", category: "supply-chain", keywords: ["supply chain", "real-time tracking", "logistics"], relevanceScore: 84 },
      { topic: "Global Commerce Expansion: Localization Strategies for Indian Brands", category: "global", keywords: ["global commerce", "localization", "international retail"], relevanceScore: 83 },
      { topic: "Warehouse Management Systems: Automating Fulfillment Operations", category: "warehouse", keywords: ["WMS", "warehouse automation", "fulfillment"], relevanceScore: 82 },
      { topic: "Returns Management: Turning a Cost Center into a Competitive Advantage", category: "returns", keywords: ["returns management", "reverse logistics", "customer experience"], relevanceScore: 80 },
    ];
    let topicsSeeded = 0;
    for (const t of defaultTopics) {
      const existing = await db.select().from(contentTopics).where(eq(contentTopics.topic, t.topic)).limit(1);
      if (existing.length === 0) {
        await db.insert(contentTopics).values({ ...t, isUsed: false });
        topicsSeeded++;
      }
    }
    results.push(`Topics: ${topicsSeeded} seeded`);

    // 4. Seed homepage sections with static defaults
    type SectionType = "hero" | "product_tabs" | "services" | "extensions" | "blog_carousel" | "newsletter" | "testimonials" | "stats" | "cta";
    const homepageSections: { sectionKey: string; sectionType: SectionType; title: string; subtitle: string; contentJson: Record<string, unknown>; isActive: boolean; displayOrder: number }[] = [
      {
        sectionKey: "hero",
        sectionType: "hero" as SectionType,
        title: "The Commerce Platform for Enterprise Scale",
        subtitle: "Power your retail transformation with AI-driven commerce solutions. From online storefronts to in-store experiences, manage everything from a single unified platform.",
        contentJson: { badge: "Editions 2025 Now Live", stats: [{ value: "100+", label: "Brands Powered" }, { value: "150+", label: "Integrations" }, { value: "99.9%", label: "Uptime SLA" }, { value: "24/7", label: "Expert Support" }] },
        isActive: true,
        displayOrder: 1,
      },
      {
        sectionKey: "product_tabs",
        sectionType: "product_tabs",
        title: "One Platform. Every Channel.",
        subtitle: "From online storefronts to physical stores, manage your entire commerce operation from a single unified platform.",
        contentJson: { tabs: [{ id: "ecommerce", label: "E-Commerce", icon: "ShoppingCart", headline: "Sell More Online", description: "Launch and scale your online store with AI-powered product discovery, smart promotions, and seamless checkout." }, { id: "instore", label: "In-Store", icon: "Store", headline: "Modernize Physical Retail", description: "Transform your stores with smart checkout, BOPIS, and real-time inventory visibility across all locations." }, { id: "omnipos", label: "OmniPOS", icon: "Monitor", headline: "Unified Point of Sale", description: "A single POS system that works online and offline, syncing inventory and orders in real time." }] },
        isActive: true,
        displayOrder: 2,
      },
      {
        sectionKey: "services_grid",
        sectionType: "services" as SectionType,
        title: "Everything You Need to Scale",
        subtitle: "A comprehensive suite of commerce tools built for enterprise retailers.",
        contentJson: { services: [{ title: "Order Management", description: "Intelligent order routing and fulfillment across all channels.", icon: "Package" }, { title: "Inventory Aggregation", description: "Real-time stock visibility across warehouses and stores.", icon: "BarChart3" }, { title: "AI for Commerce", description: "Machine learning that personalizes every customer interaction.", icon: "Brain" }, { title: "Global Commerce", description: "Sell internationally with localized pricing and tax compliance.", icon: "Globe" }] },
        isActive: true,
        displayOrder: 3,
      },
      {
        sectionKey: "cta",
        sectionType: "cta",
        title: "Ready to Transform Your Commerce?",
        subtitle: "Join 100+ brands already powering their retail transformation with JioCommerce.",
        contentJson: { primaryCta: { label: "Request a Demo", href: "/contact-us" }, secondaryCta: { label: "View Pricing", href: "/pricing" } },
        isActive: true,
        displayOrder: 5,
      },
    ];
    let sectionsSeeded = 0;
    for (const section of homepageSections) {
      const existing = await db.select().from(homepageContent).where(eq(homepageContent.sectionKey, section.sectionKey)).limit(1);
      if (existing.length === 0) {
        await db.insert(homepageContent).values(section);
        sectionsSeeded++;
      }
    }
    results.push(`Homepage sections: ${sectionsSeeded} seeded`);

    return { success: true, message: results.join(" | "), details: results };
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
      const jobId = await logJob({ actor: "admin", actionType: "Generate Blog Posts", jobType: "generate_content", details: { count: input.count, autoPublish: input.autoPublish } });
      let result;
      try {
        result = await runBlogGenerationPipeline({ count: input.count, autoPublish: input.autoPublish });
        await completeJob(jobId, { generated: result.generated, published: result.published });
      } catch (err: any) {
        await failJob(jobId, err.message);
        throw err;
      }
      const msg = result.generated > 0
        ? `Generated ${result.generated} blog post${result.generated !== 1 ? 's' : ''} (${result.published} published, ${result.generated - result.published} in review)`
        : `No posts generated. ${result.errors.length > 0 ? 'Errors: ' + result.errors.slice(0, 2).join('; ') : 'No topics available — try Seed Defaults first.'}`;
      return { success: result.generated > 0, message: msg, ...result };
    }),

  /**
   * Trigger the full weekly blog cycle (topics + generation + refresh)
   */
  triggerWeeklyBlogCycle: adminProcedure.mutation(async () => {
    const jobId = await logJob({ actor: "admin", actionType: "Weekly Blog Cycle", jobType: "generate_content" });
    triggerManualBlogCycle()
      .then(() => completeJob(jobId, { triggered: true }))
      .catch((err) => { failJob(jobId, err.message); console.error("[Automation] Weekly blog cycle failed:", err); });
    return { success: true, message: "Weekly blog cycle triggered" };
  }),

  /**
   * Trigger the bi-weekly newsletter cycle (Slack CSV sync + send)
   */
  triggerNewsletterCycle: adminProcedure.mutation(async () => {
    const jobId = await logJob({ actor: "admin", actionType: "Newsletter Cycle", jobType: "generate_content" });
    triggerManualNewsletterCycle()
      .then(() => completeJob(jobId, { triggered: true }))
      .catch((err) => { failJob(jobId, err.message); console.error("[Automation] Newsletter cycle failed:", err); });
    return { success: true, message: "Bi-weekly newsletter cycle triggered" };
  }),

  /**
   * Extract trending topics from competitor content
   */
  extractTopics: adminProcedure.mutation(async () => {
    const jobId = await logJob({ actor: "admin", actionType: "Extract Topics", jobType: "scrape_source" });
    let topics;
    try {
      topics = await extractTopicsFromScrapedContent();
      await completeJob(jobId, { topicsExtracted: topics.length });
    } catch (err: any) {
      await failJob(jobId, err.message);
      throw err;
    }
    return { success: true, topicsExtracted: topics.length, topics };
  }),

  /**
   * Refresh stale blog posts
   */
  refreshBlogs: adminProcedure.mutation(async () => {
    const jobId = await logJob({ actor: "admin", actionType: "Refresh Stale Blogs", jobType: "generate_content" });
    let result;
    try {
      result = await refreshExistingBlogs();
      await completeJob(jobId, result as Record<string, unknown>);
    } catch (err: any) {
      await failJob(jobId, err.message);
      throw err;
    }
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
      const actionLabel = input.status === "published" ? "Publish Blog Post" : input.status === "archived" ? "Archive Blog Post" : `Set Blog to ${input.status}`;
      const jobId = await logJob({ actor: "admin", actionType: actionLabel, jobType: "publish_changes", details: { blogId: input.id, status: input.status } });
      const updates: Record<string, unknown> = { status: input.status };
      if (input.status === "published") updates.publishedAt = new Date();
      await db.update(blogPosts).set(updates).where(eq(blogPosts.id, input.id));
      await completeJob(jobId, { blogId: input.id, status: input.status });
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
      const jobId = await logJob({ actor: "admin", actionType: "Delete Blog Post", jobType: "publish_changes", details: { blogId: input.id } });
      await db.delete(blogPosts).where(eq(blogPosts.id, input.id));
      await completeJob(jobId, { blogId: input.id });
      return { success: true };
    }),

  // ─── Content & Landing Page Controls ────────────────────────────

  /**
   * Trigger homepage content refresh
   */
  refreshHomepage: adminProcedure.mutation(async () => {
    const jobId = await logJob({ actor: "admin", actionType: "Refresh Homepage Content", jobType: "generate_content" });
    let result;
    try {
      result = await refreshHomepageContent();
      await completeJob(jobId, result as Record<string, unknown>);
    } catch (err: any) {
      await failJob(jobId, err.message);
      throw err;
    }
    return { success: true, ...result };
  }),

  /**
   * Trigger landing page generation from scraped content
   */
  generateLandingPages: adminProcedure.mutation(async () => {
    const jobId = await logJob({ actor: "admin", actionType: "Generate Landing Pages", jobType: "generate_content" });
    let result;
    try {
      result = await generateLandingPagesFromScrapedContent();
      await completeJob(jobId, result as Record<string, unknown>);
    } catch (err: any) {
      await failJob(jobId, err.message);
      throw err;
    }
    return { success: true, ...result };
  }),

  /**
   * Refresh existing landing pages
   */
  refreshPages: adminProcedure.mutation(async () => {
    const jobId = await logJob({ actor: "admin", actionType: "Refresh Landing Pages", jobType: "generate_content" });
    let result;
    try {
      result = await refreshLandingPages();
      await completeJob(jobId, result as Record<string, unknown>);
    } catch (err: any) {
      await failJob(jobId, err.message);
      throw err;
    }
    return { success: true, ...result };
  }),

  /**
   * Sync navigation items
   */
  syncNav: adminProcedure.mutation(async () => {
    const jobId = await logJob({ actor: "admin", actionType: "Sync Navigation", jobType: "generate_content" });
    let result;
    try {
      result = await syncNavigation();
      await completeJob(jobId, result as Record<string, unknown>);
    } catch (err: any) {
      await failJob(jobId, err.message);
      throw err;
    }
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

  // ─── Blog Post CRUD ──────────────────────────────────────────────

  /**
   * Get a single blog post by ID (admin)
   */
  getBlog: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return null;
      const result = await db.select().from(blogPosts).where(eq(blogPosts.id, input.id)).limit(1);
      return result[0] ?? null;
    }),

  /**
   * Create a new blog post manually
   */
  createBlog: adminProcedure
    .input(z.object({
      title: z.string().min(1).max(500),
      slug: z.string().min(1).max(255),
      excerpt: z.string().optional(),
      content: z.string().min(1),
      category: z.string().optional(),
      tags: z.array(z.string()).optional(),
      author: z.string().optional(),
      featuredImageUrl: z.string().url().optional(),
      metaTitle: z.string().optional(),
      metaDescription: z.string().optional(),
      status: z.enum(["draft", "review", "published", "archived"]).default("draft"),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database connection failed");
      const wordCount = input.content.split(/\s+/).length;
      const readTime = Math.max(1, Math.ceil(wordCount / 200));
      await db.insert(blogPosts).values({
        title: input.title,
        slug: input.slug,
        excerpt: input.excerpt ?? null,
        content: input.content,
        category: input.category ?? null,
        tags: input.tags ?? [],
        author: input.author ?? "JioCommerce Team",
        featuredImageUrl: input.featuredImageUrl ?? null,
        metaTitle: input.metaTitle ?? null,
        metaDescription: input.metaDescription ?? null,
        status: input.status,
        isAutoGenerated: false,
        wordCount,
        readTimeMinutes: readTime,
        publishedAt: input.status === "published" ? new Date() : null,
      });
      return { success: true };
    }),

  /**
   * Update an existing blog post
   */
  updateBlog: adminProcedure
    .input(z.object({
      id: z.number(),
      title: z.string().min(1).max(500).optional(),
      slug: z.string().min(1).max(255).optional(),
      excerpt: z.string().optional(),
      content: z.string().optional(),
      category: z.string().optional(),
      tags: z.array(z.string()).optional(),
      author: z.string().optional(),
      featuredImageUrl: z.string().optional(),
      metaTitle: z.string().max(60).optional(),
      metaDescription: z.string().max(160).optional(),
      keywords: z.array(z.string()).optional(),
      status: z.enum(["draft", "review", "published", "archived"]).optional(),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database connection failed");
      const { id, ...fields } = input;
      const updates: Record<string, unknown> = { ...fields };
      if (fields.content) {
        const wc = fields.content.split(/\s+/).length;
        updates.wordCount = wc;
        updates.readTimeMinutes = Math.max(1, Math.ceil(wc / 200));
      }
      if (fields.status === "published") updates.publishedAt = new Date();
      await db.update(blogPosts).set(updates).where(eq(blogPosts.id, id));
      return { success: true };
    }),

  // ─── Homepage Content Management ────────────────────────────────

  /**
   * Get all homepage sections
   */
  getHomepageSections: protectedProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];
    return db.select().from(homepageContent).orderBy(asc(homepageContent.position));
  }),

  /**
   * Update a homepage section's content JSON
   */
  updateHomepageSection: adminProcedure
    .input(z.object({
      sectionKey: z.string(),
      title: z.string().optional(),
      subtitle: z.string().optional(),
      contentJson: z.any().optional(),
      isActive: z.boolean().optional(),
      position: z.number().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database connection failed");
      const { sectionKey, ...updates } = input;
      await db.update(homepageContent).set(updates).where(eq(homepageContent.sectionKey, sectionKey));
      return { success: true };
    }),

  // ─── Nav Items Management ────────────────────────────────────────

  /**
   * Get all nav items
   */
  getNavItems: protectedProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];
    return db.select().from(navItems).orderBy(asc(navItems.category), asc(navItems.position));
  }),

  /**
   * Create a nav item
   */
  createNavItem: adminProcedure
    .input(z.object({
      label: z.string().min(1).max(255),
      href: z.string().min(1).max(255),
      category: z.enum(["platform", "solutions", "resources", "editions", "company", "top_level"]),
      description: z.string().optional(),
      position: z.number().default(0),
      isVisible: z.boolean().default(true),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database connection failed");
      await db.insert(navItems).values(input);
      return { success: true };
    }),

  /**
   * Update a nav item
   */
  updateNavItem: adminProcedure
    .input(z.object({
      id: z.number(),
      label: z.string().optional(),
      href: z.string().optional(),
      description: z.string().optional(),
      position: z.number().optional(),
      isVisible: z.boolean().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database connection failed");
      const { id, ...updates } = input;
      await db.update(navItems).set(updates).where(eq(navItems.id, id));
      return { success: true };
    }),

  /**
   * Delete a nav item
   */
  deleteNavItem: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database connection failed");
      await db.delete(navItems).where(eq(navItems.id, input.id));
      return { success: true };
    }),

  // ─── Full System Config ──────────────────────────────────────────

  /**
   * Get all system config from DB
   */
  getFullConfig: protectedProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];
    return db.select().from(systemConfig).orderBy(asc(systemConfig.configKey));
  }),

  /**
   * Set a single config key
   */
  setConfig: adminProcedure
    .input(z.object({
      key: z.string().min(1),
      value: z.string(),
      description: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database connection failed");
      await db.insert(systemConfig).values({
        configKey: input.key,
        configValue: input.value,
        description: input.description ?? null,
      }).onConflictDoUpdate({ target: systemConfig.configKey, set: { configValue: input.value } });
      return { success: true };
    }),

  // ─── Dynamic Page CRUD ───────────────────────────────────────────

  /**
   * Get a single dynamic page by ID
   */
  getPage: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return null;
      const result = await db.select().from(dynamicPages).where(eq(dynamicPages.id, input.id)).limit(1);
      return result[0] ?? null;
    }),

  /**
   * Update a dynamic page's content
   */
  updatePage: adminProcedure
    .input(z.object({
      id: z.number(),
      title: z.string().optional(),
      heroTitle: z.string().optional(),
      heroHighlight: z.string().optional(),
      heroSubtitle: z.string().optional(),
      heroBadge: z.string().optional(),
      metaTitle: z.string().optional(),
      metaDescription: z.string().optional(),
      status: z.enum(["draft", "review", "published", "archived"]).optional(),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database connection failed");
      const { id, ...updates } = input;
      if (updates.status === "published") (updates as any).publishedAt = new Date();
      await db.update(dynamicPages).set(updates).where(eq(dynamicPages.id, id));
      return { success: true };
    }),

  // ─── Content Topics Management ───────────────────────────────────

  /**
   * List all content topics
   */
  listTopics: protectedProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];
    return db.select().from(contentTopics).orderBy(desc(contentTopics.relevanceScore)).limit(100);
  }),

  /**
   * Delete a content topic
   */
  deleteTopic: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database connection failed");
      await db.delete(contentTopics).where(eq(contentTopics.id, input.id));
      return { success: true };
    }),

  // ─── Users Management ────────────────────────────────────────────

  /**
   * List all users
   */
  listUsers: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];
    const { users } = await import("../../drizzle/schema");
    return db.select().from(users).orderBy(desc(users.createdAt));
  }),

  /**
   * Update a user's role
   */
  updateUserRole: adminProcedure
    .input(z.object({
      userId: z.number(),
      role: z.enum(["user", "admin"]),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database connection failed");
      const { users } = await import("../../drizzle/schema");
      await db.update(users).set({ role: input.role }).where(eq(users.id, input.userId));
      return { success: true };
    }),

  /**
   * Scrape all active sources only (no generation)
   */
  triggerScrapeOnly: adminProcedure.mutation(async () => {
    const jobId = await logJob({ actor: "admin", actionType: "Scrape Sources Only", jobType: "scrape_source" });
    let result;
    try {
      result = await scrapeAllSources();
      await completeJob(jobId, { pagesScraped: result.totalPages, errors: result.totalErrors, summary: result.summary });
    } catch (err: any) {
      await failJob(jobId, err.message);
      throw err;
    }
    return {
      success: result.totalErrors === 0 || result.totalPages > 0,
      pagesScraped: result.totalPages,
      errors: result.totalErrors,
      sources: result.sources.map(s => ({ name: s.sourceName, pages: s.pagesScraped, errors: s.errors.length })),
      summary: result.summary,
    };
  }),

  /**
   * Full pipeline: Scrape competitors → Extract topics → Generate blog posts → Refresh homepage → Sync nav
   * This is the main "Scrape & Refresh All" trigger.
   */
  scrapeAndRefreshAll: adminProcedure
    .input(
      z.object({
        generatePosts: z.boolean().default(true),
        postsToGenerate: z.number().min(1).max(10).default(3),
        autoPublish: z.boolean().default(false),
        refreshHomepage: z.boolean().default(true),
        syncNav: z.boolean().default(true),
      })
    )
    .mutation(async ({ input }) => {
      const jobId = await logJob({ actor: "admin", actionType: "Scrape & Refresh All", jobType: "daily_refresh", details: { generatePosts: input.generatePosts, postsToGenerate: input.postsToGenerate } });
      const steps: { step: string; status: "ok" | "error" | "skipped"; detail: string }[] = [];

      // Step 1: Scrape all active sources
      console.log("[ScrapeRefresh] Step 1: Scraping all sources...");
      let scrapeResult;
      try {
        scrapeResult = await scrapeAllSources();
        steps.push({
          step: "Scrape Sources",
          status: scrapeResult.totalPages > 0 ? "ok" : "error",
          detail: scrapeResult.summary,
        });
      } catch (e: any) {
        steps.push({ step: "Scrape Sources", status: "error", detail: e.message });
        scrapeResult = { totalPages: 0, totalErrors: 1, sources: [], summary: e.message };
      }

      // Step 2: Extract topics from freshly scraped content
      console.log("[ScrapeRefresh] Step 2: Extracting topics...");
      let topicsExtracted = 0;
      try {
        const topics = await extractTopicsFromScrapedContent();
        topicsExtracted = topics.length;
        steps.push({
          step: "Extract Topics",
          status: topicsExtracted > 0 ? "ok" : "error",
          detail: `${topicsExtracted} new topics extracted from competitor content`,
        });
      } catch (e: any) {
        steps.push({ step: "Extract Topics", status: "error", detail: e.message });
      }

      // Step 3: Generate blog posts (if enabled)
      let blogsGenerated = 0;
      let blogsPublished = 0;
      if (input.generatePosts) {
        console.log(`[ScrapeRefresh] Step 3: Generating ${input.postsToGenerate} blog posts...`);
        try {
          const blogResult = await runBlogGenerationPipeline({
            count: input.postsToGenerate,
            autoPublish: input.autoPublish,
          });
          blogsGenerated = blogResult.generated;
          blogsPublished = blogResult.published;
          steps.push({
            step: "Generate Blog Posts",
            status: blogsGenerated > 0 ? "ok" : "error",
            detail: `${blogsGenerated} posts generated (${blogsPublished} published, ${blogsGenerated - blogsPublished} in review)`,
          });
        } catch (e: any) {
          steps.push({ step: "Generate Blog Posts", status: "error", detail: e.message });
        }
      } else {
        steps.push({ step: "Generate Blog Posts", status: "skipped", detail: "Skipped by user" });
      }

      // Step 4: Refresh homepage sections (if enabled)
      if (input.refreshHomepage) {
        console.log("[ScrapeRefresh] Step 4: Refreshing homepage...");
        try {
          const hpResult = await refreshHomepageContent();
          steps.push({
            step: "Refresh Homepage",
            status: "ok",
            detail: `${hpResult.sectionsUpdated} homepage sections refreshed`,
          });
        } catch (e: any) {
          steps.push({ step: "Refresh Homepage", status: "error", detail: e.message });
        }
      } else {
        steps.push({ step: "Refresh Homepage", status: "skipped", detail: "Skipped by user" });
      }

      // Step 5: Sync navigation (if enabled)
      if (input.syncNav) {
        console.log("[ScrapeRefresh] Step 5: Syncing navigation...");
        try {
          const navResult = await syncNavigation();
          steps.push({
            step: "Sync Navigation",
            status: "ok",
            detail: `${navResult.added} items added, ${navResult.removed} removed`,
          });
        } catch (e: any) {
          steps.push({ step: "Sync Navigation", status: "error", detail: e.message });
        }
      } else {
        steps.push({ step: "Sync Navigation", status: "skipped", detail: "Skipped by user" });
      }

      const okSteps = steps.filter(s => s.status === "ok").length;
      const errorSteps = steps.filter(s => s.status === "error").length;
      const summaryText = `${okSteps} steps completed, ${errorSteps} errors — ${scrapeResult.totalPages} pages scraped, ${topicsExtracted} topics extracted, ${blogsGenerated} posts generated`;
      if (errorSteps > 0 && okSteps === 0) {
        await failJob(jobId, `All steps failed. ${summaryText}`);
      } else {
        await completeJob(jobId, { pagesScraped: scrapeResult.totalPages, topicsExtracted, blogsGenerated, blogsPublished, okSteps, errorSteps });
      }
      return {
        success: okSteps > 0,
        steps,
        summary: summaryText,
        pagesScraped: scrapeResult.totalPages,
        topicsExtracted,
        blogsGenerated,
        blogsPublished,
      };
    }),
});
