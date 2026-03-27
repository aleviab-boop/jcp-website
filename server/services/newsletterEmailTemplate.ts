/**
 * Newsletter Email Template Generator
 * Creates a professional HTML email with JCP branding and performance metrics.
 * Matches the real Tira_Standard_Dashboard-Prod.csv structure.
 */

import type { PerformanceMetrics } from "./newsletterSlackWatcher";

const JCP_LOGO_URL =
  "https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/company/1/applications/000000000000000000000001/theme/pictures/free/original/jcp-logo.png";

const JCP_PRIMARY = "#0052CC";
const JCP_DARK = "#0A1628";
const JCP_ACCENT = "#00C7FF";

function formatCurrency(val: number): string {
  if (!val || isNaN(val)) return "₹0";
  if (val >= 10_000_000) return `₹${(val / 10_000_000).toFixed(2)} Cr`;
  if (val >= 100_000) return `₹${(val / 100_000).toFixed(2)} L`;
  if (val >= 1_000) return `₹${(val / 1_000).toFixed(1)} K`;
  return `₹${val.toFixed(0)}`;
}

function formatNumber(val: number): string {
  if (!val || isNaN(val)) return "0";
  if (val >= 10_000_000) return `${(val / 10_000_000).toFixed(2)} Cr`;
  if (val >= 100_000) return `${(val / 100_000).toFixed(2)} L`;
  if (val >= 1_000) return `${(val / 1_000).toFixed(1)} K`;
  return val.toLocaleString("en-IN");
}

function sectionTitle(title: string, color: string, emoji: string): string {
  return `<div style="font-size:13px;font-weight:700;color:${JCP_DARK};text-transform:uppercase;
    letter-spacing:0.6px;border-bottom:2px solid ${color};padding-bottom:8px;margin-bottom:14px;">
    ${emoji}&nbsp; ${title}
  </div>`;
}

function metricCard(label: string, value: string, sub: string, color: string): string {
  return `<td style="padding:6px;text-align:center;width:25%;">
    <div style="background:#f4f7ff;border-radius:8px;padding:14px 8px;border-top:3px solid ${color};">
      <div style="font-size:17px;font-weight:700;color:${color};">${value}</div>
      ${sub ? `<div style="font-size:11px;color:#888;margin-top:2px;">${sub}</div>` : ""}
      <div style="font-size:11px;color:#555;margin-top:4px;">${label}</div>
    </div>
  </td>`;
}

function summaryRow(label: string, grossVal: string, netVal: string, isAlt = false): string {
  const bg = isAlt ? "#f8faff" : "#ffffff";
  return `<tr style="background:${bg};">
    <td style="padding:9px 14px;font-size:13px;color:#444;border-bottom:1px solid #eee;width:40%;">${label}</td>
    <td style="padding:9px 14px;font-size:13px;font-weight:600;color:${JCP_PRIMARY};text-align:right;border-bottom:1px solid #eee;width:30%;">${grossVal}</td>
    <td style="padding:9px 14px;font-size:13px;font-weight:600;color:#1a7f37;text-align:right;border-bottom:1px solid #eee;width:30%;">${netVal}</td>
  </tr>`;
}

function detailRow(label: string, value: string, isAlt = false, color = JCP_DARK): string {
  const bg = isAlt ? "#f8faff" : "#ffffff";
  return `<tr style="background:${bg};">
    <td style="padding:9px 14px;font-size:13px;color:#444;border-bottom:1px solid #eee;">${label}</td>
    <td style="padding:9px 14px;font-size:13px;font-weight:600;color:${color};text-align:right;border-bottom:1px solid #eee;">${value}</td>
  </tr>`;
}

/** Safe zero-value defaults so the template never crashes on missing parsedData */
const EMPTY_METRICS: PerformanceMetrics = {
  periodLabel: "Performance Summary",
  gross: { revenue: 0, orders: 0, users: 0, aov: 0, asp: 0 },
  net: { revenue: 0, orders: 0, users: 0, aov: 0, asp: 0 },
  orderWise: {
    completelyFulfilled: 0,
    completelyUnfulfilled: 0,
    partialFulfilled: 0,
    partialUnfulfilled: 0,
    shipped: 0,
  },
  bagWise: {
    placed: 0,
    inTransit: 0,
    cancelledByCustomer: 0,
    cancelledBySeller: 0,
    retRto: 0,
    refunds: 0,
    delivered: 0,
  },
};

