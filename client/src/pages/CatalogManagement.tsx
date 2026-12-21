import SiteLayout from "@/components/SiteLayout";
import { Hero, FiftyFifty, IndexFiftyFifty, Metrics, Bento, Comparison, Quote, FAQ, Banner } from "@/sections";

const IMAGES = {
  hero: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/catalog-hero-v2-hArkHWm7AaPBLceWPUxiJN.webp",
  aiCataloging: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/catalog-ai-v2-42WpTZ6QeCuRz3GvGnykQd.webp",
  bulkOperations: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/catalog-bulk-v2-oWdWb2KjN2MwgKFxA4vJTq.webp",
  mediaManagement: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/catalog-media-v2-aDgQENzTpaEyTaJkhfdoyL.webp",
  multichannel: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/catalog-multichannel-v2-9TCM45BvKap2skeMn3xdv6.webp",
  seoOptimization: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/catalog-seo-v2-9Kwtw8pjVKjJcMm8dD53WQ.webp",
};

export default function CatalogManagement() {
  return (
    <SiteLayout>
      {/* Hero Section */}
      <Hero
        label="Catalog Management"
        title="Organize and Publish Your"
        accentText="Product Catalog Platform"
        subtext="JCP catalog management brings product records, attributes, variants and media into a shared workflow. Enrich product information, review its quality and prepare it for connected storefronts and sales channels."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Capabilities", href: "#features" }}
        trustBadges={["Product Information", "Attribute Management", "Channel Publishing"]}
        imageUrl={IMAGES.hero}
        imagePosition="right"
      />

      {/* Metrics Strip */}
      <Metrics
        title="From Product Record to Published Listing"
        metrics={[
          { value: "Products", bodyCopy: "Shared catalog records" },
          { value: "Variants", bodyCopy: "Structured product options" },
          { value: "Media", bodyCopy: "Assets linked to products" },
          { value: "Review", bodyCopy: "Quality before publication" },
          { value: "Channels", bodyCopy: "Mapped publishing requirements" },
        ]}
      />

      {/* Feature 1: AI Auto-Cataloging */}
      <FiftyFifty
        label="AI Auto-Cataloging"
        title="Use AI to Assist Product Enrichment"
        subtext="Use product images and text to assist attribute extraction, categorization and description drafting. Review generated content against the source product information before publishing."
        image={IMAGES.aiCataloging}
        imagePosition="right"
        showPointer
        pointers={[
          { title: "Visual Intelligence", subtext: "Use product images to suggest visual attributes such as color, pattern and style, with validation by your catalog team." },
          { title: "Auto-Generated Descriptions", subtext: "Natural language AI creates compelling, SEO-optimized product descriptions tailored to your brand voice." },
          { title: "Smart Categorization", subtext: "Suggest categories from product information, then review the mapping against your catalog taxonomy." },
        ]}
        primaryCta={{ label: "See AI in Action", href: "/contact-us" }}
      />

      {/* Feature 2: Bulk Operations */}
      <FiftyFifty
        label="Bulk Operations"
        title="Manage Product Updates in Batches"
        subtext="Prepare bulk imports and updates for products, variants, prices and media. Validate required fields and resolve errors before publishing the affected records."
        image={IMAGES.bulkOperations}
        imagePosition="left"
        showPointer
        pointers={[
          { title: "Smart Import Engine", subtext: "Map incoming product fields to your catalog schema and validate required values before import." },
          { title: "Validation & Enrichment", subtext: "Check required attributes and formats, then review suggested enrichment for incomplete records." },
          { title: "Batch Updates at Scale", subtext: "Update selected products in batches and review the changes before they reach connected channels." },
        ]}
        primaryCta={{ label: "Explore Bulk Tools", href: "/contact-us" }}
      />

      {/* Feature 3: Rich Media Management */}
      <FiftyFifty
        label="Media Management"
        title="One Media Library for All Your Product Assets"
        subtext="Organize product images and supporting media alongside catalog records. Define asset requirements for storefronts and connected channels so product information stays consistent."
        image={IMAGES.mediaManagement}
        imagePosition="right"
        showPointer
        pointers={[
          { title: "Automatic Optimization", subtext: "Prepare image sizes and formats for the channels where each product will appear." },
          { title: "Global CDN Delivery", subtext: "Plan asset hosting and delivery for your storefront, including file size, caching and availability requirements." },
          { title: "360° & AR Support", subtext: "Upload 360-degree product views and AR-ready 3D models for immersive shopping experiences across all channels." },
        ]}
        primaryCta={{ label: "View Media Features", href: "/contact-us" }}
      />

      {/* Feature 4: Multi-Channel Publishing */}
      <FiftyFifty
        label="Multi-Channel Publishing"
        title="Prepare Product Information for Each Channel"
        subtext="Manage a shared product record while mapping content to the requirements of each connected channel. Review required attributes, category structure and publication status."
        image={IMAGES.multichannel}
        imagePosition="left"
        showPointer
        pointers={[
          { title: "Channel-Specific Formatting", subtext: "Map product fields and media to the requirements of the channels configured for your deployment." },
          { title: "Real-Time Sync", subtext: "Track publication and synchronization status for product, price and availability updates across connected channels." },
          { title: "Channel Analytics", subtext: "Track which channels drive the most revenue and optimize your catalog strategy with per-channel performance insights." },
        ]}
        primaryCta={{ label: "See All Channels", href: "/contact-us" }}
      />

      {/* Feature 5: SEO Optimization */}
      <FiftyFifty
        label="SEO & Discoverability"
        title="Make Product Listings Clear and Discoverable"
        subtext="Prepare descriptive titles, useful product copy and accurate metadata from your catalog. Keep structured information consistent with visible product details and review it before publication."
        image={IMAGES.seoOptimization}
        imagePosition="right"
        showPointer
        pointers={[
          { title: "Structured Data Markup", subtext: "Use accurate product information to support relevant structured data; validate the implementation without promising rich-result placement." },
          { title: "Keyword Intelligence", subtext: "Use the terms shoppers need to understand a product, including its category, distinguishing attributes and intended use." },
          { title: "SEO Score Dashboard", subtext: "Review missing or unclear product information and prioritize improvements that help shoppers evaluate the item." },
        ]}
        primaryCta={{ label: "Boost Your SEO", href: "/contact-us" }}
      />

      {/* How It Works — IndexFiftyFifty */}
      <IndexFiftyFifty
        label="How It Works"
        title="From Raw Data to Published Catalog in 4 Steps"
        sections={[
          { id: "upload", indexLabel: "01", image: IMAGES.bulkOperations, sectionTitle: "Upload Your Products", pointers: [{ title: "Smart Import", subtext: "Import products via CSV, Excel, API, or manual entry. Our smart import engine maps fields automatically and validates data quality in real-time." }] },
          { id: "enrich", indexLabel: "02", image: IMAGES.aiCataloging, sectionTitle: "AI Enriches Your Data", pointers: [{ title: "AI Processing", subtext: "Our AI engine analyzes images and text to generate descriptions, extract attributes, assign categories, and create SEO-optimized content for every product." }] },
          { id: "review", indexLabel: "03", image: IMAGES.mediaManagement, sectionTitle: "Review & Approve", pointers: [{ title: "Quality Assurance", subtext: "Quality assurance workflows let your team review AI-generated content, make edits, and approve products for publishing — individually or in bulk." }] },
          { id: "publish", indexLabel: "04", image: IMAGES.multichannel, sectionTitle: "Publish Everywhere", pointers: [{ title: "Multi-Channel", subtext: "Publish approved product information to connected channels after checking their field and media requirements." }] },
        ]}
      />

      {/* Bento Grid — Complementary Capabilities */}
      <Bento
        label="Platform Capabilities"
        title="Everything you need to manage product data at scale"
        grid="symmetric"
        cards={[
          { imageSize: "wide", subtitle: "Attribute Templates", body: "Create flexible attribute schemas per category with validation rules, ensuring consistent product data across your entire catalog." },
          { imageSize: "square", subtitle: "Version History", body: "Review catalog changes and establish the approval and recovery process needed for product updates." },
          { imageSize: "square", subtitle: "Workflow Automation", body: "Automate repetitive catalog tasks — from approval workflows to scheduled publishing and price updates." },
          { imageSize: "portrait", subtitle: "Data Quality Scoring", body: "Identify missing required fields and prioritize catalog records for review." },
        ]}
      />

      {/* Comparison Table */}
      <Comparison
        title="Prepare a Reliable Product Catalog"
        featureGroups={[
          {
            title: "Core Capabilities",
            features: ["Product enrichment", "Product and variant structure", "Channel field mapping", "Bulk import validation"],
          },
          {
            title: "Advanced Features",
            features: ["Product media preparation", "Accurate listing metadata", "Data quality review", "Catalog API integration"],
          },
        ]}
        columns={[
          { name: "Configure", values: [true, true, true, true, true, true, true, true] },
          { name: "Validate", values: [true, true, true, true, true, true, true, true] },
          { name: "Review", values: [true, true, true, true, true, true, true, true] },
        ]}
        highlightColumn={0}
      />

      {/* Testimonial */}
      <Quote
        quote="A publishable product record needs clear attributes, suitable media and an agreed review process before it reaches a storefront or marketplace."
        showPersonnel
        showDesignation
        personName="Illustrative workflow"
        designation="Planning example — not a customer testimonial"
      />

      {/* FAQ Section */}
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "How many products can JioCommerce Catalog Management handle?", answer: "Scope capacity around the number of products, variants, attributes, assets and channels you need to manage. Validate import and update workloads during implementation." },
          { question: "How accurate is the AI auto-cataloging feature?", answer: "AI suggestions require review against product source data. Evaluate attribute extraction and categorization on a representative sample from your own catalog before expanding the workflow." },
          { question: "Can I import products from my existing PIM or ERP system?", answer: "Map your existing product records, variants, attributes and assets to the JCP catalog model. Confirm the supported file or API interfaces and validate a sample migration before the full import." },
          { question: "How does multi-channel publishing work?", answer: "A shared catalog record is mapped to the requirements of connected channels. Review required fields, category mappings, assets and publication status for each destination." },
          { question: "What happens to my existing product images?", answer: "Inventory the existing images, associate them with the correct products and review their quality and channel requirements. Agree how originals and delivery versions are stored." },
          { question: "Is there an API for programmatic catalog management?", answer: "Catalog integrations can use APIs to exchange product data with other systems. Confirm the operations, authentication and usage limits required for your workflow." },
          { question: "How does the SEO optimization work?", answer: "Clear product descriptions, accurate metadata and consistent structured information support discovery. Search visibility depends on content quality, crawlability and other factors; it is not a guaranteed outcome." },
          { question: "What support is available during onboarding?", answer: "Plan data mapping, attribute templates, publication rules and team training. The onboarding schedule depends on source-data quality, catalog complexity and integrations." },
        ]}
      />

      {/* CTA Banner */}
      <Banner
        type="purple"
        title="Ready to Transform Your Product Catalog?"
        subtext="Explore product import, enrichment, review and publication with your own catalog requirements."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
      />
    </SiteLayout>
  );
}
