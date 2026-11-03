export type ChapterId = "plan" | "make" | "move" | "sell";
export type EditionStatus = "Available" | "Rolling out" | "Preview";

export interface EditionUpdate {
  id: string;
  title: string;
  product: string;
  chapter: ChapterId;
  summary: string;
  detail: string;
  impact: string;
  status: EditionStatus;
  href?: string;
  tags: string[];
}

export const editionChapters: {
  id: ChapterId;
  title: string;
  headline: string;
  summary: string;
}[] = [
  {
    id: "plan",
    title: "Plan",
    headline: "Trade planning deployed. Replenishment in validation.",
    summary:
      "Granary now supports trade-planning workflows, with replenishment recommendations being checked against store operations.",
  },
  {
    id: "make",
    title: "Buy & Make",
    headline: "Product development and vendor onboarding are live.",
    summary:
      "Impetus runs the migrated product-development lifecycle. IntelliHQ supports sourcing, compliance and quality reviews.",
  },
  {
    id: "move",
    title: "Move",
    headline: "Factory-to-DC workflows released for Performax.",
    summary:
      "The Ratio Pack rollout covers production, quality checks, scanning and distribution-centre receipt.",
  },
  {
    id: "sell",
    title: "Sell",
    headline: "More relevant offers. New tools for store teams.",
    summary:
      "JioMart has store-level pricing and cohort promotions. Pulse Point store operations is rolling out to Fashion Factory.",
  },
];

/** Display with the draft release inventory; these labels are not contractual availability. */
export const editionStatusNote =
  "Draft selection based on August–October 2026 product updates. Available refers to the deployment described; Rolling out includes limited deployments and adoption work; Preview covers demonstrations or validation. Inclusion and launch readiness for this edition remain under review.";

