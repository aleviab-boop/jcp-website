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
 *     b. Attempt to download CSV content via MCP search
 *  3. Parse the CSV into PerformanceMetrics (Tira Standard Dashboard format)
 *  4. Create a newsletter_campaigns draft row in the DB
 *
 * CSV Format (Tira_Standard_Dashboard-Prod.csv):
 *   Row 0:  ,Order Summary,...,"Mar 1, 2026 - Mar 17, 2026",...
 *   Row 2:  Type,MRP,Revenue,▼,Orders,Users,Units,Discount,UPT,,ASP,...
 *   Row 4:  Gross,"524,870,188","390,276,770",,"192,126","180,831","602,033",25.64%,3.12,2031.36,,648
 *   Row 5:  Net,"455,809,656","339,690,978",,"172,638","165,771","528,623",25.48%,3.05,1967.65,,643
 *   Row 6:  Order Wise Summary,...
 *   Row 8:  Metrics,▲,Orders,Completely fulfi,lled,Completely Unfulfi,lled,...
 *   Row 9:  Orders,,"192,093",,"75,931","25,233",,"21,003",,"4,180",,"60,450"
 *   Row 12: Bag Wise Summary,...
 *   Row 13: Metrics,▲,Placed,In Transit,Cancelled By Customer,,Cancelled By Seller,...
 *   Row 14: Bags,,"626,243","234,440",,"44,991","5,160",,"14,866","33,563","267,480"
 */

import { getDb } from "../db";
import { newsletterCampaigns } from "../../drizzle/schema";
import { eq } from "drizzle-orm";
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
    mrp?: number;
    units?: number;
    discount?: string;
    upt?: number;
  };
  net: {
    revenue: number;
    orders: number;
    users: number;
    aov: number;
    asp: number;
    mrp?: number;
    units?: number;
    discount?: string;
    upt?: number;
  };
  orderWise: {
    completelyFulfilled: number;
    completelyUnfulfilled: number;
    partialFulfilled: number;
    partialUnfulfilled: number;
    shipped: number;
    totalOrders?: number;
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
  sourceWise?: {
    web: { users: number; orders: number; orderPct: string; userPct: string };
    app: { users: number; orders: number; orderPct: string; userPct: string };
  };
  mtd?: {
    grossRevenue: number;
    netRevenue: number;
    grossOrders: number;
    netOrders: number;
    grossMrp: number;
    netMrp: number;
    discountPct: string;
    aov: number;
    asp: number;
    upt: number;
  };
  periodLabel?: string;
}

// ─── CSV Parsing Helpers ────────────────────────────────────────────────────────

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

function parseNumber(val: string | undefined): number {
  if (!val || val === "" || val === "-") return 0;
  const cleaned = val.replace(/[,\s₹$%]/g, "").trim();
  return parseFloat(cleaned) || 0;
}

// ─── Real CSV Parser (Tira Standard Dashboard Format) ──────────────────────────

/**
 * Parses the Tira_Standard_Dashboard-Prod.csv format.
 *
 * The CSV has a complex multi-section layout with merged cells and split headers.
 * We parse it by scanning for section markers and extracting values by row/column position.
 */
