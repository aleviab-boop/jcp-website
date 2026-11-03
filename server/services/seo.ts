import type { Express, Request, Response } from "express";
import { and, eq } from "drizzle-orm";
import { blogPosts, dynamicPages } from "../../drizzle/schema";
import { getDb } from "../db";
import { restoredEditionPaths } from "./editionsArchive";
import { cleanPath, DEFAULT_IMAGE, fallbackSEO, getStaticSEO, publicPageSEO, publishedPageSEO, routeAliases, SITE_NAME, SITE_URL, structuredData, type PageSEO } from "../../shared/seo";
import { shouldRenderPage } from "../../shared/ssrRoutes";

export interface PageResolution { seo: PageSEO; status: number }
export interface PublishedMetadata {
  title: string; metaTitle?: string | null; metaDescription?: string | null; excerpt?: string | null;
  heroSubtitle?: string | null; featuredImageUrl?: string | null; publishedAt?: Date | null; updatedAt?: Date | null;
}
type ContentLookup = (kind: "blog" | "landing", slug: string) => Promise<PublishedMetadata | null | "unavailable">;

export const readPublishedMetadata: ContentLookup = async (kind, slug) => {
  const db = await getDb();
  if (!db) return "unavailable";
  try {
    if (kind === "blog") {
      const rows = await db.select({ title: blogPosts.title, metaTitle: blogPosts.metaTitle, metaDescription: blogPosts.metaDescription, excerpt: blogPosts.excerpt, featuredImageUrl: blogPosts.featuredImageUrl, publishedAt: blogPosts.publishedAt, updatedAt: blogPosts.updatedAt }).from(blogPosts).where(and(eq(blogPosts.slug, slug), eq(blogPosts.status, "published"))).limit(1);
      return rows[0] ?? null;
    }
    const rows = await db.select({ title: dynamicPages.title, metaTitle: dynamicPages.metaTitle, metaDescription: dynamicPages.metaDescription, heroSubtitle: dynamicPages.heroSubtitle, publishedAt: dynamicPages.publishedAt, updatedAt: dynamicPages.updatedAt }).from(dynamicPages).where(and(eq(dynamicPages.slug, slug), eq(dynamicPages.status, "published"))).limit(1);
    return rows[0] ?? null;
  } catch {
    console.warn("[SEO] Published content metadata is temporarily unavailable");
    return "unavailable";
  }
};

function isoDate(value?: Date | null): string | undefined { return value && Number.isFinite(value.getTime()) ? value.toISOString() : undefined; }

export async function resolvePageSEO(path: string, lookup: ContentLookup = readPublishedMetadata): Promise<PageResolution> {
  const normalized = cleanPath(path);
  const staticSEO = getStaticSEO(normalized);
  if (staticSEO) return { seo: staticSEO, status: normalized === "/404" ? 404 : 200 };
  const match = /^\/(blog|landing)\/([^/]+)$/.exec(normalized);
  if (!match) return { seo: fallbackSEO(normalized), status: 404 };
  let slug: string;
  try { slug = decodeURIComponent(match[2]); } catch { return { seo: fallbackSEO(normalized), status: 404 }; }
  const content = await lookup(match[1] as "blog" | "landing", slug);
  if (content === "unavailable") return { seo: fallbackSEO(normalized, true), status: 503 };
  if (!content) return { seo: fallbackSEO(normalized), status: 404 };
  return { status: 200, seo: publishedPageSEO(match[1] as "blog" | "landing", slug, content) };
}

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!);
}

