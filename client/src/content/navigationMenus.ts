import { portfolioHub } from "./commerceResources";

export interface MenuLink {
  label: string;
  href: string;
  description: string;
}

export interface MenuGroup {
  id: string;
  label: string;
  description: string;
  href: string;
  links: MenuLink[];
}

export interface NavigationMenuContent {
  id: "products" | "solutions";
  eyebrow: string;
  title: string;
  description: string;
  overview: MenuLink;
  secondary: MenuLink;
  groups: MenuGroup[];
  feature: {
    eyebrow: string;
    title: string;
    description: string;
    href: string;
    label: string;
  };
}

const stageIntroductions: Record<
  string,
  { label: string; description: string }
> = {
  plan: {
    label: "Plan",
    description:
      "Understand customers, review performance and shape campaigns.",
  },
  "buy-and-make": {
    label: "Buy & Make",
    description: "Connect product design, sourcing and catalog information.",
  },
  move: {
    label: "Move",
    description: "Coordinate orders, warehouses, transport and supply chains.",
  },
  sell: {
    label: "Sell",
    description: "Build online, store and specialized buying journeys.",
  },
  "shared-capabilities": {
    label: "AI & shared tools",
    description: "Connect intelligence, content, automation and retail teams.",
  },
};

export const productNavigation: NavigationMenuContent = {
  id: "products",
  eyebrow: "The JCP product family",
  title: "Find the tools for your next move.",
  description:
    "Explore products by retail stage, from the first planning decision to the work behind every sale.",
  overview: {
    label: "Browse all products",
    href: "/products",
    description: "Find products by capability and retail stage.",
  },
  secondary: {
    label: "Explore the portfolio",
    href: "/portfolio",
    description: "See how the retail stages connect.",
  },
  groups: [
    ...portfolioHub.groups.map(group => ({
      id: group.id,
      label: stageIntroductions[group.id].label,
      description: stageIntroductions[group.id].description,
      href: `/portfolio/${group.id}`,
      links: group.items.map(item => ({
        label: item.title,
        href: item.href,
        description: item.description,
      })),
    })),
    {
      id: "platform-ai-tools",
      label: "Platform & AI tools",
      description:
        "Explore more store, fulfillment, marketing and AI capabilities.",
      href: "/ai-for-commerce",
      links: [
        {
          label: "In-Store Commerce",
          href: "/in-store-commerce",
          description: "Connect store selling with digital journeys.",
        },
        {
          label: "Pick & Pack",
          href: "/pick-and-pack",
          description: "Coordinate warehouse picking and packing.",
        },
        {
          label: "Marketing & Promotions",
          href: "/marketing-and-promotions",
          description: "Manage campaigns, offers and customer engagement.",
        },
        {
          label: "AI for Commerce",
          href: "/ai-for-commerce",
          description: "Explore AI across content, discovery and operations.",
        },
        {
          label: "Agentic Commerce",
          href: "/platform/agentic-commerce",
          description: "Explore AI-assisted shopping and retail workflows.",
        },
        {
          label: "Commerce Co-Pilot",
          href: "/co-pilot",
          description: "Bring AI assistance into commerce team workflows.",
        },
        {
          label: "Abandoned Cart Recovery",
          href: "/abandoned-cart",
          description: "Reconnect shoppers with an unfinished purchase.",
        },
        {
          label: "Influencer Intel",
          href: "/influencer-intel",
          description: "Research creators and plan brand collaborations.",
        },
      ],
    },
  ],
  feature: {
    eyebrow: "The connected portfolio",
    title: "Every stage has a place in the bigger picture.",
    description:
      "Follow the journey from planning and product creation to fulfillment, selling and the tools shared across them.",
    href: "/portfolio",
    label: "Explore the JCP portfolio",
  },
};

