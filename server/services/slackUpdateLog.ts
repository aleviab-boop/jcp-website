/**
 * Slack Update Log Sync Service
 * Fetches release notes from Slack #general channel (C024F70G3),
 * parses them into structured entries, and stores them in the DB.
 */

import { execSync } from "child_process";
import { eq, desc } from "drizzle-orm";
import { getDb } from "../db";
import { updateLogEntries, systemConfig, InsertUpdateLogEntry } from "../../drizzle/schema";

const SLACK_CHANNEL_ID = "C024F70G3";
const SLACK_CHANNEL_NAME = "#general";

// ─── MCP Caller ─────────────────────────────────────────────────────────────

function callSlackMCP(tool: string, input: Record<string, unknown>): string {
  try {
    const inputJson = JSON.stringify(input).replace(/'/g, "'\\''");
    const result = execSync(
      `manus-mcp-cli tool call ${tool} --server slack --input '${inputJson}'`,
      { encoding: "utf8", timeout: 30000, maxBuffer: 10 * 1024 * 1024 }
    );
    // Extract JSON result from the output
    const jsonMatch = result.match(/Tool execution result:\n([\s\S]+)/);
    return jsonMatch ? jsonMatch[1].trim() : result;
  } catch (err: unknown) {
    const error = err as { stdout?: string; stderr?: string; message?: string };
    console.error(`[SlackSync] MCP call failed for ${tool}:`, error?.message);
    return error?.stdout || "";
  }
}

// ─── Slack Message Fetcher ───────────────────────────────────────────────────

interface SlackMessage {
  ts: string;
  text: string;
  user: string;
  userName: string;
  permalink?: string;
  replyCount?: number;
}

async function fetchSlackReleaseNotes(limit = 50, afterTs?: number): Promise<SlackMessage[]> {
  console.log(`[SlackSync] Fetching messages from ${SLACK_CHANNEL_NAME}...`);

  // Build after date string for Slack search (YYYY-MM-DD)
  let afterDate: string | undefined;
  if (afterTs) {
    const d = new Date(afterTs * 1000);
    afterDate = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    console.log(`[SlackSync] Fetching messages after: ${afterDate}`);
  }

  // Use slack_search_public_and_private to access all channels
  // Run multiple queries to maximise coverage across different release note formats
  const baseQueries = [
    `Release Note in:${SLACK_CHANNEL_NAME}`,
    `"Release Update" in:${SLACK_CHANNEL_NAME}`,
    `"New Integration" in:${SLACK_CHANNEL_NAME}`,
    `"What's New" in:${SLACK_CHANNEL_NAME}`,
    `Introducing in:${SLACK_CHANNEL_NAME}`,
  ];
  // Append after: date filter to each query when provided
  const queries = afterDate
    ? baseQueries.map((q) => `${q} after:${afterDate}`)
    : baseQueries;

  const seenTs = new Set<string>();
  const messages: SlackMessage[] = [];

  for (const query of queries) {
    const searchResult = callSlackMCP("slack_search_public_and_private", {
      query,
      channel_types: "public_channel,private_channel",
      sort: "timestamp",
      sort_dir: "desc",
      limit: Math.ceil(limit / baseQueries.length),
      include_context: false,
    });

    // The MCP returns a markdown string; split on ### Result N of M headers
    const blocks = searchResult.split(/###\s+Result\s+\d+\s+of\s+\d+/).filter((b) => b.trim());

    for (const block of blocks) {
      // Strip context sections (Context before/after) — these are surrounding messages,
      // not the actual matched message, and we don't want to parse them as release notes
      const mainBlock = block
        .replace(/Context before:[\s\S]*?(?=Context after:|$)/i, "")
        .replace(/Context after:[\s\S]*/i, "");

      const tsMatch = mainBlock.match(/Message_ts:\s*([\d.]+)/);
      if (!tsMatch) continue;
      const ts = tsMatch[1];
      if (seenTs.has(ts)) continue; // deduplicate across queries

      const fromMatch = mainBlock.match(/From:\s*(.+?)\s*\(ID:\s*(U[A-Z0-9]+)\)/);
      const permalinkMatch = mainBlock.match(/Permalink:\s*\[link\]\(([^)]+)\)/);

      // Text follows the "Text:" marker; capture everything until end of main block
      const textMatch = mainBlock.match(/Text:\s*([\s\S]+)/);
      if (!textMatch) continue;

      const text = textMatch[1].trim();
      if (!text || text.length < 20) continue;

      seenTs.add(ts);
      messages.push({
        ts,
        text,
        user: fromMatch?.[2] || "unknown",
        userName: fromMatch?.[1] || "Unknown",
        permalink: permalinkMatch?.[1],
      });
    }
  }

  // Sort by timestamp descending (newest first)
  messages.sort((a, b) => parseFloat(b.ts) - parseFloat(a.ts));

  console.log(`[SlackSync] Found ${messages.length} release note messages`);
  return messages;
}

// ─── Message Parser ──────────────────────────────────────────────────────────

interface ParsedReleaseNote {
  title: string;
  summary: string;
  fullContent: string;
  category: string;
  product: string | null;
  version: string | null;
  author: string;
  authorSlackId: string;
  team: { role: string; name: string }[];
  links: { label: string; url: string }[];
  tags: string[];
  publishedAt: Date;
  slackPermalink: string | null;
}

function decodeUnicodeEscapes(text: string): string {
  // Decode JSON-style unicode escapes like \u2019 → ' and \u2014 → —
  // Also decode common escape sequences like \n, \t, \r
  return text
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) =>
      String.fromCharCode(parseInt(hex, 16))
    )
    .replace(/\\n/g, "\n")
    .replace(/\\t/g, "\t")
    .replace(/\\r/g, "");
}