export function parseNewsletterCsv(csvText: string): PerformanceMetrics {
  const rawLines = csvText.split(/\r?\n/);
  const rows: string[][] = rawLines.map(parseCsvLine);

  // ── Extract period label from row 0, col 9 ("Mar 1, 2026 - Mar 17, 2026") ──
  let periodLabel = "Performance Summary";
  const row0 = rows[0] ?? [];
  // col 9 is the period date range in the real CSV
  if (row0[9] && row0[9].trim()) {
    periodLabel = row0[9].trim();
  } else {
    // fallback: scan from right for any non-empty cell
    for (let i = row0.length - 1; i >= 0; i--) {
      if (row0[i] && row0[i].trim()) { periodLabel = row0[i].trim(); break; }
    }
  }

  // ── Find section start rows ───────────────────────────────────────────────
  let orderSummaryHeaderRow = -1;
  let orderWiseSummaryRow = -1;
  let bagWiseSummaryRow = -1;
  let sourceWiseSummaryRow = -1;
  let mtdRow = -1;

  for (let i = 0; i < rows.length; i++) {
    const first = (rows[i][0] ?? "").trim().toLowerCase();
    const second = (rows[i][1] ?? "").trim().toLowerCase();
    const joined = rows[i].join(",").toLowerCase();

    if (first === "type" || (first === "" && second === "" && joined.includes("mrp") && joined.includes("revenue") && joined.includes("orders"))) {
      orderSummaryHeaderRow = i;
    }
    if (first === "order wise summary") orderWiseSummaryRow = i;
    if (first === "bag wise summary") bagWiseSummaryRow = i;
    if (first === "source wise summary") sourceWiseSummaryRow = i;
    if (joined.includes("mtd and yesterday") || (first === "" && joined.includes("gross_mtd"))) {
      mtdRow = i;
    }
  }

  // ── Parse Order Summary (Gross / Net row) ─────────────────────────────────
  // Header row: Type, MRP, Revenue, ▼, Orders, Users, Units, Discount, UPT, , AOV, ASP
  // But the real CSV has AOV split across rows 2 and 3 — we just use positional indexing:
  //   col 0: Type, col 1: MRP, col 2: Revenue, col 4: Orders, col 5: Users,
  //   col 6: Units, col 7: Discount%, col 8: UPT, col 9: AOV, col 11: ASP
  const gross: PerformanceMetrics["gross"] = { revenue: 0, orders: 0, users: 0, aov: 0, asp: 0 };
  const net: PerformanceMetrics["net"] = { revenue: 0, orders: 0, users: 0, aov: 0, asp: 0 };

  // Scan rows after header for Gross and Net rows
  const scanStart = orderSummaryHeaderRow >= 0 ? orderSummaryHeaderRow + 1 : 1;
  const scanEnd = orderWiseSummaryRow >= 0 ? orderWiseSummaryRow : Math.min(scanStart + 10, rows.length);

  for (let i = scanStart; i < scanEnd; i++) {
    const r = rows[i];
    const type = (r[0] ?? "").trim().toLowerCase();
    if (type === "gross") {
      gross.mrp = parseNumber(r[1]);
      gross.revenue = parseNumber(r[2]);
      gross.orders = parseNumber(r[4]);
      gross.users = parseNumber(r[5]);
      gross.units = parseNumber(r[6]);
      gross.discount = (r[7] ?? "").trim();
      gross.upt = parseNumber(r[8]);
      gross.aov = parseNumber(r[9]);
      gross.asp = parseNumber(r[11]);
    } else if (type === "net") {
      net.mrp = parseNumber(r[1]);
      net.revenue = parseNumber(r[2]);
      net.orders = parseNumber(r[4]);
      net.users = parseNumber(r[5]);
      net.units = parseNumber(r[6]);
      net.discount = (r[7] ?? "").trim();
      net.upt = parseNumber(r[8]);
      net.aov = parseNumber(r[9]);
      net.asp = parseNumber(r[11]);
    }
  }

  // ── Parse Order Wise Summary ───────────────────────────────────────────────
  // Header: Metrics, ▲, Orders, Completely fulfi, lled, Completely Unfulfi, lled,
  //         Partial Fulfi, lled, Partial Unfulfi, lled, Shipped
  // Note: "Completely fulfilled" is split across two CSV columns due to comma in header!
  // Data rows:
  //   Orders,, totalOrders,, compFulfilled, compUnfulfilled,, partFulfilled,, partUnfulfilled,, shipped
  //   col positions: 2=total, 3=compFulfilled, 4=compUnfulfilled, 6=partFulfilled, 8=partUnfulfilled, 10=shipped
  const orderWise: PerformanceMetrics["orderWise"] = {
    completelyFulfilled: 0,
    completelyUnfulfilled: 0,
    partialFulfilled: 0,
    partialUnfulfilled: 0,
    shipped: 0,
  };

  if (orderWiseSummaryRow >= 0) {
    // Row layout (Row 8 header, Row 9 Orders data):
    // Col: 0=Metrics, 1=▲, 2=Orders(total), 3=empty, 4=CompFulfilled, 5=CompUnfulfilled,
    //      6=empty, 7=PartFulfilled, 8=empty, 9=PartUnfulfilled, 10=empty, 11=Shipped
    const owStart = orderWiseSummaryRow + 3; // skip section title + note + header row
    for (let i = owStart; i < owStart + 5 && i < rows.length; i++) {
      const r = rows[i];
      const metric = (r[0] ?? "").trim().toLowerCase();
      if (metric === "orders") {
        orderWise.totalOrders = parseNumber(r[2]);
        orderWise.completelyFulfilled = parseNumber(r[4]);
        orderWise.completelyUnfulfilled = parseNumber(r[5]);
        orderWise.partialFulfilled = parseNumber(r[7]);
        orderWise.partialUnfulfilled = parseNumber(r[9]);
        orderWise.shipped = parseNumber(r[11]);
        break;
      }
    }
  }

  // ── Parse Bag Wise Summary ─────────────────────────────────────────────────
  // Header: Metrics, ▲, Placed, In Transit, Cancelled By Customer,, Cancelled By Seller,,
  //         RET / RTO, Refunds, Delivered
  // Data row (Bags):
  //   col 2=placed, 3=inTransit, 4=cancelledByCustomer, 6=cancelledBySeller, 8=retRto, 9=refunds, 10=delivered
  const bagWise: PerformanceMetrics["bagWise"] = {
    placed: 0,
    inTransit: 0,
    cancelledByCustomer: 0,
    cancelledBySeller: 0,
    retRto: 0,
    refunds: 0,
    delivered: 0,
  };

  if (bagWiseSummaryRow >= 0) {
    // Row layout (Row 13 header, Row 14 Bags data):
    // Col: 0=Metrics, 1=▲, 2=Placed, 3=InTransit, 4=CancelledByCust(empty), 5=CancelledByCust(val),
    //      6=CancelledBySeller, 7=empty, 8=RET/RTO, 9=Refunds, 10=Delivered
    const bwStart = bagWiseSummaryRow + 2; // skip section title + header row
    for (let i = bwStart; i < bwStart + 5 && i < rows.length; i++) {
      const r = rows[i];
      const metric = (r[0] ?? "").trim().toLowerCase();
      if (metric === "bags") {
        bagWise.placed = parseNumber(r[2]);
        bagWise.inTransit = parseNumber(r[3]);
        bagWise.cancelledByCustomer = parseNumber(r[5]);
        bagWise.cancelledBySeller = parseNumber(r[6]);
        bagWise.retRto = parseNumber(r[8]);
        bagWise.refunds = parseNumber(r[9]);
        bagWise.delivered = parseNumber(r[10]);
        break;
      }
    }
  }

  // ── Parse Source Wise Summary ──────────────────────────────────────────────
  // Header: Source, ▼, Users,, Orders,, Quantity, Revenue,, Orders%, Users%
  // Rows: Web, App, Grand total
  const sourceWise: PerformanceMetrics["sourceWise"] = {
    web: { users: 0, orders: 0, orderPct: "0%", userPct: "0%" },
    app: { users: 0, orders: 0, orderPct: "0%", userPct: "0%" },
  };

  if (sourceWiseSummaryRow >= 0) {
    // Row layout (Row 18 header, Row 19 Web, Row 20 App):
    // Col: 0=Source, 1=▼, 2=Users(empty), 3=Users(val), 4=Orders(empty), 5=Orders(val),
    //      6=Quantity, 7=Revenue, 8=empty, 9=Orders%, 10=Users%
    const swStart = sourceWiseSummaryRow + 2;
    for (let i = swStart; i < swStart + 5 && i < rows.length; i++) {
      const r = rows[i];
      const src = (r[0] ?? "").trim().toLowerCase();
      if (src === "web") {
        sourceWise.web = {
          users: parseNumber(r[2]),
          orders: parseNumber(r[4]),
          orderPct: (r[9] ?? "0%").trim(),
          userPct: (r[10] ?? "0%").trim(),
        };
      } else if (src === "app") {
        sourceWise.app = {
          users: parseNumber(r[2]),
          orders: parseNumber(r[4]),
          orderPct: (r[9] ?? "0%").trim(),
          userPct: (r[10] ?? "0%").trim(),
        };
      }
    }
  }

  // ── Parse MTD and Yesterday ────────────────────────────────────────────────
  // Header: Metric,, GROSS_MTD, NET_MTD,, GROSS (T-1), NET (T-1), ...
  // Rows: MRP, Revenue, Orders, Quantity, Customers, ...
  let mtd: PerformanceMetrics["mtd"] | undefined;

  if (mtdRow >= 0) {
    // Find the actual header row (contains GROSS_MTD)
    let headerRow = mtdRow;
    for (let i = mtdRow; i < mtdRow + 3 && i < rows.length; i++) {
      if (rows[i].join(",").toLowerCase().includes("gross_mtd")) {
        headerRow = i;
        break;
      }
    }

    const mtdData: Record<string, { gross: number; net: number }> = {};
    for (let i = headerRow + 1; i < headerRow + 20 && i < rows.length; i++) {
      const r = rows[i];
      const metric = (r[0] ?? "").trim().toLowerCase();
      if (!metric || metric.startsWith("*")) continue;
      // col 2 = GROSS_MTD, col 3 = NET_MTD
      mtdData[metric] = { gross: parseNumber(r[2]), net: parseNumber(r[3]) };
    }

    if (mtdData["revenue"] || mtdData["orders"]) {
      mtd = {
        grossRevenue: mtdData["revenue"]?.gross ?? 0,
        netRevenue: mtdData["revenue"]?.net ?? 0,
        grossOrders: mtdData["orders"]?.gross ?? 0,
        netOrders: mtdData["orders"]?.net ?? 0,
        grossMrp: mtdData["mrp"]?.gross ?? 0,
        netMrp: mtdData["mrp"]?.net ?? 0,
        discountPct: `${mtdData["discount_perc"]?.gross ?? 0}%`,
        aov: mtdData["aov"]?.gross ?? 0,
        asp: mtdData["asp"]?.gross ?? 0,
        upt: mtdData["upt"]?.gross ?? 0,
      };
    }
  }

  return { gross, net, orderWise, bagWise, sourceWise, mtd, periodLabel };
}

