import SiteLayout from "@/components/SiteLayout";
import {
  Hero,
  Metrics,
  ProductCards,
  FiftyFifty,
  Bento,
  FullWidthText,
  IconBanners,
  Accordion,
  IndexFiftyFifty,
  Comparison,
  Quote,
  FAQ,
  Banner,
} from "@/sections";

/* ─── Unique images — each used exactly once ──────────────────────────────── */
const IMAGES = {
  hero: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-hero-recommendations-5uP5VFy26k4sTimzveCfxk.webp",
  chatbot: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-chatbot-support-Aup6qRtnKsSFC6MHutUk7g.webp",
  forecasting: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-demand-forecasting-R8vS39VpBKrLd9ZnnU5hjK.webp",
  personalization: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-personalization-gXcRyxivVRswQuD25oAxso.webp",
  visualSearch: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-visual-search-V3F2UWDVhH6yRLNWFEakS3.webp",
  pricing: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-pricing-optimization-D9PuUketLEckrKy4ktGaNr.webp",
  inventory: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-inventory-intelligence-MdWKgTmf3uzRbKKjVKu8Tu.webp",
  fraud: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-fraud-detection-ELTGDgafQPX9knrMJNxZjM.webp",
  content: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-content-generation-TWcMN68HjbfeeuhJUw7nJ9.webp",
  segmentation: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-customer-segmentation-AoCC2jTFVSVeA4TXNQAeST.webp",
  dataCollection: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-data-collection-BaQmp8R5gvA5vDYCWAHrnJ.webp",
  automationDashboard: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-automation-dashboard-VAzWLoutmBvUrBKEZ82mru.webp",
  searchDiscovery: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-search-discovery-L5JnvN6QjUfjcGdiyAqSeo.webp",
  testimonialPortrait: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-testimonial-portrait-6QaU8ya8aaj6CbwzhnaUNc.webp",
};

