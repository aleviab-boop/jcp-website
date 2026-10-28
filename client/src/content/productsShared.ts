import type { ProductPageContent } from "./productTypes";

// Editorial source: authorized individual ARIA dossiers captured in
// local-review/aria-products-reference.json. Commercial terms, customer metrics,
// certification claims and proposed rollout targets are intentionally omitted.
export const sharedProductPages: ProductPageContent[] = [
  {
    slug: "konnect",
    name: "JCP Konnect",
    section: "shared-capabilities",
    category: "Commerce integrations",
    headline: "Keep channels connected as orders move.",
    description:
      "JCP Konnect connects commerce channels with the systems behind them. Coordinate inventory, prices, orders and returns across storefronts, marketplaces and operational platforms through a shared integration layer.",
    audience: [
      "Marketplace operations teams",
      "Retail integration teams",
      "Brands managing multiple sales channels",
    ],
    story: {
      title: "One sale touches more than one system.",
      body: "A shopper places an order on a marketplace. Stock needs to change, the order must reach fulfilment, and a later return must carry the right reason and shipment context. Konnect brings these exchanges into connected workflows, with channel mapping, inventory reconciliation and order processing kept together. Operations teams can follow the transaction across its handoffs instead of rebuilding its history from separate channel exports.",
    },
    features: [
      {
        title: "Inventory synchronization and reconciliation",
        description:
          "Coordinate inventory between supported channels and the central order system. Full and on-demand reconciliation help teams compare channel stock with operational records and investigate differences in the available assortment.",
      },
      {
        title: "Channel-ready catalog mapping",
        description:
          "Map SKUs and product attributes to supported channel templates. The mapping workflow addresses differences in channel requirements, giving a catalog team a structured route from its own product records to channel-specific fields.",
      },
      {
        title: "Centralized price updates",
        description:
          "Manage price lists and bulk changes across connected channels. Snapshots and version history provide context for reviewing which prices changed, helping operations teams trace a pricing update through the channel workflow.",
      },
      {
        title: "Order and reverse-logistics flows",
        description:
          "Connect order creation, processing and dispatch with cancellations, customer returns and return-to-origin events. Shipment-level flows and structured reason codes preserve the operational context needed for the next action.",
      },
    ],
    workflow: [
      {
        title: "Connect and map",
        description:
          "Select the supported channels and operational systems for the rollout. Establish product identifiers, attribute mappings and price sources so the same item can be recognized consistently across each connection.",
      },
      {
        title: "Synchronize and process",
        description:
          "Run inventory and pricing exchanges while orders move into processing and dispatch. Use the order workflow to coordinate channel requirements with the locations responsible for fulfilling the purchase.",
      },
      {
        title: "Reconcile and resolve",
        description:
          "Review stock differences, order status and reverse-logistics events. Use reconciliation and shipment context to investigate exceptions, then feed the resolved state back into the connected operation.",
      },
    ],
    useCases: [
      {
        title: "Add a marketplace",
        description:
          "Prepare SKU and attribute mappings for a new supported channel, connect the inventory source and carry incoming orders into the existing fulfilment operation.",
      },
      {
        title: "Coordinate a price change",
        description:
          "Publish a bulk price-list update across connected channels while retaining snapshots that help commercial and operations teams review the change.",
      },
      {
        title: "Follow a returned shipment",
        description:
          "Carry cancellation, customer-return or courier return-to-origin information into the relevant shipment flow, with reason codes available for operational follow-up.",
      },
    ],
    faqs: [
      {
        question: "Does Konnect replace an ERP or order management system?",
        answer:
          "Konnect provides the connection and orchestration layer across those systems and sales channels. Define which system owns inventory, pricing and orders in your architecture; connecting systems does not require giving every system the same responsibility.",
      },
      {
        question: "Can we connect a channel that needs custom development?",
        answer:
          "The product includes a custom channel framework alongside pre-built connectors and partner APIs. Confirm the destination system, required operations and available interfaces before agreeing the integration scope.",
      },
      {
        question: "How does Konnect differ from Boltic?",
        answer:
          "Konnect focuses on commerce-channel interoperability: stock, prices, orders and returns. Boltic provides broader workflow automation and data orchestration. Choose the starting point around the transaction or business process you need to connect.",
      },
    ],
    related: [
      "/portfolio/shared-capabilities",
      "/products/boltic",
      "/resources/commerce-integration-planning",
    ],
    visual: {
      label: "Illustrative order flow",
      title: "A connected channel handoff",
      steps: [
        "Channel order",
        "Inventory update",
        "Fulfilment handoff",
        "Shipment status",
      ],
      result: "Order context follows the transaction across connected systems.",
    },
  },
  {
    slug: "kaily",
    name: "JCP Kaily",
    section: "shared-capabilities",
    category: "Conversational AI agents",
    headline: "Turn customer conversations into useful actions.",
    description:
      "JCP Kaily brings conversational AI agents to sales, shopping and support. Connect an agent to business knowledge and approved actions so it can answer questions, retrieve current information and hand over to a person when needed.",
    audience: [
      "Customer experience leaders",
      "Digital commerce teams",
      "Sales and support operations",
    ],
    story: {
      title: "The answer is often inside another system.",
      body: "A shopper starts with a product question and then asks about an existing order. Kaily can work with catalog knowledge and connected operational data within the same conversation. Its agent-building tools define the persona and workflow, while actions connect the conversation to business systems. An AI Helpdesk supports routing and human handover when the customer needs attention beyond the agent's agreed role.",
    },
    features: [
      {
        title: "Agent Studio",
        description:
          "Build an agent's persona and conversational workflow around a defined business role. Configure the knowledge and actions needed for a shopping assistant, sales agent or support agent rather than treating every conversation alike.",
      },
      {
        title: "Business knowledge sources",
        description:
          "Bring information from documents, websites and databases into the agent's knowledge workflow. Connections to catalogs and operational systems give conversations product and business context beyond a fixed set of scripted responses.",
      },
      {
        title: "Actions across systems",
        description:
          "Use API and Model Context Protocol connections to execute configured tasks. Workflows can retrieve order information, update customer records or initiate other approved business actions where the connected system supports them.",
      },
      {
        title: "Helpdesk and human handover",
        description:
          "Route support work through the AI Helpdesk and bring a human agent into the conversation when needed. Connect automated responses with an escalation path so exceptions have an operational owner.",
      },
    ],
    workflow: [
      {
        title: "Give the agent a role",
        description:
          "Choose the conversation it should handle and prepare its knowledge sources. A product-discovery assistant needs different information and permissions from an agent answering shipment questions or qualifying sales enquiries.",
      },
      {
        title: "Connect the permitted actions",
        description:
          "Set up the business-system connections and define the tasks the agent may perform. Review representative conversations, action inputs and handover conditions before introducing the workflow to customers.",
      },
      {
        title: "Support the whole conversation",
        description:
          "Deploy the agent on the selected customer channels. Let it retrieve information and perform configured actions, with the helpdesk available to route unresolved requests and involve the appropriate human team.",
      },
    ],
    useCases: [
      {
        title: "Guide product discovery",
        description:
          "Help a shopper narrow an assortment through conversation, using connected catalog information to answer product questions and suggest options relevant to the customer's stated needs.",
      },
      {
        title: "Answer order questions",
        description:
          "Retrieve order or shipment information from a connected operational system and explain the current state, with a handover path for issues requiring investigation.",
      },
      {
        title: "Qualify a sales enquiry",
        description:
          "Gather the information a sales team needs, update a connected customer record and support a configured meeting-booking workflow before the next human conversation.",
      },
    ],
    faqs: [
      {
        question: "Where can a Kaily agent be used?",
        answer:
          "The platform supports conversational experiences across web, mobile and messaging channels, with voice and video capabilities also described in its product scope. Confirm the channels and interaction modes required for your deployment.",
      },
      {
        question: "Can an agent change business records?",
        answer:
          "Yes, configured actions can do more than retrieve an answer. Their scope depends on the connected APIs and permissions. Define which actions can run automatically and which require a human decision before enabling them.",
      },
      {
        question: "What happens when the agent cannot resolve a request?",
        answer:
          "Kaily includes ticket routing and human handover through its AI Helpdesk. Design escalation rules around the request type and responsible team so customers have a clear route beyond the automated conversation.",
      },
    ],
    related: [
      "/portfolio/shared-capabilities",
      "/products/customer-platform",
      "/products/ai-marketing",
    ],
    visual: {
      label: "Illustrative support conversation",
      title: "From a question to the next action",
      steps: [
        "Customer asks",
        "Agent finds context",
        "Approved action",
        "Resolution or handover",
      ],
      result:
        "A conversation connects to business information and a responsible next step.",
    },
  },
  {
    slug: "pixelbin",
    name: "JCP Pixelbin",
    section: "shared-capabilities",
    category: "Visual content operations",
    headline: "Create, transform and deliver your product visuals.",
    description:
      "JCP Pixelbin brings AI creation, image editing, batch transformation and media delivery into one visual-content workflow. Prepare consistent assets for catalogs, campaigns and digital experiences without rebuilding each variation by hand.",
    audience: [
      "Ecommerce content teams",
      "Brand and creative teams",
      "Developers delivering digital media",
    ],
    story: {
      title: "A campaign needs more than one finished image.",
      body: "The same product may need a clean catalog image, a campaign scene and several channel-sized versions. Pixelbin connects those tasks through creation tools, scene-based editing and reusable transformations. Teams can organize the resulting assets and deliver optimized versions through the media delivery layer. Creative review still matters: the product, materials, brand treatment and intended message should remain accurate in every published variation.",
    },
    features: [
      {
        title: "AI visual creation",
        description:
          "Use text-to-image and text-to-video tools to develop visual concepts, campaign drafts and product-led scenes. Start from a creative brief and review the generated output for product accuracy and brand suitability.",
      },
      {
        title: "Scene editing and reusable presets",
        description:
          "Work with backgrounds, layouts and templates to establish a consistent visual treatment. Reusable presets help carry that treatment into later assets instead of repeating the same editing decisions for each file.",
      },
      {
        title: "Batch asset transformation",
        description:
          "Apply resizing, formatting and optimization across groups of images. API and webhook workflows let developers connect those transformations to the wider catalog or content process where automated handoffs are needed.",
      },
      {
        title: "Asset management and delivery",
        description:
          "Organize visual assets and deliver them through a CDN with compression, caching and adaptive formatting. Keep production decisions connected to how media is served in the shopper's digital experience.",
      },
    ],
    workflow: [
      {
        title: "Create the visual direction",
        description:
          "Bring the product assets and creative brief into the production workflow. Explore generated concepts or edited scenes, then select the treatment that represents the product and brand appropriately.",
      },
      {
        title: "Prepare the variations",
        description:
          "Use presets and batch processing to adapt approved visuals for the required sizes and formats. Check representative outputs before applying the treatment across the wider asset set.",
      },
      {
        title: "Organize and deliver",
        description:
          "Keep the resulting media organized for reuse and connect delivery to the relevant commerce experience. Use optimization and adaptive formats to prepare assets for the devices and contexts where they appear.",
      },
    ],
    useCases: [
      {
        title: "Prepare a catalog launch",
        description:
          "Give a new collection a consistent image treatment, then produce the required sizes and formats as a batch before handing the assets into the catalog workflow.",
      },
      {
        title: "Develop campaign variations",
        description:
          "Explore alternative scenes and visual concepts from a brief. Let the creative team review the options before preparing the selected treatments for campaign channels.",
      },
      {
        title: "Connect content and development",
        description:
          "Use APIs or webhooks to bring image transformation into an existing publishing workflow, then serve the resulting media through the delivery layer.",
      },
    ],
    faqs: [
      {
        question: "Is Pixelbin only an AI image generator?",
        answer:
          "No. AI creation is one part of the platform. Pixelbin also covers scene editing, batch transformations, reusable presets, asset organization and delivery, connecting the stages between a creative concept and published media.",
      },
      {
        question: "Can we keep an established brand treatment?",
        answer:
          "Templates and reusable presets support consistent styling across assets. Start with approved examples and review outputs against your brand and product requirements, particularly when generative tools change the surrounding scene.",
      },
      {
        question: "How does Pixelbin relate to GlamAR?",
        answer:
          "Pixelbin focuses on producing, transforming and delivering visual content. GlamAR focuses on interactive 3D, configuration and augmented-reality experiences. The appropriate starting point depends on whether you need asset production or an interactive product experience.",
      },
    ],
    related: [
      "/portfolio/shared-capabilities",
      "/products/glamar",
      "/products/create",
    ],
    visual: {
      label: "Illustrative content pipeline",
      title: "One treatment, several destinations",
      steps: [
        "Product assets",
        "Creative treatment",
        "Batch variations",
        "Optimized delivery",
      ],
      result:
        "Approved visual assets are prepared for the places shoppers encounter them.",
    },
  },
  {
    slug: "glamar",
    name: "JCP GlamAR",
    section: "shared-capabilities",
    category: "3D and augmented reality",
    headline: "Let shoppers explore the product beyond a photograph.",
    description:
      "JCP GlamAR brings 3D viewing, augmented-reality try-on and product configuration into digital shopping. Help customers inspect a product, explore available variations and visualize it in a more relevant context.",
    audience: [
      "Digital merchandising teams",
      "Retail experience designers",
      "Brands with configurable products",
    ],
    story: {
      title: "Give the customer another way to understand the product.",
      body: "A photograph shows one angle and one configuration. A shopper may want to rotate the product, inspect a detail, compare a material or see how it looks in their surroundings. GlamAR connects product digitization with interactive experiences that address those questions. The experience starts with the product model and available options, making asset quality and accurate product representation central to the work.",
    },
    features: [
      {
        title: "3D model development",
        description:
          "Build web-oriented 3D product assets from suitable images or CAD inputs. Prepare a digital representation that can support interactive viewing and other product experiences, with review of geometry, materials and visual details.",
      },
      {
        title: "360-degree product viewing",
        description:
          "Give customers a product view they can rotate and inspect. Interactive zoom and multiple angles let the shopper explore the digital model beyond the fixed perspective of a conventional product photograph.",
      },
      {
        title: "Augmented-reality experiences",
        description:
          "Use virtual try-on or product placement to show a product in a shopper's context. Face or surface tracking supports the relevant experience, depending on the product category and configured module.",
      },
      {
        title: "Interactive configuration",
        description:
          "Let customers explore supported changes to colors, materials and personalization options. The configurator brings selected variations into the product view so shoppers can inspect a choice before continuing their purchase journey.",
      },
    ],
    workflow: [
      {
        title: "Digitize the assortment",
        description:
          "Select the products and prepare the available image or CAD inputs. Review the digital models against the physical products before using those assets in a customer-facing experience.",
      },
      {
        title: "Choose the interaction",
        description:
          "Match the product question to a viewer, try-on, placement or configuration experience. Define which variations the shopper can select and how the experience connects to product information.",
      },
      {
        title: "Bring it into shopping",
        description:
          "Integrate the selected experience into the relevant digital journey. Review device behavior, visual representation and the handoff back to the product or purchase flow with your experience team.",
      },
    ],
    useCases: [
      {
        title: "Explore eyewear",
        description:
          "Combine a detailed product view with virtual try-on so shoppers can inspect a frame and explore its appearance in a personal context.",
      },
      {
        title: "Visualize furniture",
        description:
          "Let customers inspect a furniture model, compare supported material options and explore augmented-reality placement as part of their product research.",
      },
      {
        title: "Compare personalized goods",
        description:
          "Show supported colors, materials or engraving options within a configurable product view, helping shoppers understand the selected combination before moving ahead.",
      },
    ],
    faqs: [
      {
        question: "Do we need existing 3D models?",
        answer:
          "GlamAR includes model-development capabilities using suitable image or CAD inputs. The required source assets and preparation work depend on the category, product complexity and experience you want to offer.",
      },
      {
        question: "Does virtual try-on establish physical fit?",
        answer:
          "Virtual try-on provides an interactive visual experience. Keep sizing, dimensions and other product guidance available alongside it; the level of representation should be evaluated for the specific product and module.",
      },
      {
        question: "Can a configurator support every product variation?",
        answer:
          "The experience needs a defined set of supported options and the assets or rules required to represent them. Confirm colors, materials, personalization choices and the connection to purchasable variants during implementation.",
      },
    ],
    related: [
      "/portfolio/shared-capabilities",
      "/products/pixelbin",
      "/resources/commerce-platform-evaluation",
    ],
    visual: {
      label: "Illustrative product experience",
      title: "From asset to interaction",
      steps: [
        "Product inputs",
        "Reviewed 3D model",
        "Viewer or AR experience",
        "Shopper explores",
      ],
      result:
        "The product can be inspected and visualized within an interactive shopping journey.",
    },
  },
  {
    slug: "asset-lifecycle",
    name: "JCP ALP",
    section: "shared-capabilities",
    category: "Asset lifecycle management",
    headline: "Keep the equipment behind retail operations in view.",
    description:
      "JCP ALP organizes the lifecycle of retail assets across stores, warehouses and offices. Connect an equipment record with its location, service history and next lifecycle action, from deployment through maintenance, transfer and retirement.",
    audience: [
      "Retail operations teams",
      "Facilities and maintenance managers",
      "Finance and asset owners",
    ],
    story: {
      title: "A device has a working life beyond its purchase order.",
      body: "A kiosk moves from staging into a store, receives maintenance and may later be redeployed to another location. Its asset record should follow those changes. ALP provides the asset-management framework for keeping identity, location and lifecycle history together. That gives the people responsible for equipment a common operational record to work from when coordinating service, transfers and end-of-life decisions.",
    },
    features: [
      {
        title: "A location-aware asset register",
        description:
          "Organize equipment records across retail locations, warehouses and offices. Connect an asset's identity with its location and condition so operations teams can distinguish what is deployed, held in staging or awaiting attention.",
      },
      {
        title: "Deployment and movement tracking",
        description:
          "Follow assets from procurement and staging into active use, with barcode or RFID identification where included in scope. Preserve responsibility and movement history as equipment is transferred or redeployed.",
      },
      {
        title: "Maintenance coordination",
        description:
          "Bring preventive maintenance and corrective repair into the lifecycle record. Keep scheduled service, reported issues and maintenance follow-up connected to the equipment that needs attention and the teams responsible for it.",
      },
      {
        title: "Retirement and disposal history",
        description:
          "Record the decisions and actions that take an asset out of service. A documented retirement workflow helps operational and finance teams review lifecycle changes without relying only on informal local records.",
      },
    ],
    workflow: [
      {
        title: "Establish the equipment record",
        description:
          "Identify the asset, location and responsible owner. Bring the information needed for the selected asset classes into a consistent register, including the identification approach used at each location.",
      },
      {
        title: "Follow service and movement",
        description:
          "Update the record as equipment enters use, moves between locations or requires maintenance. Keep service work and location changes associated with the same asset identity.",
      },
      {
        title: "Decide the next lifecycle action",
        description:
          "Use the equipment history to coordinate continued service, repair, redeployment or retirement. Record the chosen action so the next team inherits the current lifecycle state.",
      },
    ],
    useCases: [
      {
        title: "Manage store technology",
        description:
          "Maintain an equipment register for POS devices, kiosks and digital signage, with ownership and maintenance context available when a store reports an issue.",
      },
      {
        title: "Coordinate equipment transfers",
        description:
          "Follow a spare or redeployed unit from warehouse staging to its destination, keeping the movement linked to its asset identity and responsible location.",
      },
      {
        title: "Review aging equipment",
        description:
          "Bring service history and current condition into a repair-or-retire discussion, then document the selected lifecycle action for operations and finance follow-up.",
      },
    ],
    faqs: [
      {
        question: "Which equipment can be included?",
        answer:
          "The asset-management scope can cover retail technology, fixtures and operational equipment. Define the asset classes, required record fields and service processes with the team; identification and maintenance requirements vary by equipment type.",
      },
      {
        question: "Is an asset register the same as sellable inventory?",
        answer:
          "No. ALP concerns equipment used to operate the business and its lifecycle. Sellable inventory concerns merchandise available for customers. A warehouse may hold both, but the records and operational responsibilities serve different purposes.",
      },
      {
        question: "How does ALP connect with store and warehouse processes?",
        answer:
          "Its scope is intended to support location-aware asset visibility across those operations. Confirm the required system connections, barcode or RFID approach, maintenance workflow and available modules before defining your implementation.",
      },
    ],
    related: [
      "/portfolio/shared-capabilities",
      "/products/storeops",
      "/resources/commerce-integration-planning",
    ],
    visual: {
      label: "Illustrative equipment lifecycle",
      title: "The record follows the asset",
      steps: [
        "Register equipment",
        "Deploy to location",
        "Maintain or transfer",
        "Redeploy or retire",
      ],
      result:
        "Identity, location and lifecycle decisions remain connected in the asset record.",
    },
  },
  {
    slug: "academy",
    name: "JCP Academy",
    section: "shared-capabilities",
    category: "Workforce learning",
    headline: "Help your teams work confidently with AI.",
    description:
      "JCP Academy provides role-based learning for retail teams adopting AI-enabled ways of working. Combine expert-led cohorts, self-paced learning and practical agent workflows around the responsibilities people hold in the business.",
    audience: [
      "Learning and development teams",
      "Retail transformation leaders",
      "Managers introducing AI workflows",
    ],
    story: {
      title: "A new tool changes the work around it.",
      body: "A store manager, a merchandiser and an engineer may all use AI, but they need different skills and judgment. Academy organizes learning around those roles. Teams can practise with relevant workflows, learn when to question an agent's recommendation and develop the confidence to participate in a changed operating process. The learning program becomes part of how the new workflow is introduced to the people doing the work.",
    },
    features: [
      {
        title: "Role-based curricula",
        description:
          "Build learning around merchandising, store operations, supply chain, marketing and engineering responsibilities. Relevant examples help learners connect the material with the decisions and tasks they encounter in their own role.",
      },
      {
        title: "Expert-led cohorts",
        description:
          "Bring teams through a structured, time-bound learning program with expert facilitation. Cohorts create space for questions, shared practice and discussion of how new tools affect the team's operating process.",
      },
      {
        title: "Self-paced AI building tracks",
        description:
          "Provide a learning route for people exploring how to build with AI tools, including non-engineers. Self-paced tracks let learners work through practical material while developing familiarity with AI-assisted creation.",
      },
      {
        title: "Agentic operations training",
        description:
          "Teach teams how to work with AI agents: assess recommendations, recognize when to override, provide useful feedback and design workflows that combine agent capabilities with human judgment.",
      },
    ],
    workflow: [
      {
        title: "Connect learning to the role",
        description:
          "Identify the work that is changing and the teams responsible for it. Select a curriculum around those responsibilities and the learner's starting point rather than giving every function the same program.",
      },
      {
        title: "Learn through relevant practice",
        description:
          "Use the chosen combination of live cohorts and self-paced tracks. Work through examples that reflect the learner's tasks, including how to review AI output and respond when a recommendation needs attention.",
      },
      {
        title: "Follow progress into the work",
        description:
          "Use progress tracking to understand participation and learning development. Review how the team applies the material to its workflow and identify where further practice or support would help.",
      },
    ],
    useCases: [
      {
        title: "Introduce an AI store workflow",
        description:
          "Help store managers and associates understand new recommendations, exception handling and feedback responsibilities before the workflow becomes part of everyday operations.",
      },
      {
        title: "Equip business teams to build",
        description:
          "Give non-engineering colleagues a structured introduction to building with AI tools, using practical exercises relevant to the team's work and level of experience.",
      },
      {
        title: "Support a cross-functional rollout",
        description:
          "Create distinct learning paths for the merchandising, supply chain, marketing and engineering teams involved in a transformation, while keeping their shared workflow in view.",
      },
    ],
    faqs: [
      {
        question: "Is Academy only for engineering teams?",
        answer:
          "No. Its role-based curricula span retail functions, including store operations, merchandising, supply chain and marketing. AI building tracks also provide a route for non-engineers to develop practical familiarity with the tools.",
      },
      {
        question: "Can the learning program reflect our operating model?",
        answer:
          "Enterprise program customization is part of the Academy scope. Discuss the relevant roles, workflows, starting competencies and delivery format so the program reflects the work your teams need to perform.",
      },
      {
        question: "How should we evaluate learning beyond attendance?",
        answer:
          "Academy includes progress tracking and productivity measurement. Agree the practical work or decisions that should change, then review application alongside participation. Results depend on the program, learners and operating context rather than a universal productivity promise.",
      },
    ],
    related: [
      "/portfolio/shared-capabilities",
      "/products/storeops",
      "/resources/commerce-migration-plan",
    ],
    visual: {
      label: "Illustrative learning journey",
      title: "From role to practical application",
      steps: [
        "Role and starting point",
        "Relevant learning track",
        "Guided practice",
        "Progress review",
      ],
      result:
        "Learning is connected to the responsibilities people hold in the retail workflow.",
    },
  },
  {
    slug: "autri",
    name: "JCP AutRi",
    section: "shared-capabilities",
    category: "Physical AI for retail shelves",
    headline: "Connect shelf observations to store action.",
    description:
      "JCP AutRi combines robotic shelf scanning with computer vision to identify stock gaps, pricing issues and planogram deviations. Turn shelf observations into prioritized store interventions and review the result on a later scanning pass.",
    audience: [
      "Large-format retail operations",
      "Store execution teams",
      "Merchandising and shelf-compliance teams",
    ],
    story: {
      title: "An empty position needs an actionable response.",
      body: "Finding a shelf gap is only the first step. Someone needs to know where it is, understand the issue and take the right action. AutRi connects aisle scanning with shelf-state analysis and intervention routing through JCP StoreOps. A subsequent pass can check whether the observed issue has changed, linking detection and store execution in an ongoing operational cycle.",
    },
    features: [
      {
        title: "Robotic shelf observation",
        description:
          "Capture shelf imagery through scheduled or ongoing robot patrols. The observation workflow provides repeated views of the selected aisles and shelf positions for the computer-vision analysis that follows.",
      },
      {
        title: "Product and pricing checks",
        description:
          "Use computer vision to identify products and infer shelf conditions, including missing or misplaced items. Pricing audits compare shelf information with the master price list used for the configured workflow.",
      },
      {
        title: "Planogram deviation analysis",
        description:
          "Compare observed shelf conditions with the intended planogram. Deviation mapping, aisle-level views and historical trends help merchandising and operations teams examine recurring shelf-execution problems.",
      },
      {
        title: "Intervention and verification",
        description:
          "Prioritize detected deviations and route contextual interventions through JCP StoreOps. Give associates the aisle, shelf position and required action, then use a later observation to check the resulting shelf state.",
      },
    ],
    workflow: [
      {
        title: "Observe the shelf",
        description:
          "Run the configured patrol across the relevant store areas. Capture the shelf imagery needed to assess product presence, placement, displayed prices and compliance with the intended arrangement.",
      },
      {
        title: "Turn deviations into work",
        description:
          "Analyze the observations and prioritize issues for store action. Route the contextual intervention to associates through StoreOps so the task points to a specific location and observed problem.",
      },
      {
        title: "Check the next observation",
        description:
          "Review the shelf on a subsequent pass. Use the updated state and historical pattern to distinguish a resolved issue from one that recurs or needs further operational investigation.",
      },
    ],
    useCases: [
      {
        title: "Find grocery shelf gaps",
        description:
          "Identify missing products in scanned grocery aisles and send the relevant location context into the store intervention workflow for associate follow-up.",
      },
      {
        title: "Review displayed prices",
        description:
          "Compare observed shelf pricing with the master price information and route potential discrepancies to the team responsible for checking and correcting them.",
      },
      {
        title: "Investigate recurring planogram issues",
        description:
          "Use deviation maps and historical trends to examine shelves or zones that repeatedly differ from the intended arrangement, then coordinate a focused store response.",
      },
    ],
    faqs: [
      {
        question: "What does a store associate receive?",
        answer:
          "AutRi's intervention workflow connects to JCP StoreOps. The task can carry the observed issue, aisle or shelf location and required action, giving the associate context for checking the finding and responding.",
      },
      {
        question: "Does a detected gap mean stock is unavailable everywhere?",
        answer:
          "A shelf observation describes the visible selling position. It does not by itself establish the stock held elsewhere in the store or network. Associates should use the relevant inventory and operational context when deciding how to resolve it.",
      },
      {
        question: "Can every store use the same scanning setup?",
        answer:
          "Deployment needs to account for store layout, fixtures, product visibility, operating conditions and the required coverage. Agree the observation scope and validate the workflow in the intended environment before extending it to more locations.",
      },
    ],
    related: [
      "/portfolio/shared-capabilities",
      "/products/storeops",
      "/products/retailvista",
    ],
    visual: {
      label: "Illustrative shelf intervention",
      title: "Observe, act and check again",
      steps: [
        "Scan the aisle",
        "Identify a deviation",
        "Route store action",
        "Verify on next pass",
      ],
      result:
        "Shelf observations lead into a location-specific intervention and follow-up.",
    },
  },
  {
    slug: "boltic",
    name: "JCP Boltic",
    section: "shared-capabilities",
    category: "Business workflow automation",
    headline: "Connect the steps between your business systems.",
    description:
      "JCP Boltic combines visual workflow building, AI agents, data tools and custom execution to automate connected business processes. Bring application events, documents and operational data into workflows that can act across systems.",
    audience: [
      "Enterprise IT teams",
      "Operations and automation leaders",
      "Data and integration teams",
    ],
    story: {
      title: "A business process rarely stays inside one application.",
      body: "A document arrives, someone extracts its details, another team updates a record and a report needs the same information. Boltic gives teams tools to connect those steps. A visual workflow can combine application connections, AI logic and scheduled execution, with data storage and custom code available for the parts that need them. The process becomes a defined sequence instead of a chain of manual handoffs.",
    },
    features: [
      {
        title: "Visual AI workflows",
        description:
          "Design connected processes through a visual builder, combining application steps and AI logic. Boltic Express also supports creating a workflow from a natural-language prompt as a starting point for review and refinement.",
      },
      {
        title: "Agent and model orchestration",
        description:
          "Deploy AI agents and connect model context through the MCP Gateway. Bring agent steps into a broader process while defining the systems, tools and actions available to the workflow.",
      },
      {
        title: "Data and document tools",
        description:
          "Use Tables for structured information, Storage for files and intelligent document processing for document-led workflows. These capabilities support processes that need to move between source material and usable operational data.",
      },
      {
        title: "Custom execution and API access",
        description:
          "Extend workflows with serverless custom code where visual steps need additional logic. API gateway capabilities support access and monitoring, helping technical teams connect automation with the systems it operates across.",
      },
    ],
    workflow: [
      {
        title: "Connect the process inputs",
        description:
          "Select the applications, documents and data sources involved in the process. Define the event or schedule that starts the workflow and the information each subsequent step needs.",
      },
      {
        title: "Build the sequence",
        description:
          "Combine visual steps, AI logic and any required custom code. Review the proposed actions and data transformations against the business process before enabling execution against operational systems.",
      },
      {
        title: "Run and refine",
        description:
          "Execute the workflow on the agreed schedule or trigger. Review its outputs and system interactions, then adjust the sequence when the business process, source data or connected application changes.",
      },
    ],
    useCases: [
      {
        title: "Move documents into a workflow",
        description:
          "Use document-processing capabilities to extract useful information and pass it into downstream steps, with appropriate review before important business records are changed.",
      },
      {
        title: "Connect customer operations",
        description:
          "Bring customer or application events into a workflow that updates connected systems and supports the team's next action, instead of relying on repeated manual transfers.",
      },
      {
        title: "Prepare recurring operational data",
        description:
          "Schedule a process that gathers information from connected sources, applies the required transformation and prepares structured data for reporting or follow-up work.",
      },
    ],
    faqs: [
      {
        question: "Does every workflow require custom code?",
        answer:
          "No. Boltic provides a visual builder and tools for creating workflows with connected applications and AI logic. Serverless code is available when the process requires custom behavior beyond the selected visual steps.",
      },
      {
        question: "How does Boltic differ from Konnect?",
        answer:
          "Boltic supports general business-process automation, data flows and agent orchestration. Konnect specializes in commerce-channel exchanges such as inventory, prices, orders and returns. A retailer may evaluate them around different parts of the same operation.",
      },
      {
        question: "Can a generated workflow run immediately?",
        answer:
          "A prompt-generated workflow is a starting point. Review its connections, permissions, data handling and actions against the intended process, then test the agreed scope before letting it change operational information.",
      },
    ],
    related: [
      "/portfolio/shared-capabilities",
      "/products/konnect",
      "/products/ratl",
    ],
    visual: {
      label: "Illustrative automation flow",
      title: "Connect the next step",
      steps: [
        "Event or schedule",
        "Source information",
        "Workflow logic",
        "Connected action",
      ],
      result:
        "A business process carries information between the systems involved in its next step.",
    },
  },
  {
    slug: "ratl",
    name: "JCP Ratl",
    section: "shared-capabilities",
    category: "AI software testing",
    headline: "Bring AI-powered validation into each build.",
    description:
      "JCP Ratl orchestrates AI agents to generate, execute and analyze software tests. Cover API behavior, web journeys and performance scenarios with natural-language and visual inputs, then bring the findings into the engineering team's release workflow.",
    audience: [
      "Quality engineering teams",
      "Product engineering teams",
      "DevOps and release teams",
    ],
    story: {
      title: "A release needs evidence about the journeys it changes.",
      body: "A storefront update can affect product discovery, cart behavior or the APIs behind an order. Ratl supports first-pass validation of those changes through AI-powered testing. Teams can describe expected behavior, run the relevant checks and examine the findings alongside their build process. The useful output is evidence for engineering decisions: what was exercised, what happened and which failures need investigation before a release proceeds.",
    },
    features: [
      {
        title: "API testing",
        description:
          "Exercise service interfaces as part of the validation workflow. Use the expected behavior of the API to frame tests and examine results when a change affects the services behind a customer or operational journey.",
      },
      {
        title: "Web application automation",
        description:
          "Use natural-language and visual inputs for browser actions such as observing the page, clicking controls and checking outcomes. This supports repeatable sanity and regression checks without requiring every scenario to begin as a handwritten script.",
      },
      {
        title: "End-to-end journey validation",
        description:
          "Connect actions into tests that follow an application journey. Agent-driven test execution helps teams examine the behavior of a flow across its steps rather than checking only an isolated screen or endpoint.",
      },
      {
        title: "Load and performance testing",
        description:
          "Run defined traffic and performance scenarios to understand how an application behaves under the tested conditions. Bring the results into engineering review alongside functional checks and the scope of the proposed release.",
      },
    ],
    workflow: [
      {
        title: "Describe the expected behavior",
        description:
          "Select the journey, interface or performance scenario to validate. Provide the natural-language or visual context needed for the test, with clear outcomes that distinguish expected behavior from a failure.",
      },
      {
        title: "Generate and execute checks",
        description:
          "Use Ratl's agents to support test generation and execution across the selected scope. Connect recurring validation to the CI/CD process so results accompany the build they relate to.",
      },
      {
        title: "Review the evidence",
        description:
          "Analyze the findings and investigate failures with the engineering team. Use the results to inform fixes and release decisions, then rerun the relevant checks when the implementation changes.",
      },
    ],
    useCases: [
      {
        title: "Check a storefront journey",
        description:
          "Exercise product browsing and cart interactions after a UI change, comparing observed behavior with the expected steps before the team approves the release.",
      },
      {
        title: "Validate an API change",
        description:
          "Run checks against an updated service and examine the results alongside dependent application journeys, giving engineers evidence about the scope they tested.",
      },
      {
        title: "Review release performance",
        description:
          "Apply a defined load scenario to a candidate build and review its behavior before rollout, keeping the environment and test conditions attached to the findings.",
      },
    ],
    faqs: [
      {
        question: "Is Ratl a code-generation product?",
        answer:
          "Ratl focuses on software testing and product reliability. Its AI agents support generating, executing and analyzing tests; the core workflow is validation of software behavior rather than authoring the application itself.",
      },
      {
        question: "Can Ratl work within an existing release process?",
        answer:
          "CI/CD integration is part of the product scope. Define the checks, environments and reporting needed for your pipeline, including which findings should trigger investigation or block progress under your release policy.",
      },
      {
        question: "Does automated testing replace engineering judgment?",
        answer:
          "No. Test results describe the behavior exercised under the selected conditions. Teams still decide coverage, investigate failures and assess release readiness. Ratl also includes accessibility-audit capabilities, whose findings should be reviewed within the relevant quality process.",
      },
    ],
    related: [
      "/portfolio/shared-capabilities",
      "/products/boltic",
      "/resources/commerce-integration-planning",
    ],
    visual: {
      label: "Illustrative validation cycle",
      title: "A build with evidence attached",
      steps: [
        "Expected behavior",
        "Generated checks",
        "Test execution",
        "Engineering review",
      ],
      result:
        "Release decisions can draw on the observed results of the selected validation scope.",
    },
  },
];
