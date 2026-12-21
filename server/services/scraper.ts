/**
 * Multi-Source Web Scraper Service
 *
 * Scrapes blog/news/resource content from:
 *  - jiocommerce.io (blog, editions, updates)
 *  - platform sources (blog, resources)
 *  - shopify.com/blog
 *  - bigcommerce.com/blog
 *  - any custom source in the DB
 *
 * Extracts article titles, excerpts, and full text for topic mining.
 */

import { getDb } from "../db";
import { scrapingSources, contentPages, scrapingJobs } from "../../drizzle/schema";
import { eq, desc } from "drizzle-orm";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ScrapedPage {
  url: string;
  title: string;
  content: string;
  htmlContent?: string;
  pageType: "homepage" | "solution" | "edition" | "case_study" | "extension" | "update_log" | "contact" | "legal" | "other";
}

export interface ScrapeResult {
  sourceId: number;
  sourceName: string;
  pages: ScrapedPage[];
  errors: string[];
  pagesScraped: number;
}

export interface MultiScrapeResult {
  totalPages: number;
  totalErrors: number;
  sources: ScrapeResult[];
  summary: string;
}

// ─── Hardcoded competitor blog URLs ──────────────────────────────────────────

const COMPETITOR_BLOG_URLS: Record<string, string[]> = {
  "jiocommerce.io": [
    "https://www.jiocommerce.io",
    "https://www.jiocommerce.io/blog",
    "https://www.jiocommerce.io/resources",
    "https://www.jiocommerce.io/editions",
  ],
  "fynd.com": [
    "https://platform.fynd.com",
    "https://blog.fynd.com",
    "https://fynd.com/blog",
  ],
  "shopify.com": [
    "https://www.shopify.com/blog",
    "https://www.shopify.com/retail",
  ],
  "bigcommerce.com": [
    "https://www.bigcommerce.com/blog",
    "https://www.bigcommerce.com/articles",
  ],
  "unicommerce.com": [
    "https://unicommerce.com/blog",
  ],
  "increff.com": [
    "https://www.increff.com/blog",
  ],
};

// ─── HTTP fetch helper ────────────────────────────────────────────────────────

async function fetchPage(url: string): Promise<{ html: string; ok: boolean; error?: string }> {
  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Accept-Encoding": "gzip, deflate, br",
        "Cache-Control": "no-cache",
      },
      signal: AbortSignal.timeout(20000),
    });

    if (!response.ok) {
      return { html: "", ok: false, error: `HTTP ${response.status}: ${response.statusText}` };
    }

    const html = await response.text();
    return { html, ok: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return { html: "", ok: false, error: msg };
  }
}

// ─── HTML content extractor ───────────────────────────────────────────────────

function extractTextContent(html: string): { title: string; text: string; links: string[] } {
  // Extract title
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim().replace(/\s+/g, " ") : "";

  // Extract article/blog links
  const linkRegex = /href=["']([^"']+)["'][^>]*>/gi;
  const links: string[] = [];
  let m: RegExpExecArray | null;
  while ((m = linkRegex.exec(html)) !== null) {
    const href = m[1];
    if (
      href &&
      !href.startsWith("#") &&
      !href.startsWith("javascript:") &&
      !href.startsWith("mailto:") &&
      (href.includes("/blog") || href.includes("/article") || href.includes("/resource") || href.includes("/news") || href.includes("/post"))
    ) {
      links.push(href);
    }
  }

  // Extract meaningful text — remove scripts, styles, nav, footer
  let text = html
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<nav[^>]*>[\s\S]*?<\/nav>/gi, "")
    .replace(/<footer[^>]*>[\s\S]*?<\/footer>/gi, "")
    .replace(/<header[^>]*>[\s\S]*?<\/header>/gi, "")
    .replace(/<aside[^>]*>[\s\S]*?<\/aside>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

  // Keep only the first 60k chars to avoid DB overload
  text = text.substring(0, 60000);

  const uniqueLinks: string[] = [];
  const seen = new Set<string>();
  for (const l of links) {
    if (!seen.has(l)) { seen.add(l); uniqueLinks.push(l); }
  }
  return { title, text, links: uniqueLinks.slice(0, 20) };
}

// ─── Resolve relative URLs ────────────────────────────────────────────────────

function resolveUrl(base: string, href: string): string {
  try {
    return new URL(href, base).href;
  } catch {
    return href;
  }
}

// ─── Scrape a single URL ──────────────────────────────────────────────────────

