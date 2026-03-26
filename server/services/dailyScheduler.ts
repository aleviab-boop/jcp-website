import { getDb } from "../db";
import { scrapingSources, automationJobs, systemConfig, newsletterCampaigns } from "../../drizzle/schema";
import { eq, and, desc } from "drizzle-orm";
import { executeAutomationCycle } from "./scheduler";
import { notifyOwner } from "../_core/notification";
import {
  extractTopicsFromScrapedContent,
  runBlogGenerationPipeline,
  refreshExistingBlogs,
} from "./blogEngine";
import {
  refreshHomepageContent,
  generateLandingPagesFromScrapedContent,
  refreshLandingPages,
  syncNavigation,
} from "./dynamicContent";
import { syncSlackReleaseNotes } from "./slackUpdateLog";
import { watchNewsletterChannel } from "./newsletterSlackWatcher";
import { sendCampaign } from "./newsletterSender";
import { runScheduledSends } from "./smartScheduler";


/**
 * Daily Scheduler - Manages the complete autonomous pipeline:
 * 
 * DAILY CYCLE:
 * 1. Scrape all sources (jiocommerce.io, Fynd.com, competitors)
 * 2. Detect content changes and store in DB
 * 3. Refresh homepage sections from latest scraped data
 * 4. Auto-generate new landing pages from newly discovered content
 * 5. Refresh existing landing pages with updated content
 * 6. Sync navigation with published pages
 * 
 * WEEKLY CYCLE (every 7 days):
 * 7. Extract trending topics from competitor content
 * 8. Generate SEO/GEO/AEO-optimized blog posts
 * 9. Refresh stale blog posts with updated info
 */

let schedulerInterval: ReturnType<typeof setInterval> | null = null;
let weeklyBlogInterval: ReturnType<typeof setInterval> | null = null;
let biweeklyNewsletterInterval: ReturnType<typeof setInterval> | null = null;
let lastNewsletterRun: Date | null = null;
let nextNewsletterRun: Date | null = null;
let isRunning = false;
let lastRunTime: Date | null = null;
let lastRunStatus: "success" | "failed" | "running" | null = null;
let nextScheduledRun: Date | null = null;
let lastBlogRunTime: Date | null = null;
let nextBlogRun: Date | null = null;

export interface SchedulerStatus {
  active: boolean;
  isRunning: boolean;
  lastRunTime: string | null;
  lastRunStatus: string | null;
  nextScheduledRun: string | null;
  intervalMs: number;
  blogEngine: {
    lastRunTime: string | null;
    nextRun: string | null;
    intervalMs: number;
  };
  newsletter: {
    lastRunTime: string | null;
    nextRun: string | null;
    intervalMs: number;
  };
}

/**
 * Default scraping sources to seed on first run
 */
const DEFAULT_SOURCES = [
  {
    name: "JioCommerce.io - Main Site",
    sourceType: "jiocommerce" as const,
    baseUrl: "https://www.jiocommerce.io",
    frequency: "daily" as const,
    scrapingRules: {
      pages: ["/", "/solutions", "/editions", "/case-studies", "/extensions"],
      selectors: { title: "h1", content: "main", meta: "meta[name='description']" },
    },
  },
  {
    name: "Fynd.com - Blog & News",
    sourceType: "fynd" as const,
    baseUrl: "https://www.fynd.com",
    frequency: "daily" as const,
    scrapingRules: {
      pages: ["/blog", "/newsroom", "/release-notes"],
      selectors: { title: "h1", content: "article", meta: "meta[name='description']" },
    },
  },
  {
    name: "Fynd.com - Platform Updates",
    sourceType: "fynd" as const,
    baseUrl: "https://www.fynd.com",
    frequency: "daily" as const,
    scrapingRules: {
      pages: ["/platform", "/partners", "/developers"],
      selectors: { title: "h1", content: "main" },
    },
  },
  {
    name: "Shopify - Commerce Blog",
    sourceType: "shopify" as const,
    baseUrl: "https://www.shopify.com",
    frequency: "daily" as const,
    scrapingRules: {
      pages: ["/blog", "/editions"],
      selectors: { title: "h1", content: "article" },
    },
  },
  {
    name: "BigCommerce - Blog & Resources",
    sourceType: "bigcommerce" as const,
    baseUrl: "https://www.bigcommerce.com",
    frequency: "weekly" as const,
    scrapingRules: {
      pages: ["/blog", "/resources"],
      selectors: { title: "h1", content: "article" },
    },
  },
  {
    name: "WooCommerce - Blog & Updates",
    sourceType: "woocommerce" as const,
    baseUrl: "https://woocommerce.com",
    frequency: "weekly" as const,
    scrapingRules: {
      pages: ["/blog", "/product-updates"],
      selectors: { title: "h1", content: "article" },
    },
  },
];

