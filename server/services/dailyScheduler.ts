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
import { syncSlackReleaseNotes, rewriteNewEntries } from "./slackUpdateLog";
import { watchNewsletterChannel } from "./newsletterSlackWatcher";
import { sendCampaign } from "./newsletterSender";
import { runScheduledSends } from "./smartScheduler";


/**
 * Daily Scheduler - Manages the complete autonomous pipeline:
 * 
 * DAILY CYCLE:
 * 1. Scrape all sources (jiocommerce.io, platform sources, competitors)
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
let fridaySlackInterval: ReturnType<typeof setInterval> | null = null;
let mondayBlogInterval: ReturnType<typeof setInterval> | null = null;
let monthlyContentInterval: ReturnType<typeof setInterval> | null = null;
let lastNewsletterRun: Date | null = null;
let nextNewsletterRun: Date | null = null;
let lastFridaySlackRun: Date | null = null;
let nextFridaySlackRun: Date | null = null;
let lastMondayBlogRun: Date | null = null;
let nextMondayBlogRun: Date | null = null;
let lastMonthlyContentRun: Date | null = null;
let nextMonthlyContentRun: Date | null = null;

// Per-schedule enabled flags
let fridaySlackEnabled = true;
let mondayBlogEnabled = true;
let monthlyContentEnabled = true;

// Run history (last 10 runs per schedule)
interface RunRecord { time: string; status: "success" | "failed"; summary: string; }
const fridaySlackHistory: RunRecord[] = [];
const mondayBlogHistory: RunRecord[] = [];
const monthlyContentHistory: RunRecord[] = [];
function addRunRecord(history: RunRecord[], status: "success" | "failed", summary: string) {
  history.unshift({ time: new Date().toISOString(), status, summary });
  if (history.length > 10) history.pop();
}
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
  fridaySlackSync: {
    lastRunTime: string | null;
    nextRun: string | null;
    enabled: boolean;
    runHistory: { time: string; status: "success" | "failed"; summary: string }[];
  };
  mondayBlogSync: {
    lastRunTime: string | null;
    nextRun: string | null;
    enabled: boolean;
    runHistory: { time: string; status: "success" | "failed"; summary: string }[];
  };
  monthlyContentRefresh: {
    lastRunTime: string | null;
    nextRun: string | null;
    enabled: boolean;
    runHistory: { time: string; status: "success" | "failed"; summary: string }[];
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
    name: "JCP Platform - Blog & News",
    sourceType: "fynd" as const,
    baseUrl: "https://www.fynd.com",
    frequency: "daily" as const,
    scrapingRules: {
      pages: ["/blog", "/newsroom", "/release-notes"],
      selectors: { title: "h1", content: "article", meta: "meta[name='description']" },
    },
  },
  {
    name: "JCP Platform - Updates",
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

  // Friday Slack sync — compute ms until next Friday 09:00 IST (UTC+5:30)
  nextFridaySlackRun = getNextFridayAt9IST();
  // Monday blog — compute ms until next Monday 09:00 IST
  nextMondayBlogRun = getNextMondayAt9IST();
  // Monthly content refresh — 1st of next month at 02:00 IST
  nextMonthlyContentRun = getNextFirstOfMonthAt2IST();

  console.log(`[DailyScheduler] ✓ Daily cycle interval: ${intervalMs / (60 * 60 * 1000)}h → Next: ${nextScheduledRun.toISOString()}`);
  console.log(`[DailyScheduler] ✓ Weekly blog interval: 7d → Next: ${nextBlogRun.toISOString()}`);
  console.log(`[DailyScheduler] ✓ Bi-weekly newsletter interval: 15d → Next: ${nextNewsletterRun.toISOString()}`);
  console.log(`[DailyScheduler] ✓ Friday Slack sync: every Friday 09:00 IST → Next: ${nextFridaySlackRun.toISOString()}`);
  console.log(`[DailyScheduler] ✓ Monday blog sync: every Monday 09:00 IST → Next: ${nextMondayBlogRun.toISOString()}`);
  console.log(`[DailyScheduler] ✓ Monthly content refresh: 1st of month 02:00 IST → Next: ${nextMonthlyContentRun.toISOString()}`);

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

  // Set up the Friday Slack sync — check every hour if it's time to run
  fridaySlackInterval = setInterval(async () => {
    if (fridaySlackEnabled && nextFridaySlackRun && Date.now() >= nextFridaySlackRun.getTime()) {
      await runFridaySlackSync();
      nextFridaySlackRun = getNextFridayAt9IST();
      console.log(`[FridaySlackSync] Next run scheduled: ${nextFridaySlackRun.toISOString()}`);
    }
  }, 60 * 60 * 1000); // check every hour

  // Set up the Monday blog cycle — check every hour if it's time to run
  mondayBlogInterval = setInterval(async () => {
    if (mondayBlogEnabled && nextMondayBlogRun && Date.now() >= nextMondayBlogRun.getTime()) {
      await runMondayBlogCycle();
      nextMondayBlogRun = getNextMondayAt9IST();
      console.log(`[MondayBlog] Next run scheduled: ${nextMondayBlogRun.toISOString()}`);
    }
  }, 60 * 60 * 1000); // check every hour

  // Set up the monthly content refresh — check every hour if it's time to run
  monthlyContentInterval = setInterval(async () => {
    if (monthlyContentEnabled && nextMonthlyContentRun && Date.now() >= nextMonthlyContentRun.getTime()) {
      await runMonthlyContentRefresh();
      nextMonthlyContentRun = getNextFirstOfMonthAt2IST();
      console.log(`[MonthlyContent] Next run scheduled: ${nextMonthlyContentRun.toISOString()}`);
    }
  }, 60 * 60 * 1000); // check every hour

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
  if (fridaySlackInterval) {
    clearInterval(fridaySlackInterval);
    fridaySlackInterval = null;
  }
  if (mondayBlogInterval) {
    clearInterval(mondayBlogInterval);
    mondayBlogInterval = null;
  }
  if (monthlyContentInterval) {
    clearInterval(monthlyContentInterval);
    monthlyContentInterval = null;
  }
  nextScheduledRun = null;
  nextBlogRun = null;
  nextNewsletterRun = null;
  nextFridaySlackRun = null;
  nextMondayBlogRun = null;
  nextMonthlyContentRun = null;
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
    fridaySlackSync: {
      lastRunTime: lastFridaySlackRun?.toISOString() || null,
      nextRun: nextFridaySlackRun?.toISOString() || null,
      enabled: fridaySlackEnabled,
      runHistory: [...fridaySlackHistory],
    },
    mondayBlogSync: {
      lastRunTime: lastMondayBlogRun?.toISOString() || null,
      nextRun: nextMondayBlogRun?.toISOString() || null,
      enabled: mondayBlogEnabled,
      runHistory: [...mondayBlogHistory],
    },
    monthlyContentRefresh: {
      lastRunTime: lastMonthlyContentRun?.toISOString() || null,
      nextRun: nextMonthlyContentRun?.toISOString() || null,
      enabled: monthlyContentEnabled,
      runHistory: [...monthlyContentHistory],
    },
  };
}

/**
 * Returns the next Friday at 09:00 IST (UTC+5:30 = UTC+3:30 offset).
 * If today is Friday and it's before 09:00 IST, returns today at 09:00 IST.
 */
