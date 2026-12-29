/**
 * Content Router - Serves dynamic content from the database
 * 
 * Public endpoints for:
 * - Homepage sections
 * - Blog posts (listing + detail)
 * - Dynamic landing pages
 * - Navigation items
 * - Blog generation triggers (admin only)
 */

import { z } from "zod";
import { eq, desc, and, sql, asc } from "drizzle-orm";
import { adminProcedure, publicProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { generateImage } from "../_core/imageGeneration";
import { storagePut } from "../storage";
import {
  homepageContent,
  blogPosts,
  dynamicPages,
  navItems,
  contentTopics,
} from "../../drizzle/schema";
import { runBlogGenerationPipeline, refreshExistingBlogs } from "../services/blogEngine";
import {
  refreshHomepageContent,
  generateLandingPagesFromScrapedContent,
  refreshLandingPages,
  syncNavigation,
} from "../services/dynamicContent";

export const contentRouter = router({
  // ─── Homepage ────────────────────────────────────────────────
  getHomepageSections: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];

    const sections = await db
      .select()
      .from(homepageContent)
      .where(eq(homepageContent.isActive, true))
      .orderBy(asc(homepageContent.position));

    return sections;
  }),

  // ─── Blog Posts ──────────────────────────────────────────────
  getBlogPosts: publicProcedure
    .input(
      z.object({
        page: z.number().default(1),
        limit: z.number().default(12),
        category: z.string().optional(),
        search: z.string().optional(),
      })
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return { posts: [], total: 0, page: input.page, totalPages: 0 };

      const offset = (input.page - 1) * input.limit;
      const conditions = [eq(blogPosts.status, "published")];

      if (input.category) {
        conditions.push(eq(blogPosts.category, input.category));
      }

      if (input.search) {
        conditions.push(
          sql`(${blogPosts.title} ILIKE ${`%${input.search}%`} OR ${blogPosts.excerpt} ILIKE ${`%${input.search}%`})`
        );
      }

      const whereClause = conditions.length > 1 ? and(...conditions) : conditions[0];

      const [posts, countResult] = await Promise.all([
        db
          .select({
            id: blogPosts.id,
            slug: blogPosts.slug,
            title: blogPosts.title,
            excerpt: blogPosts.excerpt,
            featuredImageUrl: blogPosts.featuredImageUrl,
            category: blogPosts.category,
            tags: blogPosts.tags,
            author: blogPosts.author,
            readTimeMinutes: blogPosts.readTimeMinutes,
            publishedAt: blogPosts.publishedAt,
            seoScore: blogPosts.seoScore,
          })
          .from(blogPosts)
          .where(whereClause)
          .orderBy(desc(blogPosts.publishedAt))
          .limit(input.limit)
          .offset(offset),
        db
          .select({ count: sql<number>`COUNT(*)` })
          .from(blogPosts)
          .where(whereClause),
      ]);

      const total = Number(countResult[0]?.count || 0);

      return {
        posts,
        total,
        page: input.page,
        totalPages: Math.ceil(total / input.limit),
      };
    }),

  getBlogPost: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return null;

      // Public fields only: generation prompts, source topics/URLs and
      // targeting notes stay internal (VAPT JCP-117).
      const posts = await db
        .select({
          id: blogPosts.id,
          slug: blogPosts.slug,
          title: blogPosts.title,
          excerpt: blogPosts.excerpt,
          content: blogPosts.content,
          htmlContent: blogPosts.htmlContent,
          featuredImageUrl: blogPosts.featuredImageUrl,
          category: blogPosts.category,
          tags: blogPosts.tags,
          author: blogPosts.author,
          metaTitle: blogPosts.metaTitle,
          metaDescription: blogPosts.metaDescription,
          keywords: blogPosts.keywords,
          faqSchema: blogPosts.faqSchema,
          answerSnippets: blogPosts.answerSnippets,
          structuredData: blogPosts.structuredData,
          sectionImages: blogPosts.sectionImages,
          readTimeMinutes: blogPosts.readTimeMinutes,
          wordCount: blogPosts.wordCount,
          publishedAt: blogPosts.publishedAt,
          updatedAt: blogPosts.updatedAt,
        })
        .from(blogPosts)
        .where(
          and(eq(blogPosts.slug, input.slug), eq(blogPosts.status, "published"))
        )
        .limit(1);

      if (posts.length === 0) return null;

      // Get related posts
      const post = posts[0];
      const related = await db
        .select({
          id: blogPosts.id,
          slug: blogPosts.slug,
          title: blogPosts.title,
          excerpt: blogPosts.excerpt,
          featuredImageUrl: blogPosts.featuredImageUrl,
          category: blogPosts.category,
          readTimeMinutes: blogPosts.readTimeMinutes,
          publishedAt: blogPosts.publishedAt,
        })
        .from(blogPosts)
        .where(
          and(
            eq(blogPosts.status, "published"),
            eq(blogPosts.category, post.category || ""),
            sql`${blogPosts.id} != ${post.id}`
          )
        )
        .orderBy(desc(blogPosts.publishedAt))
        .limit(3);

      return { ...post, relatedPosts: related };
    }),

  getBlogCategories: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];

    const categories = await db
      .select({
        category: blogPosts.category,
        count: sql<number>`COUNT(*)`,
      })
      .from(blogPosts)
      .where(eq(blogPosts.status, "published"))
      .groupBy(blogPosts.category);

    return categories.filter((c) => c.category);
  }),

  // ─── Dynamic Pages ──────────────────────────────────────────
  getDynamicPage: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return null;

      const pages = await db
        .select()
        .from(dynamicPages)
        .where(
          and(
            eq(dynamicPages.slug, input.slug),
            eq(dynamicPages.status, "published")
          )
        )
        .limit(1);

      if (!pages[0]) return null;
      // The research source URL and refresh bookkeeping stay internal (VAPT JCP-117).
      const { sourceUrl: _sourceUrl, isAutoGenerated: _auto, lastRefreshedAt: _refreshed, ...page } = pages[0];
      return page;
    }),

  getDynamicPagesByCategory: publicProcedure
    .input(
      z.object({
        category: z.enum(["platform", "solutions", "resources", "editions", "company"]),
      })
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];

      return db
        .select({
          id: dynamicPages.id,
          slug: dynamicPages.slug,
          title: dynamicPages.title,
          heroTitle: dynamicPages.heroTitle,
          heroSubtitle: dynamicPages.heroSubtitle,
          metaDescription: dynamicPages.metaDescription,
        })
        .from(dynamicPages)
        .where(
          and(
            eq(dynamicPages.navCategory, input.category),
            eq(dynamicPages.status, "published")
          )
        )
        .orderBy(asc(dynamicPages.title));
    }),

  // ─── Navigation ─────────────────────────────────────────────
  getNavigation: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];

    return db
      .select()
      .from(navItems)
      .where(eq(navItems.isVisible, true))
      .orderBy(asc(navItems.category), asc(navItems.position));
  }),

  // ─── Admin: Trigger Generation ──────────────────────────────
  triggerBlogGeneration: adminProcedure
    .input(
      z.object({
        count: z.number().default(2),
        autoPublish: z.boolean().default(true),
      })
    )
    .mutation(async ({ input }) => {
      const result = await runBlogGenerationPipeline({
        count: input.count,
        autoPublish: input.autoPublish,
      });
      return result;
    }),

  triggerContentRefresh: adminProcedure.mutation(async () => {
    const [homepage, landingPages, pageRefresh, nav] = await Promise.all([
      refreshHomepageContent(),
      generateLandingPagesFromScrapedContent(),
      refreshLandingPages(),
      syncNavigation(),
    ]);

    return {
      homepage,
      landingPages,
      pageRefresh,
      navigation: nav,
    };
  }),

  triggerBlogRefresh: adminProcedure.mutation(async () => {
    return refreshExistingBlogs();
  }),

  // ─── Blog Section Images ────────────────────────────────────
  generateSectionImages: adminProcedure
    .input(z.object({ slug: z.string() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) return null;

      const posts = await db
        .select()
        .from(blogPosts)
        .where(and(eq(blogPosts.slug, input.slug), eq(blogPosts.status, "published")))
        .limit(1);

      if (posts.length === 0) return null;
      const post = posts[0];

      // If section images already exist, return them
      if (post.sectionImages && Object.keys(post.sectionImages as Record<string, string>).length > 0) {
        return post.sectionImages as Record<string, string>;
      }

      // Extract H2 headings from the HTML content
      const h2Regex = /<h2[^>]*>([^<]+)<\/h2>/gi;
      const headings: string[] = [];
      let match;
      const html = post.htmlContent || post.content || "";
      while ((match = h2Regex.exec(html)) !== null) {
        headings.push(match[1].trim());
      }

      // Generate images for up to 4 H2 sections
      const sectionsToImage = headings.slice(0, 4);
      const sectionImages: Record<string, string> = {};

      await Promise.all(
        sectionsToImage.map(async (heading) => {
          try {
            const prompt = `Realistic high-quality photograph for a blog section about "${heading}". Context: article titled "${post.title}". Shot in a real-world setting — modern retail store, warehouse, office, or technology workspace as appropriate. Natural lighting, shallow depth of field, professional editorial photography style. Absolutely no text, no words, no labels, no watermarks, no overlays in the image. No illustrations, no neon colors, no abstract graphics.`;
            const { url: genUrl } = await generateImage({ prompt });
            if (!genUrl) return;
            // Upload to S3 for persistent storage
            const resp = await fetch(genUrl);
            const buf = Buffer.from(await resp.arrayBuffer());
            const key = `blog-sections/${post.slug}/${heading.replace(/[^a-z0-9]/gi, "-").toLowerCase()}.png`;
            const { url: s3Url } = await storagePut(key, buf, "image/png");
            sectionImages[heading] = s3Url;
          } catch {
            // Skip failed images silently
          }
        })
      );

      // Persist to DB
      if (Object.keys(sectionImages).length > 0) {
        await db
          .update(blogPosts)
          .set({ sectionImages })
          .where(eq(blogPosts.id, post.id));
      }

      return sectionImages;
    }),

  // ─── Content Topics ─────────────────────────────────────────
  // Internal research queue: admins only (VAPT JCP-117).
  getContentTopics: adminProcedure
    .input(
      z.object({
        unused: z.boolean().default(true),
        limit: z.number().int().min(1).max(100).default(20),
      })
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];

      const conditions = [];
      if (input.unused) {
        conditions.push(eq(contentTopics.isUsed, false));
      }

      return db
        .select()
        .from(contentTopics)
        .where(conditions.length > 0 ? and(...conditions) : undefined)
        .orderBy(desc(contentTopics.relevanceScore))
        .limit(input.limit);
    }),
});