export default function AIForCommerce() {
  return (
    <SiteLayout>
      {/* ─── 1. Hero — Enterprise-grade dark feel ─────────────────────────── */}
      <Hero
        label="AI FOR COMMERCE"
        title="Put Product Intelligence into Your"
        accentText="AI Commerce Platform"
        subtext="JCP connects AI-assisted catalog enrichment, search and recommendations with commerce workflows. Help shoppers discover relevant products while giving teams a clear process for reviewing data, outputs and performance."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Watch AI Demo", href: "#" }}
        trustBadges={["AI Search", "Product Recommendations", "Catalog Enrichment"]}
        imageUrl={IMAGES.hero}
        imagePosition="right"
      />

      {/* ─── 2. Metrics — AI Impact Numbers ───────────────────────────────── */}
      <Metrics
        type="full-bleed"
        title="AI Across the Commerce Workflow"
        subheading="Apply AI to defined commerce tasks, with product data, evaluation criteria and operational review in place."
        metrics={[
          { value: "Enrich", bodyCopy: "Prepare product information" },
          { value: "Discover", bodyCopy: "Connect queries with products" },
          { value: "Recommend", bodyCopy: "Surface relevant alternatives" },
          { value: "Review", bodyCopy: "Evaluate outputs and outcomes" },
        ]}
      />

      {/* ─── 3. Solutions Cards — 3-column like Shopify Enterprise ─────────── */}
      <ProductCards
        grid="3-grid"
        type="stacked"
        showHeader={true}
        label="AI SOLUTIONS"
        title="Connect AI to Defined Commerce Tasks"
        subtext="Use product and customer context to support discovery and operational decisions. Scope each capability around the data and review process it needs."
        cards={[
          {
            image: IMAGES.personalization,
            title: "AI Personalization Engine",
            body: "Use product and customer context to inform recommendations, merchandising placements and relevant offers.",
            showImage: true,
            pointers: [
              { text: "Real-time behavioral targeting" },
              { text: "Cross-sell & upsell optimization" },
              { text: "Dynamic homepage personalization" },
            ],
            cta: { label: "Explore Personalization", href: "/contact-us" },
          },
          {
            image: IMAGES.chatbot,
            title: "AI Commerce Copilot",
            body: "Use conversational assistance to help customers find products and understand order information, with a defined handoff when human support is needed.",
            showImage: true,
            pointers: [
              { text: "Language requirements validated for your use case" },
              { text: "Order tracking & returns automation" },
              { text: "Intelligent escalation to human agents" },
            ],
            cta: { label: "Explore AI Copilot", href: "/contact-us" },
          },
          {
            image: IMAGES.forecasting,
            title: "Demand Forecasting",
            body: "Use historical sales and relevant seasonal patterns as inputs to demand planning. Review estimates against actual demand and inventory decisions.",
            showImage: true,
            pointers: [
              { text: "Festival & seasonal demand prediction" },
              { text: "Regional demand variation modeling" },
              { text: "Automated reorder point optimization" },
            ],
            cta: { label: "Explore Forecasting", href: "/contact-us" },
          },
        ]}
      />

      {/* ─── 4. FiftyFifty — Visual Search ────────────────────────────────── */}
      <FiftyFifty
        imagePosition="left"
        showHeader={true}
        label="VISUAL SEARCH"
        title="Let Customers Shop with Their Camera"
        subtext="Use product imagery to support visual discovery within your catalog. Validate matching quality against representative products and provide useful alternatives when a close match is unavailable."
        image={IMAGES.visualSearch}
        pointers={[
          { title: "Image-Led Product Discovery", subtext: "Let shoppers use an image to explore relevant catalog items and available product options." },
          { title: "Style Similarity Engine", subtext: "Use visual attributes such as pattern, shape and color to suggest related catalog products for evaluation." },
          { title: "Cross-Category Discovery", subtext: "Test image-led discovery against the categories and product imagery in your catalog." },
        ]}
        primaryCta={{ label: "Enable Visual Search", href: "/contact-us" }}
      />

      {/* ─── 5. Dark Statement — Scale ────────────────────────────────────── */}
      <FullWidthText
        onDarkBg={true}
        showLabel={true}
        label="ENTERPRISE AI"
        title="Built Around Your Commerce Context"
        subtext="Plan AI around your product data, customer context and operating needs. Evaluate the languages, categories and seasonal patterns relevant to the commerce experience you want to build."
        showButtons={true}
        primaryCta={{ label: "Talk to AI Team", href: "/contact-us" }}
      />

      {/* ─── 6. FiftyFifty — Dynamic Pricing ──────────────────────────────── */}
      <FiftyFifty
        imagePosition="right"
        showHeader={true}
        label="DYNAMIC PRICING"
        title="Review Pricing with Product and Demand Context"
        subtext="Review pricing decisions alongside product demand, stock and business rules. Define approval controls and evaluate recommendations before changing customer-facing prices."
        image={IMAGES.pricing}
        pointers={[
          { title: "Competitor Price Monitoring", subtext: "Use approved market and product data to inform pricing reviews where those sources are available." },
          { title: "Demand-Based Optimization", subtext: "Review demand and inventory signals alongside pricing rules, with approval ownership for any changes." },
          { title: "Margin Protection Rules", subtext: "Define floor prices, discount limits and approval rules before applying pricing suggestions." },
        ]}
        primaryCta={{ label: "Explore Pricing AI", href: "/contact-us" }}
      />

      {/* ─── 7. Bento — AI Capabilities Grid ──────────────────────────────── */}
      <Bento
        grid="assymetric-horizontal"
        showHeader={true}
        label="AI CAPABILITIES"
        title="Comprehensive AI Commerce Suite"
        subtext="Explore product and operational use cases with data preparation, testing and human review."
        cards={[
          {
            imageSize: "wide",
            image: IMAGES.content,
            subtitle: "AI Content Generation",
            body: "Draft product titles, descriptions and metadata from catalog inputs, then verify the output before publication.",
          },
          {
            imageSize: "square",
            image: IMAGES.fraud,
            subtitle: "Fraud Detection & Prevention",
            body: "Review order risk signals and route exceptions for investigation before fulfillment.",
          },
          {
            imageSize: "square",
            image: IMAGES.inventory,
            subtitle: "Inventory Intelligence",
            body: "Use demand and inventory signals to inform replenishment decisions, with purchasing approvals defined by the business.",
          },
        ]}
      />

      {/* ─── 8. IconBanners — Platform Advantages ─────────────────────────── */}
      <IconBanners
        property="with-pointers"
        showHeader={true}
        label="PLATFORM ADVANTAGES"
        title="The AI Platform Built for Indian Commerce"
        subtext="Evaluate language, location and seasonal context for the customers and operating conditions your business serves."
        cards={[
          {
            heading: "Language Evaluation",
            body: "Validate search, generated content and conversational responses in the languages your customers use.",
          },
          {
            heading: "Festival Intelligence",
            body: "Include relevant seasonal and event context when evaluating demand-planning inputs and outputs.",
          },
          {
            heading: "COD Risk Scoring",
            body: "Review cash-on-delivery order signals and agree which exceptions require confirmation or operational review.",
          },
          {
            heading: "Pincode-Level Insights",
            body: "Use location and serviceability context when reviewing demand and delivery workflows.",
          },
          {
            heading: "Real-Time Processing",
            body: "Evaluate response times and relevance together under the traffic and device conditions expected for your storefront.",
          },
          {
            heading: "Privacy-First Architecture",
            body: "Review data access, retention, hosting and model-processing arrangements for your deployment before providing customer information.",
          },
        ]}
      />

      {/* ─── 9. IndexFiftyFifty — How AI Works ────────────────────────────── */}
      <IndexFiftyFifty
        showHeader={true}
        label="HOW IT WORKS"
        title="From Data to Decisions in Three Steps"
        subtext="Connect product and operational data to evaluated outputs, then decide where those outputs should inform commerce workflows."
        sections={[
          {
            id: "collect",
            indexLabel: "01",
            image: IMAGES.dataCollection,
            sectionTitle: "Collect & Understand",
            pointers: [
              { title: "Behavioral Signals", subtext: "Use the consented product and customer events required for the selected use case, with data collection and access controls defined." },
              { title: "Catalog Intelligence", subtext: "Computer vision and NLP extract attributes, categories, and relationships from your product catalog automatically." },
            ],
          },
          {
            id: "predict",
            indexLabel: "02",
            image: IMAGES.automationDashboard,
            sectionTitle: "Predict & Optimize",
            pointers: [
              { title: "Demand Forecasting", subtext: "Review demand estimates at the product, location and time period appropriate to your planning process." },
              { title: "Price Optimization", subtext: "Evaluate pricing suggestions against business rules and agreed performance measures before approval." },
            ],
          },
          {
            id: "act",
            indexLabel: "03",
            image: IMAGES.searchDiscovery,
            sectionTitle: "Act & Personalize",
            pointers: [
              { title: "Real-Time Personalization", subtext: "Use relevant product and customer context to inform recommendations and merchandising placements." },
              { title: "Automated Operations", subtext: "Connect selected AI outputs to commerce workflows, with approval gates, monitoring and escalation for uncertain results." },
            ],
          },
        ]}
        activeSectionId="collect"
      />

      {/* ─── 10. Accordion — AI Use Cases ─────────────────────────────────── */}
      <Accordion
        showHeader={true}
        label="USE CASES"
        title="AI for Defined Commerce Use Cases"
        subtext="Explore how product data and operational context can support specific commerce workflows."
        image={{ src: IMAGES.segmentation, alt: "AI customer segmentation dashboard" }}
        imagePosition="left"
        items={[
          {
            title: "Automated Product Cataloging",
            body: "Use product inputs to draft descriptions and suggest attributes or categories, then review the output against source information.",
            defaultExpanded: true,
          },
          {
            title: "Intelligent Search & Discovery",
            body: "Use search to connect shopper intent with relevant catalog products. Evaluate query handling, spelling variation and discovery quality against your own catalog.",
          },
          {
            title: "Customer Segmentation & Targeting",
            body: "Review purchase and browsing patterns to define useful customer segments, with consent and campaign eligibility considered.",
          },
          {
            title: "Automated Email & Push Personalization",
            body: "Use customer and product context to plan relevant messages. Test timing, content and offers against defined engagement and order measures.",
          },
          {
            title: "Returns Prediction & Prevention",
            body: "Review return reasons and product information to identify improvements to size guidance, descriptions and order-confirmation workflows.",
          },
        ]}
      />

      {/* ─── 11. Comparison — JioCommerce AI vs Others ─────────────────────── */}
      <Comparison
        columnCount={3}
        showLabel={true}
        showSubtext={true}
        label="Implementation checklist"
        title="Prepare Your AI Commerce Rollout"
        subtext="Use this checklist to configure, test and review the workflow with your implementation team."
        featureGroups={[
          {
            title: "AI Capabilities",
            features: ["Language and query evaluation", "Visual discovery testing", "Seasonal planning context", "Order risk review", "Pricing approval rules"],
          },
          {
            title: "Platform & Scale",
            features: ["Response-time evaluation", "Product and event data scope", "Location context", "Data processing review", "Operational monitoring"],
          },
        ]}
        columns={[
          { name: "Configure", values: [true, true, true, true, true, true, true, true, true, true] },
          { name: "Validate", values: [true, true, true, true, true, true, true, true, true, true] },
          { name: "Review", values: [true, true, true, true, true, true, true, true, true, true] },
        ]}
        highlightColumn={0}
      />

      {/* ─── 12. Quote — Testimonial ──────────────────────────────────────── */}
      <Quote
        showPersonnel={true}
        showDesignation={true}
        showImage={true}
        quote="Choose one commerce task, define what a useful output looks like, and evaluate it on representative product data before expanding automation."
        personName="Illustrative workflow"
        designation="Planning example — not a customer testimonial"
        avatarSrc={IMAGES.testimonialPortrait}
      />

      {/* ─── 13. FAQ — SEO/AEO Optimized ──────────────────────────────────── */}
      <FAQ
        title="Frequently Asked Questions About AI for Commerce"
        subtext="Everything you need to know about implementing AI in your e-commerce operations."
        items={[
          {
            question: "What is AI for commerce and how does JioCommerce implement it?",
            answer: "AI for commerce applies techniques such as language understanding and image analysis to product and operational workflows. JCP connects catalog enrichment, search and recommendations with the commerce journey; scope other use cases around the data and controls they require.",
            defaultOpen: true,
          },
          {
            question: "How quickly can I see results after enabling JioCommerce AI?",
            answer: "Outcomes depend on the use case, data quality and baseline experience. Define evaluation measures before a pilot and compare results over a representative period; improvement or launch timing is not guaranteed.",
          },
          {
            question: "Does JioCommerce AI work with my existing product catalog?",
            answer: "Start by reviewing product identifiers, attributes, categories and media. Validate suggested enrichment on a representative sample and resolve missing or conflicting data before publication.",
          },
          {
            question: "How does AI personalization differ from rule-based recommendations?",
            answer: "Rule-based recommendations use explicitly configured conditions. AI approaches can use product and interaction signals to rank relevant items. Evaluate either approach against your merchandising goals and customer needs.",
          },
          {
            question: "Is my customer data safe with JioCommerce AI?",
            answer: "Review hosting, retention, access controls and model-processing terms for your deployment. Agree permitted data inputs and approval responsibilities before using personal or sensitive information.",
          },
          {
            question: "Can AI handle Indian language queries and content?",
            answer: "Validate the languages needed for your search, content and conversation workflows. Coverage and quality should be assessed with representative queries and product categories before launch.",
          },
          {
            question: "What is the pricing model for JioCommerce AI?",
            answer: "Pricing and usage terms depend on the capabilities and deployment in scope. Ask the team to confirm limits, included services and any additional processing or implementation charges.",
          },
          {
            question: "How does AI demand forecasting account for Indian festivals?",
            answer: "Use relevant historical demand, calendar events and regional context when evaluating forecasts. Review the data available and compare predictions with actual outcomes before relying on them for purchasing decisions.",
          },
        ]}
      />

      {/* ─── 14. CTA Banner ───────────────────────────────────────────────── */}
      <Banner
        imagePosition="none"
        textAlign="center"
        bgColor="#1a1a2e"
        showPrimaryCta={true}
        showSecondaryCta={true}
        title="Ready to Transform Your Commerce with AI?"
        body="Explore the product data, workflows and evaluation plan needed for your AI commerce use case."
        heading="Start Your AI Journey Today"
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Schedule AI Demo", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