export const editions2027Updates: EditionUpdate[] = [
  {
    id: "granary-trade-planning",
    impact:
      "Teams can capture event quantities, vendor funding and approvals in the trade-planning workflow.",
    title: "First trade-planning capabilities deployed.",
    product: "Granary",
    chapter: "plan",
    summary:
      "Granary’s first deployed features cover event plans, quantities, vendor funding and approvals; remaining builds and integrations are in progress.",
    detail:
      "Initial trade-planning features are deployed. Remaining builds and integrations, including production promotion activation, are in progress.",
    status: "Rolling out",
    href: "/products/granary",
    tags: ["Trade planning", "Grocery", "Approvals"],
  },
  {
    id: "granary-explainable-replenishment",
    impact:
      "Explainable recommendations are being tested against store operations before production adoption.",
    title: "Replenishment recommendations entered store validation.",
    product: "Granary",
    chapter: "plan",
    summary:
      "Granary’s explainable recommendations are running in shadow mode against store operations.",
    detail:
      "Shadow validation is underway. Forecasting inputs and trade-planning connections remain in development.",
    status: "Preview",
    href: "/products/granary",
    tags: ["Replenishment", "Explainability", "Validation"],
  },
  {
    // G2, 6 October; S5, 19 October: configuration/testing, not a completed rollout.
    id: "granary-assortment-review",
    title: "Category planning and store assortments.",
    product: "Granary",
    chapter: "plan",
    summary:
      "Preview the category-planning and store-assortment capabilities being configured and tested in Granary.",
    detail:
      "October updates place these capabilities in configuration, testing and build completion. Policy sign-off and rollout are pending.",
    impact:
      "The work extends Granary into planning the grocery range for stores.",
    status: "Preview",
    href: "/products/granary",
    tags: ["Category planning", "Assortment", "Grocery"],
  },
  {
    // G2/S5: portal availability is distinct from store execution and expansion.
    id: "granary-self-service-planograms",
    title: "A self-service workspace for planograms.",
    product: "Granary",
    chapter: "plan",
    summary:
      "The planogram portal gives teams a self-service surface for shelf-planning work, with training and adoption underway.",
    detail:
      "The portal is live, with training and adoption underway. The store-execution tool remains in development.",
    impact:
      "Teams have a dedicated portal for planogram work as the process moves through training and store adoption.",
    status: "Rolling out",
    href: "/products/granary",
    tags: ["Planograms", "Shelf planning", "Self-service"],
  },
  {
    id: "impetus-product-lifecycle",
    impact:
      "The migrated product-development work now runs on Impetus, replacing the previous PLM system for that scope.",
    title: "Product development migrated to Impetus.",
    product: "Impetus PLM",
    chapter: "make",
    summary:
      "The production migration moved the product-development lifecycle to Impetus PLM and retired the previous system.",
    detail:
      "The August production migration moved the product-development lifecycle to Impetus and retired Centric PLM for the migrated scope.",
    status: "Available",
    href: "/products/impetus",
    tags: ["Product development", "Fashion", "Lifecycle"],
  },
  {
    id: "intellihq-vendor-onboarding",
    impact:
      "Vendor onboarding and compliance or quality review requests now have a shared production workflow across the participating teams.",
    title: "Vendor onboarding live on IntelliHQ.",
    product: "IntelliHQ",
    chapter: "make",
    summary:
      "Sourcing, compliance and quality teams are using IntelliHQ for vendor onboarding and review requests in production.",
    detail:
      "In production for sourcing, compliance and quality teams. Further integrations and migration work continue.",
    status: "Available",
    tags: ["Vendor onboarding", "Sourcing", "Quality"],
  },
  {
    id: "impetus-ratio-packs",
    impact:
      "The Performax workflow carries pack information through factory production, quality checks, shipment scanning and DC receipt.",
    title: "Ratio Pack workflow released for Performax.",
    product: "Impetus · IntelliMake · IntelliPack",
    chapter: "move",
    summary:
      "The first rollout covers pack details, demand approvals, production, quality checks, scanning and distribution-centre receipt.",
    detail:
      "Released 16 October for Performax factory-to-DC shipments. Pack creation in SAP and Impetus remains separate.",
    status: "Rolling out",
    href: "/products/impetus",
    tags: ["Ratio packs", "Factory to DC", "Shipment handoffs"],
  },
  {
    id: "jcp-dark-store-oms",
    impact:
      "Orders at the first deployed dark store are managed through JCP OMS, establishing the initial operating scope for expansion.",
    title: "JCP OMS live in the first JioMart dark store.",
    product: "JCP OMS",
    chapter: "move",
    summary: "The first dark-store deployment is live, with expansion planned.",
    detail:
      "Live in one JioMart dark store as of 7 October, with further expansion planned.",
    status: "Rolling out",
    href: "/order-management-system",
    tags: ["Order management", "Dark stores", "JioMart"],
  },
  {
    id: "jiomart-relevant-offers",
    impact:
      "Shoppers can see prices, promotions and delivery promises tailored to the store and shopping context.",
    title: "Store-level pricing and cohort promotions live on JioMart.",
    product: "JioMart on JCP",
    chapter: "sell",
    summary:
      "JioMart combines UCP/PAL personalization with store-level pricing, customer-cohort promotions and fees, and contextual delivery promises.",
    detail:
      "Live in the JioMart implementation described on 7 October. Newer UCP algorithms and growth journeys are separate work in progress.",
    status: "Available",
    href: "/marketing-and-promotions",
    tags: ["Promotions", "Personalization", "JioMart"],
  },
  {
    // G3, 7 October: live implementation scope, separate from the OMS pilot.
    id: "jiomart-unified-inventory",
    title: "Unified inventory behind the shopping experience.",
    product: "JioMart on JCP",
    chapter: "move",
    summary:
      "JioMart's implementation brings inventory together as part of the platform supporting its shopping and delivery experience.",
    detail:
      "Unified inventory is live in the JioMart implementation. The separate JCP OMS rollout starts with one dark store.",
    impact:
      "Inventory context is part of the platform behind the customer journey, alongside the promise presented for an order.",
    status: "Available",
    href: "/inventory-aggregation",
    tags: ["Inventory", "Availability", "JioMart"],
  },
  {
    // G3: described capabilities, without inferring specific checkout mechanics.
    id: "jiomart-checkout-promo-wallet",
    title: "Checkout improvements and a promo wallet.",
    product: "JioMart on JCP",
    chapter: "sell",
    summary:
      "JioMart's purchase experience includes checkout improvements and a promo wallet alongside its store and cohort-specific commercial rules.",
    detail:
      "Checkout improvements and the promo wallet are live in the JioMart implementation described on 7 October.",
    impact:
      "The purchase flow now includes the reported checkout and promo-wallet capabilities within the JioMart implementation.",
    status: "Available",
    href: "/cart-and-checkout",
    tags: ["Checkout", "Promo wallet", "Customer experience"],
  },
  {
    // G3: self-help and refunds are documented; automation scope is not.
    id: "jiomart-self-help-refunds",
    title: "Self-help and refunds in the customer journey.",
    product: "JioMart on JCP",
    chapter: "sell",
    summary:
      "The JioMart implementation extends beyond purchase with customer self-help and refund capabilities.",
    detail:
      "Live in the JioMart implementation described on 7 October. Customers can access self-help and refund capabilities after purchase.",
    impact:
      "Customers have self-help and refund capabilities as part of their post-purchase experience.",
    status: "Available",
    href: "/returns-and-refunds",
    tags: ["Self-help", "Refunds", "Aftercare"],
  },
  {
    // G3: sponsored placements; no unverified ad targeting or revenue claims.
    id: "jiomart-sponsored-placements",
    title: "Sponsored placements within JioMart.",
    product: "JioMart on JCP",
    chapter: "sell",
    summary:
      "Sponsored placements add a retail-media capability to the JioMart shopping experience.",
    detail:
      "Sponsored placements are live in the JioMart implementation described on 7 October.",
    impact:
      "The JioMart experience includes sponsored visibility alongside its other shopping and promotion capabilities.",
    status: "Available",
    tags: ["Retail media", "Sponsored placements", "JioMart"],
  },
  {
    id: "pulse-point-store-execution",
    impact:
      "Store teams have tools to assign tasks, delegate work and capture checklist or survey responses as adoption progresses.",
    title: "Store-operations rollout launched at Fashion Factory.",
    product: "Pulse Point Store-Ops 360",
    chapter: "sell",
    summary:
      "Pulse Point provides task assignment, delegation, location-aware execution, checklists and surveys; training and adoption are in progress.",
    detail:
      "Rolling out at Fashion Factory with location-aware execution and team onboarding. Training and adoption are in progress.",
    status: "Rolling out",
    tags: ["Store operations", "Tasks", "Checklists"],
  },
  {
    // S8, 14 October: a specific Studio market launch, not all Create products.
    id: "fynd-studio-ai-video-launch",
    title: "AI product videos and brand films, launched in Indonesia.",
    product: "Fynd Studio",
    chapter: "sell",
    summary:
      "Fynd Studio's Indonesia launch brings AI product-video and brand-film creation into the market's creative offering.",
    detail:
      "Launched in Indonesia on 14 October for AI product videos and brand films.",
    impact:
      "The Indonesia offering now includes AI creation for product videos and brand films.",
    status: "Available",
    tags: ["AI video", "Brand films", "Creative production"],
  },
  {
    // G4, 28 October: working direction with demos and store testing planned.
    id: "store-iq-associate-assistance",
    title: "Store IQ: product assistance through WhatsApp.",
    product: "Store IQ",
    chapter: "sell",
    summary:
      "A preview of an AI partner for electronics store associates: ask relevant questions, explain products, compare choices and present total cost.",
    detail:
      "In development. The 28 October Electronics 2.0 update sets out a WhatsApp-based associate partner, with demonstrations and a store test planned.",
    impact:
      "The preview focuses on helping associates carry product questions, comparisons and cost explanations into the customer conversation.",
    status: "Preview",
    tags: ["Associate assistance", "WhatsApp", "Electronics"],
  },
  {
    id: "horizon-virtual-try-on",
    impact:
      "The demonstrations make virtual try-on available to evaluate before a wider store deployment is established.",
    title: "Working virtual try-on demos delivered.",
    product: "Horizon",
    chapter: "sell",
    summary:
      "Horizon has working demonstrations and proof-of-concept activity for in-store virtual try-on.",
    detail:
      "Working demonstrations and proof-of-concept activity are available to explore. Wider store deployment is not yet confirmed.",
    status: "Preview",
    href: "/products/horizon",
    tags: ["Virtual try-on", "Fashion", "In-store discovery"],
  },
];
