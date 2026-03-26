/**
 * Newsletter Slack Watcher
 * Polls the #for-jcpnewsletter channel for new CSV file uploads,
 * parses the performance metrics, and creates newsletter campaigns.
 */
import { getDb } from "../db";
import { newsletterCampaigns } from "../../drizzle/schema";
import { eq, desc } from "drizzle-orm";

const NEWSLETTER_CHANNEL_ID = "C0AMP1K4W3T";
const SLACK_BOT_TOKEN = process.env.SLACK_BOT_TOKEN;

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
  const cleaned = val.replace(/[,\s₹$]/g, "").trim();
  return parseFloat(cleaned) || 0;
}

function findRow(rows: Record<string, string>[], ...keys: string[]): Record<string, string> | undefined {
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
  // Split lines, handle \r\n and \n
  const lines = csvText.split(/\r?\n/).filter((l) => l.trim());

  // Parse CSV rows (simple comma split, handles quoted fields)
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

  // Try to detect period label from filename or first column header
  const periodLabel = headers[0] || "Performance Summary";

  // Find metric rows by searching for key labels in first column
  const grossRevRow = findRow(rows, "gross revenue", "gross rev");
  const grossOrdRow = findRow(rows, "gross order", "gross ord");
  const grossUserRow = findRow(rows, "gross user");
  const grossAovRow = findRow(rows, "gross aov");
  const grossAspRow = findRow(rows, "gross asp");

  const netRevRow = findRow(rows, "net revenue", "net rev");
  const netOrdRow = findRow(rows, "net order", "net ord");
  const netUserRow = findRow(rows, "net user");
  const netAovRow = findRow(rows, "net aov");
  const netAspRow = findRow(rows, "net asp");

  const fulfilledRow = findRow(rows, "completely fulfilled", "comp fulfilled");
  const unfulfilledRow = findRow(rows, "completely unfulfilled", "comp unfulfilled");
  const partialFulRow = findRow(rows, "partial fulfilled", "partial ful");
  const partialUnfRow = findRow(rows, "partial unfulfilled", "partial unf");
  const shippedRow = findRow(rows, "shipped");

  const placedRow = findRow(rows, "placed");
  const inTransitRow = findRow(rows, "in transit", "intransit");
  const cancelCustRow = findRow(rows, "cancelled by customer", "cancel cust");
  const cancelSelRow = findRow(rows, "cancelled by seller", "cancel sell");
  const retRtoRow = findRow(rows, "ret / rto", "ret/rto", "rto");
  const refundsRow = findRow(rows, "refund");
  const deliveredRow = findRow(rows, "delivered");

  // Value column index — typically column 1 (index 1) for the current period value
  const V = 1;

  // Fallback: if structured rows not found, try to parse as flat key-value CSV
  // where col 0 = metric name, col 1 = value
  const metrics: PerformanceMetrics = {
    gross: {
      revenue: parseNumber(getVal(grossRevRow, V)),
      orders: parseNumber(getVal(grossOrdRow, V)),
      users: parseNumber(getVal(grossUserRow, V)),
      aov: parseNumber(getVal(grossAovRow, V)),
      asp: parseNumber(getVal(grossAspRow, V)),
    },
    net: {
      revenue: parseNumber(getVal(netRevRow, V)),
      orders: parseNumber(getVal(netOrdRow, V)),
      users: parseNumber(getVal(netUserRow, V)),
      aov: parseNumber(getVal(netAovRow, V)),
      asp: parseNumber(getVal(netAspRow, V)),
    },
    orderWise: {
      completelyFulfilled: parseNumber(getVal(fulfilledRow, V)),
      completelyUnfulfilled: parseNumber(getVal(unfulfilledRow, V)),
      partialFulfilled: parseNumber(getVal(partialFulRow, V)),
      partialUnfulfilled: parseNumber(getVal(partialUnfRow, V)),
      shipped: parseNumber(getVal(shippedRow, V)),
    },
    bagWise: {
      placed: parseNumber(getVal(placedRow, V)),
      inTransit: parseNumber(getVal(inTransitRow, V)),
      cancelledByCustomer: parseNumber(getVal(cancelCustRow, V)),
      cancelledBySeller: parseNumber(getVal(cancelSelRow, V)),
      retRto: parseNumber(getVal(retRtoRow, V)),
      refunds: parseNumber(getVal(refundsRow, V)),
      delivered: parseNumber(getVal(deliveredRow, V)),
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

// ─── Slack File Downloader ─────────────────────────────────────────────────────

async function downloadSlackFile(fileUrl: string): Promise<string> {
  if (!SLACK_BOT_TOKEN) {
    throw new Error("SLACK_BOT_TOKEN not configured");
  }
  const response = await fetch(fileUrl, {
    headers: { Authorization: `Bearer ${SLACK_BOT_TOKEN}` },
  });
  if (!response.ok) {
    throw new Error(`Failed to download Slack file: ${response.status} ${response.statusText}`);
  }
  return response.text();
}

// ─── Slack Channel Poller ──────────────────────────────────────────────────────

interface SlackMessage {
  ts: string;
  text: string;
  files?: Array<{
    id: string;
    name: string;
    url_private: string;
    url_private_download: string;
    mimetype: string;
    size: number;
  }>;
}

async function fetchChannelMessages(channelId: string, oldest?: string): Promise<SlackMessage[]> {
  if (!SLACK_BOT_TOKEN) {
    throw new Error("SLACK_BOT_TOKEN not configured");
  }
  const params = new URLSearchParams({
    channel: channelId,
    limit: "20",
    ...(oldest ? { oldest } : {}),
  });
  const response = await fetch(`https://slack.com/api/conversations.history?${params}`, {
    headers: { Authorization: `Bearer ${SLACK_BOT_TOKEN}` },
  });
  const data = (await response.json()) as { ok: boolean; messages?: SlackMessage[]; error?: string };
  if (!data.ok) {
    throw new Error(`Slack API error: ${data.error}`);
  }
  return data.messages ?? [];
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
    // Get the ts of the last processed CSV to avoid reprocessing
    const lastCampaign = await db
      .select({ csvSlackTs: newsletterCampaigns.csvSlackTs })
      .from(newsletterCampaigns)
      .orderBy(desc(newsletterCampaigns.createdAt))
      .limit(1);

    const oldest = lastCampaign[0]?.csvSlackTs ?? undefined;

    // Fetch recent messages from the channel
    const messages = await fetchChannelMessages(NEWSLETTER_CHANNEL_ID, oldest);

    for (const msg of messages) {
      if (!msg.files || msg.files.length === 0) continue;

      for (const file of msg.files) {
        // Only process CSV files
        if (!file.name.toLowerCase().endsWith(".csv") && !file.mimetype?.includes("csv")) continue;

        found++;

        // Check if already processed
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
          // Download and parse the CSV
          const csvText = await downloadSlackFile(file.url_private_download || file.url_private);
          const metrics = parseNewsletterCsv(csvText);

          // Generate subject line
          const now = new Date();
          const subject = `JCP Newsletter — ${metrics.periodLabel || now.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}`;

          // Create campaign draft
          await db.insert(newsletterCampaigns).values({
            subject,
            periodLabel: metrics.periodLabel,
            csvSlackTs: msg.ts,
            csvFileName: file.name,
            parsedData: metrics as unknown as Record<string, unknown>,
            status: "draft",
          });

          created++;
          console.log(`[NewsletterWatcher] Created campaign draft from ${file.name} (ts: ${msg.ts})`);
        } catch (err) {
          const msg2 = err instanceof Error ? err.message : String(err);
          errors.push(`Failed to process ${file.name}: ${msg2}`);
          console.error(`[NewsletterWatcher] Error processing ${file.name}:`, err);
        }
      }
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    errors.push(msg);
    console.error("[NewsletterWatcher] Fatal error:", err);
  }

  return { found, created, skipped, errors };
}
