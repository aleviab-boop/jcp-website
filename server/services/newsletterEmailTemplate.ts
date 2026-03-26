/**
 * Newsletter Email Template Generator
 * Creates a professional HTML email with JCP branding and performance metrics.
 */

import type { PerformanceMetrics } from "./newsletterSlackWatcher";

const JCP_LOGO_URL =
  "https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/company/1/applications/000000000000000000000001/theme/pictures/free/original/jcp-logo.png";

const JCP_PRIMARY = "#0052CC";
const JCP_DARK = "#0A1628";
const JCP_ACCENT = "#00C7FF";

function formatCurrency(val: number): string {
  if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
  if (val >= 100000) return `₹${(val / 100000).toFixed(2)} L`;
  if (val >= 1000) return `₹${(val / 1000).toFixed(1)} K`;
  return `₹${val.toFixed(0)}`;
}

function formatNumber(val: number): string {
  if (val >= 10000000) return `${(val / 10000000).toFixed(2)} Cr`;
  if (val >= 100000) return `${(val / 100000).toFixed(2)} L`;
  if (val >= 1000) return `${(val / 1000).toFixed(1)} K`;
  return val.toLocaleString("en-IN");
}

function metricCard(label: string, value: string, color = JCP_PRIMARY): string {
  return `
    <td style="padding:8px;text-align:center;width:20%;">
      <div style="background:#f0f4ff;border-radius:8px;padding:12px 8px;border-top:3px solid ${color};">
        <div style="font-size:18px;font-weight:700;color:${color};">${value}</div>
        <div style="font-size:11px;color:#666;margin-top:4px;">${label}</div>
      </div>
    </td>`;
}