/**
 * Seed default scraping sources into the database
 */
export async function seedScrapingSources(): Promise<{ seeded: number; existing: number }> {
  const db = await getDb();
  if (!db) return { seeded: 0, existing: 0 };

  let seeded = 0;
  let existing = 0;

  for (const source of DEFAULT_SOURCES) {
    try {
      const existingSource = await db
        .select()
        .from(scrapingSources)
        .where(eq(scrapingSources.name, source.name))
        .limit(1);

      if (existingSource.length > 0) {
        existing++;
        continue;
      }

      await db.insert(scrapingSources).values({
        name: source.name,
        sourceType: source.sourceType,
        baseUrl: source.baseUrl,
        frequency: source.frequency,
        scrapingRules: source.scrapingRules,
        isActive: true,
      });
      seeded++;
    } catch (error) {
      console.error(`[DailyScheduler] Failed to seed source "${source.name}":`, error);
    }
  }

  console.log(`[DailyScheduler] Seeded ${seeded} sources, ${existing} already existed`);
  return { seeded, existing };
}

/**
 * Get the configured refresh interval in milliseconds
 */
async function getRefreshInterval(): Promise<number> {
  const db = await getDb();
  if (!db) return 24 * 60 * 60 * 1000;

  try {
    const config = await db
      .select()
      .from(systemConfig)
      .where(eq(systemConfig.configKey, "refresh_interval_hours"))
      .limit(1);

    if (config.length > 0 && config[0].configValue) {
      const hours = parseFloat(config[0].configValue);
      if (!isNaN(hours) && hours >= 1) {
        return hours * 60 * 60 * 1000;
      }
    }
  } catch (error) {
    console.error("[DailyScheduler] Failed to get refresh interval:", error);
  }

  return 24 * 60 * 60 * 1000;
}

/**
 * Check if the scheduler is enabled
 */
async function isSchedulerEnabled(): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  try {
    const config = await db
      .select()
      .from(systemConfig)
      .where(eq(systemConfig.configKey, "scheduler_enabled"))
      .limit(1);

    if (config.length > 0 && config[0].configValue) {
      return config[0].configValue === "true";
    }
  } catch (error) {
    console.error("[DailyScheduler] Failed to check scheduler status:", error);
  }

  return true;
}

/**
 * Run the DAILY automation cycle — scraping + content refresh + page generation
 */
