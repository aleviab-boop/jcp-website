import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner, FiftyFifty, IndexFiftyFifty, Bento, ProductCards, Comparison, Quote, CaseStudyAndSuccessStories, FullWidthMedia } from "@/sections";
import { Globe, Smartphone, CreditCard, BarChart3, Search, Layers, Shield, Package, Palette } from "lucide-react";

const IMAGES = {
  hero: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ecommerce-hero-new-M6Y7AZW2X8vzVnhqRw9NhG.webp",
  storefront: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ecommerce-storefront-builder-XPbnzrU2puevZjPCM228Wx.webp",
  aiSearch: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ecommerce-ai-search-HQkaCNEh9So85W6ZatLD7M.webp",
  checkout: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ecommerce-checkout-5jkGehheYx2b9jNRwcRhiA.webp",
  analytics: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ecommerce-analytics-fKbco4VBTHkUQgvb7a4LAw.webp",
  headless: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ecommerce-headless-ZTfdqfVDFTdK9epYjsPAJm.webp",
  omnichannel: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ecommerce-omnichannel-UF6XxgUVArxLU2ifQ5mJGB.webp",
};

export default function EcommerceSolutions() {
  return (
    <SiteLayout>
      {/* ─── Hero ─── */}
      <Hero
        label="India's Leading eCommerce Platform"
        title="Build, Launch & Scale"
        accentText="Your Online Store"
        subtext="One of the best unified commerce platforms powering India's largest retail brands. From storefront design to checkout optimization, Jio Commerce Platform delivers everything you need to sell online — faster, smarter, and at scale."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Explore Pricing", href: "/pricing" }}
        trustBadges={["100+ Enterprise Brands", "50M+ Monthly Transactions", "99.9% Uptime Guarantee"]}
        imageUrl={IMAGES.hero}
        imagePosition="right"
      />

      {/* ─── Built-in Differentiators Strip ─── */}
      <Metrics
        type="full-bleed"
        title="Built Into Every Store"
        metrics={[
          { value: "99.9%", bodyCopy: "Platform Uptime SLA", showProfit: true },
          { value: "15%", bodyCopy: "Higher Conversion Rate", showProfit: true },
          { value: "<200ms", bodyCopy: "Average Page Load", showProfit: true },
          { value: "50M+", bodyCopy: "Monthly Transactions Processed", showProfit: true },
        ]}
      />

      {/* ─── Core Capabilities ─── */}
      <RichIconSection
        label="Platform Capabilities"
        title="A comprehensive, enterprise-grade eCommerce toolkit"
        subtext="Everything you need to build, manage, and scale your online commerce operations — from catalog to checkout, marketing to analytics."
        cards={[
          { icon: <Palette className="w-5 h-5" />, subtitle: "Storefront Builder", body: "Launch stunning, high-converting storefronts with pre-built themes, drag-and-drop customization, and full headless API support for custom builds." },
          { icon: <Search className="w-5 h-5" />, subtitle: "AI-Powered Search & Discovery", body: "Deliver fast, relevant search results with semantic understanding, typo tolerance, visual search, and personalized ranking for every shopper." },
          { icon: <CreditCard className="w-5 h-5" />, subtitle: "Unified Payments & Checkout", body: "Accept 50+ payment methods including UPI, cards, wallets, BNPL, and international gateways — all from a single, optimized checkout flow." },
          { icon: <Package className="w-5 h-5" />, subtitle: "Order Management System", body: "Intelligent order routing, split shipment handling, fulfillment orchestration, and real-time tracking across all channels and fulfillment nodes." },
          { icon: <Layers className="w-5 h-5" />, subtitle: "Headless Commerce APIs", body: "Decouple frontend from backend with battle-tested REST and GraphQL APIs. Build any experience on any device with maximum flexibility." },
          { icon: <BarChart3 className="w-5 h-5" />, subtitle: "Commerce Analytics & Insights", body: "Real-time dashboards for sales performance, customer behavior, funnel analysis, inventory health, and marketing attribution across all channels." },
          { icon: <Globe className="w-5 h-5" />, subtitle: "Multi-Market & Multi-Currency", body: "Sell globally with localized storefronts, multi-currency pricing, regional tax compliance, and language-specific content for every market." },
          { icon: <Shield className="w-5 h-5" />, subtitle: "Enterprise Security & Compliance", body: "PCI DSS Level 1 certified, SOC 2 compliant, with end-to-end encryption, DDoS protection, and automated fraud detection built in." },
          { icon: <Smartphone className="w-5 h-5" />, subtitle: "Mobile-First Commerce", body: "Responsive storefronts, progressive web apps, and native mobile SDKs that deliver app-like shopping experiences on every device." },
        ]}
      />

      {/* ─── Feature Deep Dive: Storefront Builder ─── */}
      <FiftyFifty
        imagePosition="right"
        label="Storefront Builder"
        title="Design your store exactly the way you envision it"
        subtext="Whether you choose from 200+ professionally designed themes or build completely custom with our headless APIs, Jio Commerce Platform gives you the creative freedom to bring your brand to life — no coding required."
        image={IMAGES.storefront}
        showPointer
        pointers={[
          { title: "200+ Premium Themes", subtext: "Start with a professionally designed template and customize every element to match your brand identity." },
          { title: "Drag-and-Drop Visual Editor", subtext: "Add sections, rearrange layouts, and preview changes in real-time without touching a single line of code." },
          { title: "AI-Powered Design Generation", subtext: "Describe your vision in plain language and let AI generate custom content blocks, banners, and page layouts instantly." },
          { title: "Mobile-Optimized by Default", subtext: "Every theme is responsive and optimized for mobile-first shopping experiences across all devices." },
        ]}
        primaryCta={{ label: "Explore Themes", href: "/contact-us" }}
      />

      {/* ─── Feature Deep Dive: AI Search ─── */}
      <FiftyFifty
        imagePosition="left"
        label="AI-Powered Search"
        title="Help shoppers find exactly what they want — instantly"
        subtext="Our leading AI search engine understands natural language queries, visual similarity, and shopper intent. It learns from every interaction to deliver increasingly relevant results that drive conversions."
        image={IMAGES.aiSearch}
        showPointer
        pointers={[
          { title: "Semantic Understanding", subtext: "Goes beyond keyword matching — understands context, synonyms, and shopper intent to surface the most relevant products." },
          { title: "Visual Search", subtext: "Let customers upload a photo and find visually similar products in your catalog instantly using computer vision." },
          { title: "Personalized Ranking", subtext: "Results are dynamically reordered based on each shopper's browsing history, preferences, and purchase patterns." },
          { title: "Typo Tolerance & Autocomplete", subtext: "Smart suggestions and fuzzy matching ensure shoppers always find what they need, even with misspellings." },
        ]}
        primaryCta={{ label: "See AI Search in Action", href: "/contact-us" }}
      />

      {/* ─── Feature Deep Dive: Checkout ─── */}
      <FiftyFifty
        imagePosition="right"
        label="Checkout Optimization"
        title="The highest-converting checkout in Indian eCommerce"
        subtext="Our checkout flow is engineered to convert. With one-page checkout, express payment options, and intelligent address autofill, brands using Jio Commerce Platform see up to 15% higher conversion rates compared to industry averages."
        image={IMAGES.checkout}
        showPointer
        pointers={[
          { title: "One-Page Express Checkout", subtext: "Reduce friction with a streamlined single-page flow that adapts to returning customers with saved preferences." },
          { title: "50+ Payment Methods", subtext: "UPI, credit/debit cards, net banking, wallets, BNPL, EMI options, and international gateways — all from one integration." },
          { title: "Smart Address Autofill", subtext: "Pincode-based city/state detection, saved addresses, and Google Maps integration for faster form completion." },
          { title: "Cart Recovery Intelligence", subtext: "Automated abandoned cart workflows with personalized reminders via email, SMS, WhatsApp, and push notifications." },
        ]}
        primaryCta={{ label: "Boost Your Conversions", href: "/contact-us" }}
      />

      {/* ─── Omnichannel Section ─── */}
      <FullWidthMedia
        type="feature"
        label="Omnichannel Commerce"
        title="Sell everywhere your customers are — from one platform"
        subtext="Manage your website, mobile app, physical stores, social commerce, and marketplace listings from a single unified dashboard. Inventory syncs in real-time, orders flow into one queue, and customers get a seamless experience regardless of where they shop."
        image={IMAGES.omnichannel}
        showFeatures
        features={[
          { title: "Unified Inventory", subtext: "Real-time stock sync across all channels and warehouses" },
          { title: "Centralized Orders", subtext: "Manage and fulfill orders from every channel in one place" },
          { title: "Consistent Experience", subtext: "Seamless customer journey across every touchpoint" },
        ]}
        primaryCta={{ label: "Explore Channels", href: "/channels" }}
      />

      {/* ─── How It Works: IndexFiftyFifty ─── */}
      <IndexFiftyFifty
        label="How It Works"
        title="From zero to live store in weeks, not months"
        subtext="Our guided onboarding and pre-built commerce infrastructure means you can launch faster than any other enterprise platform — without sacrificing flexibility or scalability."
        sections={[
          {
            id: "design",
            indexLabel: "01",
            image: IMAGES.storefront,
            sectionTitle: "Design Your Storefront",
            pointers: [
              { title: "Choose a theme or go headless", subtext: "Pick from 200+ themes or use our APIs to build a fully custom frontend with your preferred stack." },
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
              { title: "Bulk import products", subtext: "Import millions of SKUs via CSV, API, or direct integrations with existing ERP/PIM systems." },
              { title: "AI-powered enrichment", subtext: "Auto-generate product descriptions, tags, and SEO metadata using built-in AI." },
            ],
            cta: { label: "Learn About Catalog", href: "/catalog-management" },
          },
          {
            id: "payments",
            indexLabel: "03",
            image: IMAGES.checkout,
            sectionTitle: "Configure Payments & Shipping",
            pointers: [
              { title: "One-click payment setup", subtext: "Activate UPI, cards, wallets, BNPL, and international gateways in minutes." },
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
              { title: "Go live with confidence", subtext: "Pre-launch checklist, load testing, and 24/7 monitoring ensure a smooth launch day." },
              { title: "Scale without limits", subtext: "Auto-scaling infrastructure handles flash sales, seasonal spikes, and rapid growth effortlessly." },
            ],
            cta: { label: "Get Started", href: "/contact-us" },
          },
        ]}
      />

      {/* ─── Analytics Deep Dive ─── */}
      <FiftyFifty
        imagePosition="left"
        label="Commerce Analytics"
        title="Data-driven decisions that accelerate growth"
        subtext="Get a complete picture of your business performance with real-time analytics that cover every aspect of your commerce operations — from traffic sources to customer lifetime value."
        image={IMAGES.analytics}
        showPointer
        pointers={[
          { title: "Real-Time Sales Dashboard", subtext: "Monitor revenue, orders, AOV, and conversion rates as they happen — across all channels simultaneously." },
          { title: "Customer Behavior Insights", subtext: "Understand how shoppers browse, search, and buy with heatmaps, session recordings, and funnel analysis." },
          { title: "Marketing Attribution", subtext: "Track ROI across paid ads, organic search, social media, email, and affiliate channels with multi-touch attribution." },
          { title: "Predictive Analytics", subtext: "AI-powered forecasting for demand planning, inventory optimization, and revenue projections." },
        ]}
        primaryCta={{ label: "See Analytics Demo", href: "/contact-us" }}
      />

      {/* ─── Headless Commerce ─── */}
      <FiftyFifty
        imagePosition="right"
        label="Headless Commerce"
        title="Build any experience on any device — with full control"
        subtext="For brands that demand complete creative freedom, our headless commerce APIs provide the most flexible foundation in the industry. Use any frontend framework, deploy on any infrastructure, and still leverage the full power of our commerce backend."
        image={IMAGES.headless}
        showPointer
        pointers={[
          { title: "Battle-Tested APIs", subtext: "GraphQL and REST APIs serving millions of queries daily, deployed globally at the edge with no rate limits." },
          { title: "Framework Agnostic", subtext: "Works with React, Next.js, Vue, Angular, Flutter, or any framework — pre-built SDKs for faster development." },
          { title: "Commerce Components", subtext: "Pre-built cart, checkout, product display, and search components that work in any frontend stack." },
          { title: "Global Edge Deployment", subtext: "CDN-optimized API responses with 300+ points of presence for sub-100ms response times worldwide." },
        ]}
        primaryCta={{ label: "View API Documentation", href: "/modular-api" }}
      />

      {/* ─── Bento Grid: All Features ─── */}
      <Bento
        label="Everything You Need"
        title="All the features your store needs, right out of the box"
        subtext="No plugins to install, no third-party integrations to maintain. Every feature is built-in, tested, and optimized for performance."
        grid="assymetric-horizontal"
        cards={[
          { imageSize: "wide", image: IMAGES.checkout, subtitle: "World-Class Checkout", body: "Proven to convert 15% better than industry average with one-page flow, express payments, and smart recovery." },
          { imageSize: "square", subtitle: "SEO & Marketing Tools", body: "Built-in SEO optimization, meta tag management, structured data, sitemaps, and marketing automation tools." },
          { imageSize: "small", subtitle: "Multi-Language Support", body: "Translate your store into 50+ languages with AI-powered translation and locale-specific content management." },
          { imageSize: "small", subtitle: "Product Recommendations", body: "AI-driven personalized recommendations that increase average order value by up to 35%." },
          { imageSize: "square", subtitle: "Inventory Management", body: "Real-time stock tracking across all locations, automated reorder points, and multi-warehouse support." },
          { imageSize: "wide", image: IMAGES.analytics, subtitle: "Advanced Analytics", body: "Comprehensive dashboards with real-time sales, customer insights, funnel analysis, and predictive forecasting." },
        ]}
      />

      {/* ─── Comparison Table ─── */}
      <Comparison
        label="Platform Comparison"
        title="See how Jio Commerce Platform compares"
        subtext="Leading enterprise brands choose Jio Commerce Platform for its unmatched combination of features, performance, and total cost of ownership."
        columnCount={4}
        featureGroups={[
          {
            title: "Storefront & Design",
            features: ["Visual drag-and-drop editor", "200+ premium themes", "Headless commerce APIs", "AI-powered design generation", "Mobile-first responsive design"],
          },
          {
            title: "Commerce Operations",
            features: ["Unified order management", "Multi-warehouse fulfillment", "50+ payment gateways", "Automated tax calculation", "Real-time inventory sync"],
          },
          {
            title: "Growth & Scale",
            features: ["AI-powered search & discovery", "Built-in SEO tools", "Marketing automation", "Multi-market & multi-currency", "Unlimited scalability"],
          },
          {
            title: "Enterprise & Security",
            features: ["PCI DSS Level 1 certified", "99.9% uptime SLA", "Dedicated account manager", "Custom integrations", "24/7 priority support"],
          },
        ]}
        columns={[
          { name: "Jio Commerce", values: [true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true] },
          { name: "Shopify Plus", values: [true, true, true, false, true, true, true, true, true, true, true, true, true, true, true, true, true, false, true, true] },
          { name: "Magento", values: [false, true, true, false, true, true, true, false, true, true, true, true, false, true, false, false, true, false, true, false] },
        ]}
        highlightColumn={0}
      />

      {/* ─── Customer Quote ─── */}
      <Quote
        quote="Jio Commerce Platform helped us scale from 0 to 10 million monthly orders in under 18 months. The platform's reliability during peak sale events is unmatched — it simply never goes down."
        showPersonnel
        showDesignation
        personName="Rahul Sharma"
        designation="VP Engineering, JioMart"
      />

      {/* ─── Product Cards: Use Cases ─── */}
      <ProductCards
        label="Built For Every Business"
        title="One platform, endless possibilities"
        subtext="Whether you're a D2C brand, enterprise retailer, or marketplace operator — Jio Commerce Platform adapts to your business model."
        grid="3-grid"
        cards={[
          {
            title: "Direct-to-Consumer Brands",
            body: "Launch your branded storefront, build customer relationships, and own your data. Perfect for fashion, beauty, electronics, and lifestyle brands looking to scale.",
            pointers: [{ text: "Custom branded storefronts" }, { text: "Customer loyalty programs" }, { text: "Subscription commerce" }, { text: "Social commerce integration" }],
            cta: { label: "Learn More", href: "/contact-us" },
          },
          {
            title: "Enterprise Retailers",
            body: "Manage millions of SKUs, hundreds of stores, and complex fulfillment networks from a single platform. Built for the scale and complexity of India's largest retailers.",
            pointers: [{ text: "Multi-brand management" }, { text: "Complex pricing rules" }, { text: "ERP & PIM integration" }, { text: "Role-based access control" }],
            cta: { label: "Enterprise Solutions", href: "/contact-us" },
          },
          {
            title: "Marketplace Operators",
            body: "Build and operate your own marketplace with multi-vendor management, commission structures, and automated payouts — all on a proven, scalable infrastructure.",
            pointers: [{ text: "Multi-vendor onboarding" }, { text: "Automated commission splits" }, { text: "Vendor analytics dashboard" }, { text: "Dispute resolution tools" }],
            cta: { label: "Marketplace Platform", href: "/contact-us" },
          },
        ]}
      />

      {/* ─── Why Choose Section ─── */}
      <FeatureSplitSection
        heading="Why leading brands choose Jio Commerce Platform"
        features={[
          { stepLabel: "Fastest Time to Market", body: "Launch your online store in weeks, not months. Pre-built templates, guided setup, and dedicated onboarding specialists get you selling faster than any other enterprise platform." },
          { stepLabel: "Lowest Total Cost of Ownership", body: "Eliminate the need for multiple vendors, reduce integration complexity, and cut maintenance costs by up to 60% with an all-in-one platform that scales with you." },
          { stepLabel: "Unlimited Scalability", body: "Handle flash sales with 100x traffic spikes, seasonal peaks, and rapid growth without worrying about infrastructure. Auto-scaling is built into every layer of the platform." },
          { stepLabel: "Omnichannel by Design", body: "Seamlessly connect your online store with physical retail, marketplaces, social commerce, and conversational commerce channels — all from one unified backend." },
          { stepLabel: "AI-Native Commerce", body: "From personalized search and recommendations to automated content generation and predictive analytics — AI is embedded in every feature, not bolted on." },
          { stepLabel: "Indian Market Expertise", body: "Purpose-built for India's unique commerce landscape — UPI-first payments, vernacular language support, hyperlocal delivery, and compliance with Indian regulations." },
        ]}
      />

      {/* ─── Case Studies ─── */}
      <CaseStudyAndSuccessStories
        label="Customer Success Stories"
        title="Brands growing with Jio Commerce Platform"
        cardType="case-study"
        cards={[
          {
            company: "JioMart",
            industry: "Grocery & FMCG",
            quote: "We scaled to 10M+ monthly orders with zero downtime during peak sale events. The platform's reliability is unmatched.",
            metrics: [
              { value: "10M+", label: "Monthly Orders" },
              { value: "99.99%", label: "Uptime" },
              { value: "3×", label: "Faster Checkout" },
            ],
          },
          {
            company: "Tira Beauty",
            industry: "Beauty & Wellness",
            quote: "Our conversion rate improved by 40% after switching to Jio Commerce Platform's optimized checkout and AI-powered recommendations.",
            metrics: [
              { value: "40%", label: "Higher Conversion" },
              { value: "2×", label: "Revenue Growth" },
              { value: "60%", label: "Faster Launch" },
            ],
          },
          {
            company: "Ajio",
            industry: "Fashion & Apparel",
            quote: "Managing 5M+ SKUs across 200+ brands became effortless with the unified catalog and intelligent search capabilities.",
            metrics: [
              { value: "5M+", label: "SKUs Managed" },
              { value: "200+", label: "Brands" },
              { value: "50%", label: "Ops Cost Saved" },
            ],
          },
        ]}
      />

      {/* ─── FAQ ─── */}
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "How quickly can I launch my online store with Jio Commerce Platform?", answer: "Most brands launch within 4-6 weeks using our pre-built templates and guided setup process. Complex enterprise implementations with custom integrations typically take 8-12 weeks with our dedicated professional services team. Our onboarding specialists work with you every step of the way." },
          { question: "Can I migrate from my existing eCommerce platform?", answer: "Yes, we provide comprehensive migration tools and dedicated support for migrating from Shopify, Magento, WooCommerce, SAP Commerce, and other platforms. Your product catalog, customer data, order history, and SEO rankings are preserved during the migration with zero downtime." },
          { question: "What payment gateways and methods are supported?", answer: "We support 50+ payment methods including all major UPI apps (GPay, PhonePe, Paytm), credit/debit cards (Visa, Mastercard, RuPay), net banking, digital wallets, Buy Now Pay Later (Zest, Simpl, LazyPay), EMI options, and international gateways (Stripe, PayPal). Multi-currency support is available for cross-border transactions." },
          { question: "Is there a limit on the number of products or traffic?", answer: "No limits whatsoever. Our platform supports unlimited SKUs with efficient catalog management tools. We currently power stores with millions of products and handle 50M+ monthly transactions. The auto-scaling infrastructure ensures consistent performance regardless of traffic volume." },
          { question: "Do you offer headless commerce capabilities?", answer: "Yes, our headless commerce APIs (both REST and GraphQL) allow you to build custom frontends using any technology stack — React, Next.js, Vue, Angular, Flutter, or native mobile. Pre-built SDKs and commerce components accelerate development while our backend handles all commerce logic." },
          { question: "What kind of support is available?", answer: "All plans include 24/7 technical support via chat, email, and phone. Enterprise customers get a dedicated account manager, priority support queue, custom SLAs, and access to our professional services team for custom development and strategic consulting." },
          { question: "How does Jio Commerce Platform handle peak traffic and flash sales?", answer: "Our infrastructure is built on auto-scaling cloud architecture with 300+ global CDN points of presence. During peak events, the platform automatically scales compute, database, and caching layers to handle 100x normal traffic without any manual intervention or performance degradation." },
          { question: "Is the platform suitable for international selling?", answer: "Absolutely. Jio Commerce Platform supports multi-market selling with localized storefronts, multi-currency pricing, regional tax compliance, language-specific content, and international shipping integrations. You can manage all markets from a single dashboard." },
        ]}
      />

      {/* ─── Final CTA Banner ─── */}
      <Banner
        type="purple"
        title="Ready to Build Your Online Store?"
        subtext="Join 100+ leading brands already growing with India's best eCommerce platform. Get a personalized demo and see how Jio Commerce Platform can transform your online business."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
      />
    </SiteLayout>
  );
}
