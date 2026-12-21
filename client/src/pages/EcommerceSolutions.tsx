import SiteLayout from "@/components/SiteLayout";
import { Hero, FeatureSplitSection, Metrics, FAQ, Banner, FiftyFifty, IndexFiftyFifty, Bento, ProductCards, Comparison, Quote, CaseStudyAndSuccessStories } from "@/sections";

const IMAGES = {
  hero: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ecommerce-hero-new-M6Y7AZW2X8vzVnhqRw9NhG.webp",
  storefront: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ecommerce-storefront-builder-XPbnzrU2puevZjPCM228Wx.webp",
  aiSearch: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ecommerce-ai-search-HQkaCNEh9So85W6ZatLD7M.webp",
  checkout: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ecommerce-checkout-5jkGehheYx2b9jNRwcRhiA.webp",
  analytics: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ecommerce-analytics-fKbco4VBTHkUQgvb7a4LAw.webp",
  headless: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ecommerce-headless-ZTfdqfVDFTdK9epYjsPAJm.webp",
  omnichannel: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ecommerce-omnichannel-UF6XxgUVArxLU2ifQ5mJGB.webp",
};

export default function EcommerceSolutions() {
  return (
    <SiteLayout>
      {/* ─── Hero ─── */}
      <Hero
        label="Ecommerce platform"
        title="Connect Your Catalog to"
        accentText="Your Online Store"
        subtext="JCP connects storefronts, product catalogs, carts, checkout and payments with order operations. Build an online shopping journey around your brand, then manage fulfillment through the same commerce platform."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Explore Pricing", href: "/pricing" }}
        trustBadges={["Storefront & Catalog", "Cart & Checkout", "Payments & Orders"]}
        imageUrl={IMAGES.hero}
        imagePosition="right"
      />

      {/* ─── Key Metrics Strip ─── */}
      <Metrics
        type="full-bleed"
        title="Built Into Every Store"
        metrics={[
          { value: "Catalog", bodyCopy: "Organize products and variants" },
          { value: "Storefront", bodyCopy: "Build the shopping experience" },
          { value: "Checkout", bodyCopy: "Connect cart and payment flows" },
          { value: "Orders", bodyCopy: "Coordinate fulfillment" },
        ]}
      />

      {/* ─── Feature 1: Storefront Builder ─── */}
      <FiftyFifty
        imagePosition="right"
        label="Storefront Builder"
        title="Design your store exactly the way you envision it"
        subtext="Start with a storefront theme or use headless APIs for a custom experience. Organize product discovery, merchandising and checkout around your brand and implementation needs."
        image={IMAGES.storefront}
        showPointer
        pointers={[
          { title: "Storefront Themes", subtext: "Start with a professionally designed template and customize every element to match your brand identity." },
          { title: "Drag-and-Drop Visual Editor", subtext: "Add sections, rearrange layouts, and preview changes in real-time without touching a single line of code." },
          { title: "Content and Merchandising", subtext: "Prepare product content and merchandising assets for review before publishing them to your storefront." },
          { title: "Responsive Storefront Layouts", subtext: "Review responsive layouts on the phones, tablets and desktop devices used by your customers." },
        ]}
        primaryCta={{ label: "Explore Themes", href: "/contact-us" }}
      />

      {/* ─── Feature 2: AI Search ─── */}
      <FiftyFifty
        imagePosition="left"
        label="AI-Powered Search"
        title="Help Shoppers Discover Relevant Products"
        subtext="Use AI search and recommendations to connect shopper intent with your catalog. Review product relevance alongside availability, merchandising priorities and customer needs."
        image={IMAGES.aiSearch}
        showPointer
        pointers={[
          { title: "Semantic Understanding", subtext: "Goes beyond keyword matching — understands context, synonyms, and shopper intent to surface the most relevant products." },
          { title: "Visual Search", subtext: "Let customers upload a photo and find visually similar products in your catalog instantly using computer vision." },
          { title: "Personalized Ranking", subtext: "Results are dynamically reordered based on each shopper's browsing history, preferences, and purchase patterns." },
          { title: "Typo Tolerance & Autocomplete", subtext: "Autocomplete and typo handling help shoppers refine their searches and discover relevant catalog items." },
        ]}
        primaryCta={{ label: "See AI Search in Action", href: "/contact-us" }}
      />

      {/* ─── Feature 3: Checkout Optimization ─── */}
      <FiftyFifty
        imagePosition="right"
        label="Checkout Optimization"
        title="Connect Cart, Checkout and Payments"
        subtext="Bring cart review, customer details and payment selection into a connected checkout flow. Configure the journey for your storefront and test the payment methods enabled for your business."
        image={IMAGES.checkout}
        showPointer
        pointers={[
          { title: "One-Page Express Checkout", subtext: "Reduce friction with a streamlined single-page flow that adapts to returning customers with saved preferences." },
          { title: "Payment Configuration", subtext: "Configure the payment methods and providers agreed for your deployment, and test success, failure and refund flows." },
          { title: "Smart Address Autofill", subtext: "Collect delivery addresses, check serviceability and let returning customers reuse saved details where enabled." },
          { title: "Cart Recovery Intelligence", subtext: "Configure cart-recovery messages through the channels enabled for your deployment, with consent and eligibility rules applied." },
        ]}
        primaryCta={{ label: "Boost Your Conversions", href: "/contact-us" }}
      />

      {/* ─── Feature 4: Omnichannel Commerce ─── */}
      <FiftyFifty
        imagePosition="left"
        label="Omnichannel Commerce"
        title="Sell everywhere your customers are — from one platform"
        subtext="Manage your website, mobile app, physical stores, social commerce, and marketplace listings from a single unified dashboard. Inventory syncs in real-time, orders flow into one queue, and customers get a seamless experience regardless of where they shop."
        image={IMAGES.omnichannel}
        showPointer
        pointers={[
          { title: "Unified Inventory Sync", subtext: "Share availability across connected channels and fulfillment locations, with reconciliation for failed or delayed updates." },
          { title: "Centralized Order Management", subtext: "Bring orders from connected channels into a shared queue, with routing rules and fulfillment responsibilities defined." },
          { title: "Social Commerce Integration", subtext: "Connect supported sales channels to catalog and order workflows; confirm each channel’s setup and checkout requirements." },
          { title: "Marketplace Connectors", subtext: "Map product information to connected marketplaces and review their category, content and availability requirements." },
        ]}
        primaryCta={{ label: "Explore Channels", href: "/contact-us" }}
      />

      {/* ─── Feature 5: Analytics ─── */}
      <FiftyFifty
        imagePosition="right"
        label="Commerce Analytics"
        title="Data-driven decisions that accelerate growth"
        subtext="Review orders, revenue and product performance across connected commerce workflows. Agree the events and reporting definitions that your team needs before launch."
        image={IMAGES.analytics}
        showPointer
        pointers={[
          { title: "Real-Time Sales Dashboard", subtext: "Monitor revenue, orders, AOV, and conversion rates as they happen — across all channels simultaneously." },
          { title: "Customer Behavior Insights", subtext: "Review product views, searches and checkout events using the analytics tools configured for your storefront." },
          { title: "Marketing Attribution", subtext: "Connect campaign and order data using agreed tracking and attribution definitions; review gaps before comparing channel performance." },
          { title: "Predictive Analytics", subtext: "Use historical order and product data to inform demand and inventory planning." },
        ]}
        primaryCta={{ label: "See Analytics Demo", href: "/contact-us" }}
      />

      {/* ─── Feature 6: Headless Commerce ─── */}
      <FiftyFifty
        imagePosition="left"
        label="Headless Commerce"
        title="Build any experience on any device — with full control"
        subtext="Separate the storefront experience from commerce services with headless APIs. Define the frontend, hosting and integration responsibilities around your catalog, cart, checkout and order workflows."
        image={IMAGES.headless}
        showPointer
        pointers={[
          { title: "Commerce APIs", subtext: "Connect commerce workflows through documented APIs, with authentication, usage limits and error handling reviewed during implementation." },
          { title: "Framework Agnostic", subtext: "Choose a frontend stack and validate its integration with the commerce APIs required for your shopping journey." },
          { title: "Commerce Components", subtext: "Build product, cart and checkout experiences against shared commerce services." },
          { title: "Delivery and Performance Planning", subtext: "Plan caching, asset delivery and performance testing for your expected traffic and customer regions." },
        ]}
        primaryCta={{ label: "View API Documentation", href: "/modular-api" }}
      />

      {/* ─── How It Works ─── */}
      <IndexFiftyFifty
        label="How It Works"
        title="Plan Your Storefront Launch"
        subtext="Scope catalog readiness, storefront design, payments and fulfillment together. Validate the complete order journey before opening the store to customers."
        sections={[
          {
            id: "design",
            indexLabel: "01",
            image: IMAGES.storefront,
            sectionTitle: "Design Your Storefront",
            pointers: [
              { title: "Choose a theme or go headless", subtext: "Select a theme or build a custom frontend against the commerce APIs." },
              { title: "Customize with visual editor", subtext: "Drag-and-drop sections, change colors, fonts, and layouts without any code." },
            ],
            cta: { label: "View Themes", href: "/contact-us" },
          },
          {
            id: "catalog",
            indexLabel: "02",
            image: IMAGES.aiSearch,
            sectionTitle: "Set Up Your Catalog",
            pointers: [
              { title: "Bulk import products", subtext: "Map and import product records from files or connected product systems, then validate required fields and variants." },
              { title: "AI-powered enrichment", subtext: "Prepare descriptions, attributes and metadata, with review before publication." },
            ],
            cta: { label: "Learn About Catalog", href: "/catalog-management" },
          },
          {
            id: "payments",
            indexLabel: "03",
            image: IMAGES.checkout,
            sectionTitle: "Configure Payments & Shipping",
            pointers: [
              { title: "Validate Payment Setup", subtext: "Configure agreed payment providers and test their checkout, failure and refund responses." },
              { title: "Smart shipping rules", subtext: "Set zone-based rates, free shipping thresholds, and real-time carrier integrations." },
            ],
            cta: { label: "Payment Options", href: "/contact-us" },
          },
          {
            id: "launch",
            indexLabel: "04",
            image: IMAGES.analytics,
            sectionTitle: "Launch & Scale",
            pointers: [
              { title: "Go live with confidence", subtext: "Complete a launch checklist covering checkout, orders, fulfillment, monitoring and support ownership." },
              { title: "Plan for Peak Demand", subtext: "Validate capacity and operational readiness against expected traffic and order volumes before peak events." },
            ],
            cta: { label: "Get Started", href: "/contact-us" },
          },
        ]}
      />

      {/* ─── Additional Capabilities Bento ─── */}
      <Bento
        label="More Built-In"
        title="Connect the Capabilities Your Store Needs"
        subtext="Plan the storefront, catalog, inventory and order workflows together, including the integrations and configuration needed for your deployment."
        grid="assymetric-horizontal"
        cards={[
          { imageSize: "wide", image: IMAGES.omnichannel, subtitle: "Multi-Market & Multi-Currency", body: "Plan localized storefront content, pricing and payment requirements for each market you intend to serve." },
          { imageSize: "square", subtitle: "SEO & Marketing Tools", body: "Manage clear product descriptions and metadata, and validate crawlability and analytics as part of your storefront launch." },
          { imageSize: "small", subtitle: "Product Recommendations", body: "Use product recommendations to surface related items and relevant alternatives within the shopping journey." },
          { imageSize: "small", subtitle: "Enterprise Security", body: "Review access controls, payment responsibilities and deployment security requirements with your implementation team." },
          { imageSize: "square", subtitle: "Inventory Management", body: "Real-time stock tracking across all locations, automated reorder points, and multi-warehouse support with intelligent allocation." },
          { imageSize: "wide", image: IMAGES.analytics, subtitle: "Order Management System", body: "Intelligent order routing, split shipment handling, fulfillment orchestration, and real-time tracking across all channels." },
        ]}
      />

      {/* ─── Comparison Table ─── */}
      <Comparison
        label="Implementation checklist"
        title="Plan Your Ecommerce Implementation"
        subtext="Use this checklist to configure, test and review the workflow with your implementation team."
        columnCount={4}
        featureGroups={[
          {
            title: "Storefront & Design",
            features: ["Storefront layout", "Theme configuration", "Headless API integration", "Merchandising content", "Responsive shopping journey"],
          },
          {
            title: "Commerce Operations",
            features: ["Order management", "Fulfillment locations", "Payment configuration", "Tax requirements", "Inventory availability"],
          },
          {
            title: "Growth & Scale",
            features: ["Search and discovery", "Product metadata", "Promotion rules", "Market requirements", "Peak-event readiness"],
          },
          {
            title: "Enterprise & Security",
            features: ["Access controls", "Service requirements", "Support ownership", "Integration mapping", "Launch monitoring"],
          },
        ]}
        columns={[
          { name: "Configure", values: [true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true] },
          { name: "Validate", values: [true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true] },
          { name: "Review", values: [true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true] },
        ]}
        highlightColumn={0}
      />

      {/* ─── Customer Quote ─── */}
      <Quote
        quote="Start with a clear catalog, test the complete checkout journey, and agree how each order moves from payment to fulfillment."
        showPersonnel
        showDesignation
        personName="Illustrative workflow"
        designation="Planning example — not a customer testimonial"
      />

      {/* ─── Use Cases ─── */}
      <ProductCards
        label="Built For Every Business"
        title="Commerce Workflows for Your Business"
        subtext="Whether you're a D2C brand, enterprise retailer, or marketplace operator — Jio Commerce Platform adapts to your business model."
        grid="3-grid"
        cards={[
          {
            title: "Direct-to-Consumer Brands",
            body: "Connect a branded storefront with product discovery, checkout and customer engagement workflows.",
            pointers: [{ text: "Custom branded storefronts" }, { text: "Customer loyalty programs" }, { text: "Subscription commerce" }, { text: "Social commerce integration" }],
            cta: { label: "Learn More", href: "/contact-us" },
          },
          {
            title: "Enterprise Retailers",
            body: "Coordinate product information, stores and fulfillment locations within a shared commerce operation.",
            pointers: [{ text: "Multi-brand management" }, { text: "Complex pricing rules" }, { text: "ERP & PIM integration" }, { text: "Role-based access control" }],
            cta: { label: "Enterprise Solutions", href: "/contact-us" },
          },
          {
            title: "Marketplace Operators",
            body: "Plan seller onboarding, product information and order responsibilities for a marketplace business model.",
            pointers: [{ text: "Multi-vendor onboarding" }, { text: "Automated commission splits" }, { text: "Vendor analytics dashboard" }, { text: "Dispute resolution tools" }],
            cta: { label: "Marketplace Platform", href: "/contact-us" },
          },
        ]}
      />

      {/* ─── Case Studies ─── */}
      <CaseStudyAndSuccessStories
        label="Illustrative Retail Workflows"
        title="Plan Around Your Retail Category"
        cardType="case-study"
        cards={[
          {
            company: "Grocery retail example",
            editorial: true,
            industry: "Grocery & FMCG",
            quote: "Coordinate catalog availability, checkout and fulfillment for a grocery shopping journey.",
            metrics: [
              { value: "Catalog", label: "Product availability" },
              { value: "Checkout", label: "Checkout flow" },
              { value: "Orders", label: "Fulfillment handoff" },
            ],
          },
          {
            company: "Beauty retail example",
            editorial: true,
            industry: "Beauty & Wellness",
            quote: "Connect product discovery, recommendations and checkout for a beauty storefront.",
            metrics: [
              { value: "Discovery", label: "Product discovery" },
              { value: "Offers", label: "Promotion rules" },
              { value: "Checkout", label: "Payment flow" },
            ],
          },
          {
            company: "Fashion retail example",
            editorial: true,
            industry: "Fashion & Apparel",
            quote: "Organize fashion products, variants and category discovery across a shared catalog.",
            metrics: [
              { value: "Products", label: "Product records" },
              { value: "Variants", label: "Variant structure" },
              { value: "Search", label: "Catalog discovery" },
            ],
          },
        ]}
      />

      {/* ─── FAQ ─── */}
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "How quickly can I launch my online store with Jio Commerce Platform?", answer: "Launch timing depends on catalog readiness, design, payment onboarding and fulfillment integrations. Agree milestones after those dependencies are reviewed; test the complete shopping journey before launch." },
          { question: "Can I migrate from my existing eCommerce platform?", answer: "Plan migration around product data, customers, orders, integrations and URL redirects. Validate what can be transferred from your current platform and rehearse the cutover before committing to a date." },
          { question: "What payment gateways and methods are supported?", answer: "Payment options depend on the providers and markets enabled for your implementation. Review required methods and test authorization, failure, refund and reconciliation flows with the team." },
          { question: "Is there a limit on the number of products or traffic?", answer: "Capacity should be scoped against catalog size, traffic and order volume. Review usage limits and peak-load requirements during solution design rather than assuming unlimited resources." },
          { question: "Do you offer headless commerce capabilities?", answer: "Yes. JCP supports headless commerce through APIs so a custom storefront can use shared product, cart, checkout and order services. Confirm the API coverage needed for your frontend." },
          { question: "What kind of support is available?", answer: "Agree onboarding, operational support, escalation paths and service commitments as part of your implementation scope and commercial terms." },
          { question: "How does Jio Commerce Platform handle peak traffic and flash sales?", answer: "Plan expected demand, run load tests and review the readiness of payments, inventory and fulfillment systems. Peak-event preparation includes monitoring and operational escalation ownership." },
          { question: "Is the platform suitable for international selling?", answer: "International launches require a market-specific review of catalog, currency, payment, tax, delivery and language requirements. Confirm the supported configuration for each target market." },
        ]}
      />

      {/* ─── Final CTA Banner ─── */}
      <Banner
        type="purple"
        title="Ready to Build Your Online Store?"
        subtext="Discuss your catalog, checkout and fulfillment requirements in a guided JCP demo."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
      />
    </SiteLayout>
  );
}