async function runDailyCycle(): Promise<void> {
  if (isRunning) {
    console.log("[DailyScheduler] Cycle already running, skipping...");
    return;
  }

  const enabled = await isSchedulerEnabled();
  if (!enabled) {
    console.log("[DailyScheduler] Scheduler is disabled, skipping...");
    return;
  }

  isRunning = true;
  lastRunStatus = "running";
  const startTime = new Date();
  const report: string[] = [];

  console.log(`[DailyScheduler] ═══ Starting DAILY automation cycle at ${startTime.toISOString()} ═══`);

  try {
    const db = await getDb();
    if (!db) throw new Error("Database connection failed");

    // ── Step 1: Scrape all active sources ────────────────────────
    console.log("[DailyScheduler] Step 1/5: Scraping all sources...");
    const activeSources = await db
      .select()
      .from(scrapingSources)
      .where(eq(scrapingSources.isActive, true));

    if (activeSources.length === 0) {
      console.log("[DailyScheduler] No active sources found, seeding defaults...");
      await seedScrapingSources();
      return;
    }

    const execution = await executeAutomationCycle();
    report.push(`Scraping: ${execution.sourcesScraped} sources scraped, ${execution.changesDetected} changes detected, ${execution.errors.length} errors`);

    // ── Step 2: Refresh homepage content ─────────────────────────
    console.log("[DailyScheduler] Step 2/5: Refreshing homepage content...");
    try {
      const homepageResult = await refreshHomepageContent();
      report.push(`Homepage: ${homepageResult.sectionsUpdated} sections updated`);
      if (homepageResult.errors.length > 0) {
        report.push(`  Homepage errors: ${homepageResult.errors.join("; ")}`);
      }
    } catch (e: any) {
      report.push(`Homepage refresh failed: ${e.message}`);
    }

    // ── Step 3: Generate new landing pages from scraped content ──
    console.log("[DailyScheduler] Step 3/5: Generating new landing pages...");
    try {
      const landingResult = await generateLandingPagesFromScrapedContent();
      report.push(`Landing pages: ${landingResult.pagesCreated} created, ${landingResult.navItemsAdded} nav items added`);
      if (landingResult.errors.length > 0) {
        report.push(`  Landing page errors: ${landingResult.errors.join("; ")}`);
      }
    } catch (e: any) {
      report.push(`Landing page generation failed: ${e.message}`);
    }

    // ── Step 4: Refresh existing landing pages ──────────────────
    console.log("[DailyScheduler] Step 4/5: Refreshing existing landing pages...");
    try {
      const refreshResult = await refreshLandingPages();
      report.push(`Page refresh: ${refreshResult.refreshed} pages updated`);
    } catch (e: any) {
      report.push(`Page refresh failed: ${e.message}`);
    }

    // ── Step 5: Sync navigation ─────────────────────────────────
    console.log("[DailyScheduler] Step 5/6: Syncing navigation...");
    try {
      const navResult = await syncNavigation();
      report.push(`Navigation: ${navResult.added} added, ${navResult.removed} removed`);
    } catch (e: any) {
      report.push(`Navigation sync failed: ${e.message}`);
    }

    // ── Step 6: Sync Slack release notes ────────────────────────
    console.log("[DailyScheduler] Step 6/6: Syncing Slack release notes...");
    try {
      const slackResult = await syncSlackReleaseNotes(50);
      report.push(`Slack sync: ${slackResult.inserted} new release notes from #general (${slackResult.skipped} already stored)`);
    } catch (e: any) {
      report.push(`Slack sync failed: ${e.message}`);
    }

    lastRunTime = new Date();
    lastRunStatus = "success";
    const intervalMs = await getRefreshInterval();
    nextScheduledRun = new Date(Date.now() + intervalMs);
    const duration = Math.round((lastRunTime.getTime() - startTime.getTime()) / 1000);

    console.log(`[DailyScheduler] ═══ Daily cycle completed in ${duration}s ═══`);

    // Send daily digest notification
    await notifyOwner({
      title: `Daily Automation Report - ${lastRunTime.toLocaleDateString()}`,
      content: `Daily automation cycle completed in ${duration}s.

${report.join("\n")}

Next scheduled run: ${nextScheduledRun.toISOString()}`,
    });
  } catch (error) {
    lastRunTime = new Date();
    lastRunStatus = "failed";
    const errorMsg = error instanceof Error ? error.message : String(error);
    console.error(`[DailyScheduler] Cycle failed: ${errorMsg}`);

    await notifyOwner({
      title: "Daily Automation FAILED",
      content: `The daily automation cycle failed with error: ${errorMsg}\n\nPartial report:\n${report.join("\n")}`,
    });
  } finally {
    isRunning = false;
  }
}

