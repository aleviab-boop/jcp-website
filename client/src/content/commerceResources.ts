/** Plain editorial data shared by the browser and server metadata/rendering. */
export interface CommerceResourceLink {
  label: string;
  href: string;
}

export interface CommerceResourceSection {
  id: string;
  title: string;
  paragraphs: string[];
  checklist?: string[];
  links?: CommerceResourceLink[];
}

export interface CommerceResourceContent {
  path: string;
  kind: "guide" | "industry";
  title: string;
  description: string;
  intro: string;
  audience: string;
  sections: CommerceResourceSection[];
  faqs: { question: string; answer: string }[];
  relatedLinks: CommerceResourceLink[];
  cta: { title: string; description: string; label: string };
}

export const resourceHub = {
  path: "/resources",
  title: "Commerce resources for enterprise retail",
  description:
    "Practical guides for evaluating commerce platforms, planning migrations and integrations, and mapping retail workflows across industries.",
  intro:
    "Build a clearer commerce brief before you choose a platform. Use these guides to define requirements, map operational dependencies and agree what a successful rollout needs to demonstrate.",
};

export const portfolioHub = {
  path: "/portfolio",
  title: "The JioCommerce portfolio",
  description:
    "Explore JCP capabilities across retail planning, product creation, supply chain, selling and shared intelligence, automation and operations.",
  intro:
    "Connect the work of planning, creating, moving and selling products. Explore the JCP portfolio by business stage, then bring the relevant capabilities together around your retail operation.",
  groups: [
    {
      id: "plan",
      title: "Plan",
      description:
        "Use customer and operational context to guide retail decisions.",
      items: [
        {
          title: "JCP RetailVista",
          description:
            "Intelligence across retail stages to support planning and operational decisions.",
          href: "/products/retailvista",
          linkLabel: "Explore RetailVista",
        },
        {
          title: "JCP RetailJarvis",
          description:
            "Customer listening and store-health insights for retail teams.",
          href: "/products/retailjarvis",
          linkLabel: "Explore RetailJarvis",
        },
        {
          title: "JCP AI Marketing Platform",
          description:
            "Campaign planning, creative work and marketing orchestration.",
          href: "/products/ai-marketing",
          linkLabel: "Explore AI Marketing Platform",
        },
        {
          title: "JCP UCP",
          description:
            "Customer profiles that provide a shared foundation for customer understanding.",
          href: "/products/customer-platform",
          linkLabel: "Explore UCP",
        },
      ],
    },
    {
      id: "buy-and-make",
      title: "Buy & Make",
      description:
        "Connect product information, design and creation workflows.",
      items: [
        {
          title: "JCP AI PIM",
          description:
            "Product information management for organizing and enriching commerce catalogs.",
          href: "/catalog-management",
          linkLabel: "Explore catalog management",
        },
        {
          title: "JCP Create",
          description: "Fashion design, sourcing and tech-pack workflows.",
          href: "/products/create",
          linkLabel: "Explore Create",
        },
        {
          title: "JCP Horizon",
          description: "A connected workflow for made-to-order fashion.",
          href: "/products/horizon",
          linkLabel: "Explore Horizon",
        },
        {
          title: "JCP Impetus",
          description: "An operating platform for fashion business workflows.",
          href: "/products/impetus",
          linkLabel: "Explore Impetus",
        },
      ],
    },
    {
      id: "move",
      title: "Move",
      description: "Coordinate orders, fulfillment and the movement of goods.",
      items: [
        {
          title: "JCP Order Management",
          description:
            "Order routing and fulfillment coordination across the commerce operation.",
          href: "/order-management-system",
          linkLabel: "Explore order management",
        },
        {
          title: "JCP Warehouse Management",
          description:
            "Warehouse workflows that connect inventory and fulfillment activities.",
          href: "/warehouse-management",
          linkLabel: "Explore warehouse management",
        },
        {
          title: "JCP Transport Management",
          description:
            "Carrier, serviceability and transport coordination for delivery operations.",
          href: "/transport-management",
          linkLabel: "Explore transport management",
        },
        {
          title: "JCP Supply Chain & Logistics",
          description:
            "Connected planning and coordination across supply-chain operations.",
          href: "/supply-chain-logistics",
          linkLabel: "Explore supply chain and logistics",
        },
      ],
    },
    {
      id: "sell",
      title: "Sell",
      description:
        "Support commerce across online, store and specialized retail journeys.",
      items: [
        {
          title: "JCP Commerce",
          description:
            "Connected storefront, catalog, cart, checkout and payment workflows.",
          href: "/ecommerce-solutions",
          linkLabel: "Explore ecommerce solutions",
        },
        {
          title: "JCP B2B",
          description: "Commerce workflows for business buying and selling.",
          href: "/solutions/b2b-commerce",
          linkLabel: "Explore B2B commerce",
        },
        {
          title: "JCP Storefronts",
          description:
            "Online storefront experiences connected to commerce operations.",
          href: "/ecommerce-solutions",
          linkLabel: "Explore storefront capabilities",
        },
        {
          title: "JCP StoreOS / POS",
          description: "Point-of-sale and store commerce workflows.",
          href: "/omni-pos",
          linkLabel: "Explore OmniPOS",
        },
        {
          title: "JCP StoreOps",
          description:
            "Mobile tasks and operational workflows for store teams.",
          href: "/products/storeops",
          linkLabel: "Explore StoreOps",
        },
        {
          title: "JCP Kiosk",
          description: "Self-service and assisted checkout experiences.",
          href: "/products/kiosk",
          linkLabel: "Explore Kiosk",
        },
        {
          title: "JCP Granary",
          description: "An operating platform for grocery retail workflows.",
          href: "/products/granary",
          linkLabel: "Explore Granary",
        },
        {
          title: "JCP SwapEasy",
          description: "Trade-in workflows for electronics retail.",
          href: "/products/swapeasy",
          linkLabel: "Explore SwapEasy",
        },
      ],
    },
    {
      id: "shared-capabilities",
      title: "Capabilities across the operation",
      description:
        "Connect intelligence, content, automation and the teams behind every stage.",
      items: [
        {
          title: "JCP Konnect",
          description:
            "Integration capabilities for connecting business systems and workflows.",
          href: "/products/konnect",
          linkLabel: "Explore Konnect",
        },
        {
          title: "JCP Kaily",
          description: "AI agents for sales and customer-support workflows.",
          href: "/products/kaily",
          linkLabel: "Explore Kaily",
        },
        {
          title: "JCP Pixelbin",
          description: "Visual-content workflows for commerce and brand teams.",
          href: "/products/pixelbin",
          linkLabel: "Explore Pixelbin",
        },
        {
          title: "JCP GlamAR",
          description:
            "3D and virtual try-on experiences for product discovery.",
          href: "/products/glamar",
          linkLabel: "Explore GlamAR",
        },
        {
          title: "JCP ALP",
          description: "Asset lifecycle workflows for operational teams.",
          href: "/products/asset-lifecycle",
          linkLabel: "Explore ALP",
        },
        {
          title: "JCP Academy",
          description: "Workforce learning and enablement.",
          href: "/products/academy",
          linkLabel: "Explore Academy",
        },
        {
          title: "JCP AutRi",
          description: "Shelf-compliance workflows for retail operations.",
          href: "/products/autri",
          linkLabel: "Explore AutRi",
        },
        {
          title: "JCP Boltic",
          description: "Workflow automation across business processes.",
          href: "/products/boltic",
          linkLabel: "Explore Boltic",
        },
        {
          title: "JCP Ratl",
          description:
            "Software delivery workflows for product and engineering teams.",
          href: "/products/ratl",
          linkLabel: "Explore Ratl",
        },
      ],
    },
  ],
};

