import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Layers, BarChart3, Globe, Zap, Shield, RefreshCw, Package, Truck, TrendingUp } from "lucide-react";

export default function SupplyChainLogistics() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Supply Chain & Logistics"
        title="Build a Resilient"
        highlight="Supply Chain"
        subtitle="End-to-end supply chain visibility and optimization from supplier to customer. Reduce stockouts, minimize excess inventory, and build a supply chain that adapts to disruption."
        primaryCta={{ label: "Explore Supply Chain", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        stats={[
          { value: "98%", label: "Order Fill Rate" },
          { value: "30%", label: "Inventory Reduction" },
          { value: "25%", label: "Supply Chain Cost Savings" },
        ]}
          heroImageKey="supply-chain"
      />
      <FeatureGrid
        badge="Supply Chain Capabilities"
        title="Complete Supply Chain Visibility & Control"
        subtitle="From demand forecasting to last-mile delivery, optimize every link in your supply chain."
        features={[
          { icon: TrendingUp, title: "Demand Forecasting", description: "AI-powered demand forecasting uses historical sales, seasonality, promotions, and external signals to predict future demand with 95%+ accuracy." },
          { icon: Package, title: "Inventory Optimization", description: "Dynamic safety stock calculations and reorder point optimization ensure you have the right inventory at the right location without excess." },
          { icon: Globe, title: "Supplier Management", description: "Centralized supplier portal for purchase orders, delivery confirmations, quality documentation, and performance scorecards." },
          { icon: Layers, title: "Multi-Echelon Planning", description: "Optimize inventory across the entire network—suppliers, DCs, regional warehouses, and stores—with network-wide visibility and planning." },
          { icon: BarChart3, title: "Supply Chain Analytics", description: "Real-time dashboards and reports on fill rates, lead times, supplier performance, and inventory turns across the entire supply chain." },
          { icon: Zap, title: "Automated Replenishment", description: "Rules-based and AI-driven replenishment triggers automatically generate purchase orders when inventory falls below optimal levels." },
          { icon: Shield, title: "Risk Management", description: "Identify supply chain risks—single-source suppliers, long lead times, geographic concentration—and model mitigation scenarios." },
          { icon: Truck, title: "Inbound Logistics", description: "Manage inbound freight from suppliers with appointment scheduling, ASN processing, and receiving workflows." },
          { icon: RefreshCw, title: "Reverse Supply Chain", description: "Optimize the reverse flow of returned goods from customers back through the supply chain for restocking, refurbishment, or disposal." },
        ]}
      />
      <MetricsSection
        title="Supply Chain Performance Results"
        subtitle="Measurable improvements in supply chain operations with JioCommerce."
        metrics={[
          { value: "98%", label: "Order Fill Rate" },
          { value: "30%", label: "Inventory Reduction" },
          { value: "95%+", label: "Forecast Accuracy" },
          { value: "25%", label: "Cost Savings" },
        ]}
      />
      <BenefitsSection
        title="Why JioCommerce Supply Chain?"
        benefits={[
          { title: "Eliminate Stockouts", description: "AI-powered forecasting and automated replenishment ensure you never run out of your best-selling products." },
          { title: "Reduce Excess Inventory", description: "Optimize safety stock levels and reorder points to minimize working capital tied up in excess inventory." },
          { title: "Build Resilience", description: "Multi-supplier strategies and risk modeling help you build a supply chain that can withstand disruption." },
          { title: "Improve Supplier Relationships", description: "Collaborative supplier portal and performance scorecards build stronger, more reliable supplier partnerships." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "How accurate is the demand forecasting?", answer: "Our AI forecasting models achieve 95%+ accuracy for most product categories. Accuracy improves over time as the model learns your specific demand patterns, seasonality, and promotional effects." },
          { question: "Can it handle seasonal businesses?", answer: "Yes, our forecasting models are specifically designed to handle strong seasonality, holiday peaks, and promotional events. You can also manually adjust forecasts based on business knowledge." },
          { question: "How does supplier collaboration work?", answer: "Suppliers get a dedicated portal where they can view purchase orders, confirm deliveries, upload ASNs and quality documents, and see their performance scorecards." },
          { question: "Does it integrate with our ERP?", answer: "Yes, we have pre-built integrations with SAP, Oracle, Microsoft Dynamics, and other major ERPs for bidirectional data sync of purchase orders, inventory, and supplier data." },
        ]}
      />
      <CTASection
        title="Build a Resilient Supply Chain"
        subtitle="See how JioCommerce can help you optimize inventory, reduce costs, and build supply chain resilience."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