/**
 * Run the WEEKLY blog generation pipeline
 */
async function runWeeklyBlogCycle(): Promise<void> {
  const enabled = await isSchedulerEnabled();
  if (!enabled) {
    console.log("[DailyScheduler] Scheduler disabled, skipping blog cycle...");
    return;
  }

  const startTime = new Date();
  const report: string[] = [];

  console.log(`[DailyScheduler] ═══ Starting WEEKLY blog generation at ${startTime.toISOString()} ═══`);

  try {
    // ── Step 1: Extract trending topics from competitor content ──
    console.log("[BlogCycle] Step 1/3: Extracting trending topics...");
    const topics = await extractTopicsFromScrapedContent();
    report.push(`Topics: ${topics.length} new topics extracted from competitor analysis`);

    // ── Step 2: Generate blog posts ─────────────────────────────
    console.log("[BlogCycle] Step 2/3: Generating blog posts...");
    const blogResult = await runBlogGenerationPipeline({ count: 3, autoPublish: true });
    report.push(`Blogs: ${blogResult.generated} generated, ${blogResult.published} published`);
    if (blogResult.errors.length > 0) {
      report.push(`  Blog errors: ${blogResult.errors.join("; ")}`);
    }

    // ── Step 3: Refresh stale blog posts ────────────────────────
    console.log("[BlogCycle] Step 3/3: Refreshing stale blogs...");
    const refreshResult = await refreshExistingBlogs();
    report.push(`Blog refresh: ${refreshResult.refreshed} posts updated`);
    if (refreshResult.errors.length > 0) {
      report.push(`  Refresh errors: ${refreshResult.errors.join("; ")}`);
    }

    lastBlogRunTime = new Date();
    nextBlogRun = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    const duration = Math.round((lastBlogRunTime.getTime() - startTime.getTime()) / 1000);

    console.log(`[DailyScheduler] ═══ Weekly blog cycle completed in ${duration}s ═══`);

    await notifyOwner({
      title: `Weekly Blog Report - ${lastBlogRunTime.toLocaleDateString()}`,
      content: `Weekly blog generation completed in ${duration}s.

${report.join("\n")}

Next blog generation: ${nextBlogRun.toISOString()}`,
    });
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    console.error(`[DailyScheduler] Blog cycle failed: ${errorMsg}`);

    await notifyOwner({
      title: "Weekly Blog Generation FAILED",
      content: `Blog generation failed: ${errorMsg}\n\nPartial report:\n${report.join("\n")}`,
    });
  }
}

/**
 * Start the daily scheduler (called on server boot)
 */