export const commerceResources: CommerceResourceContent[] = [
  {
    path: "/resources/commerce-platform-evaluation",
    kind: "guide",
    title: "How to evaluate an enterprise commerce platform",
    description:
      "Evaluate enterprise commerce platforms with workflow-based requirements, realistic demo scenarios, integration questions and measurable acceptance criteria.",
    intro:
      "Evaluate a commerce platform against the work your teams must complete: publishing products, taking orders, allocating inventory, fulfilling purchases and resolving exceptions. Use the same scenarios and evidence requirements for every vendor, then compare fit, implementation effort and operating responsibilities.",
    audience:
      "Commerce leaders, operations teams, procurement and technology teams",
    sections: [
      {
        id: "define-the-scope",
        title: "1. Define the operating scope before listing features",
        paragraphs: [
          "Start with the business model you need to support. A retailer adding store fulfillment has different requirements from a business launching a new storefront or coordinating a marketplace. Record current channels, brands, locations and fulfillment partners, then identify what changes in the proposed rollout.",
          "Separate requirements for the first launch from later ambitions. This keeps a useful future capability from becoming an unnecessary dependency for the first release. Give each requirement an owner and an observable outcome.",
        ],
        checklist: [
          "List the channels, stores, warehouses and brands in the initial scope.",
          "Describe the customer and operational problems behind the project.",
          "Separate launch requirements, later phases and out-of-scope work.",
          "Identify the teams that will approve the resulting workflows.",
        ],
        links: [
          { label: "Explore JioCommerce products", href: "/products" },
          {
            label: "Map omnichannel retail workflows",
            href: "/solutions/omnichannel-retail",
          },
        ],
      },
      {
        id: "map-real-workflows",
        title: "2. Turn the requirements into end-to-end scenarios",
        paragraphs: [
          "A feature checkbox says little about how work moves between teams. Ask vendors to demonstrate a complete journey using a representative assortment and order. Include an exception: unavailable stock, a partial cancellation, a failed payment or a return after part of the order has shipped.",
          "Document the expected state of the order, inventory and payment at each step. Ask who can intervene, what they can change and how another team sees the outcome. A clear exception workflow can matter as much as the happy path.",
        ],
        checklist: [
          "Publish a product with variants and channel-specific content.",
          "Place an order that requires fulfillment from more than one location.",
          "Change or cancel an order after allocation.",
          "Receive a return and reconcile the inventory and refund decisions.",
        ],
        links: [
          {
            label: "Review order management",
            href: "/order-management-system",
          },
          { label: "Review returns and refunds", href: "/returns-and-refunds" },
        ],
      },
      {
        id: "understand-data-and-integrations",
        title: "3. Establish data ownership and integration effort",
        paragraphs: [
          "Identify the authoritative system for products, prices, inventory, customers and orders. Then map which applications consume or update each record. Ask what is available as standard functionality, what needs configuration and what requires an integration or separate product.",
          "A named integration is not enough. Confirm the supported use case, direction of data flow, versions, error handling and support owner. Use your existing systems as the basis for the discussion rather than assuming a connector covers every workflow.",
        ],
        checklist: [
          "Name the system of record for each data domain.",
          "Identify the required synchronization frequency and acceptable delay.",
          "Ask how failed updates are detected, retried and reconciled.",
          "Confirm who builds, tests and maintains each connection.",
        ],
        links: [
          {
            label: "Use the integration planning guide",
            href: "/resources/commerce-integration-planning",
          },
          { label: "Explore modular APIs", href: "/modular-api" },
        ],
      },
      {
        id: "agree-proof",
        title: "4. Agree what the evaluation must prove",
        paragraphs: [
          "Write acceptance criteria before the demonstration or proof of concept begins. Use conditions your teams can observe: an order reaches the intended location, a stock adjustment appears where expected, or a user cannot approve their own restricted action. Define the dataset and environment used for the test.",
          "Treat scale and performance claims as questions until their scope is clear. Ask for the workload, measurement period, environment and assumptions behind any benchmark. Separate a product demonstration from an agreed production commitment.",
        ],
        checklist: [
          "Agree the scenario, expected result, evidence and sign-off owner.",
          "Use representative product and order complexity, not only clean examples.",
          "Record limitations, workarounds and unresolved dependencies.",
          "Confirm which commitments will appear in the agreed scope or contract.",
        ],
      },
      {
        id: "compare-operating-cost",
        title: "5. Compare implementation and ongoing ownership",
        paragraphs: [
          "Compare the complete scope of work behind each proposal. Platform charges are only one part of the decision; migration, configuration, integrations, training, support and later changes also need owners and agreed terms. Ask which costs are included and which depend on usage or additional work.",
          "Examine how the platform will be operated after launch. Confirm release coordination, issue escalation, access management and the work your own team must perform. A proposal is easier to assess when responsibilities and assumptions are explicit.",
        ],
        checklist: [
          "Request an itemized scope with assumptions and exclusions.",
          "Clarify implementation services, integration maintenance and support coverage.",
          "Identify operational work retained by your team or partners.",
          "Agree how additional brands, locations or capabilities change the scope.",
        ],
        links: [
          { label: "Discuss pricing and scope", href: "/pricing" },
          {
            label: "Explore professional services",
            href: "/professional-services",
          },
        ],
      },
      {
        id: "make-the-decision",
        title: "6. Build a decision record your teams can use",
        paragraphs: [
          "Group findings into workflow fit, architecture, implementation, operating model and commercial scope. Mark each requirement as demonstrated, documented, dependent on further work or unresolved. Weight the requirements according to your business priorities before comparing proposals.",
          "Keep evidence beside the decision rather than reducing everything to a single score. Your final recommendation should explain the tradeoffs, outstanding actions and conditions for proceeding. Reuse this record as the starting point for implementation planning.",
        ],
        checklist: [
          "Keep the same evaluation criteria across vendors.",
          "Record evidence and limitations for every critical requirement.",
          "Assign an owner and next action to unresolved questions.",
          "Confirm the pilot scope and approval criteria before committing to rollout.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should we evaluate every commerce module at once?",
        answer:
          "Map the complete operating model, then evaluate the modules needed for the first release in detail. Record future requirements separately so they inform the architecture without obscuring the immediate decision.",
      },
      {
        question: "How do we compare two platforms with different packaging?",
        answer:
          "Compare the same business scenarios and complete delivery scope. Identify what each proposal includes, what requires another product or service, and which responsibilities remain with your team.",
      },
      {
        question: "Can we use this checklist to evaluate JioCommerce?",
        answer:
          "Yes. Bring your scenarios, current systems and constraints to a JioCommerce discussion. Confirm the applicable modules, integrations, availability and delivery scope with the team.",
      },
    ],
    relatedLinks: [
      {
        label: "Plan a commerce migration",
        href: "/resources/commerce-migration-plan",
      },
      { label: "Explore platform architecture", href: "/architecture" },
    ],
    cta: {
      title: "Bring your requirements to the conversation",
      description:
        "Discuss the workflows, systems and operating constraints your commerce platform needs to support.",
      label: "Discuss your requirements",
    },
  },
  {
    path: "/resources/commerce-migration-plan",
    kind: "guide",
    title: "Build a commerce migration plan",
    description:
      "Plan a commerce migration around data ownership, integration dependencies, order continuity, reconciliation, a controlled pilot and cutover decisions.",
    intro:
      "A commerce migration plan should explain how products, inventory, customers, orders and operational responsibilities move to the new setup. Define a manageable first release, validate the data and workflows, and agree the conditions for cutover and recovery before launch.",
    audience:
      "Commerce program owners, operations leaders and implementation teams",
    sections: [
      {
        id: "set-the-boundaries",
        title: "1. Set the boundaries of the first release",
        paragraphs: [
          "Choose the brands, channels, locations and capabilities that belong in the initial release. Identify the systems that will remain in place and the functions that will move. A platform change does not require every operational system to change at the same time.",
          "Record dependencies outside the commerce team, including finance reconciliation, warehouse processes, customer service and partner approvals. Build the release plan around these dependencies rather than an assumed standard migration duration.",
        ],
        checklist: [
          "Identify the launch scope and explicit exclusions.",
          "Assign business, technical and operational decision owners.",
          "Map dependencies that can block testing or cutover.",
          "Agree what a successful first release must demonstrate.",
        ],
        links: [
          {
            label: "Review your platform evaluation",
            href: "/resources/commerce-platform-evaluation",
          },
          {
            label: "Explore implementation services",
            href: "/professional-services",
          },
        ],
      },
      {
        id: "inventory-the-data",
        title: "2. Inventory the data and define what needs to move",
        paragraphs: [
          "Create a register of product records, variants, media, prices, stock positions, customer records and order history. For each dataset, identify its owner, source, identifiers, quality issues and target use. Do not assume that every historical record belongs in the new operational system.",
          "Decide which records must remain available for support, returns, reporting or retention requirements. Establish approved handling for personal data and access permissions. Reconcile field meaning as well as format: an available stock value may not mean the same thing in two systems.",
        ],
        checklist: [
          "Map identifiers and required fields before transforming records.",
          "Resolve duplicate, incomplete or obsolete data with the business owner.",
          "Agree how historical orders and outstanding returns remain accessible.",
          "Define record-level checks as well as aggregate totals.",
        ],
        links: [
          { label: "Explore catalog management", href: "/catalog-management" },
          {
            label: "Explore inventory aggregation",
            href: "/inventory-aggregation",
          },
        ],
      },
      {
        id: "map-continuity",
        title: "3. Plan for orders that cross the changeover",
        paragraphs: [
          "Orders do not stop having a lifecycle when a storefront changes. Determine which system handles orders placed before cutover, including allocation, shipment updates, cancellations, returns and refunds. Make that distinction visible to customer service and finance teams.",
          "Test how inventory changes while both environments are active. Establish the point at which each system may create or update records, and prevent duplicate processing. Document the reconciliation process for changes made during a transition window.",
        ],
        checklist: [
          "Assign ownership of pre-cutover and post-cutover orders.",
          "Test cancellations, split shipments and returns across the boundary.",
          "Define how stock updates are reconciled during the transition.",
          "Confirm payment and refund handling with the responsible teams.",
        ],
        links: [
          {
            label: "Review order management",
            href: "/order-management-system",
          },
          { label: "Review cart and checkout", href: "/cart-and-checkout" },
        ],
      },
      {
        id: "test-the-connections",
        title: "4. Validate integrations and operational procedures",
        paragraphs: [
          "Test each connection with representative data and failure conditions. A successful response from an interface does not prove that the downstream business process completed correctly. Follow the record through the receiving application and verify the result with its owner.",
          "Run operational rehearsals with the people who will manage the system. Include user access, support escalation, stock corrections and exception handling. Keep the resulting procedures accessible to stores, warehouses and service teams.",
        ],
        checklist: [
          "Test missing fields, duplicate events and interrupted connections.",
          "Verify inventory, order and financial reconciliation outcomes.",
          "Train users on exceptions as well as routine tasks.",
          "Assign monitoring and support responsibilities for launch.",
        ],
        links: [
          {
            label: "Use the integration planning guide",
            href: "/resources/commerce-integration-planning",
          },
        ],
      },
      {
        id: "pilot-and-reconcile",
        title: "5. Rehearse with a controlled pilot",
        paragraphs: [
          "Choose a pilot that is small enough to manage but representative of the workflows you intend to launch. A narrow assortment may miss variant complexity; a single location may miss allocation rules. State what the pilot will prove and what will still require further testing.",
          "Compare source and target records, inspect exception queues and collect feedback from users. Make decisions from the agreed acceptance criteria. Treat unresolved issues as explicit launch dependencies rather than assuming they will disappear at scale.",
        ],
        checklist: [
          "Define the pilot population and its limitations.",
          "Reconcile catalog, inventory, order and payment-related records.",
          "Review operational exceptions and user feedback together.",
          "Record readiness decisions with evidence and accountable owners.",
        ],
      },
      {
        id: "prepare-cutover",
        title: "6. Write the cutover and recovery runbook",
        paragraphs: [
          "Write a sequenced runbook with an owner, precondition and expected outcome for each step. Include data freeze or delta handling where relevant, configuration checks, routing changes and customer-service communications. Rehearse the sequence before the production change.",
          "Agree when to proceed, pause or return to the previous operating setup. Recovery can involve reconciling new orders and inventory changes, not simply changing a web address. Define how decisions will be communicated and who has authority to make them.",
        ],
        checklist: [
          "Name the launch decision owner and escalation contacts.",
          "Agree pause and recovery conditions before the launch window.",
          "Document how new transactions would be reconciled after recovery.",
          "Confirm monitoring, staffing and communication coverage.",
        ],
      },
      {
        id: "stabilize-and-improve",
        title: "7. Separate stabilization from the next phase",
        paragraphs: [
          "After launch, monitor the complete workflow rather than only storefront availability. Review order exceptions, inventory discrepancies, failed updates and support requests with the responsible teams. Compare results against the launch acceptance criteria.",
          "Close the transition only when ownership, operating procedures and known issues are clear. Keep later improvements in a separate backlog so they do not distract from a stable operation. Use what the first release teaches you to refine the next rollout.",
        ],
        checklist: [
          "Review operational issues on an agreed cadence.",
          "Confirm that ongoing support has accepted ownership.",
          "Document unresolved limitations and their next actions.",
          "Update the rollout plan using observed results.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long should a commerce migration take?",
        answer:
          "The duration depends on data quality, integration complexity, operational scope and the testing required. Build a timeline from those dependencies and confirm it during scoping rather than relying on a universal duration.",
      },
      {
        question: "Do we need to migrate all historical orders?",
        answer:
          "Not necessarily. Decide which records must be operational in the new system and which can remain accessible elsewhere for service, reporting or approved retention needs. Confirm the approach with the teams responsible for those uses.",
      },
      {
        question: "What should be included in a rollback plan?",
        answer:
          "Include decision authority, triggering conditions, the recovery sequence and reconciliation of transactions created during the change. A rollback must account for orders and stock changes, not only application configuration.",
      },
    ],
    relatedLinks: [
      {
        label: "Plan your integrations",
        href: "/resources/commerce-integration-planning",
      },
      {
        label: "Explore professional services",
        href: "/professional-services",
      },
    ],
    cta: {
      title: "Scope the next step in your migration",
      description:
        "Discuss your current systems, data dependencies and proposed rollout with the commerce team.",
      label: "Discuss migration planning",
    },
  },
  {
    path: "/resources/commerce-integration-planning",
    kind: "guide",
    title: "Plan your commerce integrations",
    description:
      "Map commerce integration ownership, identifiers, data flows, failure recovery, reconciliation and acceptance criteria across ERP, POS, OMS and storefronts.",
    intro:
      "Commerce integration planning starts with ownership: which system owns each record, which systems need it, and what happens when an update is delayed or fails. Define these contracts before choosing interfaces so that storefront, store and fulfillment workflows remain consistent.",
    audience:
      "Enterprise architects, integration teams and commerce operations owners",
    sections: [
      {
        id: "map-the-systems",
        title: "1. Map systems around the business process",
        paragraphs: [
          "List the applications involved in a product becoming available, an order being accepted, stock being allocated and a purchase being fulfilled. Include ERP, product information, warehouse, store, payment and carrier systems where they are part of your operation.",
          "For every connection, identify the business outcome it enables. This helps distinguish a necessary integration from a duplicate data feed and makes ownership easier to assign. Record system versions and partner dependencies for technical discovery.",
        ],
        checklist: [
          "Identify the system and team at each step of the order lifecycle.",
          "Record which applications are staying, changing or being introduced.",
          "Name the operational consequence of a failed connection.",
          "Assign a business and technical owner to each integration.",
        ],
        links: [
          { label: "Explore commerce architecture", href: "/architecture" },
          { label: "Explore the product portfolio", href: "/products" },
        ],
      },
      {
        id: "assign-data-ownership",
        title: "2. Define systems of record and identifiers",
        paragraphs: [
          "Choose the authoritative source for each data domain and, where needed, each field. Product descriptions might follow a different approval process from selling prices or stock availability. Avoid designs in which multiple systems can silently overwrite the same information.",
          "Agree how products, variants, locations, orders and customers are identified across applications. Maintain explicit mappings where identifiers differ. Decide how merges, deletions, retired products and closed locations are represented so that old records do not reappear unexpectedly.",
        ],
        checklist: [
          "Assign ownership for product, price, inventory, customer and order data.",
          "Document identifier mappings and uniqueness rules.",
          "Define which system may create, update or retire each record.",
          "Agree how changes and exceptions are audited.",
        ],
        links: [
          { label: "Review catalog management", href: "/catalog-management" },
          {
            label: "Review inventory aggregation",
            href: "/inventory-aggregation",
          },
        ],
      },
      {
        id: "define-data-contracts",
        title: "3. Specify the data contract and timing",
        paragraphs: [
          "For each flow, document required fields, allowed values, units, timestamps and lifecycle states. Include examples that represent your actual business: an order with multiple lines, a price change with an effective date or a stock adjustment at a specific location.",
          "Choose a timing requirement based on the customer and operational consequence of delay. Some workflows need immediate confirmation; others can tolerate scheduled updates. Confirm the supported interfaces and delivery behavior with the relevant product teams rather than assuming that every event is available.",
        ],
        checklist: [
          "Write sample records and field definitions for each flow.",
          "Define the acceptable delay and the behavior when data is stale.",
          "Agree how status changes and out-of-order updates are interpreted.",
          "Confirm supported interfaces, versions and authentication requirements.",
        ],
        links: [
          { label: "Discuss modular API capabilities", href: "/modular-api" },
        ],
      },
      {
        id: "design-for-failures",
        title: "4. Decide how failures are recovered",
        paragraphs: [
          "Assume that connections can time out, updates can arrive more than once and downstream systems can be unavailable. Agree how duplicate processing is prevented, which failures can be retried and which require review. Protect business outcomes such as charging a customer or allocating the same stock twice.",
          "Create a reconciliation method independent of the happy path. A connection can appear healthy while records are missing or inconsistent. Define how teams discover a mismatch, inspect the affected records and repair the state safely.",
        ],
        checklist: [
          "Define duplicate detection and safe retry behavior.",
          "Separate temporary failures from invalid business data.",
          "Provide a review path for records that cannot be processed.",
          "Agree reconciliation checks and controlled repair procedures.",
        ],
        links: [
          {
            label: "Review order management workflows",
            href: "/order-management-system",
          },
        ],
      },
      {
        id: "set-operating-controls",
        title: "5. Agree access, monitoring and support ownership",
        paragraphs: [
          "Grant access according to the actions each integration needs and establish an approved process for managing credentials. Record who can change a connection, inspect sensitive information or replay an update. Confirm the applicable product controls and organizational policies during discovery.",
          "Define useful monitoring around business events: missing orders, delayed stock updates or rejected product records. Assign an escalation path that includes both sides of the connection. Clarify who maintains the integration when either application changes.",
        ],
        checklist: [
          "Assign access approval and credential-management owners.",
          "Agree what information is logged and who may view it.",
          "Define alerts, escalation contacts and investigation procedures.",
          "Record maintenance ownership and change-notification expectations.",
        ],
      },
      {
        id: "test-and-release",
        title: "6. Validate the complete flow before release",
        paragraphs: [
          "Test from the initiating action through to the receiving system and the operational outcome. Include duplicate updates, unavailable services, invalid records and changes that arrive in an unexpected order. Verify that recovery produces the intended final state.",
          "Keep a versioned record of interfaces, mappings, examples and acceptance results. Agree how configuration is promoted, how changes are reversed and who confirms readiness. Revisit the integration inventory when new stores, channels or product capabilities are added.",
        ],
        checklist: [
          "Test both normal processing and recovery scenarios.",
          "Confirm business outcomes with the receiving system owner.",
          "Record versions, mapping decisions and known limitations.",
          "Agree release, recovery and post-launch validation steps.",
        ],
        links: [
          {
            label: "Build the migration runbook",
            href: "/resources/commerce-migration-plan",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Should we use APIs, events or scheduled files?",
        answer:
          "Choose the approach that meets the business timing, volume and recovery requirements and is supported by both systems. The important decision is the complete operating contract, not a preferred transport in isolation.",
      },
      {
        question: "Does a prebuilt integration remove the need for testing?",
        answer:
          "No. Validate the supported workflow, application versions, field mappings, configuration and recovery behavior in your own operating context. Confirm who owns any work outside its standard scope.",
      },
      {
        question:
          "What should we bring to a JioCommerce integration discussion?",
        answer:
          "Bring your system inventory, owners, example records, data-flow map and required timing. The team can help confirm relevant commerce modules and the applicable integration approach without assuming that every external system is supported out of the box.",
      },
    ],
    relatedLinks: [
      {
        label: "Evaluate platform fit",
        href: "/resources/commerce-platform-evaluation",
      },
      {
        label: "Explore the extension ecosystem",
        href: "/extension-ecosystem",
      },
    ],
    cta: {
      title: "Map the connections your business depends on",
      description:
        "Bring your system inventory and workflow requirements to an integration scoping discussion.",
      label: "Discuss your integrations",
    },
  },
  {
    path: "/industries/fashion-apparel",
    kind: "industry",
    title: "Commerce planning for fashion and apparel",
    description:
      "Connect fashion catalog, size and color inventory, storefront, store fulfillment and returns workflows with a practical enterprise commerce brief.",
    intro:
      "Fashion commerce depends on the relationship between product variants, stock by location and the promise made to the shopper. Plan catalog, discovery, store operations and returns together so teams can trace a purchase from the selected size and color to fulfillment and after-sales service.",
    audience: "Fashion brands, apparel retailers and multibrand commerce teams",
    sections: [
      {
        id: "build-the-assortment",
        title: "Make the assortment usable across channels",
        paragraphs: [
          "Start with consistent product and variant identifiers, size and color attributes, imagery and channel-specific descriptions. Decide who approves seasonal launches and how a correction reaches every selling channel. Separate a product's descriptive content from the availability of each sellable variant.",
        ],
        checklist: [
          "Define product, style and variant relationships.",
          "Agree required attributes and content approval ownership.",
          "Test how new collections and retired variants reach each channel.",
        ],
        links: [
          { label: "Explore catalog management", href: "/catalog-management" },
          { label: "Explore multi-storefront", href: "/multi-storefront" },
        ],
      },
      {
        id: "connect-discovery",
        title: "Connect discovery with the available assortment",
        paragraphs: [
          "Map how a shopper finds a style, refines by size or color and checks availability. Evaluate search and recommendations against your actual catalog rather than a generic demonstration. Define what should happen when a preferred variant is unavailable and which alternatives are appropriate.",
        ],
        checklist: [
          "Test common product terms and attribute combinations.",
          "Review unavailable-variant journeys and alternative products.",
          "Agree how merchandising decisions and promotions are reflected.",
        ],
        links: [
          {
            label: "Explore ecommerce storefronts",
            href: "/ecommerce-solutions",
          },
          { label: "Explore AI for commerce", href: "/ai-for-commerce" },
        ],
      },
      {
        id: "connect-store-and-online",
        title: "Define the handoff between stores and online orders",
        paragraphs: [
          "Decide which locations can fulfill which orders and how staff confirm a requested item is available. Store fulfillment changes operational work: finding the correct variant, reserving it, preparing the order and handling an exception all need clear ownership. Assess assisted selling and endless-aisle workflows alongside the store's day-to-day process.",
        ],
        checklist: [
          "Identify eligible fulfillment locations and their constraints.",
          "Test stock discrepancies and split-order decisions.",
          "Define store staff actions and escalation paths.",
        ],
        links: [
          { label: "Explore in-store commerce", href: "/in-store-commerce" },
          { label: "Explore endless aisle", href: "/endless-aisle" },
          {
            label: "Explore order management",
            href: "/order-management-system",
          },
        ],
      },
      {
        id: "plan-returns",
        title: "Make returns part of the original order journey",
        paragraphs: [
          "Document the return and exchange policies your operation needs, including eligibility, product condition, original discounts and where an item may be received. Determine how the received variant is inspected and becomes available again, and how the customer service team follows the outcome. Confirm supported workflows during scoping.",
        ],
        checklist: [
          "Test a partial return from a multi-item order.",
          "Agree inventory, refund and exception ownership.",
          "Check how original promotions affect the resolution.",
        ],
        links: [
          { label: "Review returns and refunds", href: "/returns-and-refunds" },
          {
            label: "Review marketing and promotions",
            href: "/marketing-and-promotions",
          },
        ],
      },
      {
        id: "fashion-evaluation",
        title: "Use a representative collection in your evaluation",
        paragraphs: [
          "Bring a small assortment that includes complex variants, a seasonal launch, stock in multiple locations and a return scenario. Ask the team to walk through the complete workflow and identify configuration, integration and operating requirements. Agree the applicable JioCommerce modules and availability for your scope.",
        ],
        checklist: [
          "Include common operations and exceptions in the same evaluation.",
          "Assign catalog, store, warehouse and service reviewers.",
          "Record evidence and unresolved requirements before rollout.",
        ],
        links: [
          {
            label: "Build an evaluation checklist",
            href: "/resources/commerce-platform-evaluation",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Where should a fashion commerce project start?",
        answer:
          "Start with product and variant data, inventory ownership and the customer journeys you need to support. These decisions shape discovery, fulfillment and return workflows across channels.",
      },
      {
        question: "Can stores be part of our online fulfillment design?",
        answer:
          "Store fulfillment is an important workflow to evaluate. Confirm eligible locations, stock accuracy, staff procedures and the supported routing and fulfillment configuration with the JioCommerce team.",
      },
      {
        question: "Are all capabilities included in one package?",
        answer:
          "Confirm modules, availability, integrations and commercial scope with the team. This guide describes planning requirements and relevant product areas, not a packaged feature commitment.",
      },
    ],
    relatedLinks: [
      {
        label: "Explore omnichannel retail",
        href: "/solutions/omnichannel-retail",
      },
      {
        label: "Read the integration planning guide",
        href: "/resources/commerce-integration-planning",
      },
    ],
    cta: {
      title: "Map your fashion commerce workflow",
      description:
        "Discuss your assortment, channels, locations and operational requirements with the commerce team.",
      label: "Discuss fashion commerce",
    },
  },
  {
    path: "/industries/beauty-personal-care",
    kind: "industry",
    title: "Commerce planning for beauty and personal care",
    description:
      "Plan beauty commerce around product attributes, search and discovery, store availability, merchandising and connected order operations.",
    intro:
      "Beauty commerce starts with product information that helps shoppers distinguish the right item, shade or format, then carries that choice through checkout and fulfillment. Connect catalog quality, discovery, promotions and store availability while keeping product claims and operational policies under clear ownership.",
    audience:
      "Beauty brands, personal care retailers and multibrand merchandising teams",
    sections: [
      {
        id: "beauty-catalog",
        title: "Give product details a clear owner",
        paragraphs: [
          "Define the attributes your assortment needs, such as shade, format, size and approved product descriptions. Keep variant identifiers consistent across product content and operational systems. Establish review ownership for brand-supplied information and corrections; commerce content should not introduce unsupported efficacy or suitability claims.",
        ],
        checklist: [
          "Define required attributes by product category.",
          "Assign approval ownership for descriptions and imagery.",
          "Test how changes reach storefronts and store users.",
        ],
        links: [
          { label: "Explore catalog management", href: "/catalog-management" },
        ],
      },
      {
        id: "beauty-discovery",
        title: "Evaluate discovery with real shopper language",
        paragraphs: [
          "Use your own assortment to test search terms, category navigation and product alternatives. Review whether shoppers can distinguish variants without losing the context of the product they selected. Where search or recommendations are part of the scope, agree how merchandising teams review results and measure usefulness.",
        ],
        checklist: [
          "Test brand names, product types and attribute-based queries.",
          "Check the journey when a selected variant is unavailable.",
          "Agree review criteria for recommendations and search results.",
        ],
        links: [
          { label: "Explore AI for commerce", href: "/ai-for-commerce" },
          {
            label: "Explore ecommerce solutions",
            href: "/ecommerce-solutions",
          },
        ],
      },
      {
        id: "beauty-channels",
        title: "Connect online discovery with store operations",
        paragraphs: [
          "Map the role stores play in discovery, assisted selling and fulfillment. Decide which stock information store staff need and how they handle a request for an item held elsewhere. Confirm the desired handoff between store and online journeys, including ownership when an order cannot be completed as expected.",
        ],
        checklist: [
          "Identify store stock and assisted-selling requirements.",
          "Define reservation, preparation and exception responsibilities.",
          "Test one journey that moves between a store and online channel.",
        ],
        links: [
          { label: "Explore in-store commerce", href: "/in-store-commerce" },
          {
            label: "Explore inventory aggregation",
            href: "/inventory-aggregation",
          },
        ],
      },
      {
        id: "beauty-promotions",
        title: "Make merchandising rules understandable",
        paragraphs: [
          "Document the commercial rules behind campaigns, bundles and loyalty offers before configuring them. Clarify eligibility, exclusions, combinations and the treatment of cancellations or returns. Use a complete checkout scenario to confirm that the customer and service team can understand the resulting price.",
        ],
        checklist: [
          "List campaign conditions and conflicting-offer rules.",
          "Test mixed baskets and partial cancellations.",
          "Confirm how the order record explains the applied offer.",
        ],
        links: [
          {
            label: "Explore marketing and promotions",
            href: "/marketing-and-promotions",
          },
          { label: "Review cart and checkout", href: "/cart-and-checkout" },
        ],
      },
      {
        id: "beauty-evaluation",
        title: "Build an evaluation around the assortment",
        paragraphs: [
          "Bring representative products, approved content, variant complexity and campaign rules to the discussion. Walk through discovery, purchase, fulfillment and a service exception. Confirm which workflows fit the relevant JioCommerce modules and where integrations or additional scope are needed.",
        ],
        checklist: [
          "Include catalog, merchandising, store and service reviewers.",
          "Use approved product information in demonstrations.",
          "Record capability availability and open dependencies.",
        ],
        links: [
          {
            label: "Use the platform evaluation guide",
            href: "/resources/commerce-platform-evaluation",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Which beauty workflows should we demonstrate first?",
        answer:
          "Start with a product that has multiple variants, an attribute-based search, an offer at checkout and a fulfillment exception. This exposes dependencies between catalog, discovery and operations.",
      },
      {
        question: "Can we discuss virtual try-on as part of the project?",
        answer:
          "Yes. The wider JCP portfolio includes GlamAR for 3D and virtual try-on experiences. Discuss the relevant product capabilities, integration requirements and commercial scope with the team for your proposed journey.",
      },
      {
        question: "How should we validate AI-assisted discovery?",
        answer:
          "Use approved product data, representative queries and defined merchandising criteria. Review the results with your team and confirm the controls and capabilities applicable to your implementation.",
      },
    ],
    relatedLinks: [
      {
        label: "Explore omnichannel retail",
        href: "/solutions/omnichannel-retail",
      },
      {
        label: "Plan your integrations",
        href: "/resources/commerce-integration-planning",
      },
    ],
    cta: {
      title: "Connect your beauty commerce journey",
      description:
        "Discuss the catalog, discovery and operational requirements behind your customer experience.",
      label: "Discuss beauty commerce",
    },
  },
  {
    path: "/industries/grocery",
    kind: "industry",
    title: "Commerce planning for grocery retail",
    description:
      "Plan grocery commerce around local assortment, stock availability, basket changes, order preparation, delivery serviceability and operational exceptions.",
    intro:
      "Grocery commerce needs a dependable connection between the local assortment, available stock and the order that can actually be fulfilled. Plan the customer promise alongside picking, delivery and exception handling, and validate category-specific requirements before choosing the implementation scope.",
    audience:
      "Grocery retailers, supermarket operators and local fulfillment teams",
    sections: [
      {
        id: "grocery-assortment",
        title: "Define the assortment for each selling location",
        paragraphs: [
          "Map which products, prices and availability apply to each location or service area. Agree how the assortment reaches the storefront and who corrects inaccurate information. Bring category-specific requirements such as units of measure or variable quantities into discovery rather than assuming they are standard capabilities.",
        ],
        checklist: [
          "Identify assortment and pricing ownership by location.",
          "Define product identifiers and quantity representations.",
          "Document category-specific requirements for validation.",
        ],
        links: [
          { label: "Explore catalog management", href: "/catalog-management" },
          {
            label: "Explore inventory aggregation",
            href: "/inventory-aggregation",
          },
        ],
      },
      {
        id: "grocery-promise",
        title: "Connect the delivery promise with serviceability",
        paragraphs: [
          "Decide how location, inventory and delivery constraints affect the options shown to a shopper. Establish who owns serviceability information and how a change reaches the ordering journey. Evaluate delivery options against the actual fulfillment model rather than making an unsupported speed promise.",
        ],
        checklist: [
          "Define which locations serve which customer areas.",
          "Agree how unavailable options are handled before checkout.",
          "Test changes in serviceability and fulfillment capacity.",
        ],
        links: [
          {
            label: "Explore transport management",
            href: "/transport-management",
          },
          {
            label: "Explore quick-commerce planning",
            href: "/solutions/quick-commerce",
          },
        ],
      },
      {
        id: "grocery-preparation",
        title: "Give picking and exception handling equal attention",
        paragraphs: [
          "Walk through how an order becomes a picking task, how staff confirm the items and what happens when physical stock differs from the system. Document the business policy for missing items, customer communication and basket changes. If substitutions or quantity changes are required, validate the precise workflow with the product and implementation teams.",
        ],
        checklist: [
          "Test a basket with an unavailable item.",
          "Define who approves changes and informs the customer.",
          "Confirm the effect on order totals, payment and inventory.",
        ],
        links: [
          { label: "Explore pick and pack", href: "/pick-and-pack" },
          {
            label: "Explore order management",
            href: "/order-management-system",
          },
        ],
      },
      {
        id: "grocery-handoff",
        title: "Trace the handoff from preparation to delivery",
        paragraphs: [
          "Agree the states that matter to store teams, dispatch teams and customer service. Define how a prepared order becomes a shipment, how delivery progress is communicated and who investigates failed handoffs. Keep operational data connected to the original order so exceptions can be resolved with context.",
        ],
        checklist: [
          "Assign ownership at preparation, dispatch and delivery stages.",
          "Test a delayed or failed handoff.",
          "Agree reconciliation and customer-service procedures.",
        ],
        links: [
          {
            label: "Explore supply chain and logistics",
            href: "/supply-chain-logistics",
          },
          {
            label: "Plan your integrations",
            href: "/resources/commerce-integration-planning",
          },
        ],
      },
      {
        id: "grocery-pilot",
        title: "Pilot a representative operating area",
        paragraphs: [
          "Choose a pilot that includes the assortment, stock behavior and operational exceptions your business actually faces. Review the full basket journey with merchandising, store, delivery and support teams. Confirm module availability and any requirements involving specialized inventory handling, food operations or external systems during scoping.",
        ],
        checklist: [
          "Define acceptance criteria for normal and exception journeys.",
          "Reconcile catalog, inventory and order records.",
          "Review operating readiness before expanding the rollout.",
        ],
        links: [
          {
            label: "Build a controlled rollout plan",
            href: "/resources/commerce-migration-plan",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Does grocery commerce always require quick delivery?",
        answer:
          "No. Start with the service promise your business can operate reliably. Define delivery and fulfillment requirements for that model, then validate the supporting systems and responsibilities.",
      },
      {
        question: "Are substitution and variable-weight workflows included?",
        answer:
          "Treat these as explicit evaluation requirements. Confirm the exact workflow, applicable product capabilities and integration scope with the team before relying on them in a rollout plan.",
      },
      {
        question: "What should a grocery pilot include?",
        answer:
          "Include local assortment rules, inventory discrepancies, order preparation, a delivery handoff and customer-service exceptions. Use a representative operating area and agreed reconciliation checks.",
      },
    ],
    relatedLinks: [
      {
        label: "Evaluate platform requirements",
        href: "/resources/commerce-platform-evaluation",
      },
      {
        label: "Explore fulfillment optimization",
        href: "/fulfillment-optimization",
      },
    ],
    cta: {
      title: "Map your grocery operating model",
      description:
        "Discuss your assortment, locations, delivery promise and exception workflows with the commerce team.",
      label: "Discuss grocery commerce",
    },
  },
  {
    path: "/industries/electronics",
    kind: "industry",
    title: "Commerce planning for electronics retail",
    description:
      "Plan electronics commerce around accurate specifications, product discovery, store availability, fulfillment handoffs and after-sales responsibilities.",
    intro:
      "Electronics commerce connects detailed product information with availability, purchase decisions and after-sales operations. Build the brief around accurate specifications, the chosen fulfillment model and clear ownership when an order requires additional coordination or service.",
    audience:
      "Electronics retailers, appliance sellers and multichannel operations teams",
    sections: [
      {
        id: "electronics-catalog",
        title: "Make specifications useful and consistent",
        paragraphs: [
          "Define how product specifications, model identifiers, variants and compatible accessories are maintained. Agree which attributes shoppers need to make a decision and who approves corrections. Keep product content aligned across storefront and store-facing systems without treating marketing descriptions as a substitute for structured data.",
        ],
        checklist: [
          "Define required specifications by product category.",
          "Agree model and variant identifiers across systems.",
          "Assign ownership for accessory and compatibility information.",
        ],
        links: [
          { label: "Explore catalog management", href: "/catalog-management" },
          {
            label: "Explore ecommerce solutions",
            href: "/ecommerce-solutions",
          },
        ],
      },
      {
        id: "electronics-discovery",
        title: "Connect research with stock and store assistance",
        paragraphs: [
          "Evaluate how customers find products by model, specification or intended use, then understand their purchase options. Map the role of store staff when an item is not stocked locally. Confirm which inventory information should be visible and how a request moves to another fulfillment location.",
        ],
        checklist: [
          "Test model-specific and attribute-based searches.",
          "Review availability information across selling locations.",
          "Walk through an assisted-selling or endless-aisle scenario.",
        ],
        links: [
          { label: "Explore AI for commerce", href: "/ai-for-commerce" },
          { label: "Explore endless aisle", href: "/endless-aisle" },
          { label: "Explore in-store commerce", href: "/in-store-commerce" },
        ],
      },
      {
        id: "electronics-checkout",
        title: "Clarify the complete purchase before fulfillment",
        paragraphs: [
          "Document how offers, accessories and any separately provided services affect the basket and order record. Make clear which party is responsible for each commitment. If your operation needs financing, installation booking, serial tracking or warranty registration, capture these as requirements to validate rather than assumed platform features.",
        ],
        checklist: [
          "Identify offer eligibility and combination rules.",
          "Separate product fulfillment from any service obligations.",
          "Confirm the systems and teams behind specialist requirements.",
        ],
        links: [
          { label: "Review cart and checkout", href: "/cart-and-checkout" },
          {
            label: "Review marketing and promotions",
            href: "/marketing-and-promotions",
          },
        ],
      },
      {
        id: "electronics-fulfillment",
        title: "Coordinate order and delivery handoffs",
        paragraphs: [
          "Map how an order is allocated, prepared and handed to the responsible delivery operation. Identify constraints that influence the fulfillment path and how exceptions are communicated. Confirm requirements for specialist handling with the relevant providers and implementation teams; they should not be inferred from a generic shipping capability.",
        ],
        checklist: [
          "Define eligible fulfillment locations and routing constraints.",
          "Test a split order and a failed delivery handoff.",
          "Agree how order updates reach service teams and customers.",
        ],
        links: [
          {
            label: "Explore order management",
            href: "/order-management-system",
          },
          {
            label: "Explore transport management",
            href: "/transport-management",
          },
        ],
      },
      {
        id: "electronics-after-sales",
        title: "Keep after-sales decisions connected to the order",
        paragraphs: [
          "Define the information a service team needs to investigate a cancellation, return or delivery issue. Separate retailer policy from manufacturer or service-provider obligations. Evaluate how the original order, fulfillment history and resolution remain accessible across the systems that own those processes.",
        ],
        checklist: [
          "Agree return eligibility and inspection responsibilities.",
          "Define handoffs to external service providers where applicable.",
          "Use a complete after-sales scenario in the platform evaluation.",
        ],
        links: [
          { label: "Review returns and refunds", href: "/returns-and-refunds" },
          {
            label: "Use the evaluation guide",
            href: "/resources/commerce-platform-evaluation",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "What makes an electronics evaluation different?",
        answer:
          "Detailed specifications, model identifiers, location availability and after-sales responsibilities deserve particular attention. Include those dependencies in the evaluation rather than testing checkout alone.",
      },
      {
        question:
          "Does JioCommerce include warranty or installation management?",
        answer:
          "Confirm specialist requirements and ownership with the team. This guide does not assert that warranty, installation or financing workflows are included in the commerce platform; they may involve separate systems or providers.",
      },
      {
        question: "How do we begin scoping the implementation?",
        answer:
          "Bring representative products, current systems, fulfillment rules and after-sales scenarios. Confirm the relevant modules, availability and integration responsibilities before agreeing the rollout.",
      },
    ],
    relatedLinks: [
      {
        label: "Plan commerce integrations",
        href: "/resources/commerce-integration-planning",
      },
      {
        label: "Explore omnichannel retail",
        href: "/solutions/omnichannel-retail",
      },
    ],
    cta: {
      title: "Connect the electronics purchase journey",
      description:
        "Discuss product data, store operations, fulfillment and after-sales requirements with the commerce team.",
      label: "Discuss electronics commerce",
    },
  },
];

export function getCommerceResource(
  path: string
): CommerceResourceContent | undefined {
  return commerceResources.find(
    resource => resource.path === path.replace(/\/$/, "")
  );
}