function tableRow(label: string, value: string | number, isAlt = false): string {
  const bg = isAlt ? "#f8faff" : "#ffffff";
  return `
    <tr style="background:${bg};">
      <td style="padding:10px 16px;font-size:13px;color:#333;border-bottom:1px solid #eee;">${label}</td>
      <td style="padding:10px 16px;font-size:13px;font-weight:600;color:${JCP_DARK};text-align:right;border-bottom:1px solid #eee;">${value}</td>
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

export function generateNewsletterHtml(
  metricsRaw: PerformanceMetrics | null | undefined,
  subject: string,
  unsubscribeUrl: string,
  siteUrl = "https://jiocommerce.io",
  trackingPixelUrl?: string
): string {
  // Merge with empty defaults so no field is ever undefined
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
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const hasGross = !isPending && (metrics.gross.revenue > 0 || metrics.gross.orders > 0);
  const hasNet = !isPending && (metrics.net.revenue > 0 || metrics.net.orders > 0);
  const hasOrderWise =
    !isPending && (metrics.orderWise.completelyFulfilled > 0 || metrics.orderWise.shipped > 0);
  const hasBagWise = !isPending && (metrics.bagWise.placed > 0 || metrics.bagWise.delivered > 0);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${subject}</title>
  <!--[if mso]><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml><![endif]-->
</head>
<body style="margin:0;padding:0;background:#f0f2f5;font-family:'Segoe UI',Arial,sans-serif;">

  <!-- Email wrapper -->
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f0f2f5;padding:24px 0;">
    <tr><td align="center">
      <table width="620" cellpadding="0" cellspacing="0" border="0" style="max-width:620px;width:100%;">

        <!-- ── HEADER ── -->
        <tr>
          <td style="background:${JCP_DARK};border-radius:12px 12px 0 0;padding:28px 32px;">
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td>
                  <img src="${JCP_LOGO_URL}" alt="JioCommerce Platform" height="36"
                       style="display:block;height:36px;max-height:36px;" />
                  <div style="color:#aac4e8;font-size:11px;margin-top:6px;letter-spacing:1px;text-transform:uppercase;">
                    Performance Newsletter
                  </div>
                </td>
                <td align="right" style="vertical-align:top;">
                  <div style="color:#ffffff;font-size:13px;font-weight:600;">${period}</div>
                  <div style="color:#aac4e8;font-size:11px;margin-top:3px;">Sent ${now}</div>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- ── HERO BANNER ── -->
        <tr>
          <td style="background:linear-gradient(135deg,${JCP_PRIMARY} 0%,#003a99 100%);padding:24px 32px;">
            <div style="color:#ffffff;font-size:22px;font-weight:700;line-height:1.3;">
              ${subject}
            </div>
            <div style="color:#cce0ff;font-size:13px;margin-top:8px;line-height:1.6;">
              Here's a snapshot of your platform's performance metrics for the period.
              Review the data below and take action where needed.
            </div>
          </td>
        </tr>

        <!-- ── BODY ── -->
        <tr>
          <td style="background:#ffffff;padding:28px 32px;">

            ${
              hasGross
                ? `
            <!-- GROSS METRICS -->
            <div style="margin-bottom:24px;">
              <div style="font-size:14px;font-weight:700;color:${JCP_DARK};text-transform:uppercase;letter-spacing:0.5px;border-bottom:2px solid ${JCP_PRIMARY};padding-bottom:8px;margin-bottom:16px;">
                📊 Gross Performance
              </div>
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  ${metricCard("Revenue", formatCurrency(metrics.gross.revenue), JCP_PRIMARY)}
                  ${metricCard("Orders", formatNumber(metrics.gross.orders), "#1a7f37")}
                  ${metricCard("Users", formatNumber(metrics.gross.users), "#7c3aed")}
                  ${metricCard("AOV", formatCurrency(metrics.gross.aov), "#d97706")}
                  ${metricCard("ASP", formatCurrency(metrics.gross.asp), "#0891b2")}
                </tr>
              </table>
            </div>`
                : ""
            }

            ${
              hasNet
                ? `
            <!-- NET METRICS -->
            <div style="margin-bottom:24px;">
              <div style="font-size:14px;font-weight:700;color:${JCP_DARK};text-transform:uppercase;letter-spacing:0.5px;border-bottom:2px solid #1a7f37;padding-bottom:8px;margin-bottom:16px;">
                ✅ Net Performance
              </div>
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  ${metricCard("Revenue", formatCurrency(metrics.net.revenue), "#1a7f37")}
                  ${metricCard("Orders", formatNumber(metrics.net.orders), "#1a7f37")}
                  ${metricCard("Users", formatNumber(metrics.net.users), "#7c3aed")}
                  ${metricCard("AOV", formatCurrency(metrics.net.aov), "#d97706")}
                  ${metricCard("ASP", formatCurrency(metrics.net.asp), "#0891b2")}
                </tr>
              </table>
            </div>`
                : ""
            }

            ${
              hasOrderWise
                ? `
            <!-- ORDER-WISE BREAKDOWN -->
            <div style="margin-bottom:24px;">
              <div style="font-size:14px;font-weight:700;color:${JCP_DARK};text-transform:uppercase;letter-spacing:0.5px;border-bottom:2px solid #d97706;padding-bottom:8px;margin-bottom:0;">
                📦 Order-Wise Breakdown
              </div>
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border-radius:8px;overflow:hidden;margin-top:12px;">
                ${tableRow("Completely Fulfilled", formatNumber(metrics.orderWise.completelyFulfilled), false)}
                ${tableRow("Completely Unfulfilled", formatNumber(metrics.orderWise.completelyUnfulfilled), true)}
                ${tableRow("Partial Fulfilled", formatNumber(metrics.orderWise.partialFulfilled), false)}
                ${tableRow("Partial Unfulfilled", formatNumber(metrics.orderWise.partialUnfulfilled), true)}
                ${tableRow("Shipped", formatNumber(metrics.orderWise.shipped), false)}
              </table>
            </div>`
                : ""
            }

            ${
              hasBagWise
                ? `
            <!-- BAG-WISE BREAKDOWN -->
            <div style="margin-bottom:24px;">
              <div style="font-size:14px;font-weight:700;color:${JCP_DARK};text-transform:uppercase;letter-spacing:0.5px;border-bottom:2px solid #7c3aed;padding-bottom:8px;margin-bottom:0;">
                🛍️ Bag-Wise Breakdown
              </div>
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border-radius:8px;overflow:hidden;margin-top:12px;">
                ${tableRow("Placed", formatNumber(metrics.bagWise.placed), false)}
                ${tableRow("In Transit", formatNumber(metrics.bagWise.inTransit), true)}
                ${tableRow("Cancelled by Customer", formatNumber(metrics.bagWise.cancelledByCustomer), false)}
                ${tableRow("Cancelled by Seller", formatNumber(metrics.bagWise.cancelledBySeller), true)}
                ${tableRow("RET / RTO", formatNumber(metrics.bagWise.retRto), false)}
                ${tableRow("Refunds", formatNumber(metrics.bagWise.refunds), true)}
                ${tableRow("Delivered", formatNumber(metrics.bagWise.delivered), false)}
              </table>
            </div>`
                : ""
            }

            ${
              !hasGross && !hasNet && !hasOrderWise && !hasBagWise
                ? `
            <!-- FALLBACK: Pending or Empty Data Notice -->
            <div style="background:#fff8e1;border:1px solid #ffc107;border-radius:8px;padding:20px;margin-bottom:24px;text-align:center;">
              <div style="font-size:22px;margin-bottom:8px;">📊</div>
              <div style="font-size:15px;font-weight:600;color:#856404;margin-bottom:6px;">
                ${isPending ? "CSV Data Pending" : "No Metrics Available"}
              </div>
              <div style="font-size:13px;color:#856404;">
                ${isPending
                  ? "This campaign was detected from Slack but the CSV data has not been uploaded yet. Upload the CSV in the admin panel to populate performance metrics."
                  : "The CSV was uploaded but no metrics could be parsed. Please check the CSV format in the admin panel."
                }
              </div>
            </div>`
                : ""
            }

            <!-- CTA BUTTON -->
            <div style="text-align:center;margin:28px 0 8px;">
              <a href="${siteUrl}/update-log"
                 style="display:inline-block;background:${JCP_PRIMARY};color:#ffffff;text-decoration:none;
                        font-size:14px;font-weight:600;padding:12px 28px;border-radius:6px;letter-spacing:0.3px;">
                View Full Update Log →
              </a>
            </div>

          </td>
        </tr>

        <!-- ── FOOTER ── -->
        <tr>
          <td style="background:${JCP_DARK};border-radius:0 0 12px 12px;padding:24px 32px;">
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td>
                  <div style="color:#aac4e8;font-size:12px;line-height:1.7;">
                    <strong style="color:#ffffff;">JioCommerce Platform</strong><br />
                    Powered by Fynd · Reliance Retail<br />
                    <a href="${siteUrl}" style="color:${JCP_ACCENT};text-decoration:none;">${siteUrl}</a>
                  </div>
                </td>
                <td align="right" style="vertical-align:top;">
                  <div style="color:#aac4e8;font-size:11px;line-height:1.7;text-align:right;">
                    You received this because you're subscribed<br />
                    to JCP performance updates.<br />
                    <a href="${unsubscribeUrl}" style="color:#aac4e8;text-decoration:underline;">Unsubscribe</a>
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>

${trackingPixelUrl ? `
  <!-- Open-tracking pixel (1×1 transparent GIF) -->
  <img src="${trackingPixelUrl}" width="1" height="1" alt="" style="display:none;width:1px;height:1px;border:0;" />` : ""}
</body>
</html>`;
}
