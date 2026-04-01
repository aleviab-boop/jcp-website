import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Package, BarChart3, Truck, RefreshCw, Globe, Zap, Shield, Clock, Search, Bell } from "lucide-react";

export default function OrderManagement() {
  return (
    <SiteLayout>
      <Hero
        label="Order Management"
        heading="Intelligent Order Management for"
        accentText="Omnichannel Commerce"
        subheading="Route, fulfill, and manage every order intelligently across all channels. Reduce costs, improve delivery speed, and delight customers with real-time visibility."
        cta={{ label: "Explore Order Management", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        trustBadges={["99.9% Order Accuracy", "35% Faster Fulfillment", "20% Cost Reduction"]}
        imageUrl={heroImages["order-management"]}
        imagePosition="right"
        background="gradient"
      />
      <RichIconSection
        label="Core Capabilities"
        heading="From placement to delivery, manage every step with precision and intelligence."
        subheading="From placement to delivery, manage every step with precision and intelligence."
        cards={[

        ]}
        columns={3}
        background="white"
      />
      <Metrics
        heading="Proven Order Management Results"
        subheading="Real outcomes from brands using JioCommerce Order Management."
        metrics={[
          { value: "99.9%", label: "Order Accuracy" },
          { value: "35%", label: "Faster Fulfillment" },
          { value: "20%", label: "Cost Reduction" },
          { value: "4.8★", label: "Customer Rating" },
        ]}
        background="primary"
        columns={4}
      />
      <FeatureSplitSection
        heading="Why JioCommerce Order Management?"
        features={[
          { title: "Reduce Fulfillment Costs", body: "Intelligent routing minimizes shipping costs by selecting the closest fulfillment center with available inventory." },
          { title: "Improve Customer Experience", body: "Proactive notifications and real-time tracking keep customers informed and reduce WISMO (Where Is My Order) calls." },
          { title: "Scale Without Complexity", body: "Handle peak volumes effortlessly with auto-scaling infrastructure and intelligent queue management." },
          { title: "Unified Operations", body: "One platform for all channels eliminates silos and gives operations teams complete visibility across the business." },
        ]}
        background="soft"
      />
      <FAQ
        heading="Frequently Asked Questions"
        items={[
          { question: "How does order routing work?", answer: "Our AI analyzes inventory availability, warehouse proximity, shipping costs, carrier performance, and SLA requirements to automatically route each order to the optimal fulfillment node in milliseconds." },
          { question: "Can I manage orders from multiple sales channels?", answer: "Yes, JioCommerce OMS aggregates orders from all channels including your website, mobile app, marketplaces (Amazon, Flipkart), and physical stores into a single dashboard." },
          { question: "How are returns handled?", answer: "Returns can be initiated by customers or store associates. The system automatically validates eligibility, generates return labels, processes refunds, and updates inventory upon receipt." },
          { question: "What carriers are supported?", answer: "We support 50+ carriers including BlueDart, Delhivery, DTDC, FedEx, DHL, and all major Indian and international logistics providers with real-time rate comparison." },
        ]}
        background="white"
      />
      <Banner
        variant="purple"
        heading="Transform Your Order Operations"
        subheading="See how intelligent order management can reduce costs and delight customers."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
