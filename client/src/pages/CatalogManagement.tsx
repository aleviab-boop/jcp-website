import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { BookOpen, Cpu, Upload, Image, Globe, Layers, Tags, RefreshCw, Search } from "lucide-react";

export default function CatalogManagement() {
  return (
    <SiteLayout>
      <Hero
        label="Catalog Management"
        heading="Master Your Product"
        accentText="Catalog"
        subheading="Manage millions of SKUs effortlessly with AI-powered cataloging, bulk operations, and rich media management across all your sales channels."
        cta={{ label: "Get Started", href: "/contact-us" }}
        secondaryCta={{ label: "View Demo", href: "#" }}
        trustBadges={["10M+ SKUs Managed", "60% Faster Cataloging", "100+ Channels Supported"]}
        imageUrl={heroImages["catalog-management"]}
        imagePosition="right"
        background="gradient"
      />
      <RichIconSection
        label="Features"
        heading="From product creation to multi-channel publishing, manage every aspect of your catalog."
        subheading="From product creation to multi-channel publishing, manage every aspect of your catalog."
        cards={[

        ]}
        columns={3}
        background="white"
      />
      <Metrics
        heading="Key Metrics"
        metrics={[

        ]}
        background="primary"
        columns={4}
      />
      <FeatureSplitSection
        heading="Why Jio Commerce Catalog Management?"
        features={[
          { title: "Reduce Time to Market", body: "AI-powered cataloging reduces product listing time by 60%, getting your products to market faster than ever." },
          { title: "Consistent Product Quality", body: "Attribute templates and validation rules ensure every product listing meets your quality standards across all channels." },
          { title: "Scale Without Limits", body: "Manage millions of SKUs with the same ease as hundreds. Our platform scales with your catalog growth." },
          { title: "Omnichannel Publishing", body: "Publish once, sell everywhere. Automatic channel-specific formatting ensures optimal presentation on every platform." },
        ]}
        background="soft"
      />
      <FAQ
        heading="Frequently Asked Questions"
        items={[
          { question: "How many products can the system handle?", answer: "Our platform supports unlimited SKUs. We currently power catalogs with over 10 million products across multiple categories and channels." },
          { question: "Can I import products from my existing system?", answer: "Yes, we support bulk import via CSV, Excel, and API. Our migration team can also help with custom data mapping from any existing catalog system." },
          { question: "How does AI cataloging work?", answer: "Our AI analyzes product images and descriptions to automatically suggest categories, generate SEO-optimized descriptions, and fill in missing attributes based on similar products." },
          { question: "What image formats are supported?", answer: "We support all major formats (JPEG, PNG, WebP, AVIF) with automatic optimization and conversion. Images are served via CDN for fast loading." },
          { question: "Can I manage different prices per channel?", answer: "Yes, you can set channel-specific pricing, promotions, and visibility rules. Each channel can have its own pricing strategy while sharing the same product catalog." },
        ]}
        background="white"
      />
      <Banner
        variant="purple"
        heading="Take Control of Your Product Catalog"
        subheading="See how AI-powered catalog management can streamline your product operations."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
      />
    </SiteLayout>
  );
}
