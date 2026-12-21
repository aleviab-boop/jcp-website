import { commerceResources, portfolioHub, resourceHub } from "../client/src/content/commerceResources";
import { portfolioSections } from "../client/src/content/portfolioSections";
import { productPages } from "../client/src/content/productPages";

/** Public route metadata shared by the initial HTML response and client navigation. */
export const SITE_URL = "https://jiocommerce.io";
export const SITE_NAME = "JioCommerce Platform";
export const DEFAULT_IMAGE = "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-og-image-knJNNKxFYbtnW4M4AY25mY.png";

export interface PageSEO {
  title: string;
  description: string;
  canonical: string;
  image?: string;
  keywords?: string;
  noindex?: boolean;
  type?: "website" | "article";
  publishedAt?: string;
  updatedAt?: string;
  breadcrumbs?: Array<{ name: string; url: string }>;
}

const pages: Array<[string, string, string]> = [
  ["/", "Unified Commerce Platform for Retail | JioCommerce", "Connect online storefronts, stores, inventory, orders and fulfilment with JioCommerce. Explore commerce software and AI tools for retail operations."],
  ["/about-us", "About JioCommerce | Unified Commerce for Retail", "Learn about JioCommerce and its approach to connecting commerce channels, retail operations and customer experiences on one platform."],
  ["/contact-us", "Contact the JioCommerce Team", "Contact JioCommerce to discuss your retail operations, commerce platform requirements, implementation plans and product questions."],
  ["/demo", "Book a Commerce Platform Demo | JioCommerce", "Request a JioCommerce demonstration tailored to your storefront, inventory, order management, fulfilment and retail operations requirements."],
  ["/editions", "JioCommerce Editions | Product Releases", "Explore JioCommerce Editions and discover product releases across storefronts, operations, AI, integrations and customer engagement."],
  ["/blog", "Commerce Insights and Retail Technology | JioCommerce", "Read JioCommerce articles on commerce strategy, retail technology, customer experience, AI and connected online and in-store operations."],
  ["/case-studies", "Retail Commerce Case Studies | JioCommerce", "Explore JioCommerce retail case studies across marketplaces, fashion, beauty and pharmacy to understand commerce use cases and implementation approaches."],
  ["/pricing", "Commerce Platform Pricing | JioCommerce", "Explore JioCommerce pricing options and discuss the commerce capabilities, implementation support and operating scale your business needs."],
  ["/solutions", "Retail and Ecommerce Solutions | JioCommerce", "Explore JioCommerce solutions by business goal, industry and platform need, from omnichannel and B2B selling to fulfilment, expansion and integrations."],
  ["/products", "Commerce Platform Products | JioCommerce", "Explore JioCommerce products for storefronts, point of sale, order management, inventory, warehousing, transport and retail operations."],
  ["/status", "Platform Status Information | JioCommerce", "View the JioCommerce status page and available service information for the commerce platform."],
  ["/update-log", "Product Updates and Release Notes | JioCommerce", "Browse published JioCommerce product updates and release notes. Filter changes by category and discover improvements across the platform."],
  ["/ecommerce-solutions", "Ecommerce Platform and Storefronts | JioCommerce", "Explore JioCommerce ecommerce capabilities for online storefronts, product discovery, catalog management, checkout and connected retail operations."],
  ["/in-store-commerce", "In-Store Commerce Software | JioCommerce", "Connect store operations with digital commerce using JioCommerce. Explore in-store selling, inventory visibility and connected customer experiences."],
  ["/omni-pos", "Omnichannel Point of Sale | JioCommerce", "Explore JioCommerce point-of-sale capabilities for store selling, customer context, inventory access and connected online and offline commerce."],
  ["/order-management-system", "Order Management System | JioCommerce", "Manage commerce orders across channels with JioCommerce. Explore order visibility, fulfilment workflows, inventory coordination and customer updates."],
  ["/order-routing", "Order Routing and Allocation | JioCommerce", "Explore JioCommerce order routing to coordinate fulfilment locations, stock availability and delivery requirements across your retail network."],
  ["/pick-and-pack", "Pick and Pack Operations | JioCommerce", "Explore picking and packing workflows for retail fulfilment. Connect order processing, inventory and dispatch operations with JioCommerce."],
  ["/catalog-management", "Product Catalog Management | JioCommerce", "Organise product data, attributes and catalog content with JioCommerce. Support consistent product information across storefronts and sales channels."],
  ["/warehouse-management", "Warehouse Management Software | JioCommerce", "Explore JioCommerce warehouse capabilities for inventory, receiving, picking, packing and dispatch across connected commerce operations."],
  ["/transport-management", "Transport Management Software | JioCommerce", "Explore JioCommerce transport management for route planning, carrier coordination, shipment tracking, returns and delivery operations."],
  ["/marketing-and-promotions", "Commerce Marketing and Promotions | JioCommerce", "Explore promotional campaigns, offers and marketing tools that connect JioCommerce storefronts with customer engagement and retail operations."],
  ["/multi-storefront", "Multi-Storefront Commerce | JioCommerce", "Manage commerce experiences across brands, storefronts and markets. Explore JioCommerce tools for shared operations and differentiated storefronts."],
  ["/modular-api", "Commerce APIs and Integrations | JioCommerce", "Explore the JioCommerce API approach to connecting storefronts, operational systems and extensions within a modular commerce architecture."],
  ["/extension-ecosystem", "Commerce Extensions and Integrations | JioCommerce", "Explore JioCommerce extensions and integration options for connecting commerce workflows with the tools and services your business uses."],
  ["/architecture", "Commerce Platform Architecture | JioCommerce", "Understand the JioCommerce platform architecture and how storefronts, APIs, operational capabilities and integrations fit together."],
  ["/channels", "Commerce Channels and Marketplaces | JioCommerce", "Explore sales channels supported by JioCommerce and connect storefront, marketplace and store operations through shared commerce workflows."],
  ["/ai-for-commerce", "AI for Commerce Operations | JioCommerce", "Explore AI-assisted commerce use cases across product content, discovery, customer engagement and operational workflows with JioCommerce."],
  ["/inventory-aggregation", "Inventory Aggregation and Visibility | JioCommerce", "Connect inventory across stores and fulfilment locations. Explore JioCommerce inventory aggregation for stock visibility and coordinated selling."],
  ["/global-commerce", "Global Commerce Operations | JioCommerce", "Explore JioCommerce capabilities for expanding commerce across markets, coordinating storefronts and supporting international retail operations."],
  ["/supply-chain-logistics", "Supply Chain and Logistics | JioCommerce", "Explore connected supply chain and logistics workflows across inventory, warehouses, fulfilment and transport with JioCommerce."],
  ["/cart-and-checkout", "Shopping Cart and Checkout | JioCommerce", "Explore JioCommerce cart and checkout capabilities for purchase journeys, payment options and coordination with order and fulfilment workflows."],
  ["/returns-and-refunds", "Returns and Refund Management | JioCommerce", "Explore return and refund workflows with JioCommerce, from customer requests to operational coordination and order updates."],
  ["/fulfillment-optimization", "Commerce Fulfilment Optimisation | JioCommerce", "Coordinate stock, order allocation and fulfilment workflows with JioCommerce to support delivery requirements across retail locations."],
  ["/abandoned-cart", "Abandoned Cart Recovery | JioCommerce", "Explore abandoned-cart recovery workflows and customer engagement capabilities for reconnecting shoppers with their purchase journeys."],
  ["/endless-aisle", "Endless Aisle for Retail Stores | JioCommerce", "Give store teams access to a wider product assortment with JioCommerce endless-aisle capabilities and connected inventory visibility."],
  ["/co-pilot", "Commerce Co-Pilot | JioCommerce", "Explore the JioCommerce Co-Pilot and AI-assisted workflows for commerce teams, operational tasks and access to product capabilities."],
  ["/professional-services", "Commerce Implementation Services | JioCommerce", "Explore professional services for planning, implementing and supporting JioCommerce across storefronts, integrations and retail operations."],
  ["/ai-commerce-engine", "AI Commerce Engine | JioCommerce", "Explore the JioCommerce AI Commerce Engine and AI-assisted capabilities across retail experiences, content and operational workflows."],
  ["/platform/agentic-commerce", "Agentic Commerce Platform | JioCommerce", "Explore agentic commerce concepts and JioCommerce capabilities for AI-assisted product discovery, shopping and retail operations."],
  ["/platform/composable-commerce", "Composable Commerce Platform | JioCommerce", "Explore modular commerce with JioCommerce. Connect storefront experiences, commerce APIs and operational capabilities around your business needs."],
  ["/solutions/b2b-commerce", "B2B Commerce Platform | JioCommerce", "Explore JioCommerce for business buying journeys, account-based commerce, catalogs and connected order operations."],
  ["/solutions/omnichannel-retail", "Omnichannel Retail Solutions | JioCommerce", "Connect online and in-store retail journeys with JioCommerce through coordinated inventory, customer experiences and fulfilment operations."],
  ["/solutions/marketplace", "Marketplace Commerce Solutions | JioCommerce", "Explore JioCommerce marketplace capabilities for product assortment, channel operations and coordinated retail fulfilment."],
  ["/solutions/quick-commerce", "Quick and Hyperlocal Commerce | JioCommerce", "Explore JioCommerce for local commerce operations, inventory availability, fulfilment coordination and delivery workflows."],
  ["/solutions/global-expansion", "Global Retail Expansion | JioCommerce", "Plan connected commerce across markets with JioCommerce. Explore storefront, inventory and operational considerations for retail expansion."],
  ["/case-studies/jiomart", "JioMart Commerce Case Study | JioCommerce", "Explore the JioMart commerce case study and its marketplace, retail and fulfilment use cases on JioCommerce."],
  ["/case-studies/tira", "Tira Beauty Commerce Case Study | JioCommerce", "Explore the Tira beauty commerce case study and its connected digital shopping and retail experience on JioCommerce."],
  ["/case-studies/ajio", "AJIO Fashion Commerce Case Study | JioCommerce", "Explore the AJIO fashion commerce case study and its online retail, assortment and customer experience use cases."],
  ["/case-studies/netmeds", "Netmeds Commerce Case Study | JioCommerce", "Explore the Netmeds commerce case study and its pharmacy retail, customer journey and fulfilment use cases."],
  ["/influencer-intel", "Influencer Intel | Creator Discovery for Commerce", "Explore Influencer Intel for creator discovery and campaign planning, including brand collaboration workflows and AI-assisted research."],
  ["/privacy-policy", "Privacy Policy | JioCommerce", "Read the JioCommerce privacy policy for information on the handling of personal data and your privacy choices."],
  ["/terms", "Terms and Conditions | JioCommerce", "Read the terms and conditions governing access to and use of the JioCommerce website and its services."],
  ["/editions/2024", "JioCommerce Editions 2024 | Product Releases", "Explore JioCommerce Editions 2024 and the product capabilities showcased across commerce experiences and retail operations."],
  ["/editions/2025", "JioCommerce Editions 2025 | Product Releases", "Explore JioCommerce Editions 2025 across selling, marketing, fulfilment, platform development and generative AI."],
  ["/editions/2027", "JioCommerce Editions 2027 | Explore the latest product releases", "Explore product releases across planning, sourcing, production, fulfilment and retail in the JioCommerce 2027 Edition."],
  ["/editions/2026", "JioCommerce Editions 2026 | Commerce Playground", "Explore the interactive JioCommerce Editions 2026 playground and product capabilities across commerce, AI and connected retail operations."],
];