function getNextFridayAt9IST(): Date {
  const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000; // UTC+5:30
  const now = new Date();
  const nowIST = new Date(now.getTime() + IST_OFFSET_MS);

  // Day of week in IST (0=Sun, 5=Fri)
  const dayIST = nowIST.getUTCDay();
  const hourIST = nowIST.getUTCHours();
  const minuteIST = nowIST.getUTCMinutes();

  // Days until next Friday
  let daysUntilFriday = (5 - dayIST + 7) % 7;
  // If today is Friday but we've already passed 09:00 IST, go to next Friday
  if (daysUntilFriday === 0 && (hourIST > 9 || (hourIST === 9 && minuteIST > 0))) {
    daysUntilFriday = 7;
  }

  const targetIST = new Date(nowIST);
  targetIST.setUTCDate(targetIST.getUTCDate() + daysUntilFriday);
  targetIST.setUTCHours(9, 0, 0, 0); // 09:00 IST

  // Convert back to UTC
  return new Date(targetIST.getTime() - IST_OFFSET_MS);
}

/**
 * Weekly Friday Slack sync:
 * 1. Fetch new release notes from Slack #general
 * 2. AI-rewrite any entries that don't yet have a displayTitle/displaySummary
 * 3. Notify the owner with a summary
 */
async function runFridaySlackSync(): Promise<void> {
  console.log("[FridaySlackSync] ═══ Starting weekly Friday Slack sync ═══");
  lastFridaySlackRun = new Date();
  const report: string[] = [];

  try {
    // Step 1: Sync new entries from Slack #general
    const slackResult = await syncSlackReleaseNotes(50);
    report.push(
      `Slack sync: fetched=${slackResult.fetched}, inserted=${slackResult.inserted}, skipped=${slackResult.skipped}, errors=${slackResult.errors}`
    );
    console.log(`[FridaySlackSync] Slack sync done: ${slackResult.inserted} new entries`);

    // Step 2: AI-rewrite new entries (only those without displayTitle)
    if (slackResult.inserted > 0) {
      const rewriteResult = await rewriteNewEntries();
      report.push(`AI rewrite: updated=${rewriteResult.updated}, failed=${rewriteResult.failed}`);
      console.log(`[FridaySlackSync] AI rewrite done: ${rewriteResult.updated} entries rewritten`);
    } else {
      report.push("AI rewrite: skipped (no new entries)");
    }

    // Step 3: Notify owner
    await notifyOwner({
      title: `Friday Update Log Sync — ${lastFridaySlackRun.toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}`,
      content: `The weekly Friday Slack sync completed successfully.\n\n${report.join("\n")}\n\nNext sync: ${getNextFridayAt9IST().toISOString()}`,
    });

    addRunRecord(fridaySlackHistory, "success", report.join(" | "));
    console.log("[FridaySlackSync] ═══ Friday sync completed ═══");
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    console.error(`[FridaySlackSync] Sync failed: ${errorMsg}`);
    addRunRecord(fridaySlackHistory, "failed", `Error: ${errorMsg}`);
    await notifyOwner({
      title: "Friday Slack Sync FAILED",
      content: `The weekly Friday Slack sync failed.\n\nError: ${errorMsg}\n\nPartial report:\n${report.join("\n")}`,
    });
  }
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

/**
 * Returns the next Monday at 09:00 IST.
 * If today is Monday and before 09:00 IST, returns today at 09:00 IST.
 */
function getNextMondayAt9IST(): Date {
  const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
  const now = new Date();
  const nowIST = new Date(now.getTime() + IST_OFFSET_MS);
  const dayIST = nowIST.getUTCDay(); // 0=Sun, 1=Mon
  const hourIST = nowIST.getUTCHours();
  const minuteIST = nowIST.getUTCMinutes();

  let daysUntilMonday = (1 - dayIST + 7) % 7;
  if (daysUntilMonday === 0 && (hourIST > 9 || (hourIST === 9 && minuteIST > 0))) {
    daysUntilMonday = 7;
  }

  const targetIST = new Date(nowIST);
  targetIST.setUTCDate(targetIST.getUTCDate() + daysUntilMonday);
  targetIST.setUTCHours(9, 0, 0, 0);
  return new Date(targetIST.getTime() - IST_OFFSET_MS);
}

/**
 * Returns the 1st of the next month at 02:00 IST.
 * If today is the 1st and before 02:00 IST, returns today at 02:00 IST.
 */
function getNextFirstOfMonthAt2IST(): Date {
  const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
  const now = new Date();
  const nowIST = new Date(now.getTime() + IST_OFFSET_MS);
  const dateIST = nowIST.getUTCDate();
  const hourIST = nowIST.getUTCHours();
  const minuteIST = nowIST.getUTCMinutes();

  const targetIST = new Date(nowIST);
  if (dateIST === 1 && (hourIST < 2 || (hourIST === 2 && minuteIST === 0))) {
    // Today is the 1st and we haven't passed 02:00 yet
    targetIST.setUTCHours(2, 0, 0, 0);
  } else {
    // Move to 1st of next month
    targetIST.setUTCMonth(targetIST.getUTCMonth() + 1, 1);
    targetIST.setUTCHours(2, 0, 0, 0);
  }
  return new Date(targetIST.getTime() - IST_OFFSET_MS);
}

/**
 * Monday Blog Cycle:
 * 1. Extract topics from scraped content
 * 2. Run blog generation pipeline (5 posts)
 * 3. Refresh stale existing blogs
 * 4. Notify owner with summary
 */
async function runMondayBlogCycle(): Promise<void> {
  console.log("[MondayBlog] ═══ Starting weekly Monday blog cycle ═══");
  lastMondayBlogRun = new Date();
  const report: string[] = [];

  try {
    // Step 1: Extract topics
    console.log("[MondayBlog] Step 1/3: Extracting topics...");
    try {
      const topics = await extractTopicsFromScrapedContent();
      report.push(`Topics extracted: ${topics.length}`);
    } catch (e: any) {
      report.push(`Topic extraction failed: ${e.message}`);
    }

    // Step 2: Generate blog posts
    console.log("[MondayBlog] Step 2/3: Generating blog posts...");
    try {
      const blogResult = await runBlogGenerationPipeline({ count: 5, autoPublish: false });
      report.push(`Blog posts generated: ${blogResult.generated}, published: ${blogResult.published}`);
    } catch (e: any) {
      report.push(`Blog generation failed: ${e.message}`);
    }

    // Step 3: Refresh stale blogs
    console.log("[MondayBlog] Step 3/3: Refreshing stale blogs...");
    try {
      const refreshResult = await refreshExistingBlogs();
      report.push(`Blogs refreshed: ${refreshResult.refreshed}, errors: ${refreshResult.errors.length}`);
    } catch (e: any) {
      report.push(`Blog refresh failed: ${e.message}`);
    }

    await notifyOwner({
      title: `Monday Blog Cycle — ${lastMondayBlogRun.toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}`,
      content: `Weekly Monday blog generation cycle completed.\n\n${report.join("\n")}\n\nNext run: ${getNextMondayAt9IST().toISOString()}`,
    });
    addRunRecord(mondayBlogHistory, "success", report.join(" | "));
    console.log("[MondayBlog] ═══ Monday blog cycle completed ═══");
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    console.error(`[MondayBlog] Cycle failed: ${errorMsg}`);
    addRunRecord(mondayBlogHistory, "failed", `Error: ${errorMsg}`);
    await notifyOwner({
      title: "Monday Blog Cycle FAILED",
      content: `Weekly Monday blog cycle failed.\n\nError: ${errorMsg}\n\nPartial report:\n${report.join("\n")}`,
    });
  }
}

/**
 * Monthly Content Refresh (1st of every month at 02:00 IST):
 * 1. Scrape all sources for fresh content
 * 2. Refresh homepage sections
 * 3. Generate new landing pages from scraped content
 * 4. Refresh stale landing pages
 * 5. Sync navigation
 * 6. Notify owner with summary
 */
async function runMonthlyContentRefresh(): Promise<void> {
  console.log("[MonthlyContent] ═══ Starting monthly full website content refresh ═══");
  lastMonthlyContentRun = new Date();
  const report: string[] = [];

  try {
    // Step 1: Scrape all sources
    console.log("[MonthlyContent] Step 1/5: Scraping all sources...");
    try {
      const { scrapeAllSources } = await import("./scraper");
      const scrapeResult = await scrapeAllSources();
      report.push(`Scraped: ${scrapeResult.totalPages} pages from ${scrapeResult.sources.length} sources`);
    } catch (e: any) {
      report.push(`Scraping failed: ${e.message}`);
    }

    // Step 2: Refresh homepage content
    console.log("[MonthlyContent] Step 2/5: Refreshing homepage...");
    try {
      const hpResult = await refreshHomepageContent();
      report.push(`Homepage sections refreshed: ${hpResult.sectionsUpdated}`);
    } catch (e: any) {
      report.push(`Homepage refresh failed: ${e.message}`);
    }

    // Step 3: Generate new landing pages
    console.log("[MonthlyContent] Step 3/5: Generating landing pages...");
    try {
      const lpResult = await generateLandingPagesFromScrapedContent();
      report.push(`Landing pages generated: ${lpResult.pagesCreated}`);
    } catch (e: any) {
      report.push(`Landing page generation failed: ${e.message}`);
    }

    // Step 4: Refresh stale landing pages
    console.log("[MonthlyContent] Step 4/5: Refreshing stale landing pages...");
    try {
      const refreshResult = await refreshLandingPages();
      report.push(`Landing pages refreshed: ${refreshResult.refreshed}`);
    } catch (e: any) {
      report.push(`Landing page refresh failed: ${e.message}`);
    }

    // Step 5: Sync navigation
    console.log("[MonthlyContent] Step 5/5: Syncing navigation...");
    try {
      const navResult = await syncNavigation();
      report.push(`Navigation: ${navResult.added} items added, ${navResult.removed} removed`);
    } catch (e: any) {
      report.push(`Navigation sync failed: ${e.message}`);
    }

    await notifyOwner({
      title: `Monthly Content Refresh — ${lastMonthlyContentRun.toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}`,
      content: `Full website content refresh completed.\n\n${report.join("\n")}\n\nNext run: ${getNextFirstOfMonthAt2IST().toISOString()}`,
    });
    addRunRecord(monthlyContentHistory, "success", report.join(" | "));
    console.log("[MonthlyContent] ═══ Monthly content refresh completed ═══");
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    console.error(`[MonthlyContent] Refresh failed: ${errorMsg}`);
    addRunRecord(monthlyContentHistory, "failed", `Error: ${errorMsg}`);
    await notifyOwner({
      title: "Monthly Content Refresh FAILED",
      content: `Monthly content refresh failed.\n\nError: ${errorMsg}\n\nPartial report:\n${report.join("\n")}`,
    });
  }
}

/**
 * Manually trigger the Monday blog cycle (for admin use)
 */
export async function triggerManualMondayBlogCycle(): Promise<void> {
  console.log("[DailyScheduler] Manual Monday blog cycle trigger requested");
  await runMondayBlogCycle();
}

/**
 * Manually trigger the monthly content refresh (for admin use)
 */
export async function triggerManualMonthlyContentRefresh(): Promise<void> {
  console.log("[DailyScheduler] Manual monthly content refresh trigger requested");
  await runMonthlyContentRefresh();
}

/**
 * Manually trigger the Friday Slack sync (for admin use)
 */
export async function triggerManualFridaySlackSync(): Promise<void> {
  console.log("[DailyScheduler] Manual Friday Slack sync trigger requested");
  await runFridaySlackSync();
}

/**
 * Toggle per-schedule enabled/disabled state
 */
export function setScheduleEnabled(
  schedule: "fridaySlackSync" | "mondayBlogSync" | "monthlyContentRefresh",
  enabled: boolean
): void {
  if (schedule === "fridaySlackSync") fridaySlackEnabled = enabled;
  else if (schedule === "mondayBlogSync") mondayBlogEnabled = enabled;
  else if (schedule === "monthlyContentRefresh") monthlyContentEnabled = enabled;
  console.log(`[DailyScheduler] Schedule "${schedule}" ${enabled ? "enabled" : "disabled"}`);
}

/**
 * Entry point for Vercel Cron (once a day on the Hobby plan). Serverless
 * functions can't keep the in-process timers above alive, so the daily cron
 * runs the work that doesn't depend on Manus-only services:
 *   1. send any newsletters whose scheduled time has passed
 *   2. the daily scrape/refresh cycle (skipped when the scheduler is disabled)
 * The Slack-based jobs (Friday sync, newsletter CSV watcher) and the AI blog
 * and content jobs are not run: they relied on Manus MCP and Forge.
 */
export async function runCronDaily(): Promise<{ scheduledSends: string; dailyCycle: string }> {
  let scheduledSends = "ok";
  try {
    await runScheduledSends();
  } catch (error) {
    scheduledSends = `failed: ${String(error)}`;
    console.error("[Cron] Scheduled sends failed:", error);
  }
  await runDailyCycle();
  return { scheduledSends, dailyCycle: lastRunStatus ?? "skipped" };
}
