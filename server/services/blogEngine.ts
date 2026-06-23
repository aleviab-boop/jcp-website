/**
 * Autonomous Blog Generation Engine
 * 
 * Generates SEO/GEO/AEO-optimized blog posts by:
 * 1. Analyzing competitor blogs for trending topics
 * 2. Extracting relevant topics from JioCommerce and industry sources
 * 3. Using LLM to generate original, high-quality content
 * 4. Optimizing for search engines, geographic relevance, and answer engines
 * 5. Auto-publishing on a weekly schedule
 */

import { eq, desc, and, isNull, sql, asc, inArray } from "drizzle-orm";
import { getDb } from "../db";
import {
  blogPosts,
  contentTopics,
  contentPages,
  InsertBlogPost,
  InsertContentTopic,
} from "../../drizzle/schema";
import { invokeLLM } from "../_core/llm";
import { generateImage } from "../_core/imageGeneration";
import { storagePut } from "../storage";
import { nanoid } from "nanoid";

// ─── Topic Extraction ────────────────────────────────────────────────

interface ExtractedTopic {
  topic: string;
  category: string;
  keywords: string[];
  relevanceScore: number;
  sourceUrl?: string;
  competitorContent?: string;
}

/**
 * Analyze scraped competitor content to extract trending blog topics
 */
export async function extractTopicsFromScrapedContent(): Promise<ExtractedTopic[]> {
  const db = await getDb();
  if (!db) return [];

  // Get recent scraped content from competitors and JioCommerce
  const recentPages = await db
    .select()
    .from(contentPages)
    .where(
      sql`${contentPages.lastScrapedAt} > DATE_SUB(NOW(), INTERVAL 7 DAY)`
    )
    .orderBy(desc(contentPages.lastScrapedAt))
    .limit(30);

  if (recentPages.length === 0) {
    // Fallback: get any available content
    const anyPages = await db
      .select()
      .from(contentPages)
      .orderBy(desc(contentPages.updatedAt))
      .limit(20);
    recentPages.push(...anyPages);
  }

  // Get already-used topics to avoid repetition
  const usedTopics = await db
    .select({ topic: contentTopics.topic })
    .from(contentTopics)
    .where(eq(contentTopics.isUsed, true))
    .limit(100);

  const usedTopicSet = new Set(usedTopics.map((t) => t.topic.toLowerCase()));

  // Batch content for LLM analysis
  const contentSummaries = recentPages
    .map((p) => {
      const text = p.content || p.description || "";
      return `[Source: ${p.sourceUrl || p.slug}]\nTitle: ${p.title}\nContent: ${text.substring(0, 1500)}`;
    })
    .join("\n\n---\n\n");

  const usedTopicsList = Array.from(usedTopicSet).slice(0, 50).join(", ");

  const response = await invokeLLM({
    messages: [
      {
        role: "system",
        content: `You are an expert e-commerce content strategist for JioCommerce, an enterprise commerce platform by Jio Commerce Platform (JCP). 
Your job is to analyze competitor and industry content and extract trending blog topics that would be valuable for JioCommerce's audience.

Focus areas:
- E-commerce trends and innovations
- Retail technology (POS, inventory, fulfillment, OMS)
- AI in commerce
- Omnichannel retail strategies
- D2C brand growth
- Supply chain optimization
- Digital transformation in retail
- Indian retail market insights
- Global commerce expansion

AVOID topics that have already been covered: ${usedTopicsList || "none yet"}`,
      },
      {
        role: "user",
        content: `Analyze the following scraped content from competitor blogs and industry sources. Extract 5-8 unique, trending blog topics that JioCommerce should write about.

${contentSummaries.substring(0, 12000)}

Return a JSON array of topics with this exact structure:
[
  {
    "topic": "Full blog title suggestion",
    "category": "one of: ecommerce, retail-tech, ai-commerce, omnichannel, d2c, supply-chain, digital-transformation, industry-insights",
    "keywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5"],
    "relevanceScore": 85,
    "briefOutline": "2-3 sentence outline of what the blog should cover"
  }
]`,
      },
    ],
    response_format: {
      type: "json_schema",
      json_schema: {
        name: "topic_extraction",
        strict: true,
        schema: {
          type: "object",
          properties: {
            topics: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  topic: { type: "string" },
                  category: { type: "string" },
                  keywords: {
                    type: "array",
                    items: { type: "string" },
                  },
                  relevanceScore: { type: "integer" },
                  briefOutline: { type: "string" },
                },
                required: [
                  "topic",
                  "category",
                  "keywords",
                  "relevanceScore",
                  "briefOutline",
                ],
                additionalProperties: false,
              },
            },
          },
          required: ["topics"],
          additionalProperties: false,
        },
      },
    },
  });

  const content = response.choices?.[0]?.message?.content;
  if (!content) return [];

  try {
    const parsed = JSON.parse(content as string);
    const topics: ExtractedTopic[] = (parsed.topics || [])
      .filter(
        (t: any) => !usedTopicSet.has(t.topic.toLowerCase())
      )
      .map((t: any) => ({
        topic: t.topic,
        category: t.category,
        keywords: t.keywords || [],
        relevanceScore: t.relevanceScore || 50,
        competitorContent: t.briefOutline,
      }));

    // Store topics in DB
    for (const topic of topics) {
      await db.insert(contentTopics).values({
        topic: topic.topic,
        category: topic.category,
        source: "competitor_analysis",
        relevanceScore: topic.relevanceScore,
        keywords: topic.keywords,
        competitorContent: topic.competitorContent,
      });
    }

    return topics;
  } catch (e) {
    console.error("[BlogEngine] Failed to parse topics:", e);
    return [];
  }
}

