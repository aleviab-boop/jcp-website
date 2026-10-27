/** Suggested starting points for planning; product combinations are illustrative. */
export type SolutionJourney = {
  id: string;
  label: string;
  href: string;
  headline: string;
  description: string;
  steps: string[];
  products: { label: string; href: string; description: string }[];
  considerations: string[];
};

export const solutionJourneys: SolutionJourney[] = [
  {
    id: "omnichannel-retail",
    label: "Connect online and stores",
    href: "/solutions/omnichannel-retail",
    headline: "Keep the customer journey connected when the channel changes.",
    description:
      "Start with a purchase that crosses channels: a shopper discovers an item online, visits a store and needs a clear fulfillment or return path. Map the product, stock, payment and order information each team needs. Use the proposed product combination to evaluate those handoffs against your actual store processes.",
    steps: [
      "Map the customer and store handoffs",
      "Agree stock and order responsibilities",
      "Walk through purchase and return scenarios",
    ],
    products: [
      { label: "JCP Commerce", href: "/ecommerce-solutions", description: "Connect the online storefront, cart and checkout with the operation behind the purchase." },
      { label: "JCP StoreOS / POS", href: "/omni-pos", description: "Bring the store transaction and its operating context into the buying journey." },
      { label: "JCP Order Management", href: "/order-management-system", description: "Coordinate order routing and fulfillment responsibilities across the relevant locations." },
    ],
    considerations: [
      "Which system owns stock availability when online and store teams sell the same item?",
      "Who handles a pickup, cancellation or return that crosses channel boundaries?",
      "Which customer and order details must an associate see to complete the next step?",
    ],
  },
  {
    id: "b2b-commerce",
    label: "Sell to business buyers",
    href: "/solutions/b2b-commerce",
    headline: "Design the purchase around the business account.",
    description:
      "Business buying can involve account-specific catalogs, quotations, bulk orders and more than one participant. Begin with a representative buyer and follow the purchase from product selection to fulfillment. Compare the proposed capabilities against account rules, product information and order exceptions before deciding how the journey should work.",
    steps: [
      "Define the account and buying rules",
      "Connect catalog, quotation and order details",
      "Test bulk purchases and fulfillment exceptions",
    ],
    products: [
      { label: "JCP B2B", href: "/solutions/b2b-commerce", description: "Support business-account buying, catalogs, quotations and bulk ordering workflows." },
      { label: "JCP AI PIM", href: "/catalog-management", description: "Organize the attributes and product information buyers need to select the right items." },
      { label: "JCP Order Management", href: "/order-management-system", description: "Connect accepted purchases with order routing and fulfillment coordination." },
    ],
    considerations: [
      "Which catalog, pricing and purchasing rules vary by business account?",
      "What information must move from a quotation or purchase order into the accepted order?",
      "How should partial availability, split shipments and changed quantities reach the buyer?",
    ],
  },
  {
    id: "marketplace",
    label: "Build a marketplace",
    href: "/solutions/marketplace",
    headline: "Make seller handoffs part of the shopping experience.",
    description:
      "A marketplace connects the buyer experience with product information and fulfillment supplied by different sellers. Start by defining who owns each listing, stock update and order response. Use the suggested products to explore storefront, catalog and connection requirements, alongside the seller governance and operating processes your marketplace will need.",
    steps: [
      "Define seller and catalog responsibilities",
      "Map availability and order exchanges",
      "Evaluate fulfillment and reverse-logistics handoffs",
    ],
    products: [
      { label: "JCP Commerce", href: "/ecommerce-solutions", description: "Shape product discovery, cart and checkout within the buyer journey." },
      { label: "JCP AI PIM", href: "/catalog-management", description: "Organize product records and review the information presented in the assortment." },
      { label: "JCP Konnect", href: "/products/konnect", description: "Explore supported channel mappings and exchanges for stock, prices, orders and returns." },
    ],
    considerations: [
      "Who approves a seller's product information before it appears in the buyer experience?",
      "What happens when a seller's stock update conflicts with an accepted order?",
      "Which team owns the buyer response when fulfillment or a return spans multiple sellers?",
    ],
  },
  {
    id: "quick-commerce",
    label: "Serve local demand",
    href: "/solutions/quick-commerce",
    headline: "Build the delivery promise around the local operation.",
    description:
      "Local commerce depends on the stock, working capacity and delivery service available near the customer. Map the order from serviceability and allocation through picking, packing and dispatch. Evaluate the suggested operational products using realistic local scenarios, including unavailable items and delivery exceptions, before setting the promise shown to shoppers.",
    steps: [
      "Define service areas and available stock",
      "Connect allocation with picking and dispatch",
      "Review delivery exceptions against the promise",
    ],
    products: [
      { label: "JCP Order Management", href: "/order-management-system", description: "Coordinate which fulfillment location receives an order and how its progress is handled." },
      { label: "JCP Warehouse Management", href: "/warehouse-management", description: "Connect inventory with the picking, packing and dispatch work behind local fulfillment." },
      { label: "JCP Transport Management", href: "/transport-management", description: "Bring carrier, serviceability and transport coordination into the delivery operation." },
    ],
    considerations: [
      "Which stock and operating-capacity checks determine whether a location can accept an order?",
      "How does the customer promise change when an item is unavailable or dispatch is delayed?",
      "Who coordinates the next action after a failed delivery or requested replacement?",
    ],
  },
  {
    id: "global-expansion",
    label: "Expand into new markets",
    href: "/solutions/global-expansion",
    headline: "Make each market's requirements visible before launch.",
    description:
      "A new market changes the context around the purchase: product information, sales channels, payments, fulfillment and customer support may all need different arrangements. Start with one market and trace the complete buying journey. Use these products as a starting point for evaluating the storefront, catalog and system connections involved.",
    steps: [
      "Map the target market's buying journey",
      "Prepare product and channel requirements",
      "Validate checkout and operational handoffs",
    ],
    products: [
      { label: "JCP Commerce", href: "/ecommerce-solutions", description: "Evaluate the storefront and checkout capabilities needed for the chosen market." },
      { label: "JCP AI PIM", href: "/catalog-management", description: "Organize product attributes and content requirements for the intended assortment and channels." },
      { label: "JCP Konnect", href: "/products/konnect", description: "Assess supported channel connections and the operational exchanges required by the market." },
    ],
    considerations: [
      "Which product, language, pricing and payment requirements differ in the target market?",
      "Which local channel and fulfillment connections are available, and which need implementation work?",
      "Who owns customer support, returns and operating exceptions after the market launches?",
    ],
  },
  {
    id: "multi-storefront",
    label: "Manage multiple storefronts",
    href: "/multi-storefront",
    headline: "Give each storefront its identity and shared work a clear owner.",
    description:
      "Multiple brands or storefronts can share parts of the operation while presenting different assortments and customer experiences. Decide which product information, customer context and processes should be shared, and which need separate control. Explore the suggested product combination around those boundaries, using a representative change that affects more than one storefront.",
    steps: [
      "Separate shared and storefront-specific needs",
      "Define catalog and customer-data boundaries",
      "Test a change across participating storefronts",
    ],
    products: [
      { label: "JCP Storefronts", href: "/ecommerce-solutions", description: "Shape online buying experiences connected to commerce operations." },
      { label: "JCP AI PIM", href: "/catalog-management", description: "Organize product information for shared records and storefront-specific presentation requirements." },
      { label: "JCP UCP", href: "/products/customer-platform", description: "Provide an identity and profile foundation within the participating storefronts' consent and access boundaries." },
    ],
    considerations: [
      "Which product records are shared, and who approves storefront-specific changes?",
      "Which customer identities and profile details may be used across participating brands?",
      "How will teams detect and resolve a shared update that has an unintended storefront effect?",
    ],
  },
];