export interface PlatformHighlightData {
  title: string;
  subtitle?: string | null;
  description: string;
  imageUrl?: string | null;
  ctaText?: string | null;
  ctaUrl?: string | null;
}

export function generateNewsletterHtml(
  metricsRaw: PerformanceMetrics | null | undefined,
  subject: string,
  unsubscribeUrl: string,
  siteUrl = "https://jiocommerce.io",
  trackingPixelUrl?: string,
  platformHighlight?: PlatformHighlightData | null
): string {
  const metrics: PerformanceMetrics = {
    ...EMPTY_METRICS,
    ...(metricsRaw ?? {}),
    gross: { ...EMPTY_METRICS.gross, ...(metricsRaw?.gross ?? {}) },
    net: { ...EMPTY_METRICS.net, ...(metricsRaw?.net ?? {}) },
    orderWise: { ...EMPTY_METRICS.orderWise, ...(metricsRaw?.orderWise ?? {}) },
    bagWise: { ...EMPTY_METRICS.bagWise, ...(metricsRaw?.bagWise ?? {}) },
  };

  const isPending = !metricsRaw;
  const period = metrics.periodLabel ?? "Performance Summary";
  const now = new Date().toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric",
  });

  const hasData = !isPending && (metrics.gross.revenue > 0 || metrics.gross.orders > 0);
  const hasOrderWise = hasData && (metrics.orderWise.completelyFulfilled > 0 || metrics.orderWise.shipped > 0);
  const hasBagWise = hasData && (metrics.bagWise.placed > 0 || metrics.bagWise.delivered > 0);
  const hasSource = hasData && !!metrics.sourceWise && (metrics.sourceWise.web.orders > 0 || metrics.sourceWise.app.orders > 0);
  const hasMtd = hasData && !!metrics.mtd && (metrics.mtd.grossRevenue > 0 || metrics.mtd.grossOrders > 0);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${subject}</title>
</head>
<body style="margin:0;padding:0;background:#eef1f6;font-family:'Segoe UI',Arial,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#eef1f6;padding:24px 0;">
<tr><td align="center">
<table width="620" cellpadding="0" cellspacing="0" border="0" style="max-width:620px;width:100%;">

  <!-- HEADER -->
  <tr>
    <td style="background:${JCP_DARK};border-radius:12px 12px 0 0;padding:24px 32px;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
        <td>
          <img src="${JCP_LOGO_URL}" alt="JioCommerce Platform" height="34"
               style="display:block;height:34px;" />
          <div style="color:#7fa8d0;font-size:10px;margin-top:5px;letter-spacing:1.2px;text-transform:uppercase;">
            Performance Newsletter
          </div>
        </td>
        <td align="right" style="vertical-align:top;">
          <div style="color:#ffffff;font-size:12px;font-weight:600;">${period}</div>
          <div style="color:#7fa8d0;font-size:11px;margin-top:3px;">Sent ${now}</div>
        </td>
      </tr></table>
    </td>
  </tr>

  <!-- HERO -->
  <tr>
    <td style="background:linear-gradient(135deg,${JCP_PRIMARY} 0%,#003a99 100%);padding:22px 32px;">
      <div style="color:#ffffff;font-size:20px;font-weight:700;line-height:1.3;">${subject}</div>
      <div style="color:#cce0ff;font-size:12px;margin-top:6px;line-height:1.6;">
        Platform performance snapshot for the period. Review the data below and take action where needed.
      </div>
    </td>
  </tr>

  <!-- BODY -->
  <tr><td style="background:#ffffff;padding:28px 32px;">

