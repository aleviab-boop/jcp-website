import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Globe, CreditCard, Languages, Truck, Shield, BarChart3, MapPin, Scale, FileText } from "lucide-react";

export default function GlobalCommerce() {
  return (
    <SiteLayout>
      <Hero
        label="Global Commerce"
        heading="Sell Globally,"
        accentText="Operate Locally"
        subheading="Expand into international markets with multi-currency, multi-language, and cross-border commerce capabilities. Localize experiences while maintaining centralized control."
        cta={{ label: "Go Global", href: "/contact-us" }}
        trustBadges={["50+ Countries", "30+ Currencies", "20+ Languages"]}
        imageUrl={heroImages["global-commerce"]}
        imagePosition="right"
        background="gradient"
      />
      <RichIconSection
        label="Features"
        heading="Complete Cross-Border Commerce"
        cards={[
          { icon: <CreditCard className="w-5 h-5" />, title: "Multi-Currency Pricing", body: "Set prices in local currencies with automatic exchange rate updates, rounding rules, and currency-specific promotions." },
          { icon: <Languages className="w-5 h-5" />, title: "Multi-Language Content", body: "Manage product content, marketing, and customer communications in 20+ languages with translation workflows." },
          { icon: <Truck className="w-5 h-5" />, title: "International Shipping", body: "Integrated cross-border logistics with carrier rate shopping, customs documentation, and duty calculation." },
          { icon: <Scale className="w-5 h-5" />, title: "Tax & Compliance", body: "Automated tax calculation for international transactions with VAT, GST, and customs duty compliance." },
          { icon: <MapPin className="w-5 h-5" />, title: "Geo-Targeted Experiences", body: "Deliver localized storefronts with region-specific catalogs, pricing, promotions, and payment methods." },
          { icon: <Shield className="w-5 h-5" />, title: "Data Privacy Compliance", body: "Built-in GDPR, CCPA, and regional data privacy compliance with consent management and data residency options." },
          { icon: <FileText className="w-5 h-5" />, title: "Customs Documentation", body: "Automated generation of commercial invoices, packing lists, and customs declarations for smooth border clearance." },
          { icon: <BarChart3 className="w-5 h-5" />, title: "Market Analytics", body: "Performance analytics by country, region, and market to identify growth opportunities and optimize strategies." },
          { icon: <Globe className="w-5 h-5" />, title: "Local Payment Methods", body: "Support for 200+ local payment methods including regional wallets, bank transfers, and BNPL options." },
        ]}
        columns={3}
        background="white"
      />
      <FeatureSplitSection
        heading="Why Go Global with Jio Commerce?"
        features={[
          { title: "Faster Market Entry", body: "Launch in new markets in weeks with pre-built localization templates and regional payment integrations." },
          { title: "Centralized Control", body: "Manage all markets from a single dashboard while maintaining local flexibility for pricing and content." },
          { title: "Compliance Built-In", body: "Automated tax, privacy, and trade compliance reduces legal risk and operational overhead." },
          { title: "Local Customer Experience", body: "Deliver native-feeling experiences with local language, currency, payment methods, and shipping options." },
        ]}
        background="soft"
      />
      <FAQ
        heading="Frequently Asked Questions"
        items={[
          { question: "How many countries do you support?", answer: "We support selling in 50+ countries with localized payment methods, tax compliance, and shipping integrations." },
          { question: "How are exchange rates handled?", answer: "Exchange rates are updated automatically with configurable rounding rules. You can also set fixed rates for specific currencies." },
          { question: "What about international returns?", answer: "We support international returns with local return addresses, automated customs documentation, and multi-currency refund processing." },
          { question: "Is data residency supported?", answer: "Yes, we offer data residency options for EU, US, and APAC regions to comply with local data protection regulations." },
        ]}
        background="white"
      />
      <Banner
        variant="purple"
        heading="Expand Your Global Footprint"
        subheading="See how our cross-border commerce platform can help you sell in 50+ countries."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
