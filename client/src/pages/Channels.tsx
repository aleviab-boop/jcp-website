import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Globe, Smartphone, Store, ShoppingBag, MessageSquare, BarChart3 } from "lucide-react";

export default function Channels() {
  return (
    <SiteLayout>
      <Hero
        label="Omnichannel Commerce"
        title="Sell on Every"
        accentText="Channel"
        subtext="Reach customers wherever they shop — online, in-store, on marketplaces, social media, and emerging channels — all from a single platform."
        cta={{ label: "Get Started", href: "/contact-us" }}
        secondaryCta={{ label: "View Demo", href: "/contact-us" }}
        trustBadges={["20+ Channels", "50+ Marketplaces", "1B+ Customer Reach"]}
        imageUrl={heroImages["channels"]}
        imagePosition="right"
      />
      <RichIconSection
        label="Channels"
        title="Manage products, inventory, orders, and customers across all channels from a unified dashboard."
        subtext="Manage products, inventory, orders, and customers across all channels from a unified dashboard."
        cards={[
          { icon: <Globe className="w-5 h-5" />, subtitle: "Web & Mobile Commerce", body: "Launch high-performance storefronts with headless architecture, PWA support, and native mobile apps for iOS and Android." },
          { icon: <Store className="w-5 h-5" />, subtitle: "Physical Stores", body: "Connect in-store POS systems for unified inventory, click-and-collect, and a seamless omnichannel customer experience." },
          { icon: <ShoppingBag className="w-5 h-5" />, subtitle: "Marketplace Integration", body: "Sync products, inventory, and orders across 50+ marketplaces including Amazon, Flipkart, Myntra, and Meesho." },
          { icon: <MessageSquare className="w-5 h-5" />, subtitle: "Social Commerce", body: "Sell directly on Instagram, Facebook, WhatsApp, and YouTube with native shopping experiences and checkout." },
          { icon: <Smartphone className="w-5 h-5" />, subtitle: "Quick Commerce", body: "Enable 10-minute delivery through hyperlocal dark store networks with real-time slot management and routing." },
          { icon: <BarChart3 className="w-5 h-5" />, subtitle: "Channel Analytics", body: "Unified reporting across all channels with revenue attribution, conversion funnels, and cross-channel customer journeys." },
        ]}
      />
      <Metrics
        title="Channel Performance"
        metrics={[
          { value: "20+", bodyCopy: "Sales Channels" },
          { value: "50+", bodyCopy: "Marketplaces" },
          { value: "1B+", bodyCopy: "Customer Reach" },
          { value: "99.9%", bodyCopy: "Sync Accuracy" },
        ]}
      />
      <FeatureSplitSection
        heading="True Omnichannel Experience"
        features={[
          { stepLabel: "Unified Inventory", body: "Real-time inventory visibility across all channels prevents overselling and maximizes availability." },
          { stepLabel: "Consistent Pricing", body: "Manage pricing rules across channels with the flexibility to set channel-specific promotions." },
          { stepLabel: "Single Customer View", body: "Unified customer profiles across all touchpoints for personalized experiences everywhere." },
          { stepLabel: "Centralized Operations", body: "Manage all channels from one dashboard — no more juggling multiple platforms and logins." },
        ]}
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "Which marketplaces do you support?", answer: "We support 50+ marketplaces globally including Amazon, Flipkart, Myntra, Ajio, Nykaa, Meesho, and international marketplaces." },
          { question: "How is inventory managed across channels?", answer: "Real-time inventory synchronization with configurable allocation rules per channel, safety stock levels, and automatic rebalancing." },
          { question: "Can I have different pricing per channel?", answer: "Yes, you can set base prices and channel-specific markups, discounts, and promotional pricing with full control." },
        ]}
      />
      <Banner
        type="purple"
        title="Reach Customers Everywhere"
        subtext="Expand your reach across every sales channel with unified commerce operations."
        cta={{ label: "Schedule Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Learn More", href: "/ecommerce-solutions" }}
      />
    </SiteLayout>
  );
}
