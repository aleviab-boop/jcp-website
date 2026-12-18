import { cleanPath, publicPageSEO, routeAliases } from "./seo";
import { productPages } from "../client/src/content/productPages";

export interface RelatedContentContext {
  title: string;
  description?: string | null;
}

export interface PageConnection {
  href: string;
  title: string;
  description: string;
  category: string;
}

const evaluation = "/resources/commerce-platform-evaluation";
const migration = "/resources/commerce-migration-plan";
const integration = "/resources/commerce-integration-planning";
const fashion = "/industries/fashion-apparel";
const beauty = "/industries/beauty-personal-care";
const grocery = "/industries/grocery";
const electronics = "/industries/electronics";

/** Editorial next steps: a related capability, a retail use case and planning help. */
export const pageConnections: Record<string, readonly string[]> = {
  "/editions/2027": ["/editions/2026", "/products", "/resources"],
  "/": ["/portfolio", "/solutions", "/resources"],
  "/about-us": ["/", "/professional-services", "/case-studies"],
  "/products": ["/portfolio", "/solutions/omnichannel-retail", evaluation],
  "/solutions": ["/products", fashion, evaluation],
  "/portfolio": [
    "/portfolio/plan",
    "/portfolio/buy-and-make",
    "/portfolio/move",
  ],
  "/portfolio/plan": [
    "/portfolio/buy-and-make",
    "/marketing-and-promotions",
    evaluation,
  ],
  "/portfolio/buy-and-make": [
    "/portfolio/move",
    "/catalog-management",
    fashion,
  ],
  "/portfolio/move": ["/portfolio/sell", "/supply-chain-logistics", grocery],
  "/portfolio/sell": [
    "/portfolio/shared-capabilities",
    "/solutions/omnichannel-retail",
    migration,
  ],
  "/portfolio/shared-capabilities": [
    "/portfolio/plan",
    "/ai-for-commerce",
    integration,
  ],
  "/pricing": ["/products", "/professional-services", evaluation],
  "/professional-services": ["/about-us", "/pricing", migration],
  "/editions": ["/editions/2027", "/update-log", "/blog"],
  "/update-log": ["/editions", "/extension-ecosystem", integration],
  "/blog": ["/resources", "/case-studies", "/ai-for-commerce"],
  "/resources": [evaluation, migration, integration],
  [evaluation]: ["/products", "/pricing", "/case-studies"],
  [migration]: [
    "/professional-services",
    "/platform/composable-commerce",
    integration,
  ],
  [integration]: ["/architecture", "/modular-api", "/extension-ecosystem"],
  "/ecommerce-solutions": ["/cart-and-checkout", fashion, evaluation],
  "/cart-and-checkout": ["/abandoned-cart", beauty, integration],
  "/abandoned-cart": [
    "/marketing-and-promotions",
    "/ecommerce-solutions",
    evaluation,
  ],
  "/marketing-and-promotions": ["/portfolio/plan", "/abandoned-cart", "/influencer-intel"],
  "/influencer-intel": ["/marketing-and-promotions", beauty, evaluation],
  "/catalog-management": ["/multi-storefront", fashion, integration],
  "/multi-storefront": ["/channels", "/solutions/global-expansion", migration],
  "/channels": ["/ecommerce-solutions", "/solutions/marketplace", integration],
  "/in-store-commerce": ["/omni-pos", electronics, evaluation],
  "/omni-pos": ["/endless-aisle", "/solutions/omnichannel-retail", integration],
  "/endless-aisle": ["/inventory-aggregation", fashion, evaluation],
  "/inventory-aggregation": [
    "/in-store-commerce",
    "/fulfillment-optimization",
    integration,
  ],
  "/order-management-system": [
    "/order-routing",
    "/solutions/omnichannel-retail",
    migration,
  ],
  "/order-routing": [
    "/pick-and-pack",
    "/solutions/quick-commerce",
    integration,
  ],
  "/pick-and-pack": ["/warehouse-management", grocery, integration],
  "/warehouse-management": [
    "/transport-management",
    "/portfolio/move",
    evaluation,
  ],
  "/transport-management": [
    "/returns-and-refunds",
    "/solutions/quick-commerce",
    integration,
  ],
  "/returns-and-refunds": ["/order-management-system", electronics, evaluation],
  "/fulfillment-optimization": [
    "/order-routing",
    "/inventory-aggregation",
    grocery,
  ],
  "/supply-chain-logistics": [
    "/warehouse-management",
    "/fulfillment-optimization",
    migration,
  ],
  "/global-commerce": [
    "/multi-storefront",
    "/solutions/global-expansion",
    integration,
  ],
  "/modular-api": [
    "/extension-ecosystem",
    "/solutions/b2b-commerce",
    integration,
  ],
  "/extension-ecosystem": [
    "/architecture",
    "/portfolio/shared-capabilities",
    integration,
  ],
  "/architecture": ["/platform/composable-commerce", "/modular-api", migration],
  "/platform/composable-commerce": [
    "/modular-api",
    "/multi-storefront",
    evaluation,
  ],
  "/ai-for-commerce": [
    "/ai-commerce-engine",
    "/portfolio/shared-capabilities",
    evaluation,
  ],
  "/ai-commerce-engine": [
    "/co-pilot",
    "/platform/agentic-commerce",
    "/editions",
  ],
  "/co-pilot": ["/platform/agentic-commerce", "/portfolio/plan", evaluation],
  "/platform/agentic-commerce": [
    "/ai-for-commerce",
    "/catalog-management",
    integration,
  ],
  "/solutions/b2b-commerce": [
    "/catalog-management",
    "/order-management-system",
    evaluation,
  ],
  "/solutions/omnichannel-retail": [
    "/in-store-commerce",
    "/case-studies/ajio",
    integration,
  ],
  "/solutions/marketplace": ["/channels", "/case-studies/jiomart", evaluation],
  "/solutions/quick-commerce": [
    "/fulfillment-optimization",
    grocery,
    integration,
  ],
  "/solutions/global-expansion": [
    "/global-commerce",
    "/multi-storefront",
    migration,
  ],
  [fashion]: ["/portfolio/buy-and-make", "/case-studies/ajio", migration],
  [beauty]: ["/catalog-management", "/case-studies/tira", evaluation],
  [grocery]: [
    "/solutions/quick-commerce",
    "/case-studies/jiomart",
    integration,
  ],
  [electronics]: ["/in-store-commerce", "/returns-and-refunds", evaluation],
  "/case-studies": [
    "/case-studies/jiomart",
    "/case-studies/tira",
    "/case-studies/netmeds",
  ],
  "/case-studies/jiomart": ["/solutions/marketplace", grocery, evaluation],
  "/case-studies/tira": ["/ecommerce-solutions", beauty, evaluation],
  "/case-studies/ajio": ["/solutions/omnichannel-retail", fashion, migration],
  "/case-studies/netmeds": [
    "/order-management-system",
    "/inventory-aggregation",
    integration,
  ],
};

