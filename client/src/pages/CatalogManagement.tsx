import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner, Bento, Quote } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { BookOpen, Cpu, Upload, Image, Globe, Layers, Tags, RefreshCw, Search } from "lucide-react";

export default function CatalogManagement() {
  return (
    <SiteLayout>
      <Hero
        label="Catalog Management"
        title="Master Your Product"
        accentText="Catalog"
        subtext="Manage millions of SKUs effortlessly with AI-powered cataloging, bulk operations, and rich media management across all your sales channels."
        cta={{ label: "Get Started", href: "/contact-us" }}
        secondaryCta={{ label: "View Demo", href: "#" }}
        trustBadges={["10M+ SKUs Managed", "60% Faster Cataloging", "100+ Channels Supported"]}
        imageUrl={heroImages["catalog-management"]}
        imagePosition="right"
      />
      <RichIconSection
        label="Features"
        title="From product creation to multi-channel publishing, manage every aspect of your catalog."
        subtext="From product creation to multi-channel publishing, manage every aspect of your catalog."
        cards={[
          { icon: <Cpu className="w-5 h-5" />, subtitle: "AI Auto-Cataloging", body: "Upload product images and let AI generate titles, descriptions, attributes, and categories automatically — 60% faster than manual entry." },
          { icon: <Upload className="w-5 h-5" />, subtitle: "Bulk Import & Export", body: "Import thousands of products at once via CSV, Excel, or API with intelligent field mapping and validation." },
          { icon: <Tags className="w-5 h-5" />, subtitle: "Attribute Management", body: "Create flexible attribute templates per category with validation rules to ensure consistent, high-quality product data." },
          { icon: <Globe className="w-5 h-5" />, subtitle: "Multi-Channel Publishing", body: "Publish once to 100+ channels with automatic formatting for each platform's requirements and specifications." },
          { icon: <Image className="w-5 h-5" />, subtitle: "Rich Media Management", body: "Manage product images, videos, and 360° views with automatic CDN delivery, resizing, and format optimization." },
          { icon: <Search className="w-5 h-5" />, subtitle: "SEO Optimization", body: "AI-generated SEO titles, meta descriptions, and structured data markup to maximize organic search visibility." },
        ]}
      />
      <Metrics
        title="Key Metrics"
        metrics={[
          { value: "10M+", bodyCopy: "SKUs Managed" },
          { value: "60%", bodyCopy: "Faster Cataloging" },
          { value: "100+", bodyCopy: "Channels Supported" },
          { value: "99.9%", bodyCopy: "Data Accuracy" },
        ]}
      />
      <FeatureSplitSection
        heading="Why Jio Commerce Catalog Management?"
        features={[
          { stepLabel: "Reduce Time to Market", body: "AI-powered cataloging reduces product listing time by 60%, getting your products to market faster than ever." },
          { stepLabel: "Consistent Product Quality", body: "Attribute templates and validation rules ensure every product listing meets your quality standards across all channels." },
          { stepLabel: "Scale Without Limits", body: "Manage millions of SKUs with the same ease as hundreds. Our platform scales with your catalog growth." },
          { stepLabel: "Omnichannel Publishing", body: "Publish once, sell everywhere. Automatic channel-specific formatting ensures optimal presentation on every platform." },
        ]}
      />
      {/* Bento grid — catalog platform highlights */}
      <Bento
        label="Platform Highlights"
        title="A catalog platform built for scale and speed"
        grid="symmetric"
        cards={[
          {
            imageSize: "wide",
            subtitle: "AI Auto-Cataloging",
            body: "Generate titles, descriptions, and attributes from product images in seconds.",
          },
          {
            imageSize: "square",
            subtitle: "Bulk Operations",
            body: "Import, update, and publish thousands of SKUs in a single batch.",
          },
          {
            imageSize: "square",
            subtitle: "100+ Channel Publishing",
            body: "Distribute your catalog to every marketplace and storefront simultaneously.",
          },
          {
            imageSize: "portrait",
            subtitle: "Rich Media CDN",
            body: "Serve optimized images and videos globally with automatic format conversion.",
          },
        ]}
      />
      {/* Customer quote */}
      <Quote
        quote="Managing 5 million SKUs used to require a team of 50 people. With Jio Commerce AI cataloging, we do it with a team of 8."
        showPersonnel
        showDesignation
        personName="Ankit Verma"
        designation="Head of Catalog, Ajio"
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "How many products can the system handle?", answer: "Our platform supports unlimited SKUs. We currently power catalogs with over 10 million products across multiple categories and channels." },
          { question: "Can I import products from my existing system?", answer: "Yes, we support bulk import via CSV, Excel, and API. Our migration team can also help with custom data mapping from any existing catalog system." },
          { question: "How does AI cataloging work?", answer: "Our AI analyzes product images and descriptions to automatically suggest categories, generate SEO-optimized descriptions, and fill in missing attributes based on similar products." },
          { question: "What image formats are supported?", answer: "We support all major formats (JPEG, PNG, WebP, AVIF) with automatic optimization and conversion. Images are served via CDN for fast loading." },
          { question: "Can I manage different prices per channel?", answer: "Yes, you can set channel-specific pricing, promotions, and visibility rules. Each channel can have its own pricing strategy while sharing the same product catalog." },
        ]}
      />
      <Banner
        type="purple"
        title="Take Control of Your Product Catalog"
        subtext="See how AI-powered catalog management can streamline your product operations."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
      />
    </SiteLayout>
  );
}
