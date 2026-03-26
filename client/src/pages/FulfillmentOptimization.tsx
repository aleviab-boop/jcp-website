import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Truck, Package, MapPin, Clock, BarChart3, RefreshCw, Zap, Shield, Store } from "lucide-react";

export default function FulfillmentOptimization() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Fulfillment Optimization"
        title="Intelligent"
        highlight="Fulfillment"
        subtitle="Optimize order fulfillment across warehouses, stores, and dark stores with AI-powered routing, real-time tracking, and automated exception handling."
        primaryCta={{ label: "Get Started", href: "/contact-us" }}
        stats={[
          { value: "30%", label: "Faster Delivery" },
          { value: "25%", label: "Cost Savings" },
          { value: "99%", label: "SLA Compliance" },
        ]}
          heroImageKey="fulfillment-optimization"
      />
      <FeatureGrid
        badge="Features"
        title="Smart Fulfillment Engine"
        features={[
          { icon: MapPin, title: "Intelligent Order Routing", description: "AI routes orders to the optimal fulfillment location based on proximity, inventory, cost, and delivery SLA requirements." },
          { icon: Store, title: "Ship-from-Store", description: "Turn every retail location into a fulfillment center for faster delivery and reduced shipping costs." },
          { icon: Package, title: "Split Shipment Optimization", description: "Intelligently split orders across locations when needed, with consolidated tracking for the customer." },
          { icon: Clock, title: "Same-Day & Next-Day", description: "Enable rapid delivery options with hyperlocal fulfillment from stores and dark stores near the customer." },
          { icon: Truck, title: "Carrier Allocation", description: "Automatically select the best carrier for each shipment based on cost, speed, and service quality." },
          { icon: RefreshCw, title: "Returns Management", description: "Streamlined reverse logistics with automated pickup, quality inspection, and inventory restocking." },
          { icon: BarChart3, title: "Fulfillment Analytics", description: "Track SLA compliance, cost per order, delivery speed, and fulfillment accuracy across all locations." },
          { icon: Zap, title: "Exception Handling", description: "Automated workflows for common exceptions like address issues, payment failures, and inventory shortages." },
          { icon: Shield, title: "Quality Assurance", description: "Built-in quality checks at every fulfillment stage with photo verification and customer confirmation." },
        ]}
      />
      <MetricsSection
        title="Fulfillment Impact"
        metrics={[
          { value: "30%", label: "Faster Delivery" },
          { value: "25%", label: "Cost Savings" },
          { value: "99%", label: "SLA Compliance" },
          { value: "95%", label: "First-Attempt Success" },
        ]}
      />
      <BenefitsSection
        title="Why Jio Commerce Fulfillment?"
        benefits={[
          { title: "Reduce Delivery Time", description: "Hyperlocal fulfillment from stores and dark stores cuts delivery time by up to 30%." },
          { title: "Lower Shipping Costs", description: "Intelligent routing and carrier selection reduce per-order shipping costs by 25%." },
          { title: "Improve Customer Satisfaction", description: "Faster delivery, accurate tracking, and seamless returns create loyal customers." },
          { title: "Scale Effortlessly", description: "Add new fulfillment nodes without complexity. The system adapts automatically." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "How does intelligent routing work?", answer: "The AI considers customer location, inventory availability, shipping cost, delivery SLA, and fulfillment capacity to select the optimal location for each order." },
          { question: "Can I enable ship-from-store?", answer: "Yes, any retail location can be activated as a fulfillment node with configurable capacity limits and operating hours." },
          { question: "What carriers are supported?", answer: "50+ carriers including Delhivery, BlueDart, DTDC, Shadowfax, and hyperlocal delivery partners." },
          { question: "How are returns handled?", answer: "Automated reverse logistics with customer-initiated returns, pickup scheduling, quality inspection, and inventory restocking." },
        ]}
      />
      <CTASection
        title="Optimize Your Fulfillment"
        subtitle="See how intelligent fulfillment can reduce costs and delight customers."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
