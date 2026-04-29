import {
  boolean,
  decimal,
  int,
  json,
  longtext,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/mysql-core";

// ─── Core Users ────────────────────────────────────────────────────────────────
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ─── Scraping Sources ──────────────────────────────────────────────────────────
export const scrapingSources = mysqlTable("scraping_sources", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  sourceType: mysqlEnum("sourceType", ["jiocommerce", "fynd", "shopify", "bigcommerce", "woocommerce", "other"]).notNull(),
  baseUrl: varchar("baseUrl", { length: 2048 }).notNull(),
  scrapingRules: json("scrapingRules"),
  isActive: boolean("isActive").default(true),
  frequency: mysqlEnum("frequency", ["daily", "weekly", "monthly"]).default("daily"),
  lastScrapedAt: timestamp("lastScrapedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// ─── Content Pages ─────────────────────────────────────────────────────────────
export const contentPages = mysqlTable("content_pages", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  content: longtext("content"),
  htmlContent: longtext("htmlContent"),
  pageType: mysqlEnum("pageType", ["homepage", "solution", "edition", "case_study", "extension", "update_log", "contact", "legal", "other"]).notNull(),
  sourceUrl: varchar("sourceUrl", { length: 2048 }),
  lastScrapedAt: timestamp("lastScrapedAt"),
  publishedAt: timestamp("publishedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// ─── Detected Changes ──────────────────────────────────────────────────────────
export const detectedChanges = mysqlTable("detected_changes", {
  id: int("id").autoincrement().primaryKey(),
  pageId: int("pageId").notNull(),
  sourceId: int("sourceId").notNull(),
  changeType: mysqlEnum("changeType", ["new_content", "updated_content", "removed_content", "structural_change"]).notNull(),
  oldContent: longtext("oldContent"),
  newContent: longtext("newContent"),
  changePercentage: decimal("changePercentage", { precision: 5, scale: 2 }),
  status: mysqlEnum("status", ["pending", "approved", "rejected", "published"]).default("pending"),
  reviewedBy: int("reviewedBy"),
  reviewedAt: timestamp("reviewedAt"),
  publishedAt: timestamp("publishedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ─── Approval Workflows ────────────────────────────────────────────────────────
export const approvalWorkflows = mysqlTable("approval_workflows", {
  id: int("id").autoincrement().primaryKey(),
  changeId: int("changeId").notNull(),
  stage: mysqlEnum("stage", ["quality_check", "content_review", "final_approval"]).notNull(),
  status: mysqlEnum("status", ["pending", "in_review", "approved", "rejected", "escalated", "auto_approved"]).default("pending"),
  assignedTo: int("assignedTo"),
  qualityScore: int("qualityScore"),
  reviewNotes: longtext("reviewNotes"),
  aiSummary: longtext("aiSummary"),
  validationResults: json("validationResults"),
  startedAt: timestamp("startedAt"),
  completedAt: timestamp("completedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// ─── Approval Comments ─────────────────────────────────────────────────────────
export const approvalComments = mysqlTable("approval_comments", {
  id: int("id").autoincrement().primaryKey(),
  workflowId: int("workflowId").notNull(),
  authorId: int("authorId").notNull(),
  content: longtext("content").notNull(),
  parentId: int("parentId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// ─── Audit Trail ───────────────────────────────────────────────────────────────
export const auditTrail = mysqlTable("audit_trail", {
  id: int("id").autoincrement().primaryKey(),
  workflowId: int("workflowId").notNull(),
  changeId: int("changeId").notNull(),
  action: mysqlEnum("action", ["submitted", "quality_checked", "reviewed", "approved", "rejected", "escalated", "published", "reverted", "auto_approved", "comment_added", "reassigned"]).notNull(),
  performedBy: int("performedBy"),
  previousStage: varchar("previousStage", { length: 64 }),
  newStage: varchar("newStage", { length: 64 }),
  previousStatus: varchar("previousStatus", { length: 64 }),
  newStatus: varchar("newStatus", { length: 64 }),
  notes: longtext("notes"),
  metadata: json("metadata"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ─── Automation Jobs ───────────────────────────────────────────────────────────
export const automationJobs = mysqlTable("automation_jobs", {
  id: int("id").autoincrement().primaryKey(),
  // actor: 'admin' | 'scheduler' | 'system'
  actor: varchar("actor", { length: 50 }).notNull().default("system"),
  // actionType: human-readable label e.g. 'Scrape & Refresh All', 'Generate Blogs', 'Publish Blog Post'
  actionType: varchar("actionType", { length: 100 }).notNull().default(""),
  jobType: mysqlEnum("jobType", ["daily_refresh", "scrape_source", "process_images", "generate_content", "publish_changes"]).notNull().default("generate_content"),
  status: mysqlEnum("status", ["scheduled", "running", "completed", "failed"]).default("scheduled"),
  scheduledFor: timestamp("scheduledFor"),
  startedAt: timestamp("startedAt"),
  completedAt: timestamp("completedAt"),
  summary: json("summary"),
  details: json("details"),
  errorMessage: text("errorMessage"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ─── Scraping Jobs ─────────────────────────────────────────────────────────────
export const scrapingJobs = mysqlTable("scraping_jobs", {
  id: int("id").autoincrement().primaryKey(),
  sourceId: int("sourceId").notNull(),
  status: mysqlEnum("status", ["pending", "running", "completed", "failed", "partial"]).default("pending"),
  itemsScraped: int("itemsScraped").default(0),
  itemsFailed: int("itemsFailed").default(0),
  errorMessage: text("errorMessage"),
  startedAt: timestamp("startedAt"),
  completedAt: timestamp("completedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ─── Images ────────────────────────────────────────────────────────────────────
export const images = mysqlTable("images", {
  id: int("id").autoincrement().primaryKey(),
  pageId: int("pageId"),
  sourceUrl: varchar("sourceUrl", { length: 2048 }),
  s3Key: varchar("s3Key", { length: 2048 }),
  s3Url: varchar("s3Url", { length: 2048 }),
  altText: text("altText"),
  width: int("width"),
  height: int("height"),
  mimeType: varchar("mimeType", { length: 64 }),
  fileSize: int("fileSize"),
  isGenerated: boolean("isGenerated").default(false),
  processingStatus: mysqlEnum("processingStatus", ["pending", "processing", "completed", "failed", "generated"]).default("pending"),
  errorMessage: text("errorMessage"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// ─── System Config ─────────────────────────────────────────────────────────────
export const systemConfig = mysqlTable("system_config", {
  id: int("id").autoincrement().primaryKey(),
  configKey: varchar("configKey", { length: 255 }).notNull().unique(),
  configValue: longtext("configValue"),
  description: text("description"),
  updatedBy: int("updatedBy"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// ─── Blog Posts ────────────────────────────────────────────────────────────────
export const blogPosts = mysqlTable("blog_posts", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  title: varchar("title", { length: 500 }).notNull(),
  excerpt: text("excerpt"),
  content: longtext("content").notNull(),
  htmlContent: longtext("htmlContent"),
  featuredImageUrl: varchar("featuredImageUrl", { length: 2048 }),
  category: varchar("category", { length: 128 }),
  tags: json("tags"),
  author: varchar("author", { length: 255 }).default("JioCommerce Team"),
  metaTitle: varchar("metaTitle", { length: 255 }),
  metaDescription: varchar("metaDescription", { length: 500 }),
  keywords: json("keywords"),
  seoScore: int("seoScore").default(0),
  geoTargets: json("geoTargets"),
  geoRelevance: varchar("geoRelevance", { length: 128 }),
  faqSchema: json("faqSchema"),
  answerSnippets: json("answerSnippets"),
  structuredData: json("structuredData"),
  sourceTopics: json("sourceTopics"),
  sourceUrls: json("sourceUrls"),
  generationPrompt: longtext("generationPrompt"),
  sectionImages: json("sectionImages"),  // Record<string, string> — sectionHeading → image URL
  isAutoGenerated: boolean("isAutoGenerated").default(true),
  readTimeMinutes: int("readTimeMinutes").default(5),
  wordCount: int("wordCount").default(0),
  status: mysqlEnum("status", ["draft", "review", "scheduled", "published", "archived"]).default("draft"),
  scheduledFor: timestamp("scheduledFor"),
  publishedAt: timestamp("publishedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// ─── Content Topics ────────────────────────────────────────────────────────────
export const contentTopics = mysqlTable("content_topics", {
  id: int("id").autoincrement().primaryKey(),
  topic: varchar("topic", { length: 500 }).notNull(),
  category: varchar("category", { length: 128 }),
  source: varchar("source", { length: 255 }),
  sourceUrl: varchar("sourceUrl", { length: 2048 }),
  relevanceScore: int("relevanceScore").default(50),
  keywords: json("keywords"),
  competitorContent: longtext("competitorContent"),
  isUsed: boolean("isUsed").default(false),
  usedAt: timestamp("usedAt"),
  usedInBlogId: int("usedInBlogId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ─── Dynamic Pages ─────────────────────────────────────────────────────────────
export const dynamicPages = mysqlTable("dynamic_pages", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  title: varchar("title", { length: 500 }).notNull(),
  navCategory: mysqlEnum("navCategory", ["platform", "solutions", "resources", "editions", "company"]).notNull(),
  heroTitle: varchar("heroTitle", { length: 500 }),
  heroHighlight: varchar("heroHighlight", { length: 255 }),
  heroSubtitle: text("heroSubtitle"),
  heroBadge: varchar("heroBadge", { length: 128 }),
  heroGradient: varchar("heroGradient", { length: 64 }).default("blue"),
  heroStats: json("heroStats"),
  sectionsJson: json("sectionsJson"),
  metaTitle: varchar("metaTitle", { length: 255 }),
  metaDescription: varchar("metaDescription", { length: 500 }),
  keywords: json("keywords"),
  structuredData: json("structuredData"),
  sourceUrl: varchar("sourceUrl", { length: 2048 }),
  isAutoGenerated: boolean("isAutoGenerated").default(true),
  status: mysqlEnum("status", ["draft", "review", "published", "archived"]).default("draft"),
  publishedAt: timestamp("publishedAt"),
  lastRefreshedAt: timestamp("lastRefreshedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// ─── Homepage Content ──────────────────────────────────────────────────────────
export const homepageContent = mysqlTable("homepage_content", {
  id: int("id").autoincrement().primaryKey(),
  sectionKey: varchar("sectionKey", { length: 128 }).notNull().unique(),
  sectionType: mysqlEnum("sectionType", ["hero", "stats", "product_tabs", "services", "extensions", "blog_carousel", "newsletter", "testimonials", "cta"]).notNull(),
  title: varchar("title", { length: 500 }),
  subtitle: text("subtitle"),
  contentJson: json("contentJson"),
  isActive: boolean("isActive").default(true),
  position: int("position").default(0),
  lastRefreshedAt: timestamp("lastRefreshedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// ─── Nav Items ─────────────────────────────────────────────────────────────────
export const navItems = mysqlTable("nav_items", {
  id: int("id").autoincrement().primaryKey(),
  label: varchar("label", { length: 255 }).notNull(),
  href: varchar("href", { length: 255 }).notNull(),
  category: mysqlEnum("category", ["platform", "solutions", "resources", "editions", "company", "top_level"]).notNull(),
  parentId: int("parentId"),
  position: int("position").default(0),
  description: text("description"),
  icon: varchar("icon", { length: 64 }),
  isAutoGenerated: boolean("isAutoGenerated").default(false),
  isVisible: boolean("isVisible").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// ─── Email Digests ─────────────────────────────────────────────────────────────
export const emailDigests = mysqlTable("email_digests", {
  id: int("id").autoincrement().primaryKey(),
  recipientEmail: varchar("recipientEmail", { length: 320 }).notNull(),
  digestType: mysqlEnum("digestType", ["daily_summary", "error_alert", "success_report"]).notNull(),
  subject: varchar("subject", { length: 255 }).notNull(),
  content: longtext("content"),
  metadata: json("metadata"),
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
export const updateLogEntries = mysqlTable("update_log_entries", {
  id: int("id").autoincrement().primaryKey(),
  slackMessageTs: varchar("slackMessageTs", { length: 64 }).notNull().unique(),
  slackChannelId: varchar("slackChannelId", { length: 64 }).notNull().default("C024F70G3"),
  slackPermalink: text("slackPermalink"),
  title: varchar("title", { length: 512 }).notNull(),
  summary: text("summary").notNull(),
  fullContent: longtext("fullContent").notNull(),
  category: varchar("category", { length: 128 }).notNull().default("Product Update"),
  product: varchar("product", { length: 256 }),
  version: varchar("version", { length: 64 }),
  author: varchar("author", { length: 256 }),
  authorSlackId: varchar("authorSlackId", { length: 64 }),
  team: json("team"),
  links: json("links"),
  tags: json("tags"),
  publishedAt: timestamp("publishedAt").notNull(),
  isPublished: boolean("isPublished").notNull().default(true),
  displayTitle: varchar("displayTitle", { length: 512 }),
  displaySummary: text("displaySummary"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UpdateLogEntry = typeof updateLogEntries.$inferSelect;
export type InsertUpdateLogEntry = typeof updateLogEntries.$inferInsert;

// ─── Trusted Brands ────────────────────────────────────────────────────────────
export const trustedBrands = mysqlTable("trusted_brands", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  logoUrl: text("logoUrl"),
  websiteUrl: varchar("websiteUrl", { length: 2048 }),
  displayOrder: int("displayOrder").notNull().default(0),
  isActive: boolean("isActive").notNull().default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type TrustedBrand = typeof trustedBrands.$inferSelect;
export type InsertTrustedBrand = typeof trustedBrands.$inferInsert;

// ─── Newsletter Subscribers ────────────────────────────────────────────────────
export const newsletterSubscribers = mysqlTable("newsletter_subscribers", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  isActive: boolean("isActive").notNull().default(true),
  unsubscribeToken: varchar("unsubscribeToken", { length: 128 }).notNull(),
  subscribedAt: timestamp("subscribedAt").defaultNow().notNull(),
  unsubscribedAt: timestamp("unsubscribedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;
export type InsertNewsletterSubscriber = typeof newsletterSubscribers.$inferInsert;

// ─── Newsletter Campaigns ──────────────────────────────────────────────────────
export const newsletterCampaigns = mysqlTable("newsletter_campaigns", {
  id: int("id").autoincrement().primaryKey(),
  subject: varchar("subject", { length: 500 }).notNull(),
  periodLabel: varchar("periodLabel", { length: 128 }),   // e.g. "Mar 1–15, 2026"
  csvSlackTs: varchar("csvSlackTs", { length: 64 }),       // Slack message ts of the CSV upload
  csvFileName: varchar("csvFileName", { length: 255 }),
  parsedData: json("parsedData"),                          // structured metrics from CSV
  htmlContent: longtext("htmlContent"),                    // rendered email HTML
  status: mysqlEnum("status", ["draft", "sending", "sent", "failed"]).notNull().default("draft"),
  recipientCount: int("recipientCount").default(0),
  sentCount: int("sentCount").default(0),
  failedCount: int("failedCount").default(0),
  scheduledFor: timestamp("scheduledFor"),
  sentAt: timestamp("sentAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type NewsletterCampaign = typeof newsletterCampaigns.$inferSelect;
export type InsertNewsletterCampaign = typeof newsletterCampaigns.$inferInsert;

// ─── Newsletter Send Log ───────────────────────────────────────────────────────
export const newsletterSendLog = mysqlTable("newsletter_send_log", {
  id: int("id").autoincrement().primaryKey(),
  campaignId: int("campaignId").notNull(),
  subscriberId: int("subscriberId").notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  status: mysqlEnum("status", ["sent", "failed", "bounced"]).notNull().default("sent"),
  errorMessage: text("errorMessage"),
  sentAt: timestamp("sentAt").defaultNow().notNull(),
  // Open tracking
  trackingToken: varchar("trackingToken", { length: 128 }),  // unique per send-log row
  openCount: int("openCount").notNull().default(0),
  firstOpenedAt: timestamp("firstOpenedAt"),
  lastOpenedAt: timestamp("lastOpenedAt"),
});
export type NewsletterSendLog = typeof newsletterSendLog.$inferSelect;

// ─── Newsletter Scheduled Sends ────────────────────────────────────────────────
export const newsletterScheduledSends = mysqlTable("newsletter_scheduled_sends", {
  id: int("id").autoincrement().primaryKey(),
  campaignId: int("campaignId").notNull(),
  scheduledFor: timestamp("scheduledFor").notNull(),   // UTC timestamp to fire
  status: mysqlEnum("status", ["pending", "fired", "cancelled"]).notNull().default("pending"),
  firedAt: timestamp("firedAt"),
  cancelledAt: timestamp("cancelledAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type NewsletterScheduledSend = typeof newsletterScheduledSends.$inferSelect;

// ─── Newsletter Platform Highlights ───────────────────────────────────────────
export const newsletterPlatformHighlights = mysqlTable("newsletter_platform_highlights", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  subtitle: varchar("subtitle", { length: 255 }),
  description: text("description").notNull(),
  imageUrl: text("imageUrl"),                          // CDN URL for the hero image
  ctaText: varchar("ctaText", { length: 128 }).default("Learn More"),
  ctaUrl: varchar("ctaUrl", { length: 2048 }),
  featureKey: varchar("featureKey", { length: 128 }).notNull().unique(), // e.g. "omni-pos", "ai-commerce"
  displayOrder: int("displayOrder").notNull().default(0),
  isActive: boolean("isActive").notNull().default(true),
  usedCount: int("usedCount").notNull().default(0),
  lastUsedAt: timestamp("lastUsedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type PlatformHighlight = typeof newsletterPlatformHighlights.$inferSelect;
export type InsertPlatformHighlight = typeof newsletterPlatformHighlights.$inferInsert;

// ─── Demo Requests ─────────────────────────────────────────────────────────────
export const demoRequests = mysqlTable("demo_requests", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  company: varchar("company", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 32 }),
  message: text("message"),
  source: varchar("source", { length: 128 }).default("website"),
  status: mysqlEnum("status", ["new", "contacted", "qualified", "closed"]).notNull().default("new"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type DemoRequest = typeof demoRequests.$inferSelect;
export type InsertDemoRequest = typeof demoRequests.$inferInsert;
