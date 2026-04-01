import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Globe, Layers, Palette, Zap, Shield, BarChart3, Users, RefreshCw, Code } from "lucide-react";

export default function MultiStorefront() {
  return (
    <SiteLayout>
      <Hero
        label="Multi-Storefront"
        title="Launch Multiple Storefronts from"
        accentText="One Platform"
        subtext="Manage multiple brands, regions, and customer segments from a single commerce platform. Each storefront has its own identity, catalog, pricing, and promotions while sharing backend infrastructure."
        cta={{ label: "Explore Multi-Storefront", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        trustBadges={["50+ Storefronts Supported", "70% Ops Cost Reduction", "10x Faster Launch"]}
        imageUrl={heroImages["multi-storefront"]}
        imagePosition="right"
      />
      <RichIconSection
        label="Multi-Storefront Capabilities"
        title="Everything you need to manage multiple brands and markets from a single admin."
        subtext="Everything you need to manage multiple brands and markets from a single admin."
        cards={[
          { icon: <Globe className="w-5 h-5" />, subtitle: "Independent Storefronts", body: "Each storefront has its own domain, branding, catalog, pricing, and promotions while sharing backend infrastructure." },
          { icon: <Palette className="w-5 h-5" />, subtitle: "Brand Customization", body: "Full design control per storefront with custom themes, fonts, colors, and layouts — no shared visual identity required." },
          { icon: <Layers className="w-5 h-5" />, subtitle: "Shared Catalog", body: "Share products across storefronts or keep catalogs separate. Configure visibility and pricing rules per storefront." },
          { icon: <Code className="w-5 h-5" />, subtitle: "Headless Flexibility", body: "Each storefront can use a different frontend framework while sharing the same commerce backend and APIs." },
          { icon: <RefreshCw className="w-5 h-5" />, subtitle: "Fast Cloning", body: "Launch a new storefront in days by cloning an existing one and customizing it for a new brand, region, or segment." },
          { icon: <BarChart3 className="w-5 h-5" />, subtitle: "Unified Analytics", body: "Compare performance across all storefronts in a single dashboard with cross-brand revenue, customer, and funnel metrics." },
        ]}
      />
      <Metrics
        title="Multi-Storefront Performance"
        subheading="Results from brands managing multiple storefronts on JioCommerce."
        metrics={[
          { value: "50+", bodyCopy: "Storefronts Supported" },
          { value: "70%", bodyCopy: "Ops Cost Reduction" },
          { value: "10x", bodyCopy: "Faster Launch" },
          { value: "99.9%", bodyCopy: "Uptime SLA" },
        ]}
      />
      <FeatureSplitSection
        heading="Why Multi-Storefront?"
        features={[
          { stepLabel: "Reduce Total Cost of Ownership", body: "One platform instead of multiple separate systems means lower licensing, infrastructure, and maintenance costs." },
          { stepLabel: "Launch New Markets Faster", body: "Clone an existing storefront and customize it for a new market in days, not months." },
          { stepLabel: "Consistent Operations", body: "Standardized workflows, integrations, and processes across all storefronts reduce training and operational complexity." },
          { stepLabel: "Unified Data", body: "All customer, order, and product data in one place enables cross-brand analytics and personalization." },
        ]}
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "How many storefronts can I run?", answer: "There is no hard limit on the number of storefronts. Brands have successfully run 50+ storefronts from a single JioCommerce instance." },
          { question: "Can each storefront have its own domain?", answer: "Yes, each storefront can have its own custom domain (e.g., brand1.com, brand2.com) with separate SSL certificates and DNS configuration." },
          { question: "Is inventory shared across storefronts?", answer: "You can configure inventory sharing at the product level. Some products can be shared across all storefronts while others are exclusive to specific storefronts." },
          { question: "Can I have different pricing per storefront?", answer: "Yes, each storefront can have its own pricing rules, currency, tax configuration, and promotional offers independent of other storefronts." },
        ]}
      />
      <Banner
        type="purple"
        title="Launch Your Multi-Brand Strategy"
        subtext="See how JioCommerce Multi-Storefront can power your entire brand portfolio from one platform."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
