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
  hero: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-hero-recommendations-5uP5VFy26k4sTimzveCfxk.webp",
  chatbot: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-chatbot-support-Aup6qRtnKsSFC6MHutUk7g.webp",
  forecasting: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-demand-forecasting-R8vS39VpBKrLd9ZnnU5hjK.webp",
  personalization: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-personalization-gXcRyxivVRswQuD25oAxso.webp",
  visualSearch: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-visual-search-V3F2UWDVhH6yRLNWFEakS3.webp",
  pricing: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-pricing-optimization-D9PuUketLEckrKy4ktGaNr.webp",
  inventory: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-inventory-intelligence-MdWKgTmf3uzRbKKjVKu8Tu.webp",
  fraud: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-fraud-detection-ELTGDgafQPX9knrMJNxZjM.webp",
  content: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-content-generation-TWcMN68HjbfeeuhJUw7nJ9.webp",
  segmentation: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-customer-segmentation-AoCC2jTFVSVeA4TXNQAeST.webp",
  dataCollection: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-data-collection-BaQmp8R5gvA5vDYCWAHrnJ.webp",
  automationDashboard: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-automation-dashboard-VAzWLoutmBvUrBKEZ82mru.webp",
  searchDiscovery: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-search-discovery-L5JnvN6QjUfjcGdiyAqSeo.webp",
  testimonialPortrait: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-testimonial-portrait-6QaU8ya8aaj6CbwzhnaUNc.webp",
};

