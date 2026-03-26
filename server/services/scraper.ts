/**
 * Web Scraper Service
 * Scrapes content from configured sources for change detection and content generation
 */

import { getDb } from "../db";
import {
  scrapingSources,
  contentPages,
  scrapingJobs,
} from "../../drizzle/schema";
import { eq } from "drizzle-orm";

export interface ScrapedPage {
  url: string;
  title: string;
  content: string;
  htmlContent?: string;
  pageType: "homepage" | "solution" | "edition" | "case_study" | "extension" | "update_log" | "contact" | "legal" | "other";
}

export interface ScrapeResult {
  sourceId: number;
  pages: ScrapedPage[];
  errors: string[];
}

/**
 * Scrape a single source and return all discovered pages
 */
export async function scrapeSource(source: { id: number; baseUrl: string; name: string }): Promise<ScrapeResult> {
  const db = await getDb();
  if (!db) return { sourceId: source.id, pages: [], errors: ["Database not available"] };

  const errors: string[] = [];
  const pages: ScrapedPage[] = [];

  // Create scraping job record
  const [jobResult] = await db.insert(scrapingJobs).values({
    sourceId: source.id,
    status: "running",
    startedAt: new Date(),
  });
  const jobId = (jobResult as any).insertId || 0;

  try {
    // Use fetch to get the page content
    const response = await fetch(source.baseUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; JioCommerceBot/1.0)",
        "Accept": "text/html,application/xhtml+xml",
      },
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const html = await response.text();

    // Basic content extraction (without cheerio for now)
    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    const title = titleMatch ? titleMatch[1].trim() : source.name;

    // Strip HTML tags for plain text content
    const textContent = html
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .substring(0, 50000);

    const page: ScrapedPage = {
      url: source.baseUrl,
      title,
      content: textContent,
      htmlContent: html.substring(0, 100000),
      pageType: "homepage",
    };

    pages.push(page);

    // Store/update in content pages
    const existing = await db
      .select()
      .from(contentPages)
      .where(eq(contentPages.sourceUrl, source.baseUrl))
      .limit(1);

    if (existing.length > 0) {
      await db
        .update(contentPages)
        .set({
          content: textContent,
          htmlContent: html.substring(0, 100000),
          lastScrapedAt: new Date(),
        })
        .where(eq(contentPages.id, existing[0].id));
    } else {
      await db.insert(contentPages).values({
        slug: source.baseUrl.replace(/[^a-z0-9]/gi, "-").toLowerCase().substring(0, 200),
        title,
        content: textContent,
        htmlContent: html.substring(0, 100000),
        pageType: "homepage",
        sourceUrl: source.baseUrl,
        lastScrapedAt: new Date(),
      });
    }

    // Update scraping source last scraped time
    await db
      .update(scrapingSources)
      .set({ lastScrapedAt: new Date() })
      .where(eq(scrapingSources.id, source.id));

    // Mark job as completed
    await db
      .update(scrapingJobs)
      .set({
        status: "completed",
        itemsScraped: pages.length,
        completedAt: new Date(),
      })
      .where(eq(scrapingJobs.id, jobId));

  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    errors.push(errorMsg);

    await db
      .update(scrapingJobs)
      .set({
        status: "failed",
        errorMessage: errorMsg,
        completedAt: new Date(),
      })
      .where(eq(scrapingJobs.id, jobId));
  }

  return { sourceId: source.id, pages, errors };
}