export const publicPageSEO: Record<string, PageSEO> = Object.fromEntries(pages.map(([path, title, description]) => [path, { title, description, canonical: SITE_URL + path }]));
for (const resource of [resourceHub, portfolioHub, ...commerceResources]) {
  publicPageSEO[resource.path] = { title: resource.title, description: resource.description, canonical: SITE_URL + resource.path };
}
for (const section of portfolioSections) {
  const path = `/portfolio/${section.id}`;
  const canonical = SITE_URL + path;
  publicPageSEO[path] = {
    title: `${section.title} | JioCommerce Portfolio`,
    description: section.description,
    canonical,
    image: section.image,
    breadcrumbs: [
      { name: "Home", url: SITE_URL + "/" },
      { name: "Portfolio", url: SITE_URL + portfolioHub.path },
      { name: section.title, url: canonical },
    ],
  };
}
for (const product of productPages) {
  const path = `/products/${product.slug}`;
  const canonical = SITE_URL + path;
  const section = portfolioSections.find(section => section.id === product.section);
  publicPageSEO[path] = {
    title: `${product.name} | JioCommerce`,
    description: product.description,
    canonical,
    breadcrumbs: [
      { name: "Home", url: SITE_URL + "/" },
      { name: "Portfolio", url: SITE_URL + portfolioHub.path },
      { name: section?.title ?? product.category, url: `${SITE_URL}/portfolio/${product.section}` },
      { name: product.name, url: canonical },
    ],
  };
}

