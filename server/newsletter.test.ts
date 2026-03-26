import { describe, it, expect } from "vitest";
import { parseNewsletterCsv } from "./services/newsletterSlackWatcher";
import { generateNewsletterHtml } from "./services/newsletterEmailTemplate";

describe("Newsletter CSV Parser", () => {
  it("parses a well-formed CSV with gross/net metrics", () => {
    const csv = `Metric,Value
Gross Revenue,"12,50,000"
Gross Orders,1500
Gross Users,800
Gross AOV,"833"
Gross ASP,"500"
Net Revenue,"10,00,000"
Net Orders,1200
Net Users,700
Net AOV,"833"
Net ASP,"500"
Completely Fulfilled,900
Completely Unfulfilled,100
Partial Fulfilled,150
Partial Unfulfilled,50
Shipped,800
Placed,1500
In Transit,200
Cancelled by Customer,80
Cancelled by Seller,20
Ret / RTO,30
Refunds,15
Delivered,900`;

    const metrics = parseNewsletterCsv(csv);
    expect(metrics.gross.revenue).toBeGreaterThan(0);
    expect(metrics.gross.orders).toBeGreaterThan(0);
    expect(metrics.net.revenue).toBeGreaterThan(0);
    expect(metrics.orderWise.completelyFulfilled).toBeGreaterThan(0);
    expect(metrics.bagWise.placed).toBeGreaterThan(0);
    expect(metrics.bagWise.delivered).toBeGreaterThan(0);
  });

  it("returns zero values for empty CSV", () => {
    const csv = `Metric,Value\n`;
    const metrics = parseNewsletterCsv(csv);
    expect(metrics.gross.revenue).toBe(0);
    expect(metrics.net.orders).toBe(0);
  });
});

describe("Newsletter Email Template", () => {
  it("generates valid HTML with all metric sections", () => {
    const metrics = {
      gross: { revenue: 1250000, orders: 1500, users: 800, aov: 833, asp: 500 },
      net: { revenue: 1000000, orders: 1200, users: 700, aov: 833, asp: 500 },
      orderWise: {
        completelyFulfilled: 900,
        completelyUnfulfilled: 100,
        partialFulfilled: 150,
        partialUnfulfilled: 50,
        shipped: 800,
      },
      bagWise: {
        placed: 1500,
        inTransit: 200,
        cancelledByCustomer: 80,
        cancelledBySeller: 20,
        retRto: 30,
        refunds: 15,
        delivered: 900,
      },
      periodLabel: "Mar 1–15, 2026",
    };

    const html = generateNewsletterHtml(
      metrics,
      "JCP Newsletter — March 2026",
      "https://example.com/unsubscribe?token=test",
      "https://jiocommerce.io"
    );

    expect(html).toContain("<!DOCTYPE html>");
    expect(html).toContain("JCP Newsletter");
    expect(html).toContain("Gross Performance");
    expect(html).toContain("Net Performance");
    expect(html).toContain("Order-Wise Breakdown");
    expect(html).toContain("Bag-Wise Breakdown");
    expect(html).toContain("unsubscribe?token=test");
    expect(html).toContain("₹12.50 L"); // 1,250,000 formatted
  });

  it("shows fallback message when all metrics are zero", () => {
    const metrics = {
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

    const html = generateNewsletterHtml(
      metrics,
      "Test Newsletter",
      "https://example.com/unsubscribe?token=test"
    );

    expect(html).toContain("Note:");
    expect(html).toContain("metrics could not be automatically parsed");
  });
});
