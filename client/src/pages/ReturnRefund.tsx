import SiteLayout from "@/components/SiteLayout";
import {
  HeroSection,
  FeatureGrid,
  BenefitsSection,
  MetricsSection,
  FAQSection,
  CTASection,
} from "@/components/LandingPageSections";
import {
  RefreshCw,
  Truck,
  Clock,
  Shield,
  CheckCircle2,
  BarChart3,
  MessageSquare,
  Zap,
  Package,
  Globe,
} from "lucide-react";

export default function ReturnRefund() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Returns & Refunds"
        title="Hassle-Free Returns &"
        highlight="Quick Refunds"
        subtitle="Shop with confidence knowing you can return any item within 30 days. Automated reverse logistics, instant refunds, and real-time tracking — all managed from a single platform."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Learn More", href: "#features" }}
        stats={[
          { value: "98.3%", label: "Customer Satisfaction" },
          { value: "24hrs", label: "Average Refund Time" },
          { value: "10M+", label: "Returns Processed" },
        ]}
        heroImageKey="return-refund"
        gradient="teal"
      />

      <FeatureGrid
        badge="Core Capabilities"
        title="Complete Returns Management System"
        subtitle="End-to-end reverse logistics automation that reduces costs, delights customers, and recovers inventory value."
        features={[
          {
            icon: RefreshCw,
            title: "30-Day Return Window",
            description:
              "A generous 30-day return window reduces post-purchase hesitation and builds customer trust. Configurable per product category, brand, or sales channel.",
          },
          {
            icon: Truck,
            title: "Free Doorstep Pickup",
            description:
              "No need to visit a store — returns are picked up directly from the customer's delivery address at no extra cost. Integrated with 50+ logistics partners for nationwide coverage.",
          },
          {
            icon: Zap,
            title: "Instant Refund Processing",
            description:
              "Get money back instantly to the Jio wallet or original payment method. Automated refund workflows eliminate manual processing and reduce refund time to under 24 hours.",
          },
          {
            icon: Clock,
            title: "Real-Time Return Tracking",
            description:
              "Follow every step — from pickup to credit — inside your Jio account. Customers and operations teams get live status updates at every stage of the return journey.",
          },
          {
            icon: Shield,
            title: "Fraud Prevention",
            description:
              "AI-powered return fraud detection identifies suspicious patterns and serial returners. Automated eligibility checks validate return requests before pickup is scheduled.",
          },
          {
            icon: BarChart3,
            title: "Returns Analytics",
            description:
              "Deep insights into return reasons, product-level return rates, and customer behavior. Use data to reduce return rates, improve product descriptions, and optimize inventory.",
          },
          {
            icon: Package,
            title: "Automated Restocking",
            description:
              "Returned items are automatically inspected, graded, and restocked or routed to refurbishment. Reduce inventory write-offs and recover maximum value from returned goods.",
          },
          {
            icon: MessageSquare,
            title: "Customer Communications",
            description:
              "Automated notifications at every return milestone — initiation, pickup scheduled, picked up, refund initiated, and refund credited — keep customers informed and reduce support tickets.",
          },
          {
            icon: Globe,
            title: "Multi-Channel Returns",
            description:
              "Handle returns from all channels — online, app, marketplace, and in-store — in a single unified dashboard. Consistent return experience regardless of where the original purchase was made.",
          },
        ]}
        columns={3}
      />

      <MetricsSection
        title="Trusted by Millions of Shoppers"
        subtitle="Real outcomes from brands using JioCommerce Returns & Refunds."
        metrics={[
          { value: "98.3%", label: "Customer Satisfaction" },
          { value: "24hrs", label: "Average Refund Time" },
          { value: "10M+", label: "Returns Processed" },
          { value: "99.9%", label: "Pickup Success Rate" },
        ]}
      />

      <BenefitsSection
        title="Why JioCommerce Returns & Refunds?"
        subtitle="A seamless returns experience is no longer optional — it's a competitive advantage that drives repeat purchases."
        benefits={[
          {
            title: "Zero-Risk Shopping Experience",
            description:
              "Customers can try products worry-free, knowing returns are hassle-free. A generous return window and free pickup service remove the biggest barrier to first-time purchases.",
          },
          {
            title: "Reduce Customer Support Load",
            description:
              "Automated return initiation, real-time tracking, and proactive notifications eliminate the most common support queries — 'Where is my refund?' and 'How do I return this?'",
          },
          {
            title: "Recover Inventory Value",
            description:
              "Automated grading and restocking workflows ensure returned items are quickly re-listed or routed to the right channel, minimizing write-offs and maximizing recovery value.",
          },
          {
            title: "Build Customer Loyalty",
            description:
              "Fast, easy refunds are the single biggest driver of repeat purchases. Customers who have a positive return experience are 3x more likely to buy again.",
          },
          {
            title: "Reduce Return Fraud",
            description:
              "AI-powered fraud detection identifies high-risk return requests before they are approved, protecting your margins without impacting the experience for legitimate customers.",
          },
          {
            title: "Unified Operations",
            description:
              "One platform for all return channels eliminates silos and gives operations teams complete visibility across online, marketplace, and in-store returns.",
          },
        ]}
      />

      <FAQSection
        title="Frequently Asked Questions"
        subtitle="Common questions about JioCommerce Returns & Refunds."
        faqs={[
          {
            question: "Which items are non-refundable?",
            answer:
              "Non-refundable items typically include perishables, personalized/customized products, digital downloads, and items marked as 'Final Sale'. The list is fully configurable per product category and can be surfaced to customers at the point of purchase to set clear expectations.",
          },
          {
            question: "How long does an exchange take?",
            answer:
              "Exchanges are typically completed within 5–7 business days. The return pickup and the replacement shipment are coordinated simultaneously to minimize the time the customer is without their product. Express exchange options (ship first, return later) are also available.",
          },
          {
            question: "What if my pickup is delayed?",
            answer:
              "If a scheduled pickup is missed, our system automatically reschedules it and notifies the customer. Customers can also reschedule pickups themselves via the app or website. In case of repeated failures, the customer is offered a drop-off option at the nearest partner location.",
          },
          {
            question: "Can I return items bought during a sale?",
            answer:
              "Sale item return eligibility is configurable. By default, sale items are eligible for return within the standard window. Brands can configure shorter return windows or exchange-only policies for specific sale events, with clear communication to customers at checkout.",
          },
          {
            question: "Do I need the original packaging?",
            answer:
              "Original packaging is preferred but not always required. Our return policy engine lets you configure packaging requirements per product category. Customers are shown the packaging requirements when initiating a return so there are no surprises at pickup.",
          },
        ]}
      />

      <CTASection
        title="Transform Your Returns Experience"
        subtitle="See how automated returns management can reduce costs, delight customers, and drive repeat purchases."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