for (const product of productPages) {
  pageConnections[`/products/${product.slug}`] = product.related;
}

/** Standalone Editions documents use the same destinations through their HTML adapter. */
export const editionPageConnections: Record<string, readonly string[]> = {
  "/editions/2024": ["/portfolio", "/products", "/resources"],
  "/editions/2025": ["/portfolio", "/products", "/resources"],
  "/editions/2026": ["/portfolio", "/products", "/resources"],
  "/editions/2025/build-and-scale": [
    "/platform/composable-commerce",
    "/modular-api",
    integration,
  ],
  "/editions/2025/create-without-limits": [
    "/portfolio/buy-and-make",
    "/catalog-management",
    fashion,
  ],
  "/editions/2025/gen-ai": [
    "/ai-for-commerce",
    "/portfolio/shared-capabilities",
    evaluation,
  ],
  "/editions/2025/market-smarter": [
    "/marketing-and-promotions",
    "/portfolio/plan",
    beauty,
  ],
  "/editions/2025/move-efficiently": [
    "/portfolio/move",
    "/order-management-system",
    integration,
  ],
  "/editions/2025/sell-everywhere": [
    "/portfolio/sell",
    "/solutions/omnichannel-retail",
    evaluation,
  ],
};

// These pages serve task completion, private previews or legal information.
export const discoveryExcludedPaths = new Set([
  "/contact-us",
  "/demo",
  "/status",
  "/privacy-policy",
  "/terms",
]);

