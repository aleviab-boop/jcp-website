import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Truck, Package, MapPin, Clock, BarChart3, RefreshCw, Zap, Shield, Store } from "lucide-react";

export default function FulfillmentOptimization() {
  return (
    <SiteLayout>
      <Hero
        label="Fulfillment Optimization"
        heading="Intelligent"
        accentText="Fulfillment"
        subheading="Optimize order fulfillment across warehouses, stores, and dark stores with AI-powered routing, real-time tracking, and automated exception handling."
        cta={{ label: "Get Started", href: "/contact-us" }}
        trustBadges={["30% Faster Delivery", "25% Cost Savings", "99% SLA Compliance"]}
        imageUrl={heroImages["fulfillment-optimization"]}
        imagePosition="right"
        background="gradient"
      />
      <RichIconSection
        label="Features"
        heading="Smart Fulfillment Engine"
        cards={[
          { icon: <MapPin className="w-5 h-5" />, title: "Intelligent Order Routing", body: "AI routes orders to the optimal fulfillment location based on proximity, inventory, cost, and delivery SLA requirements." },
          { icon: <Store className="w-5 h-5" />, title: "Ship-from-Store", body: "Turn every retail location into a fulfillment center for faster delivery and reduced shipping costs." },
          { icon: <Package className="w-5 h-5" />, title: "Split Shipment Optimization", body: "Intelligently split orders across locations when needed, with consolidated tracking for the customer." },
          { icon: <Clock className="w-5 h-5" />, title: "Same-Day & Next-Day", body: "Enable rapid delivery options with hyperlocal fulfillment from stores and dark stores near the customer." },
          { icon: <Truck className="w-5 h-5" />, title: "Carrier Allocation", body: "Automatically select the best carrier for each shipment based on cost, speed, and service quality." },
          { icon: <RefreshCw className="w-5 h-5" />, title: "Returns Management", body: "Streamlined reverse logistics with automated pickup, quality inspection, and inventory restocking." },
          { icon: <BarChart3 className="w-5 h-5" />, title: "Fulfillment Analytics", body: "Track SLA compliance, cost per order, delivery speed, and fulfillment accuracy across all locations." },
          { icon: <Zap className="w-5 h-5" />, title: "Exception Handling", body: "Automated workflows for common exceptions like address issues, payment failures, and inventory shortages." },
          { icon: <Shield className="w-5 h-5" />, title: "Quality Assurance", body: "Built-in quality checks at every fulfillment stage with photo verification and customer confirmation." },
        ]}
        columns={3}
        background="white"
      />
      <Metrics
        heading="Fulfillment Impact"
        metrics={[
          { value: "30%", label: "Faster Delivery" },
          { value: "25%", label: "Cost Savings" },
          { value: "99%", label: "SLA Compliance" },
          { value: "95%", label: "First-Attempt Success" },
        ]}
        background="primary"
        columns={4}
      />
      <FeatureSplitSection
        heading="Why Jio Commerce Fulfillment?"
        features={[
          { title: "Reduce Delivery Time", body: "Hyperlocal fulfillment from stores and dark stores cuts delivery time by up to 30%." },
          { title: "Lower Shipping Costs", body: "Intelligent routing and carrier selection reduce per-order shipping costs by 25%." },
          { title: "Improve Customer Satisfaction", body: "Faster delivery, accurate tracking, and seamless returns create loyal customers." },
          { title: "Scale Effortlessly", body: "Add new fulfillment nodes without complexity. The system adapts automatically." },
        ]}
        background="soft"
      />
      <FAQ
        heading="Frequently Asked Questions"
        items={[
          { question: "How does intelligent routing work?", answer: "The AI considers customer location, inventory availability, shipping cost, delivery SLA, and fulfillment capacity to select the optimal location for each order." },
          { question: "Can I enable ship-from-store?", answer: "Yes, any retail location can be activated as a fulfillment node with configurable capacity limits and operating hours." },
          { question: "What carriers are supported?", answer: "50+ carriers including Delhivery, BlueDart, DTDC, Shadowfax, and hyperlocal delivery partners." },
          { question: "How are returns handled?", answer: "Automated reverse logistics with customer-initiated returns, pickup scheduling, quality inspection, and inventory restocking." },
        ]}
        background="white"
      />
      <Banner
        variant="purple"
        heading="Optimize Your Fulfillment"
        subheading="See how intelligent fulfillment can reduce costs and delight customers."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