${hasData ? `

    <!-- ── ORDER SUMMARY (Gross vs Net side-by-side) ── -->
    ${sectionTitle("Order Summary", JCP_PRIMARY, "📊")}
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:6px;">
      <tr>
        <td style="padding:0 0 8px 0;width:40%;"></td>
        <td style="padding:0 0 8px 0;text-align:right;width:30%;">
          <span style="background:${JCP_PRIMARY};color:#fff;font-size:10px;font-weight:700;
            padding:3px 10px;border-radius:12px;letter-spacing:0.5px;">GROSS</span>
        </td>
        <td style="padding:0 0 8px 0;text-align:right;width:30%;">
          <span style="background:#1a7f37;color:#fff;font-size:10px;font-weight:700;
            padding:3px 10px;border-radius:12px;letter-spacing:0.5px;">NET</span>
        </td>
      </tr>
      ${summaryRow("Revenue", formatCurrency(metrics.gross.revenue), formatCurrency(metrics.net.revenue), false)}
      ${summaryRow("Orders", formatNumber(metrics.gross.orders), formatNumber(metrics.net.orders), true)}
      ${summaryRow("Users", formatNumber(metrics.gross.users), formatNumber(metrics.net.users), false)}
      ${summaryRow("Units", formatNumber(metrics.gross.units ?? 0), formatNumber(metrics.net.units ?? 0), true)}
      ${summaryRow("Discount", metrics.gross.discount ?? "0%", metrics.net.discount ?? "0%", false)}
      ${summaryRow("AOV", formatCurrency(metrics.gross.aov), formatCurrency(metrics.net.aov), true)}
      ${summaryRow("ASP", formatCurrency(metrics.gross.asp), formatCurrency(metrics.net.asp), false)}
      ${summaryRow("UPT", (metrics.gross.upt ?? 0).toFixed(2), (metrics.net.upt ?? 0).toFixed(2), true)}
    </table>

    <!-- ── METRIC CARDS ── -->
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:20px 0 24px;">
      <tr>
        ${metricCard("Gross Revenue", formatCurrency(metrics.gross.revenue), "MTD", JCP_PRIMARY)}
        ${metricCard("Net Revenue", formatCurrency(metrics.net.revenue), "MTD", "#1a7f37")}
        ${metricCard("Gross Orders", formatNumber(metrics.gross.orders), "MTD", "#7c3aed")}
        ${metricCard("Net Orders", formatNumber(metrics.net.orders), "MTD", "#d97706")}
      </tr>
    </table>

${hasOrderWise ? `
    <!-- ── ORDER WISE SUMMARY ── -->
    ${sectionTitle("Order-Wise Breakdown", "#d97706", "📦")}
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px;">
      ${detailRow("Total Orders", formatNumber(metrics.orderWise.totalOrders ?? metrics.gross.orders), false)}
      ${detailRow("Completely Fulfilled", formatNumber(metrics.orderWise.completelyFulfilled), true, "#1a7f37")}
      ${detailRow("Completely Unfulfilled", formatNumber(metrics.orderWise.completelyUnfulfilled), false, "#dc2626")}
      ${detailRow("Partial Fulfilled", formatNumber(metrics.orderWise.partialFulfilled), true, "#d97706")}
      ${detailRow("Partial Unfulfilled", formatNumber(metrics.orderWise.partialUnfulfilled), false, "#dc2626")}
      ${detailRow("Shipped", formatNumber(metrics.orderWise.shipped), true, "#0891b2")}
    </table>` : ""}

${hasBagWise ? `
    <!-- ── BAG WISE SUMMARY ── -->
    ${sectionTitle("Bag-Wise Breakdown", "#7c3aed", "🛍️")}
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px;">
      ${detailRow("Placed", formatNumber(metrics.bagWise.placed), false)}
      ${detailRow("In Transit", formatNumber(metrics.bagWise.inTransit), true, "#0891b2")}
      ${detailRow("Cancelled by Customer", formatNumber(metrics.bagWise.cancelledByCustomer), false, "#dc2626")}
      ${detailRow("Cancelled by Seller", formatNumber(metrics.bagWise.cancelledBySeller), true, "#dc2626")}
      ${detailRow("RET / RTO", formatNumber(metrics.bagWise.retRto), false, "#d97706")}
      ${detailRow("Refunds", formatNumber(metrics.bagWise.refunds), true, "#d97706")}
      ${detailRow("Delivered", formatNumber(metrics.bagWise.delivered), false, "#1a7f37")}
    </table>` : ""}

${hasSource ? `
    <!-- ── SOURCE WISE SUMMARY ── -->
    ${sectionTitle("Source-Wise Summary", "#0891b2", "🌐")}
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px;">
      <tr style="background:#f0f4ff;">
        <td style="padding:8px 14px;font-size:11px;font-weight:700;color:#555;text-transform:uppercase;border-bottom:1px solid #dde4f0;">Source</td>
        <td style="padding:8px 14px;font-size:11px;font-weight:700;color:#555;text-transform:uppercase;text-align:right;border-bottom:1px solid #dde4f0;">Users</td>
        <td style="padding:8px 14px;font-size:11px;font-weight:700;color:#555;text-transform:uppercase;text-align:right;border-bottom:1px solid #dde4f0;">Orders</td>
        <td style="padding:8px 14px;font-size:11px;font-weight:700;color:#555;text-transform:uppercase;text-align:right;border-bottom:1px solid #dde4f0;">Order %</td>
      </tr>
      <tr style="background:#ffffff;">
        <td style="padding:9px 14px;font-size:13px;color:#333;border-bottom:1px solid #eee;">🌍 Web</td>
        <td style="padding:9px 14px;font-size:13px;font-weight:600;color:${JCP_DARK};text-align:right;border-bottom:1px solid #eee;">${formatNumber(metrics.sourceWise!.web.users)}</td>
        <td style="padding:9px 14px;font-size:13px;font-weight:600;color:${JCP_DARK};text-align:right;border-bottom:1px solid #eee;">${formatNumber(metrics.sourceWise!.web.orders)}</td>
        <td style="padding:9px 14px;font-size:13px;font-weight:600;color:${JCP_PRIMARY};text-align:right;border-bottom:1px solid #eee;">${metrics.sourceWise!.web.orderPct}</td>
      </tr>
      <tr style="background:#f8faff;">
        <td style="padding:9px 14px;font-size:13px;color:#333;border-bottom:1px solid #eee;">📱 App</td>
        <td style="padding:9px 14px;font-size:13px;font-weight:600;color:${JCP_DARK};text-align:right;border-bottom:1px solid #eee;">${formatNumber(metrics.sourceWise!.app.users)}</td>
        <td style="padding:9px 14px;font-size:13px;font-weight:600;color:${JCP_DARK};text-align:right;border-bottom:1px solid #eee;">${formatNumber(metrics.sourceWise!.app.orders)}</td>
        <td style="padding:9px 14px;font-size:13px;font-weight:600;color:${JCP_PRIMARY};text-align:right;border-bottom:1px solid #eee;">${metrics.sourceWise!.app.orderPct}</td>
      </tr>
    </table>` : ""}

${hasMtd ? `
    <!-- ── MTD HIGHLIGHTS ── -->
    ${sectionTitle("MTD Highlights", "#dc2626", "📅")}
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px;">
      <tr style="background:#f0f4ff;">
        <td style="padding:8px 14px;font-size:11px;font-weight:700;color:#555;text-transform:uppercase;border-bottom:1px solid #dde4f0;">Metric</td>
        <td style="padding:8px 14px;font-size:11px;font-weight:700;color:${JCP_PRIMARY};text-transform:uppercase;text-align:right;border-bottom:1px solid #dde4f0;">Gross MTD</td>
        <td style="padding:8px 14px;font-size:11px;font-weight:700;color:#1a7f37;text-transform:uppercase;text-align:right;border-bottom:1px solid #dde4f0;">Net MTD</td>
      </tr>
      ${summaryRow("MRP", formatCurrency(metrics.mtd!.grossMrp), formatCurrency(metrics.mtd!.netMrp), false)}
      ${summaryRow("Revenue", formatCurrency(metrics.mtd!.grossRevenue), formatCurrency(metrics.mtd!.netRevenue), true)}
      ${summaryRow("Orders", formatNumber(metrics.mtd!.grossOrders), formatNumber(metrics.mtd!.netOrders), false)}
      ${detailRow("Discount %", metrics.mtd!.discountPct, true)}
      ${detailRow("AOV", formatCurrency(metrics.mtd!.aov), false)}
      ${detailRow("ASP", formatCurrency(metrics.mtd!.asp), true)}
      ${detailRow("UPT", metrics.mtd!.upt.toFixed(2), false)}
    </table>` : ""}

` : `
    <!-- FALLBACK: Pending or Empty Data Notice -->
    <div style="background:#fff8e1;border:1px solid #ffc107;border-radius:8px;padding:24px;margin-bottom:24px;text-align:center;">
      <div style="font-size:28px;margin-bottom:10px;">📊</div>
      <div style="font-size:15px;font-weight:700;color:#856404;margin-bottom:8px;">
        ${isPending ? "CSV Data Pending" : "No Metrics Available"}
      </div>
      <div style="font-size:13px;color:#856404;line-height:1.6;">
        ${isPending
          ? "This campaign was detected from Slack but the CSV has not been uploaded yet.<br/>Upload the CSV in the admin panel to populate performance metrics."
          : "The CSV was uploaded but no metrics could be parsed.<br/>Please check the CSV format in the admin panel."
        }
      </div>
    </div>
`}

    <!-- PLATFORM HIGHLIGHT -->