// ─── Blog Content Generation ─────────────────────────────────────────

interface GeneratedBlog {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  htmlContent: string;
  category: string;
  tags: string[];
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  seoScore: number;
  geoTargets: string[];
  geoRelevance: string;
  faqSchema: { question: string; answer: string }[];
  answerSnippets: string[];
  structuredData: Record<string, any>;
  readTimeMinutes: number;
  wordCount: number;
}

/**
 * Generate a full blog post from a topic using LLM with SEO/GEO/AEO optimization
 */
export async function generateBlogPost(
  topic: string,
  category: string,
  keywords: string[],
  outline?: string
): Promise<GeneratedBlog | null> {
  // Step 1: Generate the full blog content
  const contentResponse = await invokeLLM({
    messages: [
      {
        role: "system",
        content: `You are an expert content writer for JioCommerce, an enterprise commerce platform powered by Jio Commerce Platform (India's leading retail technology company). Write authoritative, insightful blog posts that position JioCommerce as a thought leader in e-commerce and retail technology.

Writing guidelines:
- Write in a professional but engaging tone
- Use data points, statistics, and real-world examples
- Include actionable insights and practical advice
- Reference industry trends and market dynamics
- Write for a B2B audience (retail executives, e-commerce managers, CTOs)
- Naturally incorporate the provided keywords without keyword stuffing
- Structure with clear H2 and H3 headings
- Include a compelling introduction and strong conclusion
- Aim for 1500-2500 words
- Include 2-3 internal link suggestions to JioCommerce features
- Do NOT mention that this is AI-generated content`,
      },
      {
        role: "user",
        content: `Write a comprehensive blog post on the following topic:

Topic: ${topic}
Category: ${category}
Target Keywords: ${keywords.join(", ")}
${outline ? `Outline: ${outline}` : ""}

Return the blog post in this exact JSON format:
{
  "title": "SEO-optimized blog title (50-60 chars ideal)",
  "excerpt": "Compelling excerpt for previews (150-160 chars)",
  "content": "Full blog content in Markdown format with ## and ### headings",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
  "metaTitle": "SEO meta title (50-60 chars)",
  "metaDescription": "SEO meta description (150-160 chars)",
  "seoKeywords": ["primary keyword", "secondary keyword", "long-tail keyword 1", "long-tail keyword 2"],
  "internalLinks": [
    {"text": "anchor text", "suggestedPage": "/platform/ecommerce-solutions"}
  ],
  "faqItems": [
    {"question": "FAQ question 1?", "answer": "Concise answer 1"},
    {"question": "FAQ question 2?", "answer": "Concise answer 2"},
    {"question": "FAQ question 3?", "answer": "Concise answer 3"}
  ],
  "answerSnippets": [
    "Direct answer snippet optimized for voice search / featured snippets"
  ],
  "geoRelevance": "india" or "global" or "apac",
  "geoTargets": ["India", "Southeast Asia", "Middle East"]
}`,
      },
    ],
    response_format: {
      type: "json_schema",
      json_schema: {
        name: "blog_generation",
        strict: true,
        schema: {
          type: "object",
          properties: {
            title: { type: "string" },
            excerpt: { type: "string" },
            content: { type: "string" },
            tags: { type: "array", items: { type: "string" } },
            metaTitle: { type: "string" },
            metaDescription: { type: "string" },
            seoKeywords: { type: "array", items: { type: "string" } },
            internalLinks: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  text: { type: "string" },
                  suggestedPage: { type: "string" },
                },
                required: ["text", "suggestedPage"],
                additionalProperties: false,
              },
            },
            faqItems: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  question: { type: "string" },
                  answer: { type: "string" },
                },
                required: ["question", "answer"],
                additionalProperties: false,
              },
            },
            answerSnippets: { type: "array", items: { type: "string" } },
            geoRelevance: { type: "string" },
            geoTargets: { type: "array", items: { type: "string" } },
          },
          required: [
            "title",
            "excerpt",
            "content",
            "tags",
            "metaTitle",
            "metaDescription",
            "seoKeywords",
            "internalLinks",
            "faqItems",
            "answerSnippets",
            "geoRelevance",
            "geoTargets",
          ],
          additionalProperties: false,
        },
      },
    },
  });

  const rawContent = contentResponse.choices?.[0]?.message?.content;
  if (!rawContent) return null;

  try {
    const blog = JSON.parse(rawContent as string);

    // Process internal links into the markdown content
    let processedContent = blog.content;
    for (const link of blog.internalLinks || []) {
      const linkMd = `[${link.text}](${link.suggestedPage})`;
      // Try to find the anchor text and replace first occurrence
      if (processedContent.includes(link.text)) {
        processedContent = processedContent.replace(link.text, linkMd);
      }
    }

    // Add FAQ section at the end
    if (blog.faqItems && blog.faqItems.length > 0) {
      processedContent += "\n\n## Frequently Asked Questions\n\n";
      for (const faq of blog.faqItems) {
        processedContent += `### ${faq.question}\n\n${faq.answer}\n\n`;
      }
    }

    // Convert markdown to basic HTML
    const htmlContent = markdownToHtml(processedContent);

    // Calculate word count and read time
    const wordCount = processedContent.split(/\s+/).length;
    const readTimeMinutes = Math.max(1, Math.ceil(wordCount / 250));

    // Calculate SEO score
    const seoScore = calculateSeoScore(blog, keywords);

    // Generate slug
    const slug = generateSlug(blog.title);

    // Build structured data (JSON-LD)
    const structuredData = buildStructuredData(blog, slug, wordCount);

    return {
      title: blog.title,
      slug,
      excerpt: blog.excerpt,
      content: processedContent,
      htmlContent,
      category,
      tags: blog.tags,
      metaTitle: blog.metaTitle,
      metaDescription: blog.metaDescription,
      keywords: blog.seoKeywords,
      seoScore,
      geoTargets: blog.geoTargets,
      geoRelevance: blog.geoRelevance,
      faqSchema: blog.faqItems,
      answerSnippets: blog.answerSnippets,
      structuredData,
      readTimeMinutes,
      wordCount,
    };
  } catch (e) {
    console.error("[BlogEngine] Failed to parse blog:", e);
    return null;
  }
}

