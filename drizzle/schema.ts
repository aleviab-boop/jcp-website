import {
  boolean,
  integer,
  jsonb,
  numeric,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

// ─── Core Users ────────────────────────────────────────────────────────────────
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: text("role", { enum: ["user", "admin"] }).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ─── Scraping Sources ──────────────────────────────────────────────────────────
export const scrapingSources = pgTable("scraping_sources", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  sourceType: text("sourceType", { enum: ["jiocommerce", "fynd", "shopify", "bigcommerce", "woocommerce", "other"] }).notNull(),
  baseUrl: varchar("baseUrl", { length: 2048 }).notNull(),
  scrapingRules: jsonb("scrapingRules"),
  isActive: boolean("isActive").default(true),
  frequency: text("frequency", { enum: ["daily", "weekly", "monthly"] }).default("daily"),
  lastScrapedAt: timestamp("lastScrapedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

// ─── Content Pages ─────────────────────────────────────────────────────────────
export const contentPages = pgTable("content_pages", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  content: text("content"),
  htmlContent: text("htmlContent"),
  pageType: text("pageType", { enum: ["homepage", "solution", "edition", "case_study", "extension", "update_log", "contact", "legal", "other"] }).notNull(),
  sourceUrl: varchar("sourceUrl", { length: 2048 }),
  lastScrapedAt: timestamp("lastScrapedAt"),
  publishedAt: timestamp("publishedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

// ─── Detected Changes ──────────────────────────────────────────────────────────
export const detectedChanges = pgTable("detected_changes", {
  id: serial("id").primaryKey(),
  pageId: integer("pageId").notNull(),
  sourceId: integer("sourceId").notNull(),
  changeType: text("changeType", { enum: ["new_content", "updated_content", "removed_content", "structural_change"] }).notNull(),
  oldContent: text("oldContent"),
  newContent: text("newContent"),
  changePercentage: numeric("changePercentage", { precision: 5, scale: 2 }),
  status: text("status", { enum: ["pending", "approved", "rejected", "published"] }).default("pending"),
  reviewedBy: integer("reviewedBy"),
  reviewedAt: timestamp("reviewedAt"),
  publishedAt: timestamp("publishedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ─── Approval Workflows ────────────────────────────────────────────────────────
export const approvalWorkflows = pgTable("approval_workflows", {
  id: serial("id").primaryKey(),
  changeId: integer("changeId").notNull(),
  stage: text("stage", { enum: ["quality_check", "content_review", "final_approval"] }).notNull(),
  status: text("status", { enum: ["pending", "in_review", "approved", "rejected", "escalated", "auto_approved"] }).default("pending"),
  assignedTo: integer("assignedTo"),
  qualityScore: integer("qualityScore"),
  reviewNotes: text("reviewNotes"),
  aiSummary: text("aiSummary"),
  validationResults: jsonb("validationResults"),
  startedAt: timestamp("startedAt"),
  completedAt: timestamp("completedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

// ─── Approval Comments ─────────────────────────────────────────────────────────
export const approvalComments = pgTable("approval_comments", {
  id: serial("id").primaryKey(),
  workflowId: integer("workflowId").notNull(),
  authorId: integer("authorId").notNull(),
  content: text("content").notNull(),
  parentId: integer("parentId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

// ─── Audit Trail ───────────────────────────────────────────────────────────────
export const auditTrail = pgTable("audit_trail", {
  id: serial("id").primaryKey(),
  workflowId: integer("workflowId").notNull(),
  changeId: integer("changeId").notNull(),
  action: text("action", { enum: ["submitted", "quality_checked", "reviewed", "approved", "rejected", "escalated", "published", "reverted", "auto_approved", "comment_added", "reassigned"] }).notNull(),
  performedBy: integer("performedBy"),
  previousStage: varchar("previousStage", { length: 64 }),
  newStage: varchar("newStage", { length: 64 }),
  previousStatus: varchar("previousStatus", { length: 64 }),
  newStatus: varchar("newStatus", { length: 64 }),
  notes: text("notes"),
  metadata: jsonb("metadata"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ─── Automation Jobs ───────────────────────────────────────────────────────────
export const automationJobs = pgTable("automation_jobs", {
  id: serial("id").primaryKey(),
  // actor: 'admin' | 'scheduler' | 'system'
  actor: varchar("actor", { length: 50 }).notNull().default("system"),
  // actionType: human-readable label e.g. 'Scrape & Refresh All', 'Generate Blogs', 'Publish Blog Post'
  actionType: varchar("actionType", { length: 100 }).notNull().default(""),
  jobType: text("jobType", { enum: ["daily_refresh", "scrape_source", "process_images", "generate_content", "publish_changes"] }).notNull().default("generate_content"),
  status: text("status", { enum: ["scheduled", "running", "completed", "failed"] }).default("scheduled"),
  scheduledFor: timestamp("scheduledFor"),
  startedAt: timestamp("startedAt"),
  completedAt: timestamp("completedAt"),
  summary: jsonb("summary"),
  details: jsonb("details"),
  errorMessage: text("errorMessage"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ─── Scraping Jobs ─────────────────────────────────────────────────────────────
export const scrapingJobs = pgTable("scraping_jobs", {
  id: serial("id").primaryKey(),
  sourceId: integer("sourceId").notNull(),
  status: text("status", { enum: ["pending", "running", "completed", "failed", "partial"] }).default("pending"),
  itemsScraped: integer("itemsScraped").default(0),
  itemsFailed: integer("itemsFailed").default(0),
  errorMessage: text("errorMessage"),
  startedAt: timestamp("startedAt"),
  completedAt: timestamp("completedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ─── Images ────────────────────────────────────────────────────────────────────
export const images = pgTable("images", {
  id: serial("id").primaryKey(),
  pageId: integer("pageId"),
  sourceUrl: varchar("sourceUrl", { length: 2048 }),
  s3Key: varchar("s3Key", { length: 2048 }),
  s3Url: varchar("s3Url", { length: 2048 }),
  altText: text("altText"),
  width: integer("width"),
  height: integer("height"),
  mimeType: varchar("mimeType", { length: 64 }),
  fileSize: integer("fileSize"),
  isGenerated: boolean("isGenerated").default(false),
  processingStatus: text("processingStatus", { enum: ["pending", "processing", "completed", "failed", "generated"] }).default("pending"),
  errorMessage: text("errorMessage"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

// ─── System Config ─────────────────────────────────────────────────────────────
export const systemConfig = pgTable("system_config", {
  id: serial("id").primaryKey(),
  configKey: varchar("configKey", { length: 255 }).notNull().unique(),
  configValue: text("configValue"),
  description: text("description"),
  updatedBy: integer("updatedBy"),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

// ─── Blog Posts ────────────────────────────────────────────────────────────────
export const blogPosts = pgTable("blog_posts", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  title: varchar("title", { length: 500 }).notNull(),
  excerpt: text("excerpt"),
  content: text("content").notNull(),
  htmlContent: text("htmlContent"),
  featuredImageUrl: varchar("featuredImageUrl", { length: 2048 }),
  category: varchar("category", { length: 128 }),
  tags: jsonb("tags"),
  author: varchar("author", { length: 255 }).default("JioCommerce Team"),
  metaTitle: varchar("metaTitle", { length: 255 }),
  metaDescription: varchar("metaDescription", { length: 500 }),
  keywords: jsonb("keywords"),
  seoScore: integer("seoScore").default(0),
  geoTargets: jsonb("geoTargets"),
  geoRelevance: varchar("geoRelevance", { length: 128 }),
  faqSchema: jsonb("faqSchema"),
  answerSnippets: jsonb("answerSnippets"),
  structuredData: jsonb("structuredData"),
  sourceTopics: jsonb("sourceTopics"),
  sourceUrls: jsonb("sourceUrls"),
  generationPrompt: text("generationPrompt"),
  sectionImages: jsonb("sectionImages"),  // Record<string, string> — sectionHeading → image URL
  isAutoGenerated: boolean("isAutoGenerated").default(true),
  readTimeMinutes: integer("readTimeMinutes").default(5),
  wordCount: integer("wordCount").default(0),
  status: text("status", { enum: ["draft", "review", "scheduled", "published", "archived"] }).default("draft"),
  scheduledFor: timestamp("scheduledFor"),
  publishedAt: timestamp("publishedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

// ─── Content Topics ────────────────────────────────────────────────────────────
export const contentTopics = pgTable("content_topics", {
  id: serial("id").primaryKey(),
  topic: varchar("topic", { length: 500 }).notNull(),
  category: varchar("category", { length: 128 }),
  source: varchar("source", { length: 255 }),
  sourceUrl: varchar("sourceUrl", { length: 2048 }),
  relevanceScore: integer("relevanceScore").default(50),
  keywords: jsonb("keywords"),
  competitorContent: text("competitorContent"),
  isUsed: boolean("isUsed").default(false),
  usedAt: timestamp("usedAt"),
  usedInBlogId: integer("usedInBlogId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ─── Dynamic Pages ─────────────────────────────────────────────────────────────
export const dynamicPages = pgTable("dynamic_pages", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  title: varchar("title", { length: 500 }).notNull(),
  navCategory: text("navCategory", { enum: ["platform", "solutions", "resources", "editions", "company"] }).notNull(),
  heroTitle: varchar("heroTitle", { length: 500 }),
  heroHighlight: varchar("heroHighlight", { length: 255 }),
  heroSubtitle: text("heroSubtitle"),
  heroBadge: varchar("heroBadge", { length: 128 }),
  heroGradient: varchar("heroGradient", { length: 64 }).default("blue"),
  heroStats: jsonb("heroStats"),
  sectionsJson: jsonb("sectionsJson"),
  metaTitle: varchar("metaTitle", { length: 255 }),
  metaDescription: varchar("metaDescription", { length: 500 }),
  keywords: jsonb("keywords"),
  structuredData: jsonb("structuredData"),
  sourceUrl: varchar("sourceUrl", { length: 2048 }),
  isAutoGenerated: boolean("isAutoGenerated").default(true),
  status: text("status", { enum: ["draft", "review", "published", "archived"] }).default("draft"),
  publishedAt: timestamp("publishedAt"),
  lastRefreshedAt: timestamp("lastRefreshedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

// ─── Homepage Content ──────────────────────────────────────────────────────────
export const homepageContent = pgTable("homepage_content", {
  id: serial("id").primaryKey(),
  sectionKey: varchar("sectionKey", { length: 128 }).notNull().unique(),
  sectionType: text("sectionType", { enum: ["hero", "stats", "product_tabs", "services", "extensions", "blog_carousel", "newsletter", "testimonials", "cta"] }).notNull(),
  title: varchar("title", { length: 500 }),
  subtitle: text("subtitle"),
  contentJson: jsonb("contentJson"),
  isActive: boolean("isActive").default(true),
  position: integer("position").default(0),
  lastRefreshedAt: timestamp("lastRefreshedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

// ─── Nav Items ─────────────────────────────────────────────────────────────────
export const navItems = pgTable("nav_items", {
  id: serial("id").primaryKey(),
  label: varchar("label", { length: 255 }).notNull(),
  href: varchar("href", { length: 255 }).notNull(),
  category: text("category", { enum: ["platform", "solutions", "resources", "editions", "company", "top_level"] }).notNull(),
  parentId: integer("parentId"),
  position: integer("position").default(0),
  description: text("description"),
  icon: varchar("icon", { length: 64 }),
  isAutoGenerated: boolean("isAutoGenerated").default(false),
  isVisible: boolean("isVisible").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

// ─── Email Digests ─────────────────────────────────────────────────────────────
export const emailDigests = pgTable("email_digests", {
  id: serial("id").primaryKey(),
  recipientEmail: varchar("recipientEmail", { length: 320 }).notNull(),
  digestType: text("digestType", { enum: ["daily_summary", "error_alert", "success_report"] }).notNull(),
  subject: varchar("subject", { length: 255 }).notNull(),
  content: text("content"),
  metadata: jsonb("metadata"),
  sentAt: timestamp("sentAt"),
  deliveredAt: timestamp("deliveredAt"),
  failedAt: timestamp("failedAt"),
  failureReason: text("failureReason"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ─── Insert Types ──────────────────────────────────────────────────────────────
export type InsertScrapingSource = typeof scrapingSources.$inferInsert;
export type InsertContentPage = typeof contentPages.$inferInsert;
export type InsertDetectedChange = typeof detectedChanges.$inferInsert;
export type InsertApprovalWorkflow = typeof approvalWorkflows.$inferInsert;
export type InsertApprovalComment = typeof approvalComments.$inferInsert;
export type InsertAuditTrail = typeof auditTrail.$inferInsert;
export type InsertAutomationJob = typeof automationJobs.$inferInsert;
export type InsertScrapingJob = typeof scrapingJobs.$inferInsert;
export type InsertImage = typeof images.$inferInsert;
export type InsertSystemConfig = typeof systemConfig.$inferInsert;
export type InsertBlogPost = typeof blogPosts.$inferInsert;
export type InsertContentTopic = typeof contentTopics.$inferInsert;
export type InsertDynamicPage = typeof dynamicPages.$inferInsert;
export type InsertHomepageContent = typeof homepageContent.$inferInsert;
export type InsertNavItem = typeof navItems.$inferInsert;
export type InsertEmailDigest = typeof emailDigests.$inferInsert;

// ─── Select Types ──────────────────────────────────────────────────────────────
export type ScrapingSource = typeof scrapingSources.$inferSelect;
export type ContentPage = typeof contentPages.$inferSelect;
export type DetectedChange = typeof detectedChanges.$inferSelect;
export type ApprovalWorkflow = typeof approvalWorkflows.$inferSelect;
export type ApprovalComment = typeof approvalComments.$inferSelect;
export type AuditTrailEntry = typeof auditTrail.$inferSelect;
export type AutomationJob = typeof automationJobs.$inferSelect;
export type ScrapingJob = typeof scrapingJobs.$inferSelect;
export type Image = typeof images.$inferSelect;
export type SystemConfig = typeof systemConfig.$inferSelect;
export type BlogPost = typeof blogPosts.$inferSelect;
export type ContentTopic = typeof contentTopics.$inferSelect;
export type DynamicPage = typeof dynamicPages.$inferSelect;
export type HomepageContent = typeof homepageContent.$inferSelect;
export type NavItem = typeof navItems.$inferSelect;
export type EmailDigest = typeof emailDigests.$inferSelect;

// Update Log Entries - synced from Slack #general release notes
export const updateLogEntries = pgTable("update_log_entries", {
  id: serial("id").primaryKey(),
  slackMessageTs: varchar("slackMessageTs", { length: 64 }).notNull().unique(),
  slackChannelId: varchar("slackChannelId", { length: 64 }).notNull().default("C024F70G3"),
  slackPermalink: text("slackPermalink"),
  title: varchar("title", { length: 512 }).notNull(),
  summary: text("summary").notNull(),
  fullContent: text("fullContent").notNull(),
  category: varchar("category", { length: 128 }).notNull().default("Product Update"),
  product: varchar("product", { length: 256 }),
  version: varchar("version", { length: 64 }),
  author: varchar("author", { length: 256 }),
  authorSlackId: varchar("authorSlackId", { length: 64 }),
  team: jsonb("team"),
  links: jsonb("links"),
  tags: jsonb("tags"),
  publishedAt: timestamp("publishedAt").notNull(),
  isPublished: boolean("isPublished").notNull().default(true),
  displayTitle: varchar("displayTitle", { length: 512 }),
  displaySummary: text("displaySummary"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

export type UpdateLogEntry = typeof updateLogEntries.$inferSelect;
export type InsertUpdateLogEntry = typeof updateLogEntries.$inferInsert;

// ─── Trusted Brands ────────────────────────────────────────────────────────────
export const trustedBrands = pgTable("trusted_brands", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  logoUrl: text("logoUrl"),
  websiteUrl: varchar("websiteUrl", { length: 2048 }),
  displayOrder: integer("displayOrder").notNull().default(0),
  isActive: boolean("isActive").notNull().default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});
export type TrustedBrand = typeof trustedBrands.$inferSelect;
export type InsertTrustedBrand = typeof trustedBrands.$inferInsert;

// ─── Newsletter Subscribers ────────────────────────────────────────────────────
export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  isActive: boolean("isActive").notNull().default(true),
  unsubscribeToken: varchar("unsubscribeToken", { length: 128 }).notNull(),
  subscribedAt: timestamp("subscribedAt").defaultNow().notNull(),
  unsubscribedAt: timestamp("unsubscribedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});
export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;
export type InsertNewsletterSubscriber = typeof newsletterSubscribers.$inferInsert;

// ─── Newsletter Campaigns ──────────────────────────────────────────────────────
export const newsletterCampaigns = pgTable("newsletter_campaigns", {
  id: serial("id").primaryKey(),
  subject: varchar("subject", { length: 500 }).notNull(),
  periodLabel: varchar("periodLabel", { length: 128 }),   // e.g. "Mar 1–15, 2026"
  csvSlackTs: varchar("csvSlackTs", { length: 64 }),       // Slack message ts of the CSV upload
  csvFileName: varchar("csvFileName", { length: 255 }),
  parsedData: jsonb("parsedData"),                          // structured metrics from CSV
  htmlContent: text("htmlContent"),                    // rendered email HTML
  status: text("status", { enum: ["draft", "sending", "sent", "failed"] }).notNull().default("draft"),
  recipientCount: integer("recipientCount").default(0),
  sentCount: integer("sentCount").default(0),
  failedCount: integer("failedCount").default(0),
  scheduledFor: timestamp("scheduledFor"),
  sentAt: timestamp("sentAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});
export type NewsletterCampaign = typeof newsletterCampaigns.$inferSelect;
export type InsertNewsletterCampaign = typeof newsletterCampaigns.$inferInsert;

// ─── Newsletter Send Log ───────────────────────────────────────────────────────
export const newsletterSendLog = pgTable("newsletter_send_log", {
  id: serial("id").primaryKey(),
  campaignId: integer("campaignId").notNull(),
  subscriberId: integer("subscriberId").notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  status: text("status", { enum: ["sent", "failed", "bounced"] }).notNull().default("sent"),
  errorMessage: text("errorMessage"),
  sentAt: timestamp("sentAt").defaultNow().notNull(),
  // Open tracking
  trackingToken: varchar("trackingToken", { length: 128 }),  // unique per send-log row
  openCount: integer("openCount").notNull().default(0),
  firstOpenedAt: timestamp("firstOpenedAt"),
  lastOpenedAt: timestamp("lastOpenedAt"),
});
export type NewsletterSendLog = typeof newsletterSendLog.$inferSelect;

// ─── Newsletter Scheduled Sends ────────────────────────────────────────────────
export const newsletterScheduledSends = pgTable("newsletter_scheduled_sends", {
  id: serial("id").primaryKey(),
  campaignId: integer("campaignId").notNull(),
  scheduledFor: timestamp("scheduledFor").notNull(),   // UTC timestamp to fire
  status: text("status", { enum: ["pending", "fired", "cancelled"] }).notNull().default("pending"),
  firedAt: timestamp("firedAt"),
  cancelledAt: timestamp("cancelledAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type NewsletterScheduledSend = typeof newsletterScheduledSends.$inferSelect;

// ─── Newsletter Platform Highlights ───────────────────────────────────────────
export const newsletterPlatformHighlights = pgTable("newsletter_platform_highlights", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  subtitle: varchar("subtitle", { length: 255 }),
  description: text("description").notNull(),
  imageUrl: text("imageUrl"),                          // CDN URL for the hero image
  ctaText: varchar("ctaText", { length: 128 }).default("Learn More"),
  ctaUrl: varchar("ctaUrl", { length: 2048 }),
  featureKey: varchar("featureKey", { length: 128 }).notNull().unique(), // e.g. "omni-pos", "ai-commerce"
  displayOrder: integer("displayOrder").notNull().default(0),
  isActive: boolean("isActive").notNull().default(true),
  usedCount: integer("usedCount").notNull().default(0),
  lastUsedAt: timestamp("lastUsedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});
export type PlatformHighlight = typeof newsletterPlatformHighlights.$inferSelect;
export type InsertPlatformHighlight = typeof newsletterPlatformHighlights.$inferInsert;

// ─── Demo Requests ─────────────────────────────────────────────────────────────
export const demoRequests = pgTable("demo_requests", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  company: varchar("company", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 32 }),
  message: text("message"),
  source: varchar("source", { length: 128 }).default("website"),
  status: text("status", { enum: ["new", "contacted", "qualified", "closed"] }).notNull().default("new"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});
export type DemoRequest = typeof demoRequests.$inferSelect;
export type InsertDemoRequest = typeof demoRequests.$inferInsert;