export async function startDailyScheduler(): Promise<void> {
  if (schedulerInterval) {
    console.log("[DailyScheduler] Scheduler already running");
    return;
  }

  console.log("[DailyScheduler] Initializing autonomous pipeline...");

  // Seed default sources on first startup
  await seedScrapingSources();

  // Set initial config if not exists
  const db = await getDb();
  if (db) {
    try {
      const existingConfig = await db
        .select()
        .from(systemConfig)
        .where(eq(systemConfig.configKey, "scheduler_enabled"))
        .limit(1);

      if (existingConfig.length === 0) {
        await db.insert(systemConfig).values({
          configKey: "scheduler_enabled",
          configValue: "true",
          description: "Whether the daily automation scheduler is enabled",
        });
        await db.insert(systemConfig).values({
          configKey: "refresh_interval_hours",
          configValue: "24",
          description: "Hours between automated refresh cycles",
        });
        await db.insert(systemConfig).values({
          configKey: "auto_publish_threshold",
          configValue: "80",
          description: "Quality score threshold for auto-publishing (0-100)",
        });
        await db.insert(systemConfig).values({
          configKey: "blog_posts_per_week",
          configValue: "3",
          description: "Number of blog posts to auto-generate per week",
        });
        await db.insert(systemConfig).values({
          configKey: "blog_auto_publish",
          configValue: "true",
          description: "Whether to auto-publish generated blog posts",
        });
      }
    } catch (error) {
      console.error("[DailyScheduler] Failed to initialize config:", error);
    }
  }

  // Get refresh interval
  const intervalMs = await getRefreshInterval();
  nextScheduledRun = new Date(Date.now() + intervalMs);

  // Weekly blog interval (7 days)
  const weeklyMs = 7 * 24 * 60 * 60 * 1000;
  nextBlogRun = new Date(Date.now() + weeklyMs);

  // Bi-weekly newsletter interval (15 days)
  const biweeklyMs = 15 * 24 * 60 * 60 * 1000;
  nextNewsletterRun = new Date(Date.now() + biweeklyMs);

  console.log(`[DailyScheduler] ✓ Daily cycle interval: ${intervalMs / (60 * 60 * 1000)}h → Next: ${nextScheduledRun.toISOString()}`);
  console.log(`[DailyScheduler] ✓ Weekly blog interval: 7d → Next: ${nextBlogRun.toISOString()}`);
  console.log(`[DailyScheduler] ✓ Bi-weekly newsletter interval: 15d → Next: ${nextNewsletterRun.toISOString()}`);

  // Set up the recurring daily interval
  schedulerInterval = setInterval(async () => {
    await runDailyCycle();
  }, intervalMs);

  // Set up the recurring weekly blog interval
  weeklyBlogInterval = setInterval(async () => {
    await runWeeklyBlogCycle();
  }, weeklyMs);

  // Set up the bi-weekly newsletter interval
  biweeklyNewsletterInterval = setInterval(async () => {
    await runBiweeklyNewsletterCycle();
  }, biweeklyMs);

  // Run initial connectivity check after 30s
  setTimeout(async () => {
    console.log("[DailyScheduler] Running initial startup check...");
    const db = await getDb();
    if (db) {
      const sources = await db.select().from(scrapingSources);
      console.log(`[DailyScheduler] ✓ Startup check: ${sources.length} sources configured`);
    }
  }, 30000);

  // Check for pending scheduled sends every 60 seconds
  setInterval(async () => {
    try {
      await runScheduledSends();
    } catch (err) {
      console.error("[DailyScheduler] Scheduled-send runner error:", err);
    }
  }, 60 * 1000);

  console.log("[DailyScheduler] ✓ Scheduled-send runner: every 60s");
}

/**
 * Stop the daily scheduler
 */
export function stopDailyScheduler(): void {
  if (schedulerInterval) {
    clearInterval(schedulerInterval);
    schedulerInterval = null;
  }
  if (weeklyBlogInterval) {
    clearInterval(weeklyBlogInterval);
    weeklyBlogInterval = null;
  }
  if (biweeklyNewsletterInterval) {
    clearInterval(biweeklyNewsletterInterval);
    biweeklyNewsletterInterval = null;
  }
  nextScheduledRun = null;
  nextBlogRun = null;
  nextNewsletterRun = null;
  console.log("[DailyScheduler] All schedulers stopped");
}

/**
 * Get current scheduler status
 */
export function getSchedulerStatus(): SchedulerStatus {
  return {
    active: schedulerInterval !== null,
    isRunning,
    lastRunTime: lastRunTime?.toISOString() || null,
    lastRunStatus,
    nextScheduledRun: nextScheduledRun?.toISOString() || null,
    intervalMs: 24 * 60 * 60 * 1000,
    blogEngine: {
      lastRunTime: lastBlogRunTime?.toISOString() || null,
      nextRun: nextBlogRun?.toISOString() || null,
      intervalMs: 7 * 24 * 60 * 60 * 1000,
    },
    newsletter: {
      lastRunTime: lastNewsletterRun?.toISOString() || null,
      nextRun: nextNewsletterRun?.toISOString() || null,
      intervalMs: 15 * 24 * 60 * 60 * 1000,
    },
  };
}

