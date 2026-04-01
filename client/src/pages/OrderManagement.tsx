import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Package, BarChart3, Truck, RefreshCw, Globe, Zap, Shield, Clock, Search, Bell } from "lucide-react";

export default function OrderManagement() {
  return (
    <SiteLayout>
      <Hero
        label="Order Management"
        title="Intelligent Order Management for"
        accentText="Omnichannel Commerce"
        subtext="Route, fulfill, and manage every order intelligently across all channels. Reduce costs, improve delivery speed, and delight customers with real-time visibility."
        cta={{ label: "Explore Order Management", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        trustBadges={["99.9% Order Accuracy", "35% Faster Fulfillment", "20% Cost Reduction"]}
        imageUrl={heroImages["order-management"]}
        imagePosition="right"
      />
      <RichIconSection
        label="Core Capabilities"
        title="From placement to delivery, manage every step with precision and intelligence."
        subtext="From placement to delivery, manage every step with precision and intelligence."
        cards={[

        ]}
      />
      <Metrics
        title="Proven Order Management Results"
        subheading="Real outcomes from brands using JioCommerce Order Management."
        metrics={[
          { value: "99.9%", bodyCopy: "Order Accuracy" },
          { value: "35%", bodyCopy: "Faster Fulfillment" },
          { value: "20%", bodyCopy: "Cost Reduction" },
          { value: "4.8★", bodyCopy: "Customer Rating" },
        ]}
      />
      <FeatureSplitSection
        heading="Why JioCommerce Order Management?"
        features={[
          { stepLabel: "Reduce Fulfillment Costs", body: "Intelligent routing minimizes shipping costs by selecting the closest fulfillment center with available inventory." },
          { stepLabel: "Improve Customer Experience", body: "Proactive notifications and real-time tracking keep customers informed and reduce WISMO (Where Is My Order) calls." },
          { stepLabel: "Scale Without Complexity", body: "Handle peak volumes effortlessly with auto-scaling infrastructure and intelligent queue management." },
          { stepLabel: "Unified Operations", body: "One platform for all channels eliminates silos and gives operations teams complete visibility across the business." },
        ]}
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "How does order routing work?", answer: "Our AI analyzes inventory availability, warehouse proximity, shipping costs, carrier performance, and SLA requirements to automatically route each order to the optimal fulfillment node in milliseconds." },
          { question: "Can I manage orders from multiple sales channels?", answer: "Yes, JioCommerce OMS aggregates orders from all channels including your website, mobile app, marketplaces (Amazon, Flipkart), and physical stores into a single dashboard." },
          { question: "How are returns handled?", answer: "Returns can be initiated by customers or store associates. The system automatically validates eligibility, generates return labels, processes refunds, and updates inventory upon receipt." },
          { question: "What carriers are supported?", answer: "We support 50+ carriers including BlueDart, Delhivery, DTDC, FedEx, DHL, and all major Indian and international logistics providers with real-time rate comparison." },
        ]}
      />
      <Banner
        type="purple"
        title="Transform Your Order Operations"
        subtext="See how intelligent order management can reduce costs and delight customers."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
