import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Globe, CreditCard, Languages, Truck, Shield, BarChart3, MapPin, Scale, FileText } from "lucide-react";

export default function GlobalCommerce() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Global Commerce"
        title="Sell Globally,"
        highlight="Operate Locally"
        subtitle="Expand into international markets with multi-currency, multi-language, and cross-border commerce capabilities. Localize experiences while maintaining centralized control."
        primaryCta={{ label: "Go Global", href: "/contact-us" }}
        stats={[
          { value: "50+", label: "Countries" },
          { value: "30+", label: "Currencies" },
          { value: "20+", label: "Languages" },
        ]}
          heroImageKey="global-commerce"
      />
      <FeatureGrid
        badge="Features"
        title="Complete Cross-Border Commerce"
        features={[
          { icon: CreditCard, title: "Multi-Currency Pricing", description: "Set prices in local currencies with automatic exchange rate updates, rounding rules, and currency-specific promotions." },
          { icon: Languages, title: "Multi-Language Content", description: "Manage product content, marketing, and customer communications in 20+ languages with translation workflows." },
          { icon: Truck, title: "International Shipping", description: "Integrated cross-border logistics with carrier rate shopping, customs documentation, and duty calculation." },
          { icon: Scale, title: "Tax & Compliance", description: "Automated tax calculation for international transactions with VAT, GST, and customs duty compliance." },
          { icon: MapPin, title: "Geo-Targeted Experiences", description: "Deliver localized storefronts with region-specific catalogs, pricing, promotions, and payment methods." },
          { icon: Shield, title: "Data Privacy Compliance", description: "Built-in GDPR, CCPA, and regional data privacy compliance with consent management and data residency options." },
          { icon: FileText, title: "Customs Documentation", description: "Automated generation of commercial invoices, packing lists, and customs declarations for smooth border clearance." },
          { icon: BarChart3, title: "Market Analytics", description: "Performance analytics by country, region, and market to identify growth opportunities and optimize strategies." },
          { icon: Globe, title: "Local Payment Methods", description: "Support for 200+ local payment methods including regional wallets, bank transfers, and BNPL options." },
        ]}
      />
      <BenefitsSection
        title="Why Go Global with Jio Commerce?"
        benefits={[
          { title: "Faster Market Entry", description: "Launch in new markets in weeks with pre-built localization templates and regional payment integrations." },
          { title: "Centralized Control", description: "Manage all markets from a single dashboard while maintaining local flexibility for pricing and content." },
          { title: "Compliance Built-In", description: "Automated tax, privacy, and trade compliance reduces legal risk and operational overhead." },
          { title: "Local Customer Experience", description: "Deliver native-feeling experiences with local language, currency, payment methods, and shipping options." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "How many countries do you support?", answer: "We support selling in 50+ countries with localized payment methods, tax compliance, and shipping integrations." },
          { question: "How are exchange rates handled?", answer: "Exchange rates are updated automatically with configurable rounding rules. You can also set fixed rates for specific currencies." },
          { question: "What about international returns?", answer: "We support international returns with local return addresses, automated customs documentation, and multi-currency refund processing." },
          { question: "Is data residency supported?", answer: "Yes, we offer data residency options for EU, US, and APAC regions to comply with local data protection regulations." },
        ]}
      />
      <CTASection
        title="Expand Your Global Footprint"
        subtitle="See how our cross-border commerce platform can help you sell in 50+ countries."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