function cleanSlackText(text: string): string {
  return decodeUnicodeEscapes(text)
    .replace(/&amp;/g, "&")   // HTML entities
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/<@[A-Z0-9]+\|([^>]+)>/g, "@$1") // User mentions
    .replace(/<@[A-Z0-9]+>/g, "@user") // User mentions without name
    .replace(/<!channel>/g, "")   // strip @channel noise
    .replace(/<!here>/g, "")
    .replace(/<([^|>]+)\|([^>]+)>/g, "$2") // Links with label
    .replace(/<(https?:\/\/[^>]+)>/g, "$1") // Plain links
    .replace(/:[a-z0-9_-]+:/g, "") // Emoji codes (including custom like :kaily-character:, :fyndnew:)
    .replace(/\*([^*]+)\*/g, "$1") // Bold
    .replace(/_([^_]+)_/g, "$1") // Italic
    .replace(/`([^`]+)`/g, "$1") // Code
    .replace(/\n{3,}/g, "\n\n") // Multiple newlines
    .replace(/^[@\s]+/, "")  // Strip leading @channel / @here / whitespace
    .trim();
}

/**
 * Strip team attribution lines from Slack text.
 * Removes lines like "Dev: @Name", "QA Team: @Name", "Team" section headers,
 * separator lines (---), and any line that is purely an @mention.
 */
function stripAttributionLines(text: string): string {
  const attributionPrefixes = [
    /^dev\s*:/i,
    /^qa\s*(team)?\s*:/i,
    /^collab\s*:/i,
    /^designer\s*:/i,
    /^em\s*:/i,
    /^pm\s*:/i,
    /^lead\s*:/i,
    /^team\s*:/i,
    /^team\s*$/i,
    /^research\s*(and\s*development)?\s*:/i,
    /^ml\s*(engineering)?\s*:/i,
    /^qc\s*:/i,
    /^data\s*annotation\s*:/i,
    /^engineering\s*:/i,
    /^product\s*(manager|owner)?\s*:/i,
    /^design\s*:/i,
    /^backend\s*:/i,
    /^frontend\s*:/i,
    /^infra\s*:/i,
    /^devops\s*:/i,
    /^testing\s*:/i,
    /^owner\s*:/i,
    /^manager\s*:/i,
    /^architect\s*:/i,
    /^analyst\s*:/i,
    /^-{3,}/,          // separator lines ---
    /^\s*@\w+/,        // lines starting with @mention
  ];

  const lines = text.split("\n");
  const filtered = lines.filter(line => {
    const trimmed = line.trim();
    return !attributionPrefixes.some(re => re.test(trimmed));
  });

  // Collapse multiple consecutive blank lines
  const collapsed: string[] = [];
  let lastBlank = false;
  for (const line of filtered) {
    const isBlank = line.trim() === "";
    if (isBlank && lastBlank) continue;
    collapsed.push(line);
    lastBlank = isBlank;
  }
  return collapsed.join("\n").trim();
}

function extractTitle(text: string): string {
  text = decodeUnicodeEscapes(text);

  // Try to find "Release Note: <title>" or "Release Note - <title>" or "Release Note — <title>"
  // The title may be preceded by emoji codes like :rocket: :art:
  const releaseNoteMatch = text.match(
    /Release Note[:\-–—]\s*(?::[a-z0-9_-]+:\s*)*([^\n]+)/i
  );
  if (releaseNoteMatch) {
    const raw = releaseNoteMatch[1];
    const cleaned = cleanSlackText(raw)
      .replace(/^[:\-–—\s]+/, "")  // strip leading punctuation
      .split("\n")[0]
      .trim();
    if (cleaned.length > 3) return cleaned.substring(0, 200);
  }

  // Try "Introducing <feature>"
  const introducingMatch = text.match(/Introducing\s+([^\n]+)/i);
  if (introducingMatch) {
    return cleanSlackText(introducingMatch[1]).trim().substring(0, 200);
  }

  // Try first non-empty meaningful line (skip @channel, emoji-only lines)
  const lines = text.split("\n").map((l) => cleanSlackText(l).trim());
  const firstMeaningful = lines.find((l) => l.length > 10 && !l.startsWith("@") && !l.startsWith("http"));
  return (firstMeaningful || "Product Update").substring(0, 200);
}

function extractProduct(text: string, title: string): string | null {
  // JCP products
  const products = [
    "Boltic", "Store OS", "Kaily", "Academy", "Theme Editor",
    "Magic Canvas", "Pixelbin", "Retail Account", "JCP", "JioCommerce",
    "OmniPOS", "Endless Aisle", "Create", "Snap",
    "Inventory", "Order Management", "Catalog", "Warehouse", "Citadel",
  ];
  const combined = `${title} ${text}`.toLowerCase();
  for (const product of products) {
    if (combined.includes(product.toLowerCase())) return product;
  }
  return null;
}

function extractCategory(text: string, title: string): string {
  const combined = `${title} ${text}`.toLowerCase();
  if (combined.includes("ai") || combined.includes("machine learning") || combined.includes("llm")) return "AI & ML";
  if (combined.includes("security") || combined.includes("mdm") || combined.includes("compliance")) return "Security";
  if (combined.includes("api") || combined.includes("integration") || combined.includes("sdk")) return "API & Integrations";
  if (combined.includes("performance") || combined.includes("uptime") || combined.includes("latency")) return "Performance";
  if (combined.includes("billing") || combined.includes("pricing") || combined.includes("token") || combined.includes("plan")) return "Billing & Plans";
  if (combined.includes("ui") || combined.includes("design") || combined.includes("editor") || combined.includes("theme")) return "UI/UX";
  if (combined.includes("analytics") || combined.includes("dashboard") || combined.includes("report")) return "Analytics";
  if (combined.includes("order") || combined.includes("fulfillment") || combined.includes("shipping")) return "Order Management";
  if (combined.includes("inventory") || combined.includes("warehouse") || combined.includes("stock")) return "Inventory";
  if (combined.includes("store") || combined.includes("pos") || combined.includes("in-store")) return "In-Store Commerce";
  return "Product Update";
}

function extractTeam(text: string): { role: string; name: string }[] {
  const team: { role: string; name: string }[] = [];
  const teamSection = text.match(/Team[:\s]*([\s\S]+?)(?=\n\n|\n:|\nSpecial|$)/i);
  if (!teamSection) return team;

  const lines = teamSection[1].split("\n");
  for (const line of lines) {
    const roleMatch = line.match(/([A-Za-z\s]+):\s*<@[A-Z0-9]+\|([^>]+)>/);
    if (roleMatch) {
      team.push({ role: roleMatch[1].trim(), name: roleMatch[2].trim() });
    }
  }
  return team;
}

function extractLinks(text: string): { label: string; url: string }[] {
  const links: { label: string; url: string }[] = [];
  const linkRegex = /<([^|>]+)\|([^>]+)>/g;
  let match;
  while ((match = linkRegex.exec(text)) !== null) {
    const url = match[1];
    const label = match[2];
    if (url.startsWith("http") && !url.includes("slack.com")) {
      links.push({ label: cleanSlackText(label), url });
    }
  }
  // Also plain URLs
  const plainUrlRegex = /<(https?:\/\/[^>]+)>/g;
  while ((match = plainUrlRegex.exec(text)) !== null) {
    const url = match[1];
    if (!url.includes("slack.com") && !links.find((l) => l.url === url)) {
      links.push({ label: url.replace(/https?:\/\//, "").split("/")[0], url });
    }
  }
  return links.slice(0, 10);
}

function extractTags(text: string, title: string, product: string | null): string[] {
  const tags = new Set<string>();
  if (product) tags.add(product);

  const keywords = [
    "AI", "automation", "API", "integration", "performance", "security",
    "billing", "analytics", "mobile", "dashboard", "editor", "theme",
    "order", "inventory", "fulfillment", "store", "POS", "checkout",
  ];
  const combined = `${title} ${text}`.toLowerCase();
  for (const kw of keywords) {
    if (combined.includes(kw.toLowerCase())) tags.add(kw);
  }
  return Array.from(tags).slice(0, 8);
}

function extractSummary(text: string): string {
  text = decodeUnicodeEscapes(text);
  // Try to find "What's new" section
  const whatsNewMatch = text.match(/What['']s new[:\s]*([\s\S]+?)(?=\n\n:|\n:white_check_mark:|Team:|$)/i);
  if (whatsNewMatch) {
    const summary = cleanSlackText(whatsNewMatch[1]).substring(0, 400);
    return summary || cleanSlackText(text).substring(0, 300);
  }

  // Use first paragraph after title
  const lines = cleanSlackText(text).split("\n").filter((l) => l.trim().length > 20);
  return lines.slice(1, 3).join(" ").substring(0, 300) || lines[0]?.substring(0, 300) || "Product update from JCP.";
}

function parseSlackMessage(msg: SlackMessage): ParsedReleaseNote {
  // Strip attribution lines before any extraction so names never leak into stored fields
  const cleanedText = stripAttributionLines(msg.text);
  const title = extractTitle(cleanedText);
  const product = extractProduct(cleanedText, title);
  const category = extractCategory(cleanedText, title);
  const team = extractTeam(msg.text); // keep original for internal team field only
  const links = extractLinks(cleanedText);
  const tags = extractTags(cleanedText, title, product);
  const summary = extractSummary(cleanedText);
  const fullContent = cleanSlackText(cleanedText);

  // Parse timestamp to Date
  const publishedAt = new Date(parseFloat(msg.ts) * 1000);

  return {
    title,
    summary,
    fullContent,
    category,
    product,
    version: null,
    author: msg.userName,
    authorSlackId: msg.user,
    team,
    links,
    tags,
    publishedAt,
    slackPermalink: msg.permalink || null,
  };
}

// ─── DB Sync ─────────────────────────────────────────────────────────────────

export interface SlackSyncResult {
  fetched: number;
  inserted: number;
  skipped: number;
  errors: number;
  entries: Array<{ title: string; publishedAt: Date; isNew: boolean }>;
}

export async function syncSlackReleaseNotes(limit = 50): Promise<SlackSyncResult> {
  const result: SlackSyncResult = {
    fetched: 0,
    inserted: 0,
    skipped: 0,
    errors: 0,
    entries: [],
  };

  try {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // ── Read auto-publish config ──────────────────────────────────────────
    let autoPublish = true; // default: auto-publish
    try {
      const configRows = await db
        .select({ configValue: systemConfig.configValue })
        .from(systemConfig)
        .where(eq(systemConfig.configKey, "slack_update_log_auto_publish"))
        .limit(1);
      if (configRows.length > 0 && configRows[0].configValue !== null) {
        autoPublish = configRows[0].configValue === "true";
      }
    } catch {
      // Fail closed: if the setting can't be read, save entries as drafts.
      autoPublish = false;
    }
    console.log(`[SlackSync] Auto-publish: ${autoPublish}`);

    // Get the latest synced entry's Slack timestamp to use as after filter
    let afterTs: number | undefined;
    try {
      const latestEntry = await db
        .select({ slackMessageTs: updateLogEntries.slackMessageTs })
        .from(updateLogEntries)
        .orderBy(desc(updateLogEntries.publishedAt))
        .limit(1);
      if (latestEntry.length > 0 && latestEntry[0].slackMessageTs) {
        afterTs = parseFloat(latestEntry[0].slackMessageTs);
        console.log(`[SlackSync] Latest synced entry ts: ${afterTs} (${new Date(afterTs * 1000).toISOString()})`);
      }
    } catch {
      // If we can't get the latest entry, fetch without date filter
    }

    const messages = await fetchSlackReleaseNotes(limit, afterTs);
    result.fetched = messages.length;

    for (const msg of messages) {
      // Quality filter: skip messages that don't look like actual release notes
      const textLower = msg.text.toLowerCase();
      const isReleaseNote =
        textLower.includes("release note") ||
        textLower.includes("release update") ||
        textLower.includes("what\u2019s new") ||
        textLower.includes("what's new") ||
        textLower.includes("what\u2019s changed") ||
        textLower.includes("what's changed") ||
        textLower.includes("we\u2019ve introduced") ||
        textLower.includes("we've introduced") ||
        textLower.includes("we\u2019ve launched") ||
        textLower.includes("we've launched") ||
        textLower.includes("we\u2019re excited to announce") ||
        textLower.includes("we're excited to announce") ||
        textLower.includes("we\u2019re thrilled to announce") ||
        textLower.includes("we're thrilled to announce") ||
        textLower.includes("new integration") ||
        textLower.includes("now live") ||
        textLower.includes("introducing ") ||
        textLower.includes("feature release") ||
        textLower.includes("now supports") ||
        textLower.includes("we\u2019ve updated") ||
        textLower.includes("we've updated");
      // Also skip messages that are clearly not product updates
      const isNoise =
        textLower.startsWith("please share") ||
        textLower.includes("please share all") ||
        textLower.includes("wifi?") ||
        textLower.includes("weworkwifi") ||
        textLower.includes("added to review") ||
        (textLower.length < 200 && !textLower.includes("release") && !textLower.includes("introducing")) ||
        (textLower.includes("bnpl") && !textLower.includes("release"));
      if (!isReleaseNote || isNoise) {
        console.log(`[SlackSync] Skipping non-release-note message: ${msg.ts}`);
        result.skipped++;
        continue;
      }

      try {
        // Check if already synced
        const existing = await db
          .select({ id: updateLogEntries.id })
          .from(updateLogEntries)
          .where(eq(updateLogEntries.slackMessageTs, msg.ts))
          .limit(1);

        if (existing.length > 0) {
          result.skipped++;
          result.entries.push({
            title: extractTitle(msg.text),
            publishedAt: new Date(parseFloat(msg.ts) * 1000),
            isNew: false,
          });
          continue;
        }

        const parsed = parseSlackMessage(msg);

        const entry: InsertUpdateLogEntry = {
          slackMessageTs: msg.ts,
          slackChannelId: SLACK_CHANNEL_ID,
          slackPermalink: parsed.slackPermalink,
          title: parsed.title,
          summary: parsed.summary,
          fullContent: parsed.fullContent,
          category: parsed.category,
          product: parsed.product,
          version: parsed.version,
          author: parsed.author,
          authorSlackId: parsed.authorSlackId,
          team: parsed.team as unknown as null,
          links: parsed.links as unknown as null,
          tags: parsed.tags as unknown as null,
          publishedAt: parsed.publishedAt,
          isPublished: autoPublish,
        };

        await db.insert(updateLogEntries).values(entry);
        result.inserted++;
        result.entries.push({
          title: parsed.title,
          publishedAt: parsed.publishedAt,
          isNew: true,
        });

        console.log(`[SlackSync] Inserted: "${parsed.title}"`);
      } catch (err) {
        console.error(`[SlackSync] Error processing message ${msg.ts}:`, err);
        result.errors++;
      }
    }

    console.log(
      `[SlackSync] Done. Fetched: ${result.fetched}, Inserted: ${result.inserted}, Skipped: ${result.skipped}, Errors: ${result.errors}`
    );
  } catch (err) {
    console.error("[SlackSync] Fatal error:", err);
    result.errors++;
  }

  return result;
}

// ─── DB Queries ──────────────────────────────────────────────────────────────

export async function getUpdateLogEntries(options?: {
  limit?: number;
  offset?: number;
  category?: string;
  publishedOnly?: boolean;
}) {
  const db = await getDb();
  if (!db) return [];

  const query = db
    .select()
    .from(updateLogEntries)
    .orderBy(desc(updateLogEntries.publishedAt))
    .limit(options?.limit ?? 50)
    .offset(options?.offset ?? 0);

  return query;
}

export async function getUpdateLogStats() {
  const db = await getDb();
  if (!db) return { total: 0, categories: [] };

  const all = await db
    .select({
      id: updateLogEntries.id,
      category: updateLogEntries.category,
      publishedAt: updateLogEntries.publishedAt,
    })
    .from(updateLogEntries)
    .orderBy(desc(updateLogEntries.publishedAt));

  const categorySet = new Set(all.map((e) => e.category));
  const categories = Array.from(categorySet);
  return { total: all.length, categories };
}

/**
 * AI-rewrite any entries that don't yet have a displayTitle.
 * Called automatically after each Friday Slack sync.
 */
export async function rewriteNewEntries(): Promise<{ updated: number; failed: number }> {
  const { invokeLLM } = await import("../_core/llm");
  const { sql } = await import("drizzle-orm");
  const db = await getDb();
  if (!db) return { updated: 0, failed: 0 };

  const rows = await db
    .select()
    .from(updateLogEntries)
    .where(sql`${updateLogEntries.displayTitle} IS NULL`)
    .orderBy(desc(updateLogEntries.publishedAt))
    .limit(50);

  let updated = 0;
  let failed = 0;

  for (const row of rows) {
    try {
      const resp = await invokeLLM({
        messages: [
          {
            role: "system",
            content:
              "You are a product marketing writer for the JioCommerce Platform team. " +
              "Your job is to rewrite raw Slack release notes into polished public-facing product update cards. " +
              "Rules:\n" +
              "1. Title: concise, action-oriented headline (max 80 chars). Start with a verb or the feature name. No 'Release Note:' prefix.\n" +
              "2. Summary: 2-3 complete sentences (60-180 chars total) describing WHAT changed, WHY it matters, and the key benefit. Must be a full, readable paragraph — not a bullet list, not a fragment.\n" +
              "3. NEVER mention any individual person's name, Slack handle, team name, or internal codename.\n" +
              "4. Write in third-person present tense ('The platform now supports...', 'Users can now...').\n" +
              "5. Remove all emoji, bullet points, and markdown formatting from the output.\n" +
              'Return ONLY valid JSON: {"title": "...", "summary": "..."}',
          },
          {
            role: "user",
            content: `Product: ${row.product ?? "JioCommerce"}\nRaw title: ${row.title}\nRaw content:\n${row.summary.slice(0, 800)}`,
          },
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "rewrite",
            strict: true,
            schema: {
              type: "object",
              properties: {
                title: { type: "string" },
                summary: { type: "string" },
              },
              required: ["title", "summary"],
              additionalProperties: false,
            },
          },
        },
      });
      const content = resp.choices?.[0]?.message?.content;
      if (content) {
        const parsed = JSON.parse(typeof content === "string" ? content : JSON.stringify(content));
        await db
          .update(updateLogEntries)
          .set({
            displayTitle: parsed.title?.slice(0, 512) ?? row.title,
            displaySummary: parsed.summary?.slice(0, 600) ?? row.summary.slice(0, 300),
          })
          .where(eq(updateLogEntries.id, row.id));
        updated++;
      }
    } catch {
      failed++;
    }
  }

  return { updated, failed };
}
