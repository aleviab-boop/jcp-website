import SiteLayout from "@/components/SiteLayout";
import { Hero, FiftyFifty, IndexFiftyFifty, Metrics, Bento, Comparison, Quote, FAQ, Banner } from "@/sections";

const IMAGES = {
  hero: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/catalog-hero-LQFS3JuDYHj8QCPtdJZ9HQ.webp",
  aiCataloging: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/catalog-ai-cataloging-8VnXGxnn4QVoFn93LzoVCK.webp",
  bulkOperations: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/catalog-bulk-operations-TZwGhcqQs5f9mh9xzhkfJQ.webp",
  mediaManagement: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/catalog-media-management-HKWFfcsEKY3aPsasuuEo2D.webp",
  multichannel: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/catalog-multichannel-eZEzJE3s6BxTAQq6V9hrV6.webp",
  seoOptimization: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/catalog-seo-optimization-KV35WAV5nn6aWyJWZXArzq.webp",
};

export default function CatalogManagement() {
  return (
    <SiteLayout>
      {/* Hero Section */}
      <Hero
        label="Catalog Management"
        title="India's Leading AI-Powered"
        accentText="Product Catalog Platform"
        subtext="Manage millions of SKUs effortlessly with one of the best catalog management systems in India. From AI-powered auto-cataloging to multi-channel publishing, JioCommerce delivers enterprise-grade product data management that scales with your business."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Capabilities", href: "#features" }}
        trustBadges={["10M+ SKUs Managed", "60% Faster Cataloging", "100+ Channels"]}
        imageUrl={IMAGES.hero}
        imagePosition="right"
      />

      {/* Metrics Strip */}
      <Metrics
        title="Trusted by India's Leading Retailers"
        metrics={[
          { value: "10M+", bodyCopy: "Products Managed" },
          { value: "60%", bodyCopy: "Faster Time-to-Market" },
          { value: "100+", bodyCopy: "Sales Channels" },
          { value: "99.9%", bodyCopy: "Data Accuracy" },
          { value: "3x", bodyCopy: "Productivity Gain" },
        ]}
      />

      {/* Feature 1: AI Auto-Cataloging */}
      <FiftyFifty
        label="AI Auto-Cataloging"
        title="Turn Product Images Into Complete Listings in Seconds"
        subtext="JioCommerce's AI-powered cataloging engine is one of the most advanced in the industry. Simply upload a product image and our AI generates titles, descriptions, attributes, categories, and SEO tags automatically — reducing manual cataloging effort by 60% while maintaining superior data quality."
        image={IMAGES.aiCataloging}
        imagePosition="right"
        showPointer
        pointers={[
          { title: "Visual Intelligence", subtext: "AI analyzes product images to extract color, material, pattern, style, and brand attributes with 95%+ accuracy." },
          { title: "Auto-Generated Descriptions", subtext: "Natural language AI creates compelling, SEO-optimized product descriptions tailored to your brand voice." },
          { title: "Smart Categorization", subtext: "Products are automatically classified into the correct category hierarchy based on visual and textual analysis." },
        ]}
        primaryCta={{ label: "See AI in Action", href: "/contact-us" }}
      />

      {/* Feature 2: Bulk Operations */}
      <FiftyFifty
        label="Bulk Operations"
        title="Process 10,000 Products in Minutes, Not Days"
        subtext="Whether you're onboarding a new brand or updating prices across your entire catalog, JioCommerce's bulk operations engine handles it at scale. Import, validate, enrich, and publish thousands of SKUs in a single batch with intelligent error handling and rollback capabilities."
        image={IMAGES.bulkOperations}
        imagePosition="left"
        showPointer
        pointers={[
          { title: "Smart Import Engine", subtext: "Import from CSV, Excel, JSON, or API with intelligent field mapping that learns your data structure over time." },
          { title: "Validation & Enrichment", subtext: "Automatic data validation catches errors before publishing. AI enrichment fills missing attributes and standardizes formats." },
          { title: "Batch Updates at Scale", subtext: "Update prices, inventory, descriptions, or images across thousands of products simultaneously with version control." },
        ]}
        primaryCta={{ label: "Explore Bulk Tools", href: "/contact-us" }}
      />

      {/* Feature 3: Rich Media Management */}
      <FiftyFifty
        label="Media Management"
        title="One Media Library for All Your Product Assets"
        subtext="JioCommerce provides one of the best digital asset management systems built specifically for product catalogs. Manage images, videos, 360° views, and AR assets with automatic optimization, CDN delivery, and format conversion — ensuring every product looks its best on every channel."
        image={IMAGES.mediaManagement}
        imagePosition="right"
        showPointer
        pointers={[
          { title: "Automatic Optimization", subtext: "Images are automatically resized, compressed, and converted to WebP/AVIF for 65% faster page loads without quality loss." },
          { title: "Global CDN Delivery", subtext: "Assets served from 45+ edge locations worldwide with 99.99% uptime and sub-100ms delivery times." },
          { title: "360° & AR Support", subtext: "Upload 360-degree product views and AR-ready 3D models for immersive shopping experiences across all channels." },
        ]}
        primaryCta={{ label: "View Media Features", href: "/contact-us" }}
      />

      {/* Feature 4: Multi-Channel Publishing */}
      <FiftyFifty
        label="Multi-Channel Publishing"
        title="Publish Once, Sell Everywhere — Across 100+ Channels"
        subtext="JioCommerce's leading multi-channel publishing engine distributes your product catalog to every marketplace, storefront, and social commerce platform simultaneously. Each channel receives content formatted to its specific requirements — no manual adaptation needed."
        image={IMAGES.multichannel}
        imagePosition="left"
        showPointer
        pointers={[
          { title: "Channel-Specific Formatting", subtext: "Product data is automatically adapted to meet each platform's unique requirements — Amazon, Flipkart, Myntra, and 100+ more." },
          { title: "Real-Time Sync", subtext: "Price changes, inventory updates, and new products propagate to all channels within seconds of being saved." },
          { title: "Channel Analytics", subtext: "Track which channels drive the most revenue and optimize your catalog strategy with per-channel performance insights." },
        ]}
        primaryCta={{ label: "See All Channels", href: "/contact-us" }}
      />

      {/* Feature 5: SEO Optimization */}
      <FiftyFifty
        label="SEO & Discoverability"
        title="Rank Higher with AI-Optimized Product Content"
        subtext="Every product listing is automatically optimized for search engines with AI-generated meta titles, descriptions, structured data markup, and keyword tags. JioCommerce's SEO engine is one of the best in the industry for product catalog optimization, helping brands achieve up to 40% more organic traffic."
        image={IMAGES.seoOptimization}
        imagePosition="right"
        showPointer
        pointers={[
          { title: "Structured Data Markup", subtext: "Automatic Schema.org Product markup ensures rich snippets in Google search results — prices, ratings, availability, all visible." },
          { title: "Keyword Intelligence", subtext: "AI identifies high-intent keywords for each product and weaves them naturally into titles and descriptions." },
          { title: "SEO Score Dashboard", subtext: "Every product gets an SEO health score with actionable recommendations to improve search visibility." },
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
          { id: "publish", indexLabel: "04", image: IMAGES.multichannel, sectionTitle: "Publish Everywhere", pointers: [{ title: "Multi-Channel", subtext: "With one click, distribute your enriched catalog to 100+ sales channels. Each platform receives content formatted to its specific requirements." }] },
        ]}
      />

      {/* Bento Grid — Complementary Capabilities */}
      <Bento
        label="Platform Capabilities"
        title="Everything you need to manage product data at scale"
        grid="symmetric"
        cards={[
          { imageSize: "wide", subtitle: "Attribute Templates", body: "Create flexible attribute schemas per category with validation rules, ensuring consistent product data across your entire catalog." },
          { imageSize: "square", subtitle: "Version History", body: "Track every change to every product with full audit trails. Roll back to any previous version with one click." },
          { imageSize: "square", subtitle: "Workflow Automation", body: "Automate repetitive catalog tasks — from approval workflows to scheduled publishing and price updates." },
          { imageSize: "portrait", subtitle: "Data Quality Scoring", body: "Every product gets a completeness score. Identify gaps and prioritize enrichment efforts with smart recommendations." },
        ]}
      />

      {/* Comparison Table */}
      <Comparison
        title="Why Leading Brands Choose JioCommerce Catalog"
        featureGroups={[
          {
            title: "Core Capabilities",
            features: ["AI-Powered Auto-Cataloging", "Unlimited SKU Capacity (10M+ tested)", "Multi-Channel Publishing (100+ channels)", "Bulk Operations (10K products in 3 min)"],
          },
          {
            title: "Advanced Features",
            features: ["Built-in CDN & Media Optimization", "AI SEO with Structured Data", "Real-Time Data Quality Scoring", "Full REST & GraphQL APIs"],
          },
        ]}
        columns={[
          { name: "JioCommerce", values: [true, true, true, true, true, true, true, true] },
          { name: "Legacy PIM", values: [false, false, true, false, false, false, false, true] },
          { name: "Manual Process", values: [false, false, false, false, false, false, false, false] },
        ]}
        highlightColumn={0}
      />

      {/* Testimonial */}
      <Quote
        quote="JioCommerce's AI cataloging transformed our operations. What used to take our team of 50 people three weeks now happens in two days with a team of 8. The data quality is actually better because the AI is more consistent than manual entry."
        showPersonnel
        showDesignation
        personName="Priya Sharma"
        designation="VP of Catalog Operations, Leading Fashion Retailer"
      />

      {/* FAQ Section */}
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "How many products can JioCommerce Catalog Management handle?", answer: "Our platform supports unlimited SKUs with no performance degradation. We currently power catalogs with over 10 million active products across multiple categories, brands, and channels. The architecture is designed to scale horizontally as your catalog grows." },
          { question: "How accurate is the AI auto-cataloging feature?", answer: "Our AI achieves 95%+ accuracy on attribute extraction and categorization for most product categories. For fashion and electronics — where we have the deepest training data — accuracy exceeds 98%. All AI-generated content goes through configurable review workflows before publishing." },
          { question: "Can I import products from my existing PIM or ERP system?", answer: "Yes, we support import from virtually any source — CSV, Excel, JSON, XML, and direct API integration with popular PIM systems (Akeneo, Salsify, inRiver) and ERPs (SAP, Oracle, Microsoft Dynamics). Our migration team provides white-glove onboarding for enterprise catalogs." },
          { question: "How does multi-channel publishing work?", answer: "When you publish a product, our engine automatically formats the listing for each connected channel's requirements — image dimensions, description length, required attributes, and category mapping. Changes sync in real-time, so a price update on your master catalog reflects across all channels within seconds." },
          { question: "What happens to my existing product images?", answer: "Existing images are automatically optimized — resized to multiple dimensions, converted to modern formats (WebP, AVIF), and distributed via our global CDN. Original files are preserved. The process is non-destructive and typically reduces page load times by 40-65%." },
          { question: "Is there an API for programmatic catalog management?", answer: "Yes, JioCommerce provides comprehensive REST and GraphQL APIs for every catalog operation — product CRUD, bulk operations, media upload, category management, and publishing. Full API documentation with SDKs for Python, Node.js, and PHP is available." },
          { question: "How does the SEO optimization work?", answer: "Our AI analyzes each product and generates optimized meta titles, descriptions, and Schema.org structured data markup. It identifies relevant keywords based on search volume and competition, then weaves them naturally into product content. Products typically see 30-40% improvement in organic search visibility within 60 days." },
          { question: "What support is available during onboarding?", answer: "Enterprise customers receive dedicated onboarding support including data migration assistance, custom attribute template setup, channel integration configuration, and team training. Typical onboarding for catalogs under 1M SKUs completes within 2-3 weeks." },
        ]}
      />

      {/* CTA Banner */}
      <Banner
        type="purple"
        title="Ready to Transform Your Product Catalog?"
        subtext="Join India's leading retailers who trust JioCommerce for AI-powered catalog management at scale."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
      />
    </SiteLayout>
  );
}
