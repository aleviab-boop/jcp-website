import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Globe, Smartphone, Store, ShoppingBag, MessageSquare, BarChart3 } from "lucide-react";

export default function Channels() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Omnichannel Commerce"
        title="Sell on Every"
        highlight="Channel"
        subtitle="Reach customers wherever they shop — online, in-store, on marketplaces, social media, and emerging channels — all from a single platform."
        primaryCta={{ label: "Get Started", href: "/contact-us" }}
        secondaryCta={{ label: "View Demo", href: "/contact-us" }}
        stats={[
          { value: "20+", label: "Channels" },
          { value: "50+", label: "Marketplaces" },
          { value: "1B+", label: "Customer Reach" },
        ]}
        gradient="blue"
          heroImageKey="channels"
      />
      <FeatureGrid
        badge="Channels"
        title="One Platform, Every Channel"
        subtitle="Manage products, inventory, orders, and customers across all channels from a unified dashboard."
        features={[
          { icon: Globe, title: "Web Stores", description: "Beautiful, high-performance web stores with headless commerce, PWA support, and global CDN delivery." },
          { icon: Smartphone, title: "Mobile Commerce", description: "Native mobile apps and progressive web apps optimized for mobile shopping with push notifications." },
          { icon: Store, title: "Physical Retail", description: "POS systems, endless aisle, and clienteling tools that bridge online and offline experiences." },
          { icon: ShoppingBag, title: "Marketplaces", description: "Sell on Amazon, Flipkart, Myntra, and 50+ marketplaces with automated listing and order sync." },
          { icon: MessageSquare, title: "Social Commerce", description: "Sell directly on Instagram, Facebook, WhatsApp, and other social platforms with integrated checkout." },
          { icon: BarChart3, title: "Unified Analytics", description: "Cross-channel analytics that give you a complete picture of customer behavior and sales performance." },
        ]}
      />
      <BenefitsSection
        title="True Omnichannel Experience"
        benefits={[
          { title: "Unified Inventory", description: "Real-time inventory visibility across all channels prevents overselling and maximizes availability." },
          { title: "Consistent Pricing", description: "Manage pricing rules across channels with the flexibility to set channel-specific promotions." },
          { title: "Single Customer View", description: "Unified customer profiles across all touchpoints for personalized experiences everywhere." },
          { title: "Centralized Operations", description: "Manage all channels from one dashboard — no more juggling multiple platforms and logins." },
        ]}
      />
      <MetricsSection
        title="Channel Performance"
        metrics={[
          { value: "20+", label: "Sales Channels" },
          { value: "50+", label: "Marketplaces" },
          { value: "1B+", label: "Customer Reach" },
          { value: "99.9%", label: "Sync Accuracy" },
        ]}
      />
      <FAQSection faqs={[
        { question: "Which marketplaces do you support?", answer: "We support 50+ marketplaces globally including Amazon, Flipkart, Myntra, Ajio, Nykaa, Meesho, and international marketplaces." },
        { question: "How is inventory managed across channels?", answer: "Real-time inventory synchronization with configurable allocation rules per channel, safety stock levels, and automatic rebalancing." },
        { question: "Can I have different pricing per channel?", answer: "Yes, you can set base prices and channel-specific markups, discounts, and promotional pricing with full control." },
      ]} />
      <CTASection
        title="Reach Customers Everywhere"
        subtitle="Expand your reach across every sales channel with unified commerce operations."
        primaryCta={{ label: "Schedule Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Learn More", href: "/ecommerce-solutions" }}
      />
    </SiteLayout>
  );
}