function contentDestinations(
  context: RelatedContentContext
): readonly string[] {
  const text = `${context.title} ${context.description ?? ""}`.toLowerCase();
  if (/\b(fashion|apparel|clothing)\b/.test(text))
    return ["/catalog-management", fashion, migration];
  if (/\b(beauty|cosmetic|skincare)\b/.test(text))
    return ["/marketing-and-promotions", beauty, evaluation];
  if (/\b(grocery|hyperlocal|quick commerce)\b/.test(text))
    return ["/fulfillment-optimization", grocery, integration];
  if (/\b(electronic|electronics|trade-in)\b/.test(text))
    return ["/in-store-commerce", electronics, evaluation];
  if (
    /\b(warehouse|logistics|fulfilment|fulfillment|delivery|order|inventory)\b/.test(
      text
    )
  )
    return ["/portfolio/move", "/order-management-system", integration];
  if (/\b(ai|agentic|intelligence|automation)\b/.test(text))
    return ["/ai-for-commerce", "/portfolio/shared-capabilities", evaluation];
  if (/\b(api|integration|headless|composable|architecture)\b/.test(text))
    return ["/platform/composable-commerce", "/modular-api", integration];
  if (/\b(store|stores|pos|omnichannel)\b/.test(text))
    return ["/in-store-commerce", "/solutions/omnichannel-retail", evaluation];
  if (
    /\b(marketing|campaign|loyalty|promotion|promotions|customer)\b/.test(text)
  )
    return ["/marketing-and-promotions", "/portfolio/plan", evaluation];
  return ["/ecommerce-solutions", "/solutions/omnichannel-retail", evaluation];
}

function category(path: string): string {
  if (path.startsWith("/products/")) return "Product";
  if (path.startsWith("/resources/")) return "Planning guide";
  if (path.startsWith("/industries/")) return "Industry workflows";
  if (path.startsWith("/case-studies/")) return "Customer story";
  if (path.startsWith("/portfolio")) return "Explore the portfolio";
  if (path.startsWith("/solutions")) return "Retail solutions";
  if (["/blog", "/resources", "/editions", "/update-log"].includes(path))
    return "Insights and updates";
  return "Explore JioCommerce";
}

/** Dynamic pages opt in only after a published record has loaded successfully. */
export function getPageConnections(
  path: string,
  content?: RelatedContentContext
): PageConnection[] {
  const cleaned = cleanPath(path);
  const current = routeAliases[cleaned] ?? cleaned;
  if (discoveryExcludedPaths.has(current) || publicPageSEO[current]?.noindex) return [];
  const dynamic = /^\/(blog|landing)\/[^/]+$/.test(current);
  const destinations =
    pageConnections[current] ??
    editionPageConnections[current] ??
    (dynamic && content ? contentDestinations(content) : []);
  return Array.from(new Set(destinations))
    .filter(
      href =>
        href !== current &&
        Object.hasOwn(publicPageSEO, href) &&
        !publicPageSEO[href].noindex &&
        !discoveryExcludedPaths.has(href)
    )
    .slice(0, 3)
    .map(href => ({
      href,
      title: publicPageSEO[href].title.split("|")[0].trim(),
      description: publicPageSEO[href].description,
      category: category(href),
    }));
}