export const solutionNavigation: NavigationMenuContent = {
  id: "solutions",
  eyebrow: "Start with your business",
  title: "Build around the way you retail.",
  description:
    "Find a starting point by business goal, industry or the systems and workflows you need to connect.",
  overview: {
    label: "Explore all solutions",
    href: "/solutions",
    description: "Find the commerce approach for your business.",
  },
  secondary: {
    label: "Read the buyer guides",
    href: "/resources",
    description: "Plan evaluation, migration and integration.",
  },
  groups: [
    {
      id: "business-goals",
      label: "Business goals",
      description:
        "Shape the buying journeys and channels your business needs.",
      href: "/solutions",
      links: [
        {
          label: "Connect online and stores",
          href: "/solutions/omnichannel-retail",
          description: "Bring digital journeys and store operations together.",
        },
        {
          label: "Sell to business buyers",
          href: "/solutions/b2b-commerce",
          description: "Support business accounts and buying workflows.",
        },
        {
          label: "Build a marketplace",
          href: "/solutions/marketplace",
          description: "Coordinate assortment, sellers and fulfillment.",
        },
        {
          label: "Serve local demand",
          href: "/solutions/quick-commerce",
          description: "Connect nearby inventory and delivery operations.",
        },
        {
          label: "Expand into new markets",
          href: "/solutions/global-expansion",
          description: "Plan commerce across markets and operating models.",
        },
        {
          label: "Manage multiple storefronts",
          href: "/multi-storefront",
          description: "Support distinct brands with shared operations.",
        },
      ],
    },
    {
      id: "industries",
      label: "Industries",
      description:
        "Map the product and operating requirements of your category.",
      href: "/resources",
      links: [
        {
          label: "Fashion & apparel",
          href: "/industries/fashion-apparel",
          description:
            "Plan variants, collections and fashion buying journeys.",
        },
        {
          label: "Beauty & personal care",
          href: "/industries/beauty-personal-care",
          description: "Connect product discovery with beauty commerce.",
        },
        {
          label: "Grocery",
          href: "/industries/grocery",
          description: "Map assortment, stock and store fulfillment needs.",
        },
        {
          label: "Electronics",
          href: "/industries/electronics",
          description: "Plan detailed product and purchase workflows.",
        },
      ],
    },
    {
      id: "retail-operations",
      label: "Retail operations",
      description:
        "Connect availability, checkout, fulfillment and customer follow-up.",
      href: "/portfolio/move",
      links: [
        {
          label: "See inventory across locations",
          href: "/inventory-aggregation",
          description: "Bring stock visibility into connected selling.",
        },
        {
          label: "Connect your sales channels",
          href: "/channels",
          description: "Coordinate storefront and marketplace operations.",
        },
        {
          label: "Sell beyond the store shelf",
          href: "/endless-aisle",
          description: "Give store teams access to a wider assortment.",
        },
        {
          label: "Coordinate the supply chain",
          href: "/supply-chain-logistics",
          description: "Connect sourcing, distribution and logistics.",
        },
        {
          label: "Manage returns and refunds",
          href: "/returns-and-refunds",
          description: "Follow the journey from request to resolution.",
        },
        {
          label: "Plan order fulfillment",
          href: "/fulfillment-optimization",
          description: "Coordinate stock, allocation and delivery needs.",
        },
        {
          label: "Connect cart and checkout",
          href: "/cart-and-checkout",
          description: "Link purchase steps, payments and order workflows.",
        },
        {
          label: "Operate across markets",
          href: "/global-commerce",
          description: "Explore market-specific commerce requirements.",
        },
      ],
    },
    {
      id: "platform-integrations",
      label: "Platform & integrations",
      description:
        "Choose the architecture and connections behind the experience.",
      href: "/architecture",
      links: [
        {
          label: "Build with commerce APIs",
          href: "/modular-api",
          description: "Connect storefronts and operational capabilities.",
        },
        {
          label: "Extend your commerce platform",
          href: "/extension-ecosystem",
          description: "Explore extensions and business-system connections.",
        },
        {
          label: "Compose your commerce stack",
          href: "/platform/composable-commerce",
          description: "Bring modular capabilities into your architecture.",
        },
        {
          label: "Explore the architecture",
          href: "/architecture",
          description: "Understand the platform's connected components.",
        },
        {
          label: "Plan your implementation",
          href: "/professional-services",
          description: "Explore delivery and implementation support.",
        },
        {
          label: "Map your integrations",
          href: "/resources/commerce-integration-planning",
          description: "Define data ownership, handoffs and exceptions.",
        },
      ],
    },
  ],
  feature: {
    eyebrow: "A clearer starting point",
    title: "Evaluate the workflow, not just the feature list.",
    description:
      "Use practical scenarios, integration questions and acceptance criteria to assess a commerce platform against the work your teams do.",
    href: "/resources/commerce-platform-evaluation",
    label: "Read the evaluation guide",
  },
};
