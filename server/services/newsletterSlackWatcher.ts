/**
 * Newsletter Slack Watcher
 *
 * Polls the #for-jcpnewsletter channel (C0AMP1K4W3T) via the local
 * manus-mcp-cli gRPC server — no SLACK_BOT_TOKEN required.
 *
 * Flow:
 *  1. Read channel messages via slack_read_channel MCP tool
 *  2. For each message that contains a CSV file attachment:
 *     a. Extract the file ID from the permalink URL
 *     b. Download the CSV content via slack_search_public_and_private (file search)
 *        or by constructing the download URL and fetching via the MCP proxy
 *  3. Parse the CSV into PerformanceMetrics
 *  4. Create a newsletter_campaigns draft row in the DB
 */

import { getDb } from "../db";
import { newsletterCampaigns } from "../../drizzle/schema";
import { eq, desc } from "drizzle-orm";
import { callSlackTool } from "./mcpClient";

const NEWSLETTER_CHANNEL_ID = "C0AMP1K4W3T";

// ─── Types ─────────────────────────────────────────────────────────────────────

export interface PerformanceMetrics {
  gross: {
    revenue: number;
    orders: number;
    users: number;
    aov: number;
    asp: number;
  };
  net: {
    revenue: number;
    orders: number;
    users: number;
    aov: number;
    asp: number;
  };
  orderWise: {
    completelyFulfilled: number;
    completelyUnfulfilled: number;
    partialFulfilled: number;
    partialUnfulfilled: number;
    shipped: number;
  };
  bagWise: {
    placed: number;
    inTransit: number;
    cancelledByCustomer: number;
    cancelledBySeller: number;
    retRto: number;
    refunds: number;
    delivered: number;
  };
  periodLabel?: string;
  rawRows?: Record<string, string>[];
}

// ─── CSV Parser ────────────────────────────────────────────────────────────────

function parseNumber(val: string | undefined): number {
  if (!val) return 0;
  const cleaned = val.replace(/[,\s₹$%]/g, "").trim();
  return parseFloat(cleaned) || 0;
}

function findRow(
  rows: Record<string, string>[],
  ...keys: string[]
): Record<string, string> | undefined {
  return rows.find((r) => {
    const rowKey = Object.values(r)[0]?.toLowerCase().trim() ?? "";
    return keys.some((k) => rowKey.includes(k.toLowerCase()));
  });
}

function getVal(row: Record<string, string> | undefined, colIndex: number): string {
  if (!row) return "0";
  const vals = Object.values(row);
  return vals[colIndex] ?? "0";
}

export function parseNewsletterCsv(csvText: string): PerformanceMetrics {
  const lines = csvText.split(/\r?\n/).filter((l) => l.trim());

  const rows: Record<string, string>[] = [];
  let headers: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    if (i === 0) {
      headers = cols;
    } else {
      const row: Record<string, string> = {};
      cols.forEach((v, idx) => {
        row[headers[idx] ?? `col_${idx}`] = v;
      });
      rows.push(row);
    }
  }

  const periodLabel = headers[0] || "Performance Summary";

  const V = 1; // value column index

  const metrics: PerformanceMetrics = {
    gross: {
      revenue: parseNumber(getVal(findRow(rows, "gross revenue", "gross rev"), V)),
      orders: parseNumber(getVal(findRow(rows, "gross order", "gross ord"), V)),
      users: parseNumber(getVal(findRow(rows, "gross user"), V)),
      aov: parseNumber(getVal(findRow(rows, "gross aov"), V)),
      asp: parseNumber(getVal(findRow(rows, "gross asp"), V)),
    },
    net: {
      revenue: parseNumber(getVal(findRow(rows, "net revenue", "net rev"), V)),
      orders: parseNumber(getVal(findRow(rows, "net order", "net ord"), V)),
      users: parseNumber(getVal(findRow(rows, "net user"), V)),
      aov: parseNumber(getVal(findRow(rows, "net aov"), V)),
      asp: parseNumber(getVal(findRow(rows, "net asp"), V)),
    },
    orderWise: {
      completelyFulfilled: parseNumber(
        getVal(findRow(rows, "completely fulfilled", "comp fulfilled"), V)
      ),
      completelyUnfulfilled: parseNumber(
        getVal(findRow(rows, "completely unfulfilled", "comp unfulfilled"), V)
      ),
      partialFulfilled: parseNumber(
        getVal(findRow(rows, "partial fulfilled", "partial ful"), V)
      ),
      partialUnfulfilled: parseNumber(
        getVal(findRow(rows, "partial unfulfilled", "partial unf"), V)
      ),
      shipped: parseNumber(getVal(findRow(rows, "shipped"), V)),
    },
    bagWise: {
      placed: parseNumber(getVal(findRow(rows, "placed"), V)),
      inTransit: parseNumber(getVal(findRow(rows, "in transit", "intransit"), V)),
      cancelledByCustomer: parseNumber(
        getVal(findRow(rows, "cancelled by customer", "cancel cust"), V)
      ),
      cancelledBySeller: parseNumber(
        getVal(findRow(rows, "cancelled by seller", "cancel sell"), V)
      ),
      retRto: parseNumber(getVal(findRow(rows, "ret / rto", "ret/rto", "rto"), V)),
      refunds: parseNumber(getVal(findRow(rows, "refund"), V)),
      delivered: parseNumber(getVal(findRow(rows, "delivered"), V)),
    },
    periodLabel,
    rawRows: rows,
  };

  return metrics;
}

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

