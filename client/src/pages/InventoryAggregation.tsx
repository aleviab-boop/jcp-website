import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Database, RefreshCw, MapPin, BarChart3, Shield, Zap, Layers, Eye, Bell } from "lucide-react";

export default function InventoryAggregation() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Inventory Aggregation"
        title="Real-Time Inventory"
        highlight="Visibility"
        subtitle="Aggregate inventory across warehouses, stores, marketplaces, and suppliers into a single source of truth. Prevent stockouts, reduce overstock, and optimize fulfillment."
        primaryCta={{ label: "Get Started", href: "/contact-us" }}
        stats={[
          { value: "99.5%", label: "Inventory Accuracy" },
          { value: "30%", label: "Stockout Reduction" },
          { value: "Real-time", label: "Sync Speed" },
        ]}
          heroImageKey="inventory-aggregation"
      />
      <FeatureGrid
        badge="Features"
        title="Unified Inventory Control"
        features={[
          { icon: Database, title: "Single Source of Truth", description: "Consolidate inventory from all locations—warehouses, stores, 3PLs, and marketplaces—into one real-time view." },
          { icon: RefreshCw, title: "Real-Time Synchronization", description: "Sub-second inventory updates across all channels ensuring accurate availability and preventing overselling." },
          { icon: MapPin, title: "Location-Based Inventory", description: "Track stock at every location with granular visibility into bin-level, zone-level, and facility-level inventory." },
          { icon: BarChart3, title: "Demand Forecasting", description: "AI-powered demand predictions that help you maintain optimal stock levels and plan replenishment proactively." },
          { icon: Bell, title: "Smart Alerts", description: "Automated low-stock alerts, reorder point notifications, and anomaly detection for unusual inventory movements." },
          { icon: Eye, title: "Available-to-Promise", description: "Real-time ATP calculations that consider committed inventory, in-transit stock, and safety stock across all channels." },
          { icon: Layers, title: "Multi-Channel Allocation", description: "Allocate inventory across channels with configurable rules, safety stock buffers, and priority-based distribution." },
          { icon: Shield, title: "Audit & Compliance", description: "Complete audit trails for every inventory movement with cycle count management and variance reporting." },
          { icon: Zap, title: "API-First Architecture", description: "RESTful APIs for real-time inventory queries, updates, and webhooks for event-driven inventory management." },
        ]}
      />
      <MetricsSection
        title="Inventory Impact"
        metrics={[
          { value: "99.5%", label: "Accuracy Rate" },
          { value: "30%", label: "Fewer Stockouts" },
          { value: "20%", label: "Less Overstock" },
          { value: "<1s", label: "Sync Latency" },
        ]}
      />
      <BenefitsSection
        title="Why Jio Commerce Inventory?"
        benefits={[
          { title: "Eliminate Overselling", description: "Real-time sync prevents selling products that are out of stock, reducing cancellations and improving customer trust." },
          { title: "Optimize Working Capital", description: "Better demand forecasting and inventory visibility reduce excess stock, freeing up capital for growth." },
          { title: "Faster Fulfillment", description: "Location-aware inventory enables intelligent order routing to the nearest fulfillment point for faster delivery." },
          { title: "Scale Seamlessly", description: "Add new warehouses, stores, and channels without complexity. The platform scales with your inventory network." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "How quickly does inventory sync across channels?", answer: "Inventory updates propagate in sub-second time across all connected channels, ensuring real-time accuracy." },
          { question: "Can I set different safety stock levels per channel?", answer: "Yes, you can configure channel-specific safety stock, allocation rules, and buffer quantities." },
          { question: "What integrations are available?", answer: "Pre-built connectors for Shopify, Amazon, Flipkart, SAP, Oracle, and 100+ other platforms." },
          { question: "How does demand forecasting work?", answer: "ML models analyze historical sales, seasonality, trends, and external factors to predict demand at SKU-location level." },
        ]}
      />
      <CTASection
        title="Take Control of Your Inventory"
        subtitle="See how real-time inventory aggregation can transform your operations."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
