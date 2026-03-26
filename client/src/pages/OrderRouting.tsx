import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Zap, Globe, BarChart3, Shield, RefreshCw, MapPin, Package, Clock, TrendingUp } from "lucide-react";

export default function OrderRouting() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Order Routing"
        title="Intelligent Order Routing for"
        highlight="Maximum Efficiency"
        subtitle="Route every order to the optimal fulfillment node automatically. Reduce shipping costs, improve delivery speed, and maximize inventory utilization with AI-powered order routing."
        primaryCta={{ label: "Explore Order Routing", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        stats={[
          { value: "35%", label: "Shipping Cost Reduction" },
          { value: "2x", label: "Faster Delivery" },
          { value: "99%", label: "Routing Accuracy" },
        ]}
          heroImageKey="order-routing"
      />
      <FeatureGrid
        badge="Routing Capabilities"
        title="Smart Order Routing Engine"
        subtitle="Every routing decision optimized for cost, speed, and customer experience."
        features={[
          { icon: Zap, title: "AI-Powered Routing", description: "Machine learning models analyze inventory, proximity, carrier rates, and SLA requirements to automatically select the optimal fulfillment node for every order." },
          { icon: Globe, title: "Multi-Node Fulfillment", description: "Route orders to DCs, stores, dropship vendors, or 3PLs based on availability and cost. Split orders across multiple locations when needed." },
          { icon: MapPin, title: "Proximity-Based Routing", description: "Minimize shipping distance by routing to the fulfillment node closest to the customer, reducing both cost and delivery time." },
          { icon: Package, title: "Inventory-Aware Routing", description: "Real-time inventory visibility ensures orders are only routed to locations with confirmed stock, eliminating split shipments and backorders." },
          { icon: Clock, title: "SLA-Driven Decisions", description: "Guarantee delivery promises by routing based on carrier transit times and cutoff schedules to meet same-day, next-day, or standard delivery commitments." },
          { icon: TrendingUp, title: "Cost Optimization", description: "Multi-carrier rate shopping at the routing stage selects the most cost-effective carrier for each shipment without compromising delivery speed." },
          { icon: Shield, title: "Fallback Rules", description: "Configurable fallback routing rules ensure every order gets fulfilled even when primary fulfillment nodes are unavailable or at capacity." },
          { icon: RefreshCw, title: "Dynamic Rerouting", description: "Automatically reroute orders when exceptions occur—stockouts, capacity constraints, carrier delays—to maintain delivery commitments." },
          { icon: BarChart3, title: "Routing Analytics", description: "Detailed reporting on routing decisions, cost savings, and fulfillment performance to continuously optimize your routing strategy." },
        ]}
      />
      <MetricsSection
        title="Order Routing Results"
        subtitle="Measurable improvements from intelligent order routing."
        metrics={[
          { value: "35%", label: "Shipping Cost Reduction" },
          { value: "2x", label: "Faster Delivery" },
          { value: "99%", label: "Routing Accuracy" },
          { value: "20%", label: "Split Shipment Reduction" },
        ]}
      />
      <BenefitsSection
        title="Why Intelligent Order Routing?"
        benefits={[
          { title: "Reduce Shipping Costs", description: "Proximity-based routing and multi-carrier rate shopping deliver significant reductions in average shipping cost per order." },
          { title: "Faster Delivery", description: "Routing to the closest fulfillment node with available inventory reduces transit times and improves customer satisfaction." },
          { title: "Better Inventory Utilization", description: "Distribute order volume across fulfillment nodes to balance inventory levels and reduce excess stock at any single location." },
          { title: "Meet Every Promise", description: "SLA-driven routing ensures you consistently meet the delivery promises made to customers at checkout." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "How does the routing algorithm work?", answer: "Our routing engine evaluates each order against a configurable set of rules and priorities including inventory availability, proximity to customer, carrier rates, SLA requirements, and node capacity. The optimal node is selected in milliseconds." },
          { question: "Can I customize routing rules?", answer: "Yes, routing rules are fully configurable. You can set priorities, exclusions, capacity limits, and fallback logic for each fulfillment node. Rules can also be set by product category, customer segment, or order value." },
          { question: "How does split-order routing work?", answer: "When a single node doesn't have all items in an order, the system can split the order across multiple nodes. You can configure split order thresholds and preferences to balance customer experience against shipping costs." },
          { question: "Does it support dropship vendors?", answer: "Yes, dropship vendors can be included as fulfillment nodes with their own inventory feeds, routing rules, and SLA configurations." },
        ]}
      />
      <CTASection
        title="Optimize Every Order Route"
        subtitle="See how intelligent order routing can reduce costs and improve delivery performance."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
