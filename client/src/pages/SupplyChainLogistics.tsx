import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { TrendingUp, Package, Globe, Layers, BarChart3, Zap, Shield, Truck, RefreshCw } from "lucide-react";

export default function SupplyChainLogistics() {
  return (
    <SiteLayout>
      <Hero
        label="Supply Chain & Logistics"
        title="Resilient Supply Chain,"
        accentText="Optimized Logistics"
        subtext="End-to-end supply chain visibility and optimization from demand forecasting to last-mile delivery. Reduce costs, prevent stockouts, and build a supply chain that scales with your business."
        cta={{ label: "Explore Supply Chain", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
        trustBadges={["98% Order Fill Rate", "30% Inventory Reduction", "25% Supply Chain Cost Savings"]}
        imageUrl={heroImages["supply-chain"]}
        imagePosition="right"
      />
      <RichIconSection
        label="Supply Chain Capabilities"
        title="Complete Supply Chain Visibility & Control"
        subtext="From demand forecasting to last-mile delivery, optimize every link in your supply chain."
        cards={[
          { icon: <TrendingUp className="w-5 h-5" />, subtitle: "Demand Forecasting", body: "AI-powered demand forecasting uses historical sales, seasonality, promotions, and external signals to predict future demand with 95%+ accuracy." },
          { icon: <Package className="w-5 h-5" />, subtitle: "Inventory Optimization", body: "Dynamic safety stock calculations and reorder point optimization ensure you have the right inventory at the right location without excess." },
          { icon: <Globe className="w-5 h-5" />, subtitle: "Supplier Management", body: "Centralized supplier portal for purchase orders, delivery confirmations, quality documentation, and performance scorecards." },
          { icon: <Layers className="w-5 h-5" />, subtitle: "Multi-Echelon Planning", body: "Optimize inventory across the entire network—suppliers, DCs, regional warehouses, and stores—with network-wide visibility and planning." },
          { icon: <BarChart3 className="w-5 h-5" />, subtitle: "Supply Chain Analytics", body: "Real-time dashboards and reports on fill rates, lead times, supplier performance, and inventory turns across the entire supply chain." },
          { icon: <Zap className="w-5 h-5" />, subtitle: "Automated Replenishment", body: "Rules-based and AI-driven replenishment triggers automatically generate purchase orders when inventory falls below optimal levels." },
          { icon: <Shield className="w-5 h-5" />, subtitle: "Risk Management", body: "Identify supply chain risks—single-source suppliers, long lead times, geographic concentration—and model mitigation scenarios." },
          { icon: <Truck className="w-5 h-5" />, subtitle: "Inbound Logistics", body: "Manage inbound freight from suppliers with appointment scheduling, ASN processing, and receiving workflows." },
          { icon: <RefreshCw className="w-5 h-5" />, subtitle: "Reverse Supply Chain", body: "Optimize the reverse flow of returned goods from customers back through the supply chain for restocking, refurbishment, or disposal." },
        ]}
      />
      <Metrics
        title="Supply Chain Performance Results"
        subheading="Measurable improvements in supply chain operations with JioCommerce."
        metrics={[
          { value: "98%", bodyCopy: "Order Fill Rate" },
          { value: "30%", bodyCopy: "Inventory Reduction" },
          { value: "95%+", bodyCopy: "Forecast Accuracy" },
          { value: "25%", bodyCopy: "Cost Savings" },
        ]}
      />
      <FeatureSplitSection
        heading="Why JioCommerce Supply Chain?"
        features={[
          { stepLabel: "Eliminate Stockouts", body: "AI-powered forecasting and automated replenishment ensure you never run out of your best-selling products." },
          { stepLabel: "Reduce Excess Inventory", body: "Optimize safety stock levels and reorder points to minimize working capital tied up in excess inventory." },
          { stepLabel: "Build Resilience", body: "Multi-supplier strategies and risk modeling help you build a supply chain that can withstand disruption." },
          { stepLabel: "Improve Supplier Relationships", body: "Collaborative supplier portal and performance scorecards build stronger, more reliable supplier partnerships." },
        ]}
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "How accurate is the demand forecasting?", answer: "Our AI forecasting models achieve 95%+ accuracy for most product categories. Accuracy improves over time as the model learns your specific demand patterns, seasonality, and promotional effects." },
          { question: "Can it handle seasonal businesses?", answer: "Yes, our forecasting models are specifically designed to handle strong seasonality, holiday peaks, and promotional events. You can also manually adjust forecasts based on business knowledge." },
          { question: "How does supplier collaboration work?", answer: "Suppliers get a dedicated portal where they can view purchase orders, confirm deliveries, upload ASNs and quality documents, and see their performance scorecards." },
          { question: "Does it integrate with our ERP?", answer: "Yes, we have pre-built integrations with SAP, Oracle, Microsoft Dynamics, and other major ERPs for bidirectional data sync of purchase orders, inventory, and supplier data." },
        ]}
      />
      <Banner
        type="purple"
        title="Build a Resilient Supply Chain"
        subtext="See how JioCommerce can help you optimize inventory, reduce costs, and build supply chain resilience."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