/**
 * Run the BI-WEEKLY newsletter cycle
 * 1. Polls #for-jcpnewsletter Slack channel for new CSV uploads
 * 2. Creates campaign drafts from new CSVs
 * 3. Sends the latest draft to all active subscribers
 */
async function runBiweeklyNewsletterCycle(): Promise<void> {
  const enabled = await isSchedulerEnabled();
  if (!enabled) {
    console.log("[DailyScheduler] Scheduler disabled, skipping newsletter cycle...");
    return;
  }

  console.log("[DailyScheduler] ═══ Starting BI-WEEKLY newsletter cycle ═══");
  const report: string[] = [];

  try {
    // Step 1: Sync new CSVs from Slack
    const syncResult = await watchNewsletterChannel();
    report.push(`Slack CSV sync: found=${syncResult.found}, created=${syncResult.created}, skipped=${syncResult.skipped}`);
    if (syncResult.errors.length > 0) {
      report.push(`  Sync errors: ${syncResult.errors.join("; ")}`);
    }

    // Step 2: Find the latest draft campaign and send it
    const db = await getDb();
    if (!db) throw new Error("DB not available");

    const [latestDraft] = await db
      .select({ id: newsletterCampaigns.id, subject: newsletterCampaigns.subject })
      .from(newsletterCampaigns)
      .where(eq(newsletterCampaigns.status, "draft"))
      .orderBy(desc(newsletterCampaigns.createdAt))
      .limit(1);

    if (latestDraft) {
      console.log(`[DailyScheduler] Sending newsletter campaign #${latestDraft.id}: "${latestDraft.subject}"`);
      const sendResult = await sendCampaign(latestDraft.id);
      report.push(`Newsletter sent: sent=${sendResult.sent}, failed=${sendResult.failed}, skipped=${sendResult.skipped}`);
      if (sendResult.errors.length > 0) {
        report.push(`  Send errors: ${sendResult.errors.slice(0, 3).join("; ")}`);
      }
    } else {
      report.push("No draft campaigns found to send");
    }

    lastNewsletterRun = new Date();
    nextNewsletterRun = new Date(Date.now() + 15 * 24 * 60 * 60 * 1000);

    console.log(`[DailyScheduler] ═══ Bi-weekly newsletter cycle completed ═══`);

    await notifyOwner({
      title: `Bi-Weekly Newsletter Report - ${lastNewsletterRun.toLocaleDateString()}`,
      content: `Newsletter cycle completed.\n\n${report.join("\n")}\n\nNext newsletter: ${nextNewsletterRun.toISOString()}`,
    });
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    console.error(`[DailyScheduler] Newsletter cycle failed: ${errorMsg}`);
    await notifyOwner({
      title: "Bi-Weekly Newsletter FAILED",
      content: `Newsletter cycle failed: ${errorMsg}\n\nPartial report:\n${report.join("\n")}`,
    });
  }
}

/**
 * Manually trigger the bi-weekly newsletter cycle (for admin use)
 */
export async function triggerManualNewsletterCycle(): Promise<void> {
  console.log("[DailyScheduler] Manual newsletter cycle trigger requested");
  await runBiweeklyNewsletterCycle();
}

/**
 * Manually trigger a full daily cycle (for admin use)
 */
export async function triggerManualCycle(): Promise<void> {
  console.log("[DailyScheduler] Manual daily cycle trigger requested");
  await runDailyCycle();
}

/**
 * Manually trigger the weekly blog pipeline (for admin use)
 */
export async function triggerManualBlogCycle(): Promise<void> {
  console.log("[DailyScheduler] Manual blog cycle trigger requested");
  await runWeeklyBlogCycle();
}