// ─── Slack Channel Reader ──────────────────────────────────────────────────────

interface ChannelMessage {
  ts: string;
  fileName?: string;
  fileId?: string;
}

/**
 * Parse the MCP slack_read_channel markdown output into structured messages.
 * Output format:
 *   === Message from NAME (ID) at DATE ===
 *   Message TS: 1234567890.123456
 *   Files: filename.csv
 */
function parseChannelMessages(markdown: string): ChannelMessage[] {
  const messages: ChannelMessage[] = [];
  const blocks = markdown.split(/===\s+Message from/).filter((b) => b.trim());

  for (const block of blocks) {
    const tsMatch = block.match(/Message TS:\s*([\d.]+)/);
    if (!tsMatch) continue;

    const ts = tsMatch[1];
    const filesMatch = block.match(/Files:\s*(.+)/);
    const fileName = filesMatch ? filesMatch[1].trim() : undefined;

    messages.push({ ts, fileName });
  }

  return messages;
}

/**
 * Parse file IDs from the MCP slack_search_public_and_private file search output.
 * Permalink format: https://gofynd.slack.com/files/USER_ID/FILE_ID/filename
 */
function parseFileIds(markdown: string): Map<string, string> {
  // Map: filename → fileId
  const fileMap = new Map<string, string>();
  const permalinkRegex =
    /Permalink:\s*\[link\]\(https:\/\/[^/]+\/files\/[^/]+\/(F[A-Z0-9]+)\/([^)]+)\)/g;

  let match;
  while ((match = permalinkRegex.exec(markdown)) !== null) {
    const fileId = match[1];
    const filename = match[2].toLowerCase();
    fileMap.set(filename, fileId);
    fileMap.set(fileId, fileId); // also index by ID
  }

  return fileMap;
}

/**
 * Download CSV content for a given file ID using the MCP search tool.
 * The search tool returns file content for text files.
 */
