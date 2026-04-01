import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner, Bento, Quote } from "@/sections";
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
          { icon: <Package className="w-5 h-5" />, subtitle: "Smart Order Routing", body: "AI-driven routing selects the optimal fulfillment node based on inventory, proximity, carrier SLAs, and cost in milliseconds." },
          { icon: <Truck className="w-5 h-5" />, subtitle: "Multi-Carrier Shipping", body: "Connect with 50+ carriers including BlueDart, Delhivery, FedEx, and DHL with real-time rate comparison and label generation." },
          { icon: <RefreshCw className="w-5 h-5" />, subtitle: "Returns & Refunds", body: "Automate return eligibility checks, generate return labels, and process refunds with full audit trails across all channels." },
          { icon: <Bell className="w-5 h-5" />, subtitle: "Proactive Notifications", body: "Keep customers informed with automated order confirmations, dispatch alerts, and real-time delivery tracking updates." },
          { icon: <Globe className="w-5 h-5" />, subtitle: "Omnichannel Aggregation", body: "Unify orders from website, app, marketplaces, and stores into a single dashboard for complete operational visibility." },
          { icon: <BarChart3 className="w-5 h-5" />, subtitle: "Order Analytics", body: "Track fulfillment KPIs, carrier performance, and SLA adherence with real-time dashboards and exportable reports." },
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
      {/* Bento grid — platform capabilities overview */}
      <Bento
        label="Platform Highlights"
        title="Everything you need to run world-class order operations"
        grid="assymetric-horizontal"
        cards={[
          {
            imageSize: "wide",
            subtitle: "AI-Powered Routing Engine",
            body: "Automatically selects the best fulfillment node in milliseconds based on cost, proximity, and SLA.",
          },
          {
            imageSize: "square",
            subtitle: "50+ Carrier Integrations",
            body: "Connect with all major Indian and global carriers from a single API.",
          },
          {
            imageSize: "square",
            subtitle: "Real-Time Tracking",
            body: "Give customers live order status updates across every touchpoint.",
          },
          {
            imageSize: "portrait",
            subtitle: "Returns Automation",
            body: "Validate, label, and refund returns end-to-end without manual intervention.",
          },
        ]}
      />
      {/* Customer quote */}
      <Quote
        quote="With JioCommerce OMS, we reduced our average fulfillment time from 48 hours to 14 hours — and our WISMO tickets dropped by 60%."
        showPersonnel
        showDesignation
        personName="Priya Nair"
        designation="Head of Operations, Netmeds"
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
