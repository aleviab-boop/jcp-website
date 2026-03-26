import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Globe, Layers, Palette, Zap, Shield, BarChart3, Users, RefreshCw, Code } from "lucide-react";

export default function MultiStorefront() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Multi-Storefront"
        title="Launch Multiple Storefronts from"
        highlight="One Platform"
        subtitle="Manage multiple brands, regions, and customer segments from a single commerce platform. Each storefront has its own identity, catalog, pricing, and promotions while sharing backend infrastructure."
        primaryCta={{ label: "Explore Multi-Storefront", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        stats={[
          { value: "50+", label: "Storefronts Supported" },
          { value: "70%", label: "Ops Cost Reduction" },
          { value: "10x", label: "Faster Launch" },
        ]}
          heroImageKey="multi-storefront"
      />
      <FeatureGrid
        badge="Multi-Storefront Capabilities"
        title="One Platform, Infinite Storefronts"
        subtitle="Everything you need to manage multiple brands and markets from a single admin."
        features={[
          { icon: Globe, title: "Unlimited Storefronts", description: "Launch as many storefronts as your business needs—different brands, regions, B2B/B2C, or customer segments—all from one platform." },
          { icon: Palette, title: "Independent Branding", description: "Each storefront has its own domain, design, theme, and brand identity while sharing the same backend infrastructure and data." },
          { icon: Layers, title: "Shared Catalog", description: "Maintain a master product catalog and selectively publish products to specific storefronts with storefront-specific pricing and availability." },
          { icon: Zap, title: "Centralized Operations", description: "Manage all orders, inventory, customers, and analytics from a single admin panel with storefront-level filtering and reporting." },
          { icon: Shield, title: "Role-Based Access", description: "Grant storefront managers access only to their specific storefront data while maintaining centralized oversight." },
          { icon: BarChart3, title: "Cross-Storefront Analytics", description: "Compare performance across storefronts, identify top performers, and allocate resources based on data-driven insights." },
          { icon: Users, title: "Customer Segmentation", description: "Serve different customer segments with tailored experiences—wholesale buyers, retail customers, VIP members—each with their own storefront." },
          { icon: RefreshCw, title: "Inventory Sharing", description: "Share inventory pools across storefronts or maintain separate stock levels per storefront based on your business model." },
          { icon: Code, title: "Headless Ready", description: "Build custom frontends with our APIs while managing all commerce logic centrally. Mix headless and traditional storefronts on the same platform." },
        ]}
      />
      <MetricsSection
        title="Multi-Storefront Performance"
        subtitle="Results from brands managing multiple storefronts on JioCommerce."
        metrics={[
          { value: "50+", label: "Storefronts Supported" },
          { value: "70%", label: "Ops Cost Reduction" },
          { value: "10x", label: "Faster Launch" },
          { value: "99.9%", label: "Uptime SLA" },
        ]}
      />
      <BenefitsSection
        title="Why Multi-Storefront?"
        benefits={[
          { title: "Reduce Total Cost of Ownership", description: "One platform instead of multiple separate systems means lower licensing, infrastructure, and maintenance costs." },
          { title: "Launch New Markets Faster", description: "Clone an existing storefront and customize it for a new market in days, not months." },
          { title: "Consistent Operations", description: "Standardized workflows, integrations, and processes across all storefronts reduce training and operational complexity." },
          { title: "Unified Data", description: "All customer, order, and product data in one place enables cross-brand analytics and personalization." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "How many storefronts can I run?", answer: "There is no hard limit on the number of storefronts. Brands have successfully run 50+ storefronts from a single JioCommerce instance." },
          { question: "Can each storefront have its own domain?", answer: "Yes, each storefront can have its own custom domain (e.g., brand1.com, brand2.com) with separate SSL certificates and DNS configuration." },
          { question: "Is inventory shared across storefronts?", answer: "You can configure inventory sharing at the product level. Some products can be shared across all storefronts while others are exclusive to specific storefronts." },
          { question: "Can I have different pricing per storefront?", answer: "Yes, each storefront can have its own pricing rules, currency, tax configuration, and promotional offers independent of other storefronts." },
        ]}
      />
      <CTASection
        title="Launch Your Multi-Brand Strategy"
        subtitle="See how JioCommerce Multi-Storefront can power your entire brand portfolio from one platform."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
