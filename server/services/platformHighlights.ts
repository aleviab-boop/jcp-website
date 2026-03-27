/**
 * Platform Highlights — one featured per newsletter issue.
 * Rotation picks the least-recently-used active highlight.
 */
import { getDb } from "../db";
import { newsletterPlatformHighlights } from "../../drizzle/schema";
import { eq, asc, sql } from "drizzle-orm";

// ── Seed data for 15 JCP platform features ──────────────────────────────────
export const PLATFORM_HIGHLIGHTS_SEED = [
  {
    featureKey: "omni-pos",
    title: "OmniPOS — Unified Point of Sale",
    subtitle: "Seamless in-store and online checkout",
    description:
      "Power every counter with a single POS that syncs inventory, pricing, and promotions across all channels in real time. Process returns, exchanges, and endless-aisle orders from one terminal.",
    ctaText: "Explore OmniPOS",
    ctaUrl: "/platform/omni-pos",
    displayOrder: 1,
  },
  {
    featureKey: "ai-commerce",
    title: "AI for Commerce",
    subtitle: "Intelligent automation at every touchpoint",
    description:
      "From personalised product recommendations to dynamic pricing and demand forecasting, JCP's AI engine analyses millions of signals to drive conversions and reduce manual effort.",
    ctaText: "See AI in Action",
    ctaUrl: "/solutions/ai-for-commerce",
    displayOrder: 2,
  },
  {
    featureKey: "order-management",
    title: "Distributed Order Management",
    subtitle: "Route every order to the optimal fulfilment node",
    description:
      "Intelligent order routing evaluates inventory proximity, shipping cost, and SLA to split and assign orders across warehouses, stores, and drop-ship vendors automatically.",
    ctaText: "Learn About OMS",
    ctaUrl: "/platform/order-management",
    displayOrder: 3,
  },
  {
    featureKey: "catalog-management",
    title: "Catalog Management",
    subtitle: "One catalog, every channel",
    description:
      "Manage millions of SKUs with rich attributes, variants, and media from a single source of truth. Syndicate listings to marketplaces, social commerce, and your own storefront instantly.",
    ctaText: "Explore Catalog",
    ctaUrl: "/platform/catalog-management",
    displayOrder: 4,
  },
  {
    featureKey: "warehouse-management",
    title: "Warehouse Management System",
    subtitle: "Optimise pick, pack, and ship",
    description:
      "Bin-level inventory tracking, wave picking, automated putaway rules, and real-time dashboards keep your warehouse running at peak efficiency with fewer errors.",
    ctaText: "Discover WMS",
    ctaUrl: "/platform/warehouse-management",
    displayOrder: 5,
  },
  {
    featureKey: "transport-management",
    title: "Transport Management",
    subtitle: "Last-mile delivery, optimised",
    description:
      "Multi-carrier rate shopping, route optimisation, real-time tracking, and automated label generation reduce shipping costs while keeping customers informed at every step.",
    ctaText: "Explore TMS",
    ctaUrl: "/platform/transport-management",
    displayOrder: 6,
  },
  {
    featureKey: "marketing-promotions",
    title: "Marketing & Promotions Engine",
    subtitle: "Run campaigns that convert",
    description:
      "Create complex coupon rules, tiered discounts, BOGO offers, and loyalty rewards with a visual rule builder. Target segments by behaviour, location, or purchase history.",
    ctaText: "See Promotions",
    ctaUrl: "/platform/marketing-promotions",
    displayOrder: 7,
  },
  {
    featureKey: "inventory-aggregation",
    title: "Inventory Aggregation",
    subtitle: "Real-time stock visibility across every node",
    description:
      "Aggregate inventory from warehouses, stores, vendors, and 3PLs into a single virtual pool. Prevent overselling, enable ship-from-store, and unlock endless aisle experiences.",
    ctaText: "Learn More",
    ctaUrl: "/solutions/inventory-aggregation",
    displayOrder: 8,
  },
  {
    featureKey: "global-commerce",
    title: "Global Commerce",
    subtitle: "Sell across borders, effortlessly",
    description:
      "Multi-currency pricing, localised tax calculations, cross-border shipping integrations, and language support let you expand into new markets without rebuilding your stack.",
    ctaText: "Go Global",
    ctaUrl: "/solutions/global-commerce",
    displayOrder: 9,
  },
  {
    featureKey: "cart-checkout",
    title: "Cart & Checkout Optimisation",
    subtitle: "Reduce abandonment, increase AOV",
    description:
      "One-page checkout, saved addresses, wallet integrations, and smart upsell widgets create a frictionless buying experience that lifts conversion rates.",
    ctaText: "Optimise Checkout",
    ctaUrl: "/solutions/cart-checkout",
    displayOrder: 10,
  },
  {
    featureKey: "extension-ecosystem",
    title: "Extension Ecosystem",
    subtitle: "Plug in what you need, when you need it",
    description:
      "Browse 200+ pre-built extensions for payments, analytics, CRM, ERP, and more. Build custom extensions with our SDK and publish them to the marketplace.",
    ctaText: "Browse Extensions",
    ctaUrl: "/solutions/extension-ecosystem",
    displayOrder: 11,
  },
  {
    featureKey: "multi-storefront",
    title: "Multi-Storefront Architecture",
    subtitle: "One backend, unlimited storefronts",
    description:
      "Launch brand-specific storefronts, regional microsites, or B2B portals — all powered by a shared catalog, inventory, and order engine with independent themes and pricing.",
    ctaText: "Explore Storefronts",
    ctaUrl: "/solutions/multi-storefront",
    displayOrder: 12,
  },
  {
    featureKey: "copilot",
    title: "JCP CoPilot — AI Assistant",
    subtitle: "Your commerce operations co-pilot",
    description:
      "Ask CoPilot to generate product descriptions, analyse sales trends, draft marketing copy, or troubleshoot order issues — all through natural language right inside the dashboard.",
    ctaText: "Meet CoPilot",
    ctaUrl: "/copilot",
    displayOrder: 13,
  },
  {
    featureKey: "modular-api",
    title: "Modular API Architecture",
    subtitle: "Headless commerce, your way",
    description:
      "RESTful and GraphQL APIs for every commerce capability — catalog, cart, checkout, payments, fulfilment. Build bespoke frontends with React, Next.js, or any framework.",
    ctaText: "View API Docs",
    ctaUrl: "/solutions/modular-api",
    displayOrder: 14,
  },
  {
    featureKey: "analytics-insights",
    title: "Analytics & Business Insights",
    subtitle: "Data-driven decisions, in real time",
    description:
      "Pre-built dashboards for revenue, conversion funnels, inventory health, and customer lifetime value. Custom reports and scheduled exports keep every stakeholder informed.",
    ctaText: "See Analytics",
    ctaUrl: "/platform/ecommerce-solutions",
    displayOrder: 15,
  },
];