// ─── Slack Channel Reader ──────────────────────────────────────────────────────

interface ChannelMessage {
  ts: string;
  fileName?: string;
  fileId?: string;
}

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

function parseFileIds(markdown: string): Map<string, string> {
  const fileMap = new Map<string, string>();
  const permalinkRegex =
    /Permalink:\s*\[link\]\(https:\/\/[^/]+\/files\/[^/]+\/(F[A-Z0-9]+)\/([^)]+)\)/g;

  let match;
  while ((match = permalinkRegex.exec(markdown)) !== null) {
    const fileId = match[1];
    const filename = match[2].toLowerCase();
    fileMap.set(filename, fileId);
    fileMap.set(fileId, fileId);
  }

  return fileMap;
}

async function downloadCsvViaSearch(fileId: string): Promise<string | null> {
  try {
    const result = await callSlackTool("slack_search_public_and_private", {
      query: `in:for-jcpnewsletter type:spreadsheets`,
      content_types: "files",
      limit: 20,
      sort: "timestamp",
      sort_dir: "desc",
    });

    const blocks = result.split(/###\s+Result\s+\d+\s+of\s+\d+/);
    for (const block of blocks) {
      if (block.includes(fileId)) {
        const contentMatch = block.match(/Content:\s*\n([\s\S]+?)(?:\n---|\n###|$)/);
        if (contentMatch) {
          const content = contentMatch[1].trim();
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
    console.log("[NewsletterWatcher] Reading channel messages via MCP...");
    const channelResult = await callSlackTool("slack_read_channel", {
      channel_id: NEWSLETTER_CHANNEL_ID,
      limit: 20,
    });

    const messages = parseChannelMessages(channelResult);
    const csvMessages = messages.filter(
      (m) => m.fileName && m.fileName.toLowerCase().endsWith(".csv")
    );

    console.log(`[NewsletterWatcher] Found ${csvMessages.length} messages with CSV files`);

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
        let csvText: string | null = null;

        if (msg.fileName) {
          const normalizedName = msg.fileName.toLowerCase().replace(/\s+/g, "_");
          const fileId = fileIdMap.get(normalizedName) || fileIdMap.get(msg.fileName);
          if (fileId) {
            csvText = await downloadCsvViaSearch(fileId);
          }
        }

        if (!csvText) {
          console.log(
            `[NewsletterWatcher] CSV content not available for ${msg.fileName} (ts: ${msg.ts}), creating placeholder`
          );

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
            parsedData: null,
            status: "draft",
          });

          created++;
          continue;
        }

        const metrics = parseNewsletterCsv(csvText);

        const subject = `JCP Newsletter — ${
          metrics.periodLabel ||
          new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })
        }`;

        await db.insert(newsletterCampaigns).values({
          subject,
          periodLabel: metrics.periodLabel,
          csvSlackTs: msg.ts,
          csvFileName: msg.fileName,
          parsedData: metrics as unknown as Record<string, unknown>,
          status: "draft",
        });

        created++;
        console.log(`[NewsletterWatcher] Created campaign draft from ${msg.fileName} (ts: ${msg.ts})`);
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : String(err);
        errors.push(`Failed to process ${msg.fileName}: ${errMsg}`);
        console.error(`[NewsletterWatcher] Error processing ${msg.fileName}:`, err);
      }
    }
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : String(err);
    errors.push(errMsg);
    console.error("[NewsletterWatcher] Fatal error:", err);
  }

  return { found, created, skipped, errors };
}
