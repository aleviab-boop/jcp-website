import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Globe, Layers, Palette, Zap, Shield, BarChart3, Users, RefreshCw, Code } from "lucide-react";

export default function MultiStorefront() {
  return (
    <SiteLayout>
      <Hero
        label="Multi-Storefront"
        heading="Launch Multiple Storefronts from"
        accentText="One Platform"
        subheading="Manage multiple brands, regions, and customer segments from a single commerce platform. Each storefront has its own identity, catalog, pricing, and promotions while sharing backend infrastructure."
        cta={{ label: "Explore Multi-Storefront", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        trustBadges={["50+ Storefronts Supported", "70% Ops Cost Reduction", "10x Faster Launch"]}
        imageUrl={heroImages["multi-storefront"]}
        imagePosition="right"
        background="gradient"
      />
      <RichIconSection
        label="Multi-Storefront Capabilities"
        heading="Everything you need to manage multiple brands and markets from a single admin."
        subheading="Everything you need to manage multiple brands and markets from a single admin."
        cards={[

        ]}
        columns={3}
        background="white"
      />
      <Metrics
        heading="Multi-Storefront Performance"
        subheading="Results from brands managing multiple storefronts on JioCommerce."
        metrics={[
          { value: "50+", label: "Storefronts Supported" },
          { value: "70%", label: "Ops Cost Reduction" },
          { value: "10x", label: "Faster Launch" },
          { value: "99.9%", label: "Uptime SLA" },
        ]}
        background="primary"
        columns={4}
      />
      <FeatureSplitSection
        heading="Why Multi-Storefront?"
        features={[
          { title: "Reduce Total Cost of Ownership", body: "One platform instead of multiple separate systems means lower licensing, infrastructure, and maintenance costs." },
          { title: "Launch New Markets Faster", body: "Clone an existing storefront and customize it for a new market in days, not months." },
          { title: "Consistent Operations", body: "Standardized workflows, integrations, and processes across all storefronts reduce training and operational complexity." },
          { title: "Unified Data", body: "All customer, order, and product data in one place enables cross-brand analytics and personalization." },
        ]}
        background="soft"
      />
      <FAQ
        heading="Frequently Asked Questions"
        items={[
          { question: "How many storefronts can I run?", answer: "There is no hard limit on the number of storefronts. Brands have successfully run 50+ storefronts from a single JioCommerce instance." },
          { question: "Can each storefront have its own domain?", answer: "Yes, each storefront can have its own custom domain (e.g., brand1.com, brand2.com) with separate SSL certificates and DNS configuration." },
          { question: "Is inventory shared across storefronts?", answer: "You can configure inventory sharing at the product level. Some products can be shared across all storefronts while others are exclusive to specific storefronts." },
          { question: "Can I have different pricing per storefront?", answer: "Yes, each storefront can have its own pricing rules, currency, tax configuration, and promotional offers independent of other storefronts." },
        ]}
        background="white"
      />
      <Banner
        variant="purple"
        heading="Launch Your Multi-Brand Strategy"
        subheading="See how JioCommerce Multi-Storefront can power your entire brand portfolio from one platform."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
