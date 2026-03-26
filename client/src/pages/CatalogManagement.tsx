import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { BookOpen, Cpu, Upload, Image, Globe, Layers, Tags, RefreshCw, Search } from "lucide-react";

export default function CatalogManagement() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Catalog Management"
        title="Master Your Product"
        highlight="Catalog"
        subtitle="Manage millions of SKUs effortlessly with AI-powered cataloging, bulk operations, and rich media management across all your sales channels."
        primaryCta={{ label: "Get Started", href: "/contact-us" }}
        secondaryCta={{ label: "View Demo", href: "#" }}
        stats={[
          { value: "10M+", label: "SKUs Managed" },
          { value: "60%", label: "Faster Cataloging" },
          { value: "100+", label: "Channels Supported" },
        ]}
          heroImageKey="catalog-management"
      />
      <FeatureGrid
        badge="Features"
        title="Complete Product Lifecycle Management"
        subtitle="From product creation to multi-channel publishing, manage every aspect of your catalog."
        features={[
          { icon: Cpu, title: "AI-Powered Categorization", description: "Automatically categorize products, generate descriptions, and enrich attributes using machine learning for consistent catalog quality." },
          { icon: Upload, title: "Bulk Import & Export", description: "Import thousands of products via CSV, Excel, or API with intelligent validation, error handling, and duplicate detection." },
          { icon: Image, title: "Rich Media Management", description: "Upload, optimize, and manage product images, videos, and 360-degree views with automatic CDN delivery and format conversion." },
          { icon: Globe, title: "Multi-Language Support", description: "Manage product content in multiple languages with translation workflows and locale-specific pricing and descriptions." },
          { icon: Layers, title: "Variant Management", description: "Handle complex product variants (size, color, material) with matrix editing, bulk pricing, and inventory tracking per variant." },
          { icon: Tags, title: "Attribute Templates", description: "Create reusable attribute templates for different product categories to ensure consistent and complete product information." },
          { icon: RefreshCw, title: "Channel Syndication", description: "Publish products to multiple channels with channel-specific transformations, pricing rules, and content optimization." },
          { icon: Search, title: "Smart Search & Filters", description: "Powerful catalog search with faceted filtering, fuzzy matching, and saved search queries for efficient product management." },
          { icon: BookOpen, title: "Version History", description: "Track every change to your catalog with complete version history, comparison tools, and one-click rollback capabilities." },
        ]}
      />
      <BenefitsSection
        title="Why Jio Commerce Catalog Management?"
        benefits={[
          { title: "Reduce Time to Market", description: "AI-powered cataloging reduces product listing time by 60%, getting your products to market faster than ever." },
          { title: "Consistent Product Quality", description: "Attribute templates and validation rules ensure every product listing meets your quality standards across all channels." },
          { title: "Scale Without Limits", description: "Manage millions of SKUs with the same ease as hundreds. Our platform scales with your catalog growth." },
          { title: "Omnichannel Publishing", description: "Publish once, sell everywhere. Automatic channel-specific formatting ensures optimal presentation on every platform." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "How many products can the system handle?", answer: "Our platform supports unlimited SKUs. We currently power catalogs with over 10 million products across multiple categories and channels." },
          { question: "Can I import products from my existing system?", answer: "Yes, we support bulk import via CSV, Excel, and API. Our migration team can also help with custom data mapping from any existing catalog system." },
          { question: "How does AI cataloging work?", answer: "Our AI analyzes product images and descriptions to automatically suggest categories, generate SEO-optimized descriptions, and fill in missing attributes based on similar products." },
          { question: "What image formats are supported?", answer: "We support all major formats (JPEG, PNG, WebP, AVIF) with automatic optimization and conversion. Images are served via CDN for fast loading." },
          { question: "Can I manage different prices per channel?", answer: "Yes, you can set channel-specific pricing, promotions, and visibility rules. Each channel can have its own pricing strategy while sharing the same product catalog." },
        ]}
      />
      <CTASection
        title="Take Control of Your Product Catalog"
        subtitle="See how AI-powered catalog management can streamline your product operations."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
      />
    </SiteLayout>
  );
}