/**
 * Generate a featured image for a blog post using AI
 */
export async function generateBlogImage(
  title: string,
  category: string
): Promise<string | null> {
  try {
    const prompt = `Professional blog header image for an enterprise e-commerce technology article titled "${title}". Category: ${category}. Modern, clean design with abstract technology elements, blue and teal color scheme, suitable for a B2B SaaS company blog. No text in the image.`;

    const result = await generateImage({ prompt });
    if (!result?.url) return null;

    // Upload to S3
    const response = await fetch(result.url);
    const buffer = Buffer.from(await response.arrayBuffer());
    const fileKey = `blog-images/${generateSlug(title)}-${nanoid(6)}.png`;
    const { url: s3Url } = await storagePut(fileKey, buffer, "image/png");

    return s3Url;
  } catch (e) {
    console.error("[BlogEngine] Failed to generate image:", e);
    return null;
  }
}

// ─── Full Pipeline: Topic → Blog → Publish ───────────────────────────

/**
 * Run the full autonomous blog generation pipeline
 * 1. Extract topics from scraped content
 * 2. Select best unused topic
 * 3. Generate blog post with SEO/GEO/AEO
 * 4. Generate featured image
 * 5. Store and optionally auto-publish
 */
export async function runBlogGenerationPipeline(options?: {
  autoPublish?: boolean;
  count?: number;
}): Promise<{ generated: number; published: number; errors: string[] }> {
  const db = await getDb();
  if (!db) return { generated: 0, published: 0, errors: ["Database unavailable"] };

  const autoPublish = options?.autoPublish ?? true;
  const count = options?.count ?? 2; // Generate 2 posts per run
  const errors: string[] = [];
  let generated = 0;
  let published = 0;

  console.log(`[BlogEngine] Starting pipeline. Target: ${count} posts, autoPublish: ${autoPublish}`);

  // Step 1: Extract fresh topics
  let topics: ExtractedTopic[] = [];
  try {
    topics = await extractTopicsFromScrapedContent();
    console.log(`[BlogEngine] Extracted ${topics.length} new topics`);
  } catch (e: any) {
    errors.push(`Topic extraction failed: ${e.message}`);
  }

  // Step 2: Get unused topics (prefer fresh ones, fallback to DB)
  let availableTopics = topics;
  if (availableTopics.length < count) {
    const dbTopics = await db
      .select()
      .from(contentTopics)
      .where(eq(contentTopics.isUsed, false))
      .orderBy(desc(contentTopics.relevanceScore))
      .limit(count * 2);

    for (const t of dbTopics) {
      if (!availableTopics.find((at) => at.topic === t.topic)) {
        availableTopics.push({
          topic: t.topic,
          category: t.category || "ecommerce",
          keywords: (t.keywords as string[]) || [],
          relevanceScore: t.relevanceScore || 50,
          competitorContent: t.competitorContent || undefined,
        });
      }
    }
  }

  // Step 3: Generate blogs for top topics
  const topicsToProcess = availableTopics
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, count);

  for (const topic of topicsToProcess) {
    try {
      console.log(`[BlogEngine] Generating blog: "${topic.topic}"`);

      // Generate blog content
      const blog = await generateBlogPost(
        topic.topic,
        topic.category,
        topic.keywords,
        topic.competitorContent
      );

      if (!blog) {
        errors.push(`Failed to generate blog for: ${topic.topic}`);
        continue;
      }

      // Generate featured image
      let featuredImageUrl: string | null = null;
      try {
        featuredImageUrl = await generateBlogImage(blog.title, blog.category);
      } catch (e: any) {
        errors.push(`Image generation failed for "${blog.title}": ${e.message}`);
      }

      // Store in database
      const status = autoPublish ? "published" as const : "review" as const;
      const now = new Date();

      await db.insert(blogPosts).values({
        slug: blog.slug,
        title: blog.title,
        excerpt: blog.excerpt,
        content: blog.content,
        htmlContent: blog.htmlContent,
        featuredImageUrl,
        category: blog.category,
        tags: blog.tags,
        author: "JioCommerce Team",
        metaTitle: blog.metaTitle,
        metaDescription: blog.metaDescription,
        keywords: blog.keywords,
        seoScore: blog.seoScore,
        geoTargets: blog.geoTargets,
        geoRelevance: blog.geoRelevance,
        faqSchema: blog.faqSchema,
        answerSnippets: blog.answerSnippets,
        structuredData: blog.structuredData,
        sourceTopics: [topic.topic],
        isAutoGenerated: true,
        readTimeMinutes: blog.readTimeMinutes,
        wordCount: blog.wordCount,
        status,
        publishedAt: autoPublish ? now : null,
      });

      generated++;
      if (autoPublish) published++;

      // Mark topic as used
      await db
        .update(contentTopics)
        .set({ isUsed: true, usedAt: now })
        .where(eq(contentTopics.topic, topic.topic));

      console.log(`[BlogEngine] ✓ Generated: "${blog.title}" (${blog.wordCount} words, SEO: ${blog.seoScore})`);
    } catch (e: any) {
      errors.push(`Blog generation error for "${topic.topic}": ${e.message}`);
      console.error(`[BlogEngine] Error:`, e);
    }
  }

  console.log(`[BlogEngine] Pipeline complete. Generated: ${generated}, Published: ${published}, Errors: ${errors.length}`);
  return { generated, published, errors };
}

