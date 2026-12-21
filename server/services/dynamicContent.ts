/**
 * Dynamic Content Rendering Service
 * 
 * Manages the pipeline that converts scraped content into
 * dynamic homepage sections, landing pages, and navigation items.
 * All content is served from the database, making the site self-updating.
 */

import { eq, desc, and, sql, asc, inArray } from "drizzle-orm";
import { getDb } from "../db";
import {
  contentPages,
  homepageContent,
  dynamicPages,
  navItems,
  blogPosts,
  InsertHomepageContent,
  InsertDynamicPage,
  InsertNavItem,
} from "../../drizzle/schema";
import { invokeLLM } from "../_core/llm";

// ─── Homepage Content Refresh ────────────────────────────────────────

/**
 * Refresh homepage sections from scraped content
 */
export async function refreshHomepageContent(): Promise<{
  sectionsUpdated: number;
  errors: string[];
}> {
  const db = await getDb();
  if (!db) return { sectionsUpdated: 0, errors: ["Database unavailable"] };

  const errors: string[] = [];
  let sectionsUpdated = 0;

  // Get latest scraped content from jiocommerce.io homepage
  const homepageData = await db
    .select()
    .from(contentPages)
    .where(eq(contentPages.pageType, "homepage"))
    .orderBy(desc(contentPages.lastScrapedAt))
    .limit(1);

  // Get latest blog posts for blog carousel
  const latestBlogs = await db
    .select({
      id: blogPosts.id,
      title: blogPosts.title,
      slug: blogPosts.slug,
      excerpt: blogPosts.excerpt,
      category: blogPosts.category,
      featuredImageUrl: blogPosts.featuredImageUrl,
      publishedAt: blogPosts.publishedAt,
      readTimeMinutes: blogPosts.readTimeMinutes,
      author: blogPosts.author,
    })
    .from(blogPosts)
    .where(eq(blogPosts.status, "published"))
    .orderBy(desc(blogPosts.publishedAt))
    .limit(6);

  // Get all scraped solution/platform pages for product tabs
  const solutionPages = await db
    .select()
    .from(contentPages)
    .where(eq(contentPages.pageType, "solution"))
    .orderBy(desc(contentPages.lastScrapedAt))
    .limit(20);

  // Use LLM to extract and structure homepage sections from scraped content
  const scrapedContent = homepageData[0]?.content || "";
  const solutionSummaries = solutionPages
    .map((p) => `${p.title}: ${(p.description || "").substring(0, 200)}`)
    .join("\n");

  if (scrapedContent || solutionPages.length > 0) {
    try {
      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are a content manager for JioCommerce. Extract and structure homepage content from the scraped data. Create compelling, conversion-focused copy for each section.`,
          },
          {
            role: "user",
            content: `Based on this scraped content from jiocommerce.io and solution pages, generate structured homepage sections:

Homepage content: ${scrapedContent.substring(0, 5000)}

Solution pages:
${solutionSummaries.substring(0, 3000)}

Return JSON with these sections:
{
  "hero": {
    "title": "Main headline",
    "highlight": "Highlighted word/phrase in the title",
    "subtitle": "Supporting description",
    "badge": "Announcement badge text",
    "stats": [{"value": "100+", "label": "Brands Powered"}, ...]
  },
  "productTabs": [
    {"name": "Tab Name", "title": "Section Title", "description": "Description", "features": ["feature1", "feature2"], "link": "/platform/..."}
  ],
  "services": [
    {"name": "Service Name", "description": "Brief description", "icon": "icon-name", "link": "/solutions/..."}
  ],
  "extensions": {
    "title": "Extensions section title",
    "subtitle": "Subtitle",
    "count": "150+",
    "categories": ["Category1", "Category2"]
  },
  "cta": {
    "title": "CTA headline",
    "subtitle": "CTA description",
    "primaryButton": "Button text",
    "secondaryButton": "Secondary button text"
  }
}`,
          },
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "homepage_sections",
            strict: true,
            schema: {
              type: "object",
              properties: {
                hero: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    highlight: { type: "string" },
                    subtitle: { type: "string" },
                    badge: { type: "string" },
                    stats: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          value: { type: "string" },
                          label: { type: "string" },
                        },
                        required: ["value", "label"],
                        additionalProperties: false,
                      },
                    },
                  },
                  required: ["title", "highlight", "subtitle", "badge", "stats"],
                  additionalProperties: false,
                },
                productTabs: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      name: { type: "string" },
                      title: { type: "string" },
                      description: { type: "string" },
                      features: { type: "array", items: { type: "string" } },
                      link: { type: "string" },
                    },
                    required: ["name", "title", "description", "features", "link"],
                    additionalProperties: false,
                  },
                },
                services: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      name: { type: "string" },
                      description: { type: "string" },
                      icon: { type: "string" },
                      link: { type: "string" },
                    },
                    required: ["name", "description", "icon", "link"],
                    additionalProperties: false,
                  },
                },
                extensions: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    subtitle: { type: "string" },
                    count: { type: "string" },
                    categories: { type: "array", items: { type: "string" } },
                  },
                  required: ["title", "subtitle", "count", "categories"],
                  additionalProperties: false,
                },
                cta: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    subtitle: { type: "string" },
                    primaryButton: { type: "string" },
                    secondaryButton: { type: "string" },
                  },
                  required: ["title", "subtitle", "primaryButton", "secondaryButton"],
                  additionalProperties: false,
                },
              },
              required: ["hero", "productTabs", "services", "extensions", "cta"],
              additionalProperties: false,
            },
          },
        },
      });

      const sections = JSON.parse(response.choices?.[0]?.message?.content as string);

      // Upsert each section into homepage_content table
      const sectionEntries: { key: string; type: any; data: any; position: number }[] = [
        { key: "hero", type: "hero" as const, data: sections.hero, position: 0 },
        { key: "product_tabs", type: "product_tabs" as const, data: sections.productTabs, position: 1 },
        { key: "services", type: "services" as const, data: sections.services, position: 2 },
        { key: "extensions", type: "extensions" as const, data: sections.extensions, position: 3 },
        { key: "cta", type: "cta" as const, data: sections.cta, position: 5 },
      ];

      for (const entry of sectionEntries) {
        try {
          await db
            .insert(homepageContent)
            .values({
              sectionKey: entry.key,
              sectionType: entry.type,
              title: typeof entry.data === "object" && !Array.isArray(entry.data) ? entry.data.title : entry.key,
              contentJson: entry.data,
              isActive: true,
              position: entry.position,
              lastRefreshedAt: new Date(),
            })
            .onConflictDoUpdate({
              target: homepageContent.sectionKey,
              set: {
                contentJson: entry.data,
                lastRefreshedAt: new Date(),
              },
            });
          sectionsUpdated++;
        } catch (e: any) {
          errors.push(`Failed to upsert section ${entry.key}: ${e.message}`);
        }
      }

      // Update blog carousel section
      if (latestBlogs.length > 0) {
        await db
          .insert(homepageContent)
          .values({
            sectionKey: "blog_carousel",
            sectionType: "blog_carousel",
            title: "Latest Insights",
            subtitle: "Stay ahead with the latest in e-commerce and retail technology",
            contentJson: latestBlogs,
            isActive: true,
            position: 4,
            lastRefreshedAt: new Date(),
          })
          .onConflictDoUpdate({
              target: homepageContent.sectionKey,
            set: {
              contentJson: latestBlogs,
              lastRefreshedAt: new Date(),
            },
          });
        sectionsUpdated++;
      }
    } catch (e: any) {
      errors.push(`Homepage content generation failed: ${e.message}`);
    }
  }

  return { sectionsUpdated, errors };
}

// ─── Dynamic Landing Page Generation ─────────────────────────────────

/**
 * Analyze scraped content and auto-generate new landing pages
 */
export async function generateLandingPagesFromScrapedContent(): Promise<{
  pagesCreated: number;
  navItemsAdded: number;
  errors: string[];
}> {
  const db = await getDb();
  if (!db) return { pagesCreated: 0, navItemsAdded: 0, errors: ["Database unavailable"] };

  const errors: string[] = [];
  let pagesCreated = 0;
  let navItemsAdded = 0;

  // Get scraped pages that don't have a corresponding dynamic page yet
  const existingDynamicSlugs = (
    await db.select({ slug: dynamicPages.slug }).from(dynamicPages)
  ).map((p) => p.slug);

  const scrapedPages = await db
    .select()
    .from(contentPages)
    .where(
      and(
        sql`${contentPages.pageType} IN ('solution', 'other')`,
        sql`${contentPages.lastScrapedAt} IS NOT NULL`
      )
    )
    .orderBy(desc(contentPages.lastScrapedAt));

  // Filter pages that need dynamic page creation
  const newPages = scrapedPages.filter((p) => {
    const slug = p.slug.replace(/^\//, "").replace(/\/$/, "");
    return !existingDynamicSlugs.includes(slug);
  });

  for (const page of newPages.slice(0, 5)) {
    try {
      const slug = page.slug.replace(/^\//, "").replace(/\/$/, "");
      const content = page.content || page.description || "";

      // Use LLM to structure the page content
      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are a landing page architect for JioCommerce. Convert scraped page content into a structured landing page with hero section, feature sections, and CTA. Determine the correct navigation category.`,
          },
          {
            role: "user",
            content: `Convert this scraped page into a structured landing page:

Title: ${page.title}
URL: ${page.sourceUrl || slug}
Content: ${content.substring(0, 6000)}

Return JSON:
{
  "navCategory": "platform" or "solutions" or "resources" or "editions" or "company",
  "heroTitle": "Main headline",
  "heroHighlight": "Highlighted phrase",
  "heroSubtitle": "Supporting text",
  "heroBadge": "Badge text or empty string",
  "heroGradient": "blue" or "teal" or "purple" or "green",
  "heroStats": [{"value": "stat", "label": "label"}],
  "sections": [
    {
      "type": "features" or "benefits" or "how_it_works" or "use_cases" or "integrations" or "faq" or "cta",
      "title": "Section title",
      "subtitle": "Section subtitle",
      "items": [{"title": "Item title", "description": "Item description", "icon": "icon-name"}]
    }
  ],
  "metaTitle": "SEO title",
  "metaDescription": "SEO description",
  "keywords": ["keyword1", "keyword2"],
  "navLabel": "Short navigation label",
  "navDescription": "Brief description for nav dropdown"
}`,
          },
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "landing_page",
            strict: true,
            schema: {
              type: "object",
              properties: {
                navCategory: { type: "string" },
                heroTitle: { type: "string" },
                heroHighlight: { type: "string" },
                heroSubtitle: { type: "string" },
                heroBadge: { type: "string" },
                heroGradient: { type: "string" },
                heroStats: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      value: { type: "string" },
                      label: { type: "string" },
                    },
                    required: ["value", "label"],
                    additionalProperties: false,
                  },
                },
                sections: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      type: { type: "string" },
                      title: { type: "string" },
                      subtitle: { type: "string" },
                      items: {
                        type: "array",
                        items: {
                          type: "object",
                          properties: {
                            title: { type: "string" },
                            description: { type: "string" },
                            icon: { type: "string" },
                          },
                          required: ["title", "description", "icon"],
                          additionalProperties: false,
                        },
                      },
                    },
                    required: ["type", "title", "subtitle", "items"],
                    additionalProperties: false,
                  },
                },
                metaTitle: { type: "string" },
                metaDescription: { type: "string" },
                keywords: { type: "array", items: { type: "string" } },
                navLabel: { type: "string" },
                navDescription: { type: "string" },
              },
              required: [
                "navCategory", "heroTitle", "heroHighlight", "heroSubtitle",
                "heroBadge", "heroGradient", "heroStats", "sections",
                "metaTitle", "metaDescription", "keywords", "navLabel", "navDescription",
              ],
              additionalProperties: false,
            },
          },
        },
      });

      const pageData = JSON.parse(response.choices?.[0]?.message?.content as string);

      // Validate navCategory
      const validCategories = ["platform", "solutions", "resources", "editions", "company"] as const;
      const navCategory = validCategories.includes(pageData.navCategory as any)
        ? (pageData.navCategory as typeof validCategories[number])
        : "solutions" as const;

      // Insert dynamic page
      await db.insert(dynamicPages).values({
        slug,
        title: page.title,
        navCategory,
        heroTitle: pageData.heroTitle,
        heroHighlight: pageData.heroHighlight,
        heroSubtitle: pageData.heroSubtitle,
        heroBadge: pageData.heroBadge,
        heroGradient: pageData.heroGradient,
        heroStats: pageData.heroStats,
        sectionsJson: pageData.sections,
        metaTitle: pageData.metaTitle,
        metaDescription: pageData.metaDescription,
        keywords: pageData.keywords,
        sourceUrl: page.sourceUrl,
        isAutoGenerated: true,
        status: "published",
        publishedAt: new Date(),
        lastRefreshedAt: new Date(),
      });
      pagesCreated++;

      // Add navigation item
      await db.insert(navItems).values({
        label: pageData.navLabel,
        href: `/${slug}`,
        category: navCategory,
        description: pageData.navDescription,
        isAutoGenerated: true,
        isVisible: true,
        position: 99, // Will be sorted later
      });
      navItemsAdded++;

      console.log(`[DynamicContent] Created page: /${slug} → nav: ${navCategory}`);
    } catch (e: any) {
      errors.push(`Failed to generate page for "${page.title}": ${e.message}`);
    }
  }

  return { pagesCreated, navItemsAdded, errors };
}

