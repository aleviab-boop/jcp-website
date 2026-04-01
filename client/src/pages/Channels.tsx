import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Globe, Smartphone, Store, ShoppingBag, MessageSquare, BarChart3 } from "lucide-react";

export default function Channels() {
  return (
    <SiteLayout>
      <Hero
        label="Omnichannel Commerce"
        heading="Sell on Every"
        accentText="Channel"
        subheading="Reach customers wherever they shop — online, in-store, on marketplaces, social media, and emerging channels — all from a single platform."
        cta={{ label: "Get Started", href: "/contact-us" }}
        secondaryCta={{ label: "View Demo", href: "/contact-us" }}
        trustBadges={["20+ Channels", "50+ Marketplaces", "1B+ Customer Reach"]}
        imageUrl={heroImages["channels"]}
        imagePosition="right"
        background="gradient"
      />
      <RichIconSection
        label="Channels"
        heading="Manage products, inventory, orders, and customers across all channels from a unified dashboard."
        subheading="Manage products, inventory, orders, and customers across all channels from a unified dashboard."
        cards={[

        ]}
        columns={3}
        background="white"
      />
      <Metrics
        heading="Channel Performance"
        metrics={[
          { value: "20+", label: "Sales Channels" },
          { value: "50+", label: "Marketplaces" },
          { value: "1B+", label: "Customer Reach" },
          { value: "99.9%", label: "Sync Accuracy" },
        ]}
        background="primary"
        columns={4}
      />
      <FeatureSplitSection
        heading="True Omnichannel Experience"
        features={[
          { title: "Unified Inventory", body: "Real-time inventory visibility across all channels prevents overselling and maximizes availability." },
          { title: "Consistent Pricing", body: "Manage pricing rules across channels with the flexibility to set channel-specific promotions." },
          { title: "Single Customer View", body: "Unified customer profiles across all touchpoints for personalized experiences everywhere." },
          { title: "Centralized Operations", body: "Manage all channels from one dashboard — no more juggling multiple platforms and logins." },
        ]}
        background="soft"
      />
      <FAQ
        heading="Frequently Asked Questions"
        items={[
          { question: "Which marketplaces do you support?", answer: "We support 50+ marketplaces globally including Amazon, Flipkart, Myntra, Ajio, Nykaa, Meesho, and international marketplaces." },
          { question: "How is inventory managed across channels?", answer: "Real-time inventory synchronization with configurable allocation rules per channel, safety stock levels, and automatic rebalancing." },
          { question: "Can I have different pricing per channel?", answer: "Yes, you can set base prices and channel-specific markups, discounts, and promotional pricing with full control." },
        ]}
        background="white"
      />
      <Banner
        variant="purple"
        heading="Reach Customers Everywhere"
        subheading="Expand your reach across every sales channel with unified commerce operations."
        cta={{ label: "Schedule Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Learn More", href: "/ecommerce-solutions" }}
      />
    </SiteLayout>
  );
}
