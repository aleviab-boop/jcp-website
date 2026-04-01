import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Database, RefreshCw, MapPin, BarChart3, Shield, Zap, Layers, Eye, Bell } from "lucide-react";

export default function InventoryAggregation() {
  return (
    <SiteLayout>
      <Hero
        label="Inventory Aggregation"
        title="Real-Time Inventory"
        accentText="Visibility"
        subtext="Aggregate inventory across warehouses, stores, marketplaces, and suppliers into a single source of truth. Prevent stockouts, reduce overstock, and optimize fulfillment."
        cta={{ label: "Get Started", href: "/contact-us" }}
        trustBadges={["99.5% Inventory Accuracy", "30% Stockout Reduction", "Real-time Sync Speed"]}
        imageUrl={heroImages["inventory-aggregation"]}
        imagePosition="right"
      />
      <RichIconSection
        label="Features"
        title="Unified Inventory Control"
        cards={[

        ]}
      />
      <Metrics
        title="Inventory Impact"
        metrics={[
          { value: "99.5%", bodyCopy: "Accuracy Rate" },
          { value: "30%", bodyCopy: "Fewer Stockouts" },
          { value: "20%", bodyCopy: "Less Overstock" },
          { value: "<1s", bodyCopy: "Sync Latency" },
        ]}
      />
      <FeatureSplitSection
        heading="Why Jio Commerce Inventory?"
        features={[
          { stepLabel: "Eliminate Overselling", body: "Real-time sync prevents selling products that are out of stock, reducing cancellations and improving customer trust." },
          { stepLabel: "Optimize Working Capital", body: "Better demand forecasting and inventory visibility reduce excess stock, freeing up capital for growth." },
          { stepLabel: "Faster Fulfillment", body: "Location-aware inventory enables intelligent order routing to the nearest fulfillment point for faster delivery." },
          { stepLabel: "Scale Seamlessly", body: "Add new warehouses, stores, and channels without complexity. The platform scales with your inventory network." },
        ]}
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "How quickly does inventory sync across channels?", answer: "Inventory updates propagate in sub-second time across all connected channels, ensuring real-time accuracy." },
          { question: "Can I set different safety stock levels per channel?", answer: "Yes, you can configure channel-specific safety stock, allocation rules, and buffer quantities." },
          { question: "What integrations are available?", answer: "Pre-built connectors for Shopify, Amazon, Flipkart, SAP, Oracle, and 100+ other platforms." },
          { question: "How does demand forecasting work?", answer: "ML models analyze historical sales, seasonality, trends, and external factors to predict demand at SKU-location level." },
        ]}
      />
      <Banner
        type="purple"
        title="Take Control of Your Inventory"
        subtext="See how real-time inventory aggregation can transform your operations."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
