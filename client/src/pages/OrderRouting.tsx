import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Zap, Globe, BarChart3, Shield, RefreshCw, MapPin, Package, Clock, TrendingUp } from "lucide-react";

export default function OrderRouting() {
  return (
    <SiteLayout>
      <Hero
        label="Order Routing"
        title="Intelligent Order Routing for"
        accentText="Maximum Efficiency"
        subtext="Route every order to the optimal fulfillment node automatically. Reduce shipping costs, improve delivery speed, and maximize inventory utilization with AI-powered order routing."
        cta={{ label: "Explore Order Routing", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        trustBadges={["35% Shipping Cost Reduction", "2x Faster Delivery", "99% Routing Accuracy"]}
        imageUrl={heroImages["order-routing"]}
        imagePosition="right"
      />
      <RichIconSection
        label="Routing Capabilities"
        title="Every routing decision optimized for cost, speed, and customer experience."
        subtext="Every routing decision optimized for cost, speed, and customer experience."
        cards={[
          { icon: <Zap className="w-5 h-5" />, subtitle: "AI Routing Engine", body: "Evaluate inventory, proximity, carrier rates, and SLAs in milliseconds to select the optimal fulfillment node for every order." },
          { icon: <MapPin className="w-5 h-5" />, subtitle: "Proximity-Based Routing", body: "Route orders to the nearest fulfillment node with available stock to minimize transit time and shipping cost." },
          { icon: <Package className="w-5 h-5" />, subtitle: "Split-Order Logic", body: "Intelligently split orders across multiple nodes when needed, with configurable thresholds to balance cost and experience." },
          { icon: <Globe className="w-5 h-5" />, subtitle: "Dropship Support", body: "Include dropship vendors as fulfillment nodes with their own inventory feeds, routing rules, and SLA configurations." },
          { icon: <Clock className="w-5 h-5" />, subtitle: "SLA-Driven Routing", body: "Ensure you consistently meet delivery promises made at checkout by routing based on carrier SLAs and node capacity." },
          { icon: <TrendingUp className="w-5 h-5" />, subtitle: "Routing Analytics", body: "Track routing decisions, cost savings, SLA compliance, and node performance with real-time analytics and reporting." },
        ]}
      />
      <Metrics
        title="Order Routing Results"
        subheading="Measurable improvements from intelligent order routing."
        metrics={[
          { value: "35%", bodyCopy: "Shipping Cost Reduction" },
          { value: "2x", bodyCopy: "Faster Delivery" },
          { value: "99%", bodyCopy: "Routing Accuracy" },
          { value: "20%", bodyCopy: "Split Shipment Reduction" },
        ]}
      />
      <FeatureSplitSection
        heading="Why Intelligent Order Routing?"
        features={[
          { stepLabel: "Reduce Shipping Costs", body: "Proximity-based routing and multi-carrier rate shopping deliver significant reductions in average shipping cost per order." },
          { stepLabel: "Faster Delivery", body: "Routing to the closest fulfillment node with available inventory reduces transit times and improves customer satisfaction." },
          { stepLabel: "Better Inventory Utilization", body: "Distribute order volume across fulfillment nodes to balance inventory levels and reduce excess stock at any single location." },
          { stepLabel: "Meet Every Promise", body: "SLA-driven routing ensures you consistently meet the delivery promises made to customers at checkout." },
        ]}
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "How does the routing algorithm work?", answer: "Our routing engine evaluates each order against a configurable set of rules and priorities including inventory availability, proximity to customer, carrier rates, SLA requirements, and node capacity. The optimal node is selected in milliseconds." },
          { question: "Can I customize routing rules?", answer: "Yes, routing rules are fully configurable. You can set priorities, exclusions, capacity limits, and fallback logic for each fulfillment node. Rules can also be set by product category, customer segment, or order value." },
          { question: "How does split-order routing work?", answer: "When a single node doesn't have all items in an order, the system can split the order across multiple nodes. You can configure split order thresholds and preferences to balance customer experience against shipping costs." },
          { question: "Does it support dropship vendors?", answer: "Yes, dropship vendors can be included as fulfillment nodes with their own inventory feeds, routing rules, and SLA configurations." },
        ]}
      />
      <Banner
        type="purple"
        title="Optimize Every Order Route"
        subtext="See how intelligent order routing can reduce costs and improve delivery performance."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