// ─── Refresh Existing Landing Pages ──────────────────────────────────

/**
 * Update existing dynamic pages with latest scraped content
 */
export async function refreshLandingPages(): Promise<{
  refreshed: number;
  errors: string[];
}> {
  const db = await getDb();
  if (!db) return { refreshed: 0, errors: ["Database unavailable"] };

  const errors: string[] = [];
  let refreshed = 0;

  // Get dynamic pages that haven't been refreshed in 7 days
  const stalePages = await db
    .select()
    .from(dynamicPages)
    .where(
      and(
        eq(dynamicPages.status, "published"),
        sql`(${dynamicPages.lastRefreshedAt} < NOW() - INTERVAL '7 days' OR ${dynamicPages.lastRefreshedAt} IS NULL)`
      )
    )
    .limit(10);

  for (const page of stalePages) {
    try {
      // Find corresponding scraped content
      const scraped = await db
        .select()
        .from(contentPages)
        .where(
          sql`(${contentPages.slug} ILIKE ${`%${page.slug}%`} OR ${contentPages.sourceUrl} ILIKE ${`%${page.slug}%`})`
        )
        .orderBy(desc(contentPages.lastScrapedAt))
        .limit(1);

      if (scraped.length > 0 && scraped[0].content) {
        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: `You are a content updater. Compare the current page sections with new scraped content and generate updated sections. Only update what has changed.`,
            },
            {
              role: "user",
              content: `Current page: ${page.title}
Current sections: ${JSON.stringify(page.sectionsJson).substring(0, 3000)}

New scraped content: ${scraped[0].content.substring(0, 5000)}

Return updated sections JSON array (same structure as current), or return {"noChanges": true} if content is still current.`,
            },
          ],
        });

        const result = response.choices?.[0]?.message?.content;
        if (result) {
          try {
            const parsed = JSON.parse(result as string);
            if (!parsed.noChanges) {
              await db
                .update(dynamicPages)
                .set({
                  sectionsJson: parsed.sections || parsed,
                  lastRefreshedAt: new Date(),
                })
                .where(eq(dynamicPages.id, page.id));
              refreshed++;
            }
          } catch {
            // Non-JSON response, skip
          }
        }
      }
    } catch (e: any) {
      errors.push(`Refresh failed for "${page.title}": ${e.message}`);
    }
  }

  return { refreshed, errors };
}