async function downloadCsvViaSearch(fileId: string): Promise<string | null> {
  try {
    // Use slack_search_public_and_private with file ID filter
    const result = await callSlackTool("slack_search_public_and_private", {
      query: `in:for-jcpnewsletter type:spreadsheets`,
      content_types: "files",
      limit: 20,
      sort: "timestamp",
      sort_dir: "desc",
    });

    // The search result includes Content sections for text files
    // Split by Result blocks and find the one with our file ID
    const blocks = result.split(/###\s+Result\s+\d+\s+of\s+\d+/);
    for (const block of blocks) {
      if (block.includes(fileId)) {
        const contentMatch = block.match(/Content:\s*\n([\s\S]+?)(?:\n---|\n###|$)/);
        if (contentMatch) {
          const content = contentMatch[1].trim();
          // If content is just the filename, the file content wasn't returned
          if (content && !content.match(/^[A-Za-z0-9_\-. ]+\.csv$/)) {
            return content;
          }
        }
      }
    }
  } catch (err) {
    console.error("[NewsletterWatcher] Search download failed:", err);
  }
  return null;
}

/**
 * Try to get CSV content by reading the channel messages and looking for
 * inline file content in the message text.
 */
async function downloadCsvViaReadChannel(
  channelId: string,
  messageTs: string
): Promise<string | null> {
  try {
    // Read the specific message thread
    const result = await callSlackTool("slack_read_thread", {
      channel_id: channelId,
      thread_ts: messageTs,
    });

    // Look for CSV content in the response
    if (result && result.includes(",") && result.split("\n").length > 3) {
      // Heuristic: if there are many commas and newlines, it might be CSV content
      const lines = result.split("\n").filter((l) => l.includes(","));
      if (lines.length > 5) {
        return lines.join("\n");
      }
    }
  } catch (err) {
    // Thread read might fail if it's not a thread
  }
  return null;
}

// ─── Main Watcher ──────────────────────────────────────────────────────────────

export async function watchNewsletterChannel(): Promise<{
  found: number;
  created: number;
  skipped: number;
  errors: string[];
}> {
  const db = await getDb();
  if (!db) return { found: 0, created: 0, skipped: 0, errors: ["DB not available"] };

  const errors: string[] = [];
  let found = 0;
  let created = 0;
  let skipped = 0;

  try {
    // Step 1: Read channel messages via MCP
    console.log("[NewsletterWatcher] Reading channel messages via MCP...");
    const channelResult = await callSlackTool("slack_read_channel", {
      channel_id: NEWSLETTER_CHANNEL_ID,
      limit: 20,
    });

    const messages = parseChannelMessages(channelResult);
    const csvMessages = messages.filter(
      (m) => m.fileName && m.fileName.toLowerCase().endsWith(".csv")
    );

    console.log(
      `[NewsletterWatcher] Found ${csvMessages.length} messages with CSV files`
    );

    // Step 2: Search for file IDs (needed to identify files uniquely)
    let fileSearchResult = "";
    try {
      fileSearchResult = await callSlackTool("slack_search_public_and_private", {
        query: "in:for-jcpnewsletter type:spreadsheets",
        content_types: "files",
        limit: 20,
        sort: "timestamp",
        sort_dir: "desc",
      });
    } catch (err) {
      console.warn("[NewsletterWatcher] File search failed:", err);
    }

    const fileIdMap = parseFileIds(fileSearchResult);

    for (const msg of csvMessages) {
      found++;

      // Check if already processed (by Slack message ts)
      const existing = await db
        .select({ id: newsletterCampaigns.id })
        .from(newsletterCampaigns)
        .where(eq(newsletterCampaigns.csvSlackTs, msg.ts))
        .limit(1);

      if (existing.length > 0) {
        skipped++;
        continue;
      }

      try {
        // Try to get CSV content
        let csvText: string | null = null;

        // Method 1: Try to get file content from the search result
        if (msg.fileName) {
          const normalizedName = msg.fileName.toLowerCase().replace(/\s+/g, "_");
          const fileId = fileIdMap.get(normalizedName) || fileIdMap.get(msg.fileName);

          if (fileId) {
            csvText = await downloadCsvViaSearch(fileId);
          }
        }

        // Method 2: If content not available, create a placeholder campaign
        // that records the file metadata so the admin can manually trigger re-sync
        if (!csvText) {
          console.log(
            `[NewsletterWatcher] CSV content not available for ${msg.fileName} (ts: ${msg.ts}), creating placeholder`
          );

          // Create a placeholder campaign with the file metadata
          const now = new Date();
          const subject = `JCP Newsletter — ${now.toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric",
          })} [Pending CSV Parse]`;

          await db.insert(newsletterCampaigns).values({
            subject,
            periodLabel: msg.fileName || "Pending",
            csvSlackTs: msg.ts,
            csvFileName: msg.fileName || "unknown.csv",
            parsedData: {
              _pending: true,
              _fileName: msg.fileName,
              _slackTs: msg.ts,
              _note: "CSV content could not be downloaded automatically. Please re-upload or manually trigger sync.",
            } as unknown as Record<string, unknown>,
            status: "draft",
          });

          created++;
          console.log(
            `[NewsletterWatcher] Created placeholder campaign for ${msg.fileName} (ts: ${msg.ts})`
          );
          continue;
        }

        // Parse the CSV
        const metrics = parseNewsletterCsv(csvText);

        // Generate subject line
        const now = new Date();
        const subject = `JCP Newsletter — ${
          metrics.periodLabel ||
          now.toLocaleDateString("en-IN", { month: "long", year: "numeric" })
        }`;

        // Create campaign draft
        await db.insert(newsletterCampaigns).values({
          subject,
          periodLabel: metrics.periodLabel,
          csvSlackTs: msg.ts,
          csvFileName: msg.fileName,
          parsedData: metrics as unknown as Record<string, unknown>,
          status: "draft",
        });

        created++;
        console.log(
          `[NewsletterWatcher] Created campaign draft from ${msg.fileName} (ts: ${msg.ts})`
        );
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : String(err);
        errors.push(`Failed to process ${msg.fileName}: ${errMsg}`);
        console.error(
          `[NewsletterWatcher] Error processing ${msg.fileName}:`,
          err
        );
      }
    }
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : String(err);
    errors.push(errMsg);
    console.error("[NewsletterWatcher] Fatal error:", err);
  }

  return { found, created, skipped, errors };
}
