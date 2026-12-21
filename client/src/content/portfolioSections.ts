/** Editorial page data; capability names and scope follow portfolioHub. */
export interface PortfolioSectionContent {
  id: string;
  title: string;
  headline: string;
  description: string;
  image: string;
  alt: string;
  eyebrow: string;
  workflow: { title: string; description: string }[];
  considerations: string[];
  faqs: { question: string; answer: string }[];
  relatedResources: { label: string; href: string }[];
}

const CDN =
  "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ";

export const portfolioSections: PortfolioSectionContent[] = [
  {
    id: "plan",
    title: "Plan",
    headline: "Turn retail context into a clearer next move.",
    description:
      "Explore customer understanding, retail intelligence and campaign planning with JCP. Bring the questions behind your next retail decision into one working brief.",
    image: `${CDN}/ai-demand-forecasting-R8vS39VpBKrLd9ZnnU5hjK.webp`,
    alt: "Illustration of a connected retail analytics workspace",
    eyebrow: "Retail intelligence & planning",
    workflow: [
      {
        title: "Start with the decision",
        description:
          "Name the decision your team needs to make: where a store needs attention, which customer group to understand, or what a campaign should address. Set the audience, time period and owner before choosing the analysis.",
      },
      {
        title: "Bring the relevant context together",
        description:
          "Connect customer profiles with feedback and store-health signals. JCP UCP provides customer context, RetailJarvis supports a sense–analyze–act–verify cycle for experience gaps, and RetailVista brings questions across planning, supply chain and stores into the intelligence workflow.",
      },
      {
        title: "Turn the finding into a working brief",
        description:
          "Move from customer understanding to campaign planning, creative production, channel orchestration and measurement with the JCP AI Marketing Platform. Keep the audience, approval owner and intended customer action connected through the campaign workflow.",
      },
    ],
    considerations: [
      "Choose one decision and a named owner before expanding the planning scope.",
      "Agree customer and store definitions, source ownership and acceptable data freshness.",
      "Identify which customer information teams may use and who approves access.",
      "Record the evidence needed to review a decision after the action is taken.",
    ],
    faqs: [
      {
        question: "Where should a planning discussion begin?",
        answer:
          "Bring a decision that is difficult to make today, the information your team currently uses and the action the decision should enable. That gives the discussion a concrete workflow to examine.",
      },
      {
        question: "How do customer profiles and store intelligence relate?",
        answer:
          "Customer profiles support customer understanding, while store-health and retail intelligence add operational context. Decide which perspectives the question needs and confirm how their sources and definitions will connect.",
      },
      {
        question: "Can the scope begin with campaign planning?",
        answer:
          "Yes. Use a campaign brief to discuss the JCP AI Marketing Platform scope: planning, creative work and marketing orchestration. Define the audience, inputs, approval process and intended outcome before selecting the workflow.",
      },
    ],
    relatedResources: [
      {
        label: "Evaluate commerce capabilities around real workflows",
        href: "/resources/commerce-platform-evaluation",
      },
      {
        label: "Plan the systems and data connections",
        href: "/resources/commerce-integration-planning",
      },
    ],
  },
  {
    id: "buy-and-make",
    title: "Buy & Make",
    headline: "Carry the product idea through to a catalog ready to sell.",
    description:
      "Explore JCP capabilities for fashion design, sourcing, made-to-order workflows and product information. Define the details each team needs as a product moves toward commerce.",
    image: `${CDN}/channel-catalog-dCwZNo66oMfvLAdgqc9H22.webp`,
    alt: "Illustration of product catalog and merchandising workflows",
    eyebrow: "Product creation & information",
    workflow: [
      {
        title: "Define the product and its requirements",
        description:
          "Bring trend research, sourcing and tech-pack work into the same product journey. JCP Create connects fashion development from the initial concept through production and catalog preparation, carrying product details and review responsibilities between teams.",
      },
      {
        title: "Map how the product will be made",
        description:
          "Identify the handoffs between design, sourcing and business operations. Discuss made-to-order requirements with JCP Horizon and broader fashion operating workflows with JCP Impetus, using an actual product journey to define the boundaries.",
      },
      {
        title: "Prepare the information your channels need",
        description:
          "Define the attributes, variants, descriptions and imagery required for a complete product record. Use JCP AI PIM's catalog organization and enrichment scope to discuss how information is reviewed and prepared for commerce channels.",
      },
    ],
    considerations: [
      "Set the product identifiers that connect design, operational and catalog records.",
      "Define required attributes and variant structures for each product category.",
      "Assign approval ownership for product details, imagery and proposed content changes.",
      "Map made-to-order information separately from the requirements of stocked products.",
    ],
    faqs: [
      {
        question: "How is product creation different from catalog management?",
        answer:
          "Product creation concerns developing and specifying the product. Catalog management concerns organizing the information used to present and sell it. The handoff should preserve identifiers and approved details while meeting each channel's requirements.",
      },
      {
        question: "What should a made-to-order workflow discussion include?",
        answer:
          "Bring the choices a customer can make, the information needed to produce the item and the approval points before work proceeds. These define the workflow to discuss for JCP Horizon.",
      },
      {
        question: "Can catalog work be scoped on its own?",
        answer:
          "Start with a representative category and its existing product records. Define completeness, variants and review rules, then examine the JCP AI PIM scope against those requirements before planning wider connections.",
      },
    ],
    relatedResources: [
      {
        label: "Map fashion and apparel commerce requirements",
        href: "/industries/fashion-apparel",
      },
      {
        label: "Plan catalog and system integrations",
        href: "/resources/commerce-integration-planning",
      },
    ],
  },
  {
    id: "move",
    title: "Move",
    headline: "Give every fulfillment handoff a clear next step.",
    description:
      "Explore JCP order, warehouse, transport and supply-chain capabilities. Map the decisions and responsibilities that connect an accepted order to the movement of goods.",
    image: `${CDN}/wms-hero-76kiHQChUnMEtuPUE7t2e4.webp`,
    alt: "Illustration of warehouse inventory and fulfillment operations",
    eyebrow: "Orders, fulfillment & delivery",
    workflow: [
      {
        title: "Decide where the order should go",
        description:
          "Define the inventory, location and fulfillment rules behind an allocation decision. Use the JCP Order Management scope to examine routing and coordination, including what the team should do when an order cannot follow its intended path.",
      },
      {
        title: "Connect the order to warehouse work",
        description:
          "Map the information passed to the warehouse and the updates required by the order team. Examine inventory and fulfillment activities through the JCP Warehouse Management scope, with a responsible owner for each operational handoff.",
      },
      {
        title: "Coordinate the delivery operation",
        description:
          "Define carrier selection, serviceability information and the point at which transport teams take responsibility. Connect the JCP Transport Management discussion to wider supply-chain coordination, including how delivery exceptions return to the right team.",
      },
    ],
    considerations: [
      "Agree which system owns inventory availability and each order status.",
      "Document allocation rules, serviceability boundaries and exception ownership.",
      "Map split fulfillment, unavailable stock and failed-delivery scenarios explicitly.",
      "Define the updates each team needs before it can complete the next handoff.",
    ],
    faqs: [
      {
        question:
          "How do order, warehouse and transport responsibilities differ?",
        answer:
          "Order management covers routing and fulfillment coordination. Warehouse management concerns inventory and warehouse execution. Transport management covers carrier, serviceability and delivery coordination. Your operating model determines the handoffs between them.",
      },
      {
        question: "What should we bring to a fulfillment walkthrough?",
        answer:
          "Bring a typical order and an exception, such as unavailable stock or a failed delivery. Show the teams, systems and status updates involved so the proposed workflow can be assessed against actual work.",
      },
      {
        question: "Can existing fulfillment systems remain in the plan?",
        answer:
          "Include them in the requirements. Map their responsibilities, interfaces and status definitions, then assess which connections are needed and which changes would be required before committing to a rollout approach.",
      },
    ],
    relatedResources: [
      {
        label: "Define integration ownership and exception handling",
        href: "/resources/commerce-integration-planning",
      },
      {
        label: "Plan a phased commerce migration",
        href: "/resources/commerce-migration-plan",
      },
    ],
  },
  {
    id: "sell",
    title: "Sell",
    headline: "Connect the buying experience to the work behind the sale.",
    description:
      "Explore JCP online, B2B, store and specialized retail capabilities. Shape the customer journey around the catalog, checkout and operational work each channel needs.",
    image: `${CDN}/channel-instore-PPChmsRRdLG8wjc38vnMSt.webp`,
    alt: "Illustration of connected in-store commerce",
    eyebrow: "Online, in-store & specialized commerce",
    workflow: [
      {
        title: "Choose the buying journey",
        description:
          "Start with how the customer shops: an online storefront, a business purchase, a staffed checkout or a self-service experience. Define the discovery, assistance and checkout steps before selecting the relevant JCP commerce capabilities.",
      },
      {
        title: "Connect the transaction to the operation",
        description:
          "Map how product information, carts, checkout and payments relate to order and store workflows. Discuss JCP Commerce, Storefronts, B2B, StoreOS / POS and StoreOps according to the responsibilities each channel needs to support.",
      },
      {
        title: "Design for the retail context",
        description:
          "Support grocery workflows with JCP Granary and connect electronics trade-ins through SwapEasy’s device diagnostics, partner pricing and point-of-sale integration. JCP Kiosk supports self-service and assisted checkout; StoreOps brings tasks, exceptions and shelf interventions to store teams.",
      },
    ],
    considerations: [
      "Define which product, price and availability information each channel needs.",
      "Separate business-buyer requirements from consumer checkout assumptions.",
      "Specify store tasks, assistance needs and ownership of customer exceptions.",
      "Test category-specific journeys alongside the standard purchase flow.",
    ],
    faqs: [
      {
        question: "How should we choose the first channel to scope?",
        answer:
          "Choose a journey with a clear customer need and an accountable operating team. Map its dependencies before rollout, especially when the journey shares catalog, stock or order information with other channels.",
      },
      {
        question: "Is B2B simply another storefront?",
        answer:
          "JCP B2B covers business-specific workflows such as bulk ordering, quotations, tiered pricing and split shipments. AI Smart Ordering supports extracting purchase-order details from PDFs or images. Confirm the relevant configuration and review process against your buyer journey.",
      },
      {
        question: "Where do grocery and trade-in workflows fit?",
        answer:
          "They are specialized retail discussions within the Sell portfolio. JCP Granary covers grocery operating workflows; JCP SwapEasy covers electronics trade-in workflows. Bring the category-specific steps and exceptions your teams need to support.",
      },
    ],
    relatedResources: [
      { label: "Map grocery commerce workflows", href: "/industries/grocery" },
      {
        label: "Map electronics commerce workflows",
        href: "/industries/electronics",
      },
    ],
  },
  {
    id: "shared-capabilities",
    title: "Shared Capabilities",
    headline: "Build the connections that help every retail team work.",
    description:
      "Explore the JCP capabilities that span retail stages: integrations, AI agents, visual experiences, automation, asset operations, learning and software delivery.",
    image: `${CDN}/ai-hero-recommendations-5uP5VFy26k4sTimzveCfxk.webp`,
    alt: "Illustration of AI-assisted commerce recommendations",
    eyebrow: "Intelligence, automation & enablement",
    workflow: [
      {
        title: "Find the work that crosses team boundaries",
        description:
          "Connect marketplaces, enterprise systems, warehouses, point of sale and logistics partners through JCP Konnect. Pair integration planning with JCP Boltic workflow automation so a business event can lead to a defined next action, with ownership and exception handling at each handoff.",
      },
      {
        title: "Shape the experience around the task",
        description:
          "Match the task to the capability: JCP Kaily for sales and support agents, Pixelbin for visual-content workflows, or GlamAR for 3D and virtual try-on discovery. Define the required content, review process and human responsibilities for the experience.",
      },
      {
        title: "Prepare the teams who will operate it",
        description:
          "Include the work beyond launch. Discuss asset lifecycle needs with JCP ALP, learning with Academy, shelf compliance with AutRi and software delivery with Ratl. Give each operational workflow an owner and a way to review exceptions.",
      },
    ],
    considerations: [
      "Start with a defined task and identify the systems and teams it touches.",
      "Set access boundaries and human review points for agents and automated workflows.",
      "Assign ownership for visual assets, operational records and their ongoing maintenance.",
      "Include training, exception handling and change ownership in the rollout brief.",
    ],
    faqs: [
      {
        question: "Why are these capabilities grouped across the operation?",
        answer:
          "Integration, content, automation and team enablement can support work in more than one retail stage. Start with the workflow they need to support, then define the scope and responsibilities of the relevant capability.",
      },
      {
        question: "What should an AI-agent discussion include?",
        answer:
          "Define the sales or support task, the information the agent may use, the actions it may take and when a person should step in. Review these boundaries alongside the intended experience when discussing JCP Kaily.",
      },
      {
        question: "How should we prioritize shared capabilities?",
        answer:
          "Choose a recurring task with clear ownership and observable outcomes. Identify its dependencies and operational review process first, then assess the relevant capability before extending the approach to other teams.",
      },
    ],
    relatedResources: [
      {
        label: "Plan integration boundaries and responsibilities",
        href: "/resources/commerce-integration-planning",
      },
      {
        label: "Evaluate capabilities with concrete scenarios",
        href: "/resources/commerce-platform-evaluation",
      },
    ],
  },
];

export function getPortfolioSection(
  slug: string
): PortfolioSectionContent | undefined {
  return portfolioSections.find(section => section.id === slug);
}