// ─── Navigation Sync ─────────────────────────────────────────────────

/**
 * Synchronize navigation items with published dynamic pages
 */
export async function syncNavigation(): Promise<{
  added: number;
  removed: number;
  errors: string[];
}> {
  const db = await getDb();
  if (!db) return { added: 0, removed: 0, errors: ["Database unavailable"] };

  let added = 0;
  let removed = 0;
  const errors: string[] = [];

  // Get all published dynamic pages
  const publishedPages = await db
    .select()
    .from(dynamicPages)
    .where(eq(dynamicPages.status, "published"));

  // Get current auto-generated nav items
  const currentNavItems = await db
    .select()
    .from(navItems)
    .where(eq(navItems.isAutoGenerated, true));

  const currentNavHrefs = new Set(currentNavItems.map((n) => n.href));
  const publishedHrefs = new Set(publishedPages.map((p) => `/${p.slug}`));

  // Add missing nav items
  for (const page of publishedPages) {
    const href = `/${page.slug}`;
    if (!currentNavHrefs.has(href)) {
      try {
        await db.insert(navItems).values({
          label: page.title,
          href,
          category: page.navCategory,
          isAutoGenerated: true,
          isVisible: true,
          position: 99,
        });
        added++;
      } catch (e: any) {
        errors.push(`Failed to add nav item for ${href}: ${e.message}`);
      }
    }
  }

  // Hide nav items for unpublished pages
  for (const nav of currentNavItems) {
    if (!publishedHrefs.has(nav.href)) {
      await db
        .update(navItems)
        .set({ isVisible: false })
        .where(eq(navItems.id, nav.id));
      removed++;
    }
  }

  return { added, removed, errors };
}