${platformHighlight ? `
    <div style="margin:28px 0 0;">
      <div style="font-size:13px;font-weight:700;color:${JCP_DARK};text-transform:uppercase;
        letter-spacing:0.6px;border-bottom:2px solid #d4a843;padding-bottom:8px;margin-bottom:18px;">
        ✨&nbsp; Platform Spotlight
      </div>
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border-radius:10px;overflow:hidden;border:1px solid #e8edf5;">
        <tr>
          ${platformHighlight.imageUrl ? `
          <td width="220" style="vertical-align:top;padding:0;">
            <img src="${platformHighlight.imageUrl}" width="220" alt="${platformHighlight.title}"
              style="display:block;width:220px;height:160px;object-fit:cover;border-radius:10px 0 0 10px;" />
          </td>` : ''}
          <td style="padding:20px 22px;vertical-align:middle;background:#f8faff;border-radius:${platformHighlight.imageUrl ? '0 10px 10px 0' : '10px'};">
            <div style="font-size:10px;font-weight:700;color:#d4a843;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px;">Feature Highlight</div>
            <div style="font-size:17px;font-weight:700;color:${JCP_DARK};line-height:1.3;margin-bottom:4px;">${platformHighlight.title}</div>
            ${platformHighlight.subtitle ? `<div style="font-size:12px;color:#6b7280;margin-bottom:10px;font-style:italic;">${platformHighlight.subtitle}</div>` : ''}
            <div style="font-size:13px;color:#374151;line-height:1.65;margin-bottom:14px;">${platformHighlight.description}</div>
            ${platformHighlight.ctaUrl ? `
            <a href="${platformHighlight.ctaUrl.startsWith('http') ? platformHighlight.ctaUrl : siteUrl + platformHighlight.ctaUrl}"
               style="display:inline-block;background:${JCP_PRIMARY};color:#ffffff;text-decoration:none;
                      font-size:12px;font-weight:600;padding:8px 20px;border-radius:5px;letter-spacing:0.3px;">
              ${platformHighlight.ctaText ?? 'Learn More'} →
            </a>` : ''}
          </td>
        </tr>
      </table>
    </div>
` : ''}

    <!-- CTA BUTTON -->
    <div style="text-align:center;margin:24px 0 8px;">
      <a href="${siteUrl}/update-log"
         style="display:inline-block;background:${JCP_PRIMARY};color:#ffffff;text-decoration:none;
                font-size:14px;font-weight:600;padding:12px 32px;border-radius:6px;letter-spacing:0.3px;">
        View Full Update Log →
      </a>
    </div>

  </td></tr>

  <!-- FOOTER -->
  <tr>
    <td style="background:${JCP_DARK};border-radius:0 0 12px 12px;padding:22px 32px;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
        <td>
          <div style="color:#7fa8d0;font-size:12px;line-height:1.8;">
            <strong style="color:#ffffff;">JioCommerce Platform</strong><br />
            Powered by Fynd · Reliance Retail<br />
            <a href="${siteUrl}" style="color:${JCP_ACCENT};text-decoration:none;">${siteUrl}</a>
          </div>
        </td>
        <td align="right" style="vertical-align:top;">
          <div style="color:#7fa8d0;font-size:11px;line-height:1.8;text-align:right;">
            You received this because you're subscribed<br />
            to JCP performance updates.<br />
            <a href="${unsubscribeUrl}" style="color:#7fa8d0;text-decoration:underline;">Unsubscribe</a>
          </div>
        </td>
      </tr></table>
    </td>
  </tr>

</table>
</td></tr>
</table>

${trackingPixelUrl ? `<img src="${trackingPixelUrl}" width="1" height="1" alt="" style="display:none;width:1px;height:1px;border:0;" />` : ""}
</body>
</html>`;
}