export default function AIForCommerce() {
  return (
    <SiteLayout>
      {/* ─── 1. Hero — Enterprise-grade dark feel ─────────────────────────── */}
      <Hero
        label="AI FOR COMMERCE"
        title="India's Most Advanced"
        accentText="AI Commerce Platform"
        subtext="Transform every customer interaction with machine learning that understands intent, predicts demand, and personalizes at scale. JioCommerce AI processes over 50 million signals daily to drive revenue growth for India's leading brands."
        cta={{ label: "Start Free Trial", href: "/contact-us" }}
        secondaryCta={{ label: "Watch AI Demo", href: "#" }}
        trustBadges={["60% Faster Cataloging", "3x Conversion Lift", "25% Revenue Growth"]}
        imageUrl={IMAGES.hero}
        imagePosition="right"
      />

      {/* ─── 2. Metrics — AI Impact Numbers ───────────────────────────────── */}
      <Metrics
        type="full-bleed"
        title="AI Impact on Commerce"
        subheading="Measurable results from AI-powered commerce intelligence deployed across 2,000+ Indian brands."
        metrics={[
          { value: "60%", bodyCopy: "Faster Product Cataloging" },
          { value: "3x", bodyCopy: "Higher Conversion Rate" },
          { value: "25%", bodyCopy: "Average Revenue Uplift" },
          { value: "40%", bodyCopy: "Reduction in Support Costs" },
        ]}
      />

      {/* ─── 3. Solutions Cards — 3-column like Shopify Enterprise ─────────── */}
      <ProductCards
        grid="3-grid"
        type="stacked"
        showHeader={true}
        label="AI SOLUTIONS"
        title="One AI Platform for Every Commerce Need"
        subtext="From product discovery to post-purchase support, JioCommerce AI enhances every step of the customer journey with intelligent automation."
        cards={[
          {
            image: IMAGES.personalization,
            title: "AI Personalization Engine",
            body: "Deliver hyper-personalized product recommendations, banners, and offers to each shopper based on real-time behavioral signals and purchase history.",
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
            body: "Conversational AI that handles customer queries, processes orders, and provides product recommendations 24/7 across WhatsApp, web chat, and voice.",
            showImage: true,
            pointers: [
              { text: "Multi-language support (12+ Indian languages)" },
              { text: "Order tracking & returns automation" },
              { text: "Intelligent escalation to human agents" },
            ],
            cta: { label: "Explore AI Copilot", href: "/contact-us" },
          },
          {
            image: IMAGES.forecasting,
            title: "Demand Forecasting",
            body: "Predict future demand at SKU level using ML models trained on historical sales, seasonality, festivals, and external market signals unique to India.",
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
        subtext="JioCommerce Visual Search uses deep learning to match product images to your catalog with 95%+ accuracy. Shoppers simply snap a photo of any product they like — on the street, in a magazine, or on social media — and instantly find similar items in your store."
        image={IMAGES.visualSearch}
        pointers={[
          { title: "Camera-to-Cart in Seconds", subtext: "Customers photograph any product and get instant matches from your catalog with size, color, and price options." },
          { title: "Style Similarity Engine", subtext: "AI understands visual attributes like pattern, silhouette, and color palette to surface truly similar products." },
          { title: "Cross-Category Discovery", subtext: "Visual search works across fashion, home decor, electronics, and accessories — expanding basket size naturally." },
        ]}
        primaryCta={{ label: "Enable Visual Search", href: "/contact-us" }}
      />

      {/* ─── 5. Dark Statement — Scale ────────────────────────────────────── */}
      <FullWidthText
        onDarkBg={true}
        showLabel={true}
        label="ENTERPRISE AI"
        title="Built for India's Scale"
        subtext="Processing 50 million+ signals daily across 2,000+ brands, JioCommerce AI is trained on India-specific commerce patterns — festival demand, regional preferences, COD behavior, and vernacular search queries that global AI platforms simply cannot understand."
        showButtons={true}
        primaryCta={{ label: "Talk to AI Team", href: "/contact-us" }}
      />

      {/* ─── 6. FiftyFifty — Dynamic Pricing ──────────────────────────────── */}
      <FiftyFifty
        imagePosition="right"
        showHeader={true}
        label="DYNAMIC PRICING"
        title="Optimize Every Price Point with AI"
        subtext="JioCommerce's AI pricing engine analyzes competitor data, demand elasticity, inventory levels, and customer willingness-to-pay in real-time to recommend optimal prices that maximize both revenue and margin."
        image={IMAGES.pricing}
        pointers={[
          { title: "Competitor Price Monitoring", subtext: "Track competitor pricing across 50+ marketplaces in real-time and automatically adjust your positioning." },
          { title: "Demand-Based Optimization", subtext: "Prices adjust dynamically based on demand signals, time of day, and inventory levels to capture maximum value." },
          { title: "Margin Protection Rules", subtext: "Set floor prices, maximum discounts, and brand guidelines that AI respects while optimizing within boundaries." },
        ]}
        primaryCta={{ label: "Explore Pricing AI", href: "/contact-us" }}
      />

      {/* ─── 7. Bento — AI Capabilities Grid ──────────────────────────────── */}
      <Bento
        grid="assymetric-horizontal"
        showHeader={true}
        label="AI CAPABILITIES"
        title="Comprehensive AI Commerce Suite"
        subtext="Every AI capability you need to automate operations and delight customers."
        cards={[
          {
            imageSize: "wide",
            image: IMAGES.content,
            subtitle: "AI Content Generation",
            body: "Auto-generate product titles, descriptions, and SEO metadata from images using multimodal AI — publish catalog 60% faster.",
          },
          {
            imageSize: "square",
            image: IMAGES.fraud,
            subtitle: "Fraud Detection & Prevention",
            body: "Real-time transaction scoring identifies fraudulent orders before fulfillment, reducing chargebacks by 85%.",
          },
          {
            imageSize: "square",
            image: IMAGES.inventory,
            subtitle: "Inventory Intelligence",
            body: "AI predicts stockouts 14 days in advance and auto-generates purchase orders based on demand forecasts.",
          },
        ]}
      />

      {/* ─── 8. IconBanners — Platform Advantages ─────────────────────────── */}
      <IconBanners
        property="with-pointers"
        showHeader={true}
        label="PLATFORM ADVANTAGES"
        title="The AI Platform Built for Indian Commerce"
        subtext="Purpose-built for India's unique commerce challenges — from vernacular search to festival demand spikes."
        cards={[
          {
            heading: "12+ Indian Languages",
            body: "AI understands and generates content in Hindi, Tamil, Telugu, Bengali, Marathi, and more — reaching 95% of Indian shoppers in their language.",
          },
          {
            heading: "Festival Intelligence",
            body: "Pre-trained on 5 years of Diwali, Navratri, and sale event data to predict demand spikes with 89% accuracy.",
          },
          {
            heading: "COD Risk Scoring",
            body: "Proprietary ML model scores COD orders for delivery probability, reducing RTO rates by up to 35%.",
          },
          {
            heading: "Pincode-Level Insights",
            body: "Granular demand and delivery predictions at pincode level for 19,000+ serviceable locations across India.",
          },
          {
            heading: "Real-Time Processing",
            body: "Sub-100ms inference latency ensures AI recommendations appear instantly during the shopping experience.",
          },
          {
            heading: "Privacy-First Architecture",
            body: "All AI models run on Indian data centers with full DPDP Act compliance and zero cross-border data transfer.",
          },
        ]}
      />

      {/* ─── 9. IndexFiftyFifty — How AI Works ────────────────────────────── */}
      <IndexFiftyFifty
        showHeader={true}
        label="HOW IT WORKS"
        title="From Data to Decisions in Three Steps"
        subtext="JioCommerce AI transforms raw commerce data into actionable intelligence that drives revenue."
        sections={[
          {
            id: "collect",
            indexLabel: "01",
            image: IMAGES.dataCollection,
            sectionTitle: "Collect & Understand",
            pointers: [
              { title: "Behavioral Signals", subtext: "AI captures every click, search, scroll, and purchase across all touchpoints to build rich customer profiles." },
              { title: "Catalog Intelligence", subtext: "Computer vision and NLP extract attributes, categories, and relationships from your product catalog automatically." },
            ],
          },
          {
            id: "predict",
            indexLabel: "02",
            image: IMAGES.automationDashboard,
            sectionTitle: "Predict & Optimize",
            pointers: [
              { title: "Demand Forecasting", subtext: "ML models predict demand at SKU × location × day level, accounting for festivals, weather, and market trends." },
              { title: "Price Optimization", subtext: "Dynamic pricing algorithms find the revenue-maximizing price point for every product in real-time." },
            ],
          },
          {
            id: "act",
            indexLabel: "03",
            image: IMAGES.searchDiscovery,
            sectionTitle: "Act & Personalize",
            pointers: [
              { title: "Real-Time Personalization", subtext: "Every customer sees a unique storefront with AI-curated products, banners, and offers tailored to their intent." },
              { title: "Automated Operations", subtext: "AI handles cataloging, customer support, fraud detection, and inventory management without human intervention." },
            ],
          },
        ]}
        activeSectionId="collect"
      />

      {/* ─── 10. Accordion — AI Use Cases ─────────────────────────────────── */}
      <Accordion
        showHeader={true}
        label="USE CASES"
        title="AI for Every Commerce Challenge"
        subtext="See how India's leading brands use JioCommerce AI to solve their biggest commerce challenges."
        image={{ src: IMAGES.segmentation, alt: "AI customer segmentation dashboard" }}
        imagePosition="left"
        items={[
          {
            title: "Automated Product Cataloging",
            body: "Upload product images and AI generates titles, descriptions, attributes, categories, and SEO metadata in seconds. Brands using AI cataloging publish 60% faster and see 40% higher search visibility.",
            defaultExpanded: true,
          },
          {
            title: "Intelligent Search & Discovery",
            body: "AI-powered search understands natural language queries, handles misspellings, and surfaces relevant products even when exact keywords don't match. Supports visual search and voice search in 12+ Indian languages.",
          },
          {
            title: "Customer Segmentation & Targeting",
            body: "ML models automatically segment customers based on purchase behavior, browsing patterns, and lifecycle stage. Create micro-segments for targeted campaigns that convert 3x better than broadcast messaging.",
          },
          {
            title: "Automated Email & Push Personalization",
            body: "AI determines the optimal send time, subject line, product recommendations, and offer amount for each individual customer — driving 45% higher email revenue per recipient.",
          },
          {
            title: "Returns Prediction & Prevention",
            body: "Predictive models identify orders likely to be returned before shipping and suggest interventions — better size recommendations, product alternatives, or confirmation calls for high-risk COD orders.",
          },
        ]}
      />

      {/* ─── 11. Comparison — JioCommerce AI vs Others ─────────────────────── */}
      <Comparison
        columnCount={3}
        showLabel={true}
        showSubtext={true}
        label="COMPARISON"
        title="Why JioCommerce AI Outperforms"
        subtext="See how JioCommerce AI compares to generic AI tools and legacy commerce platforms."
        featureGroups={[
          {
            title: "AI Capabilities",
            features: [
              "India-specific language models (12+ languages)",
              "Visual search with 95%+ accuracy",
              "Festival & seasonal demand prediction",
              "COD risk scoring & RTO reduction",
              "Real-time dynamic pricing",
            ],
          },
          {
            title: "Platform & Scale",
            features: [
              "Sub-100ms inference latency",
              "50M+ daily signal processing",
              "Pincode-level demand forecasting",
              "DPDP Act compliant architecture",
              "No-code AI configuration dashboard",
            ],
          },
        ]}
        columns={[
          { name: "JioCommerce AI", values: [true, true, true, true, true, true, true, true, true, true] },
          { name: "Generic AI Tools", values: [false, true, false, false, true, true, false, false, false, false] },
          { name: "Legacy Platforms", values: [false, false, false, false, false, false, false, false, false, false] },
        ]}
        highlightColumn={0}
      />

      {/* ─── 12. Quote — Testimonial ──────────────────────────────────────── */}
      <Quote
        showPersonnel={true}
        showDesignation={true}
        showImage={true}
        quote="JioCommerce AI transformed our business. The demand forecasting alone reduced our stockouts by 70%, and the personalization engine increased our average order value by 35%. It's like having a team of data scientists working 24/7."
        personName="Enterprise Client"
        designation="Head of E-Commerce, Leading Fashion Brand"
        avatarSrc={IMAGES.testimonialPortrait}
      />

      {/* ─── 13. FAQ — SEO/AEO Optimized ──────────────────────────────────── */}
      <FAQ
        title="Frequently Asked Questions About AI for Commerce"
        subtext="Everything you need to know about implementing AI in your e-commerce operations."
        items={[
          {
            question: "What is AI for commerce and how does JioCommerce implement it?",
            answer: "AI for commerce refers to the application of machine learning, natural language processing, and computer vision to automate and optimize e-commerce operations. JioCommerce implements AI across the entire commerce stack — from product cataloging and search to personalization, pricing, demand forecasting, and customer support. Our models are specifically trained on Indian commerce data, understanding regional preferences, festival patterns, and vernacular queries.",
            defaultOpen: true,
          },
          {
            question: "How quickly can I see results after enabling JioCommerce AI?",
            answer: "Most brands see measurable improvements within 2-4 weeks. AI personalization typically shows a 15-25% conversion lift in the first month. Demand forecasting accuracy improves over 6-8 weeks as models learn your specific patterns. AI cataloging delivers immediate 60% time savings from day one.",
          },
          {
            question: "Does JioCommerce AI work with my existing product catalog?",
            answer: "Yes. JioCommerce AI integrates with your existing catalog regardless of format or completeness. Our AI automatically enriches product data — generating missing descriptions, extracting attributes from images, and categorizing products. No manual data preparation is required.",
          },
          {
            question: "How does AI personalization differ from rule-based recommendations?",
            answer: "Rule-based systems show the same recommendations to similar segments. JioCommerce AI creates truly individual experiences — each customer sees unique product rankings, banners, and offers based on their real-time behavior, purchase history, and predicted intent. This results in 3x higher conversion compared to rule-based approaches.",
          },
          {
            question: "Is my customer data safe with JioCommerce AI?",
            answer: "Absolutely. All AI processing happens on Indian data centers with full DPDP Act compliance. We never transfer customer data cross-border. Our privacy-first architecture ensures data isolation between brands, and all models can be trained on anonymized data without compromising performance.",
          },
          {
            question: "Can AI handle Indian language queries and content?",
            answer: "Yes. JioCommerce AI supports 12+ Indian languages including Hindi, Tamil, Telugu, Bengali, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Odia, Assamese, and Urdu. This includes search understanding, content generation, chatbot conversations, and product descriptions in regional languages.",
          },
          {
            question: "What is the pricing model for JioCommerce AI?",
            answer: "JioCommerce AI is included in our Growth and Enterprise plans at no additional per-API cost. You get unlimited AI recommendations, cataloging, and personalization. Advanced features like custom model training and dedicated inference are available in Enterprise plans. Contact our team for detailed pricing.",
          },
          {
            question: "How does AI demand forecasting account for Indian festivals?",
            answer: "Our models are pre-trained on 5+ years of Indian festival commerce data — Diwali, Navratri, Eid, Pongal, Onam, and regional festivals. The AI automatically adjusts forecasts based on festival calendars, historical spike patterns, and even factors like cricket matches and election seasons that influence Indian shopping behavior.",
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
        body="Join 2,000+ Indian brands using JioCommerce AI to drive revenue growth, reduce costs, and deliver personalized experiences at scale."
        heading="Start Your AI Journey Today"
        primaryCta={{ label: "Start Free Trial", href: "/contact-us" }}
        secondaryCta={{ label: "Schedule AI Demo", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