export const routeAliases: Record<string, string> = {
  "/index.html": "/",
  "/about": "/about-us", "/contact": "/contact-us", "/privacy": "/privacy-policy",
  "/terms-and-conditions": "/terms", "/editions-2026": "/editions/2026",
  "/editions/playground": "/editions/2026", "/editions/edition-2026": "/editions/2026",
};

export const utilityPages: Record<string, string> = {
  "/admin": "Administration", "/admin/approval": "Content Approval", "/unsubscribe": "Email Preferences",
  "/design-system": "Design System", "/sections": "Section Showcase", "/404": "Page Not Found",
};

export function cleanPath(path: string): string {
  const pathname = path.split(/[?#]/, 1)[0];
  return pathname === "/" ? pathname : pathname.replace(/\/+$/, "");
}

export function getStaticSEO(path: string): PageSEO | undefined {
  const clean = cleanPath(path);
  const canonicalPath = routeAliases[clean] ?? clean;
  if (Object.prototype.hasOwnProperty.call(publicPageSEO, canonicalPath)) return publicPageSEO[canonicalPath];
  if (Object.prototype.hasOwnProperty.call(utilityPages, canonicalPath)) return {
    title: `${utilityPages[canonicalPath]} | JioCommerce`, description: `${utilityPages[canonicalPath]} for the JioCommerce website.`,
    canonical: SITE_URL + canonicalPath, noindex: true,
  };
}

export function fallbackSEO(path: string, unavailable = false): PageSEO {
  return { title: `${unavailable ? "Content Temporarily Unavailable" : "Page Not Found"} | JioCommerce`, description: unavailable ? "This content is temporarily unavailable. Please try again later." : "The requested JioCommerce page could not be found. Explore the platform or return to the homepage.", canonical: SITE_URL + cleanPath(path), noindex: true };
}

export interface PublishedSEOInput {
  title: string; metaTitle?: string | null; metaDescription?: string | null; excerpt?: string | null;
  heroSubtitle?: string | null; featuredImageUrl?: string | null; publishedAt?: Date | string | null; updatedAt?: Date | string | null;
}

export function publishedPageSEO(kind: "blog" | "landing", slug: string, content: PublishedSEOInput): PageSEO {
  const plain = (value: string) => value.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
  const date = (value?: Date | string | null) => {
    if (!value) return undefined;
    const parsed = new Date(value);
    return Number.isFinite(parsed.getTime()) ? parsed.toISOString() : undefined;
  };
  let image: string | undefined;
  if (content.featuredImageUrl) {
    try { const url = new URL(content.featuredImageUrl, SITE_URL); if (["https:", "http:"].includes(url.protocol)) image = url.href; } catch { /* Use the site image for malformed URLs. */ }
  }
  return {
    title: plain(content.metaTitle || content.title), description: plain(content.metaDescription || content.excerpt || content.heroSubtitle || content.title),
    canonical: `${SITE_URL}/${kind}/${encodeURIComponent(slug)}`, image, type: kind === "blog" ? "article" : "website",
    publishedAt: date(content.publishedAt), updatedAt: date(content.updatedAt),
  };
}

export function structuredData(seo: PageSEO): Record<string, unknown> {
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": SITE_URL + "/#organization", name: SITE_NAME, url: SITE_URL + "/" },
    { "@type": "WebSite", "@id": SITE_URL + "/#website", name: SITE_NAME, url: SITE_URL + "/", publisher: { "@id": SITE_URL + "/#organization" } },
    { "@type": "WebPage", "@id": seo.canonical + "#webpage", url: seo.canonical, name: seo.title, description: seo.description, isPartOf: { "@id": SITE_URL + "/#website" }, ...(seo.updatedAt ? { dateModified: seo.updatedAt } : {}), ...(seo.breadcrumbs?.length ? { breadcrumb: { "@id": seo.canonical + "#breadcrumb" } } : {}) },
    ...(seo.breadcrumbs?.length ? [{
      "@type": "BreadcrumbList",
      "@id": seo.canonical + "#breadcrumb",
      itemListElement: seo.breadcrumbs.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: item.url })),
    }] : []),
  ] };
}
