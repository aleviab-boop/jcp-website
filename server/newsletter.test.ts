import { describe, it, expect } from "vitest";
import { parseNewsletterCsv } from "./services/newsletterSlackWatcher";
import { generateNewsletterHtml } from "./services/newsletterEmailTemplate";

// Minimal mock of the real Tira_Standard_Dashboard-Prod.csv format
const MOCK_CSV = `,"Order Summary","","","","","","","","Mar 1, 2026 - Mar 17, 2026","",""
,"","","","","","","","AOV (Average Order","","",""
"Type","MRP","Revenue","▼","Orders","Users","Units","Discount","UPT","","ASP (Average Selling Price)",""
"","","","","","","","","","Value)","",""
"Gross","524870188","390276770","","192126","180831","602033","25.64%","3.12","2031.36","","648"
"Net","455809656","339690978","","172638","165771","528623","25.48%","3.05","1967.65","","643"
"Order Wise Summary","","","","","","","","","","",""
"* The revenue and orders numbers of this table will not match with above one because below table does not have internal users","","","","","","","","","","",""
"Metrics","▲","Orders","Completely fulfi","lled","Completely Unfulfi","lled","Partial Fulfi","lled","Partial Unfulfi","lled","Shipped"
"Orders","","192093","","75931","25233","","21003","","4180","","60450"
"Revenue","","390204484","146493597","","47129044","","56328100","","10591846","","120291836"
"Units","","663290","","234724","73617","","113710","","22527","","205150"
"Bag Wise Summary","","","","","","","","","","",""
"Metrics","▲","Placed","In Transit","Cancelled By Customer","","Cancelled By Seller","","RET / RTO","Refunds","Delivered",""
"Bags","","626243","234440","","44991","5160","","14866","33563","267480",""
"Revenue","","390204484","136821894","","25496641","1717674","","10886022","24001368","170108095",""
"Units","","663390","246574","","45827","5596","","15431","34470","281933",""
"Source Wise Summary","","","","","","","","","","",""
"Source","▼","Users","","Orders","","Quantity","Revenue","","Orders","Users",""
"Web","","80472","","83375","","284637","181445937","","50.9%","51.06%",""
"App","","77144","","80435","","255452","132033072","","49.1%","48.94%",""
"Grand total","","157616","","163810","","540089","313479009","","100%","100%",""
"","MTD and Yesterday","","","","","","","","","",""
"Metric","","GROSS_MTD","NET_MTD","","GROSS (T - 1)","NET (T - 1)","GROSS (T - 2)","NET (T - 2)","GROSS (T - 3)","","NET (T - 3)"
"MRP","","524870188","455809657","","23361833","21957696","22050116","20190615","27238372","","25138284"
"Revenue","","390276769","339690980","","18278768","17219731","17382117","15913090","20760812","","19176336"
"Orders","","192126","172638","","8886","8389","8439","7836","10170","","9461"
"Discount_Perc","","25.64","","25.48","21.76","21.58","21.17","21.19","23.78","","23.72"
"AOV","","2031","","1968","2057","2053","2060","2031","2041","","2027"
"ASP","","648","","643","717","719","696","690","638","","637"
"UPT","","3.12","","3.05","2.87","2.86","2.96","2.94","3.2","","3.18"
`;

describe("Newsletter CSV Parser", () => {
  it("parses the real Tira Standard Dashboard CSV format", () => {
    const metrics = parseNewsletterCsv(MOCK_CSV);

    // Gross metrics
    expect(metrics.gross.revenue).toBeGreaterThan(0);
    expect(metrics.gross.revenue).toBe(390276770);
    expect(metrics.gross.orders).toBe(192126);
    expect(metrics.gross.users).toBe(180831);
    expect(metrics.gross.aov).toBe(2031.36);
    expect(metrics.gross.asp).toBe(648);
    expect(metrics.gross.discount).toBe("25.64%");

    // Net metrics
    expect(metrics.net.revenue).toBe(339690978);
    expect(metrics.net.orders).toBe(172638);

    // Period label
    expect(metrics.periodLabel).toBe("Mar 1, 2026 - Mar 17, 2026");
  });

  it("parses Order Wise, Bag Wise, Source Wise sections correctly", () => {
    const metrics = parseNewsletterCsv(MOCK_CSV);

    // Order Wise
    expect(metrics.orderWise.completelyFulfilled).toBe(75931);
    expect(metrics.orderWise.completelyUnfulfilled).toBe(25233);
    expect(metrics.orderWise.partialFulfilled).toBe(21003);
    expect(metrics.orderWise.shipped).toBe(60450);

    // Bag Wise
    expect(metrics.bagWise.placed).toBe(626243);
    expect(metrics.bagWise.inTransit).toBe(234440);
    expect(metrics.bagWise.cancelledByCustomer).toBe(44991);
    expect(metrics.bagWise.delivered).toBe(267480);

    // Source Wise
    expect(metrics.sourceWise?.web.users).toBe(80472);
    expect(metrics.sourceWise?.web.orders).toBe(83375);
    expect(metrics.sourceWise?.web.orderPct).toBe("50.9%");
    expect(metrics.sourceWise?.app.orders).toBe(80435);
  });

  it("parses MTD section correctly", () => {
    const metrics = parseNewsletterCsv(MOCK_CSV);
    expect(metrics.mtd).toBeDefined();
    expect(metrics.mtd!.grossRevenue).toBe(390276769);
    expect(metrics.mtd!.netOrders).toBe(172638);
    expect(metrics.mtd!.aov).toBeGreaterThan(0);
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
      gross: { revenue: 390276770, orders: 192126, users: 180831, aov: 2031.36, asp: 648, discount: "25.64%", upt: 3.12, units: 602033 },
      net: { revenue: 339690978, orders: 172638, users: 165771, aov: 1967.65, asp: 643, discount: "25.48%", upt: 3.05, units: 528623 },
      orderWise: {
        completelyFulfilled: 75931,
        completelyUnfulfilled: 25233,
        partialFulfilled: 21003,
        partialUnfulfilled: 4180,
        shipped: 60450,
        totalOrders: 192093,
      },
      bagWise: {
        placed: 626243,
        inTransit: 234440,
        cancelledByCustomer: 44991,
        cancelledBySeller: 5160,
        retRto: 14866,
        refunds: 33563,
        delivered: 267480,
      },
      periodLabel: "Mar 1, 2026 - Mar 17, 2026",
    };

    const html = generateNewsletterHtml(
      metrics,
      "JCP Newsletter — March 2026",
      "https://example.com/unsubscribe?token=test",
      "https://jiocommerce.io"
    );

    expect(html).toContain("<!DOCTYPE html>");
    expect(html).toContain("JCP Newsletter");
    expect(html).toContain("Order Summary");
    expect(html).toContain("Order-Wise Breakdown");
    expect(html).toContain("Bag-Wise Breakdown");
    expect(html).toContain("unsubscribe?token=test");
    expect(html).toContain("₹39.03 Cr"); // 390,276,770 formatted
    expect(html).toContain("GROSS");
    expect(html).toContain("NET");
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

    expect(html).toContain("No Metrics Available");
    expect(html).toContain("no metrics could be parsed");
  });
});