type ValidPageType = "homepage" | "solution" | "edition" | "case_study" | "extension" | "update_log" | "contact" | "legal" | "other";
async function scrapeSingleUrl(url: string, pageType: ValidPageType = "other"): Promise<ScrapedPage | null> {
  const { html, ok, error } = await fetchPage(url);
  if (!ok || !html) {
    console.warn(`[Scraper] Failed to fetch ${url}: ${error}`);
    return null;
  }

  const { title, text } = extractTextContent(html);
  return {
    url,
    title: title || url,
    content: text,
    htmlContent: html.substring(0, 100000),
    pageType,
  };
}

// ─── Scrape a source with multiple pages ─────────────────────────────────────

export async function scrapeSource(source: { id: number; baseUrl: string; name: string }): Promise<ScrapeResult> {
  const db = await getDb();
  if (!db) return { sourceId: source.id, sourceName: source.name, pages: [], errors: ["Database not available"], pagesScraped: 0 };

  const errors: string[] = [];
  const pages: ScrapedPage[] = [];

  // Create scraping job record
  const [jobResult] = await db.insert(scrapingJobs).values({
    sourceId: source.id,
    status: "running",
    startedAt: new Date(),
  }).returning({ id: scrapingJobs.id });
  const jobId = jobResult?.id || 0;

  try {
    // Determine which URLs to scrape for this source
    const domain = Object.keys(COMPETITOR_BLOG_URLS).find(d => source.baseUrl.includes(d));
    const urlsToScrape: string[] = domain
      ? COMPETITOR_BLOG_URLS[domain]
      : [source.baseUrl];

    for (const url of urlsToScrape) {
      const page = await scrapeSingleUrl(url, "other");
      if (!page) {
        errors.push(`Failed to scrape: ${url}`);
        continue;
      }

      pages.push(page);

      // Upsert into contentPages
      const existing = await db
        .select()
        .from(contentPages)
        .where(eq(contentPages.sourceUrl, url))
        .limit(1);

      if (existing.length > 0) {
        await db
          .update(contentPages)
          .set({
            title: page.title,
            content: page.content,
            htmlContent: page.htmlContent,
            lastScrapedAt: new Date(),
          })
          .where(eq(contentPages.id, existing[0].id));
      } else {
        const slug = url.replace(/https?:\/\//i, "").replace(/[^a-z0-9]/gi, "-").toLowerCase().substring(0, 200);
        await db.insert(contentPages).values({
          slug,
          title: page.title,
          content: page.content,
          htmlContent: page.htmlContent,
          pageType: page.pageType,
          sourceUrl: url,
          lastScrapedAt: new Date(),
        });
      }

      // Small delay between requests to be polite
      await new Promise(r => setTimeout(r, 800));
    }

    // Update source last scraped time
    await db
      .update(scrapingSources)
      .set({ lastScrapedAt: new Date() })
      .where(eq(scrapingSources.id, source.id));

    // Mark job completed
    await db
      .update(scrapingJobs)
      .set({ status: "completed", itemsScraped: pages.length, completedAt: new Date() })
      .where(eq(scrapingJobs.id, jobId));

    console.log(`[Scraper] ✓ ${source.name}: ${pages.length} pages scraped`);
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    errors.push(errorMsg);
    await db
      .update(scrapingJobs)
      .set({ status: "failed", errorMessage: errorMsg, completedAt: new Date() })
      .where(eq(scrapingJobs.id, jobId));
  }

  return { sourceId: source.id, sourceName: source.name, pages, errors, pagesScraped: pages.length };
}

// ─── Scrape ALL active sources ────────────────────────────────────────────────

export async function scrapeAllSources(): Promise<MultiScrapeResult> {
  const db = await getDb();
  if (!db) {
    return { totalPages: 0, totalErrors: 1, sources: [], summary: "Database not available" };
  }

  // Get all active scraping sources
  const sources = await db
    .select()
    .from(scrapingSources)
    .where(eq(scrapingSources.isActive, true))
    .orderBy(desc(scrapingSources.updatedAt));

  if (sources.length === 0) {
    return { totalPages: 0, totalErrors: 0, sources: [], summary: "No active scraping sources found. Run 'Seed Defaults' first." };
  }

  console.log(`[Scraper] Starting scrape of ${sources.length} sources...`);

  const results: ScrapeResult[] = [];
  let totalPages = 0;
  let totalErrors = 0;

  for (const source of sources) {
    console.log(`[Scraper] Scraping: ${source.name} (${source.baseUrl})`);
    const result = await scrapeSource({ id: source.id, baseUrl: source.baseUrl, name: source.name });
    results.push(result);
    totalPages += result.pagesScraped;
    totalErrors += result.errors.length;
  }

  const summary = `Scraped ${sources.length} sources: ${totalPages} pages collected, ${totalErrors} errors`;
  console.log(`[Scraper] ${summary}`);

  return { totalPages, totalErrors, sources: results, summary };
}