// ─── Content Refresh Pipeline ────────────────────────────────────────

/**
 * Refresh existing blog posts with updated information
 */
export async function refreshExistingBlogs(): Promise<{ refreshed: number; errors: string[] }> {
  const db = await getDb();
  if (!db) return { refreshed: 0, errors: ["Database unavailable"] };

  const errors: string[] = [];
  let refreshed = 0;

  // Get published blogs older than 30 days
  const staleBlogs = await db
    .select()
    .from(blogPosts)
    .where(
      and(
        eq(blogPosts.status, "published"),
        sql`${blogPosts.updatedAt} < DATE_SUB(NOW(), INTERVAL 30 DAY)`
      )
    )
    .orderBy(asc(blogPosts.updatedAt))
    .limit(3);

  for (const blog of staleBlogs) {
    try {
      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are an expert content editor. Review and update the following blog post to ensure it contains current information, updated statistics, and fresh insights. Maintain the same structure and tone. Only make meaningful updates — do not change content that is still accurate.`,
          },
          {
            role: "user",
            content: `Update this blog post with fresh information:

Title: ${blog.title}
Category: ${blog.category}
Current Content:
${(blog.content || "").substring(0, 8000)}

Return JSON with:
{
  "updatedContent": "Full updated markdown content",
  "changesSummary": "Brief summary of what was updated",
  "needsUpdate": true/false
}`,
          },
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "blog_refresh",
            strict: true,
            schema: {
              type: "object",
              properties: {
                updatedContent: { type: "string" },
                changesSummary: { type: "string" },
                needsUpdate: { type: "boolean" },
              },
              required: ["updatedContent", "changesSummary", "needsUpdate"],
              additionalProperties: false,
            },
          },
        },
      });

      const result = JSON.parse(response.choices?.[0]?.message?.content as string);

      if (result.needsUpdate) {
        const wordCount = result.updatedContent.split(/\s+/).length;
        await db
          .update(blogPosts)
          .set({
            content: result.updatedContent,
            htmlContent: markdownToHtml(result.updatedContent),
            wordCount,
            readTimeMinutes: Math.max(1, Math.ceil(wordCount / 250)),
          })
          .where(eq(blogPosts.id, blog.id));

        refreshed++;
        console.log(`[BlogEngine] Refreshed: "${blog.title}" — ${result.changesSummary}`);
      }
    } catch (e: any) {
      errors.push(`Refresh failed for "${blog.title}": ${e.message}`);
    }
  }

  return { refreshed, errors };
}

// ─── Utility Functions ───────────────────────────────────────────────

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .substring(0, 200)
    .replace(/^-|-$/g, "");
}

function markdownToHtml(markdown: string): string {
  let html = markdown;
  // Headers (H4 first, then H3, H2; # maps to H2 since H1 is reserved for page title)
  html = html.replace(/^#### (.+)$/gm, "<h4>$1</h4>");
  html = html.replace(/^### (.+)$/gm, "<h3>$1</h3>");
  html = html.replace(/^## (.+)$/gm, "<h2>$1</h2>");
  html = html.replace(/^# (.+)$/gm, "<h2>$1</h2>");
  // Bold and italic
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>");
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");
  // Links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  // Lists
  html = html.replace(/^- (.+)$/gm, "<li>$1</li>");
  html = html.replace(/(<li>.*<\/li>\n?)+/g, "<ul>$&</ul>");
  // Paragraphs
  html = html
    .split("\n\n")
    .map((block) => {
      if (
        block.startsWith("<h") ||
        block.startsWith("<ul") ||
        block.startsWith("<li")
      )
        return block;
      return `<p>${block.replace(/\n/g, " ")}</p>`;
    })
    .join("\n");
  return html;
}

function calculateSeoScore(
  blog: any,
  targetKeywords: string[]
): number {
  let score = 0;
  const content = (blog.content || "").toLowerCase();
  const title = (blog.title || "").toLowerCase();
  const metaDesc = (blog.metaDescription || "").toLowerCase();

  // Title length (50-60 chars ideal)
  if (blog.title.length >= 40 && blog.title.length <= 65) score += 15;
  else if (blog.title.length >= 30 && blog.title.length <= 80) score += 8;

  // Meta description length (150-160 chars)
  if (blog.metaDescription.length >= 140 && blog.metaDescription.length <= 165) score += 15;
  else if (blog.metaDescription.length >= 100 && blog.metaDescription.length <= 200) score += 8;

  // Keyword presence in title
  for (const kw of targetKeywords.slice(0, 3)) {
    if (title.includes(kw.toLowerCase())) score += 10;
  }

  // Keyword presence in content
  for (const kw of targetKeywords) {
    const count = (content.match(new RegExp(kw.toLowerCase(), "g")) || []).length;
    if (count >= 2 && count <= 10) score += 5;
    else if (count >= 1) score += 2;
  }

  // Content length (1500-2500 words ideal)
  const wordCount = content.split(/\s+/).length;
  if (wordCount >= 1500 && wordCount <= 2500) score += 15;
  else if (wordCount >= 800) score += 8;

  // Headings present
  const h2Count = (blog.content.match(/^## /gm) || []).length;
  const h3Count = (blog.content.match(/^### /gm) || []).length;
  if (h2Count >= 3) score += 5;
  if (h3Count >= 2) score += 5;

  // FAQ section present (AEO)
  if (blog.faqItems && blog.faqItems.length >= 3) score += 10;

  // Internal links
  if (blog.internalLinks && blog.internalLinks.length >= 2) score += 5;

  return Math.min(100, score);
}

function buildStructuredData(
  blog: any,
  slug: string,
  wordCount: number
): Record<string, any> {
  const structuredData: Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.metaDescription,
    author: {
      "@type": "Organization",
      name: "JioCommerce",
      url: "https://www.jiocommerce.io",
    },
    publisher: {
      "@type": "Organization",
      name: "JioCommerce",
    },
    wordCount,
    keywords: blog.seoKeywords?.join(", "),
    articleSection: blog.tags?.[0] || "E-Commerce",
  };

  // Add FAQ structured data if present
  if (blog.faqItems && blog.faqItems.length > 0) {
    structuredData.mainEntity = blog.faqItems.map((faq: any) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    }));
  }

  return structuredData;
}