export function injectSEO(html: string, seo: PageSEO): string {
  const image = seo.image || DEFAULT_IMAGE;
  const meta = (name: string, content: string, property = false) => `<meta ${property ? "property" : "name"}="${name}" content="${escapeHtml(content)}" />`;
  const graph = JSON.stringify(structuredData(seo)).replace(/</g, "\\u003c");
  const tags = [
    `<title>${escapeHtml(seo.title)}</title>`, meta("description", seo.description),
    meta("robots", seo.noindex ? "noindex, follow" : "index, follow, max-image-preview:large"),
    `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`,
    meta("og:title", seo.title, true), meta("og:description", seo.description, true), meta("og:type", seo.type || "website", true),
    meta("og:url", seo.canonical, true), meta("og:image", image, true), meta("og:site_name", SITE_NAME, true),
    meta("twitter:card", "summary_large_image"), meta("twitter:title", seo.title), meta("twitter:description", seo.description), meta("twitter:image", image),
    ...(seo.keywords ? [meta("keywords", seo.keywords)] : []),
    ...(seo.type === "article" && seo.publishedAt ? [meta("article:published_time", seo.publishedAt, true)] : []),
    ...(seo.type === "article" && seo.updatedAt ? [meta("article:modified_time", seo.updatedAt, true)] : []),
    ...(seo.noindex ? [] : [`<script id="route-seo-structured-data" type="application/ld+json">${graph}</script>`]),
  ].join("\n    ");
  return html.replace(/<head\b[^>]*>([\s\S]*?)<\/head>/i, (head, content: string) => {
    const cleaned = content
      .replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, "")
      .replace(/<meta\b[^>]*>/gi, tag => /\b(?:name|property)\s*=\s*["'](?:description|keywords|robots|og:[^"']+|twitter:[^"']+|article:[^"']+)["']/i.test(tag) ? "" : tag)
      .replace(/<link\b[^>]*\brel\s*=\s*["']canonical["'][^>]*>/gi, "")
      .replace(/<script\b[^>]*\bid=["']route-seo-structured-data["'][^>]*>[\s\S]*?<\/script>/gi, "");
    return `<head>${cleaned}\n    ${tags}\n  </head>`;
  });
}

export interface SitemapEntry { path: string; updatedAt?: Date | null }
export async function publishedSitemapEntries(): Promise<SitemapEntry[]> {
  const db = await getDb();
  if (!db) return [];
  const [blogs, pages] = await Promise.all([
    db.select({ slug: blogPosts.slug, updatedAt: blogPosts.updatedAt }).from(blogPosts).where(eq(blogPosts.status, "published")),
    db.select({ slug: dynamicPages.slug, updatedAt: dynamicPages.updatedAt }).from(dynamicPages).where(eq(dynamicPages.status, "published")),
  ]);
  return [...blogs.map(row => ({ path: `/blog/${encodeURIComponent(row.slug)}`, updatedAt: row.updatedAt })), ...pages.map(row => ({ path: `/landing/${encodeURIComponent(row.slug)}`, updatedAt: row.updatedAt }))];
}

export function buildSitemap(dynamicEntries: SitemapEntry[] = []): string {
  const entries = new Map<string, SitemapEntry>();
  for (const path of [...Object.keys(publicPageSEO), ...restoredEditionPaths]) {
    if (!getStaticSEO(path)?.noindex) entries.set(path, { path });
  }
  for (const entry of dynamicEntries) if (/^\/(blog|landing)\/[^/?#]+$/.test(entry.path)) entries.set(entry.path, entry);
  const rows = Array.from(entries.values()).map(entry => {
    const modified = isoDate(entry.updatedAt);
    return `  <url><loc>${escapeHtml(SITE_URL + entry.path)}</loc>${modified ? `<lastmod>${modified}</lastmod>` : ""}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join("\n")}\n</urlset>\n`;
}

export const ROBOTS_TXT = `User-agent: *\nAllow: /\n\n# Keep resources needed to render public pages accessible.\n# Private and utility pages send noindex; robots.txt is not access control.\nDisallow: /api/oauth/\nDisallow: /api/upload/\nDisallow: /api/newsletter/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;

export function registerSeoRoutes(app: Express, loadSitemap: () => Promise<SitemapEntry[]> = publishedSitemapEntries) {
  app.use((req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") return next();
    const normalized = cleanPath(req.path);
    const alias = Object.prototype.hasOwnProperty.call(routeAliases, normalized) ? routeAliases[normalized] : undefined;
    const known = getStaticSEO(normalized) || restoredEditionPaths.includes(normalized);
    if (alias || (known && normalized !== req.path)) {
      const query = req.originalUrl.includes("?") ? req.originalUrl.slice(req.originalUrl.indexOf("?")) : "";
      return res.redirect(301, (alias || normalized) + query);
    }
    if (req.path.startsWith("/api/") || req.path === "/admin" || req.path.startsWith("/admin/")) res.setHeader("X-Robots-Tag", "noindex, nofollow");
    next();
  });
  app.get("/robots.txt", (_req, res) => res.type("text/plain").send(ROBOTS_TXT));
  app.get("/sitemap.xml", async (_req, res) => {
    try { res.type("application/xml").set("Cache-Control", "public, max-age=300").send(buildSitemap(await loadSitemap())); }
    catch { res.status(503).set("Retry-After", "300").type("text/plain").send("Sitemap temporarily unavailable"); }
  });
}

export type PageRenderer = (url: string) => Promise<string>;

export async function sendSeoHtml(req: Request, res: Response, template: string, renderPage?: PageRenderer) {
  const { seo, status } = await resolvePageSEO(req.path);
  if (seo.noindex) res.setHeader("X-Robots-Tag", "noindex, follow");
  if (status === 503) res.setHeader("Retry-After", "300");
  let html = template;
  if (status === 200 && renderPage && shouldRenderPage(req.path)) {
    try {
      const markup = await renderPage(req.originalUrl);
      if (!markup.trim() || !/<div\s+id=["']root["']\s*>\s*<\/div>/.test(html)) {
        throw new Error("Missing rendered page or application root");
      }
      // Render the same visible React tree for every visitor, then hydrate it.
      html = html.replace(/<div\s+id=["']root["']\s*>\s*<\/div>/, () => `<div id="root" data-ssr="true">${markup}</div>`);
    } catch (error) {
      console.error("[SSR] Public page rendering failed", req.path, error);
      res.status(503).set("Retry-After", "60").set("X-Robots-Tag", "noindex, follow")
        .type("html").send(injectSEO(template, { ...seo, noindex: true }));
      return;
    }
  }
  res.status(status).type("html").send(injectSEO(html, seo));
}