// ── Seed highlights into DB ─────────────────────────────────────────────────
export async function seedPlatformHighlights(): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  let inserted = 0;
  for (const h of PLATFORM_HIGHLIGHTS_SEED) {
    try {
      await db.insert(newsletterPlatformHighlights).values(h);
      inserted++;
    } catch {
      // duplicate featureKey — skip
    }
  }
  return inserted;
}

// ── Get next highlight (least-recently-used rotation) ───────────────────────
export async function getNextHighlight() {
  const db = await getDb();
  if (!db) return null;
  const [highlight] = await db
    .select()
    .from(newsletterPlatformHighlights)
    .where(eq(newsletterPlatformHighlights.isActive, true))
    .orderBy(
      asc(newsletterPlatformHighlights.lastUsedAt),   // null (never used) first
      asc(newsletterPlatformHighlights.usedCount),
      asc(newsletterPlatformHighlights.displayOrder),
    )
    .limit(1);
  return highlight ?? null;
}

// ── Mark a highlight as used ────────────────────────────────────────────────
export async function markHighlightUsed(id: number) {
  const db = await getDb();
  if (!db) return;
  await db
    .update(newsletterPlatformHighlights)
    .set({
      usedCount: sql`${newsletterPlatformHighlights.usedCount} + 1`,
      lastUsedAt: new Date(),
    })
    .where(eq(newsletterPlatformHighlights.id, id));
}

// ── List all highlights (admin) ─────────────────────────────────────────────
export async function listAllHighlights() {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(newsletterPlatformHighlights)
    .orderBy(asc(newsletterPlatformHighlights.displayOrder));
}
