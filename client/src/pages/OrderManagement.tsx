import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Package, BarChart3, Truck, RefreshCw, Globe, Zap, Shield, Clock, Search, Bell } from "lucide-react";

export default function OrderManagement() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Order Management"
        title="Intelligent Order Management for"
        highlight="Omnichannel Commerce"
        subtitle="Route, fulfill, and manage every order intelligently across all channels. Reduce costs, improve delivery speed, and delight customers with real-time visibility."
        primaryCta={{ label: "Explore Order Management", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        stats={[
          { value: "99.9%", label: "Order Accuracy" },
          { value: "35%", label: "Faster Fulfillment" },
          { value: "20%", label: "Cost Reduction" },
        ]}
          heroImageKey="order-management"
      />
      <FeatureGrid
        badge="Core Capabilities"
        title="Complete Order Lifecycle Management"
        subtitle="From placement to delivery, manage every step with precision and intelligence."
        features={[
          { icon: Zap, title: "Smart Order Routing", description: "AI-powered routing assigns each order to the optimal fulfillment node based on inventory, proximity, cost, and SLA requirements." },
          { icon: Globe, title: "Omnichannel Orchestration", description: "Manage orders from all channels—website, app, marketplace, in-store—in a single unified dashboard with consistent workflows." },
          { icon: RefreshCw, title: "Returns Management", description: "Streamline reverse logistics with automated return authorizations, refund processing, and restocking workflows." },
          { icon: Truck, title: "Carrier Integration", description: "Connect with 50+ carriers for real-time rate shopping, label generation, and automated shipment tracking updates." },
          { icon: Search, title: "Real-Time Visibility", description: "Track every order from placement to delivery with live status updates for customers and operations teams." },
          { icon: Bell, title: "Proactive Notifications", description: "Automated customer communications at every milestone—confirmation, dispatch, out-for-delivery, and delivered." },
          { icon: BarChart3, title: "Analytics & Reporting", description: "Deep insights into order patterns, fulfillment performance, carrier reliability, and customer satisfaction metrics." },
          { icon: Shield, title: "Fraud Prevention", description: "Real-time fraud scoring and automated holds for suspicious orders before they enter the fulfillment pipeline." },
          { icon: Clock, title: "SLA Management", description: "Define and enforce service level agreements with automated escalations and priority queuing for at-risk orders." },
        ]}
      />
      <MetricsSection
        title="Proven Order Management Results"
        subtitle="Real outcomes from brands using JioCommerce Order Management."
        metrics={[
          { value: "99.9%", label: "Order Accuracy" },
          { value: "35%", label: "Faster Fulfillment" },
          { value: "20%", label: "Cost Reduction" },
          { value: "4.8★", label: "Customer Rating" },
        ]}
      />
      <BenefitsSection
        title="Why JioCommerce Order Management?"
        benefits={[
          { title: "Reduce Fulfillment Costs", description: "Intelligent routing minimizes shipping costs by selecting the closest fulfillment center with available inventory." },
          { title: "Improve Customer Experience", description: "Proactive notifications and real-time tracking keep customers informed and reduce WISMO (Where Is My Order) calls." },
          { title: "Scale Without Complexity", description: "Handle peak volumes effortlessly with auto-scaling infrastructure and intelligent queue management." },
          { title: "Unified Operations", description: "One platform for all channels eliminates silos and gives operations teams complete visibility across the business." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "How does order routing work?", answer: "Our AI analyzes inventory availability, warehouse proximity, shipping costs, carrier performance, and SLA requirements to automatically route each order to the optimal fulfillment node in milliseconds." },
          { question: "Can I manage orders from multiple sales channels?", answer: "Yes, JioCommerce OMS aggregates orders from all channels including your website, mobile app, marketplaces (Amazon, Flipkart), and physical stores into a single dashboard." },
          { question: "How are returns handled?", answer: "Returns can be initiated by customers or store associates. The system automatically validates eligibility, generates return labels, processes refunds, and updates inventory upon receipt." },
          { question: "What carriers are supported?", answer: "We support 50+ carriers including BlueDart, Delhivery, DTDC, FedEx, DHL, and all major Indian and international logistics providers with real-time rate comparison." },
        ]}
      />
      <CTASection
        title="Transform Your Order Operations"
        subtitle="See how intelligent order management can reduce costs and delight customers."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
