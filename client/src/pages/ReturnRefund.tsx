import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { RefreshCw, Package, CreditCard, BarChart3, Shield, Zap, Users, Truck, CheckCircle } from "lucide-react";

export default function ReturnRefund() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Returns & Refunds"
        title="Turn Returns into"
        highlight="Customer Loyalty"
        subtitle="Transform your returns process from a cost center into a competitive advantage. Streamline reverse logistics, automate refunds, and turn return experiences into repeat purchases."
        primaryCta={{ label: "Explore Returns Management", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        stats={[
          { value: "72h", label: "Avg Refund Time" },
          { value: "85%", label: "Customer Retention" },
          { value: "40%", label: "Cost Reduction" },
        ]}
          heroImageKey="return-refund"
      />
      <FeatureGrid
        badge="Returns Capabilities"
        title="Complete Returns & Refund Management"
        subtitle="Every step of the returns process, automated and optimized for customer satisfaction."
        features={[
          { icon: RefreshCw, title: "Self-Service Returns Portal", description: "Customers initiate returns online 24/7 with instant eligibility checks, reason capture, and pre-printed return labels." },
          { icon: Package, title: "Automated Disposition", description: "AI-powered grading and disposition rules automatically route returned items to restock, refurbish, liquidate, or dispose based on condition." },
          { icon: CreditCard, title: "Instant Refunds", description: "Process refunds to original payment method, store credit, or exchange within hours of return initiation, not days." },
          { icon: Truck, title: "Reverse Logistics", description: "Integrated carrier network for return pickups with real-time tracking and automated customer notifications throughout the journey." },
          { icon: Shield, title: "Fraud Prevention", description: "Machine learning models detect return fraud patterns and flag suspicious requests for manual review before processing." },
          { icon: Zap, title: "Exchange Management", description: "Encourage exchanges over refunds with instant exchange processing, size/color swaps, and upgrade offers at the point of return." },
          { icon: Users, title: "Customer Communication", description: "Automated email and SMS updates at every return milestone—initiated, received, inspected, refunded—reducing customer service contacts." },
          { icon: BarChart3, title: "Returns Analytics", description: "Deep insights into return rates by product, category, reason, and customer segment to identify quality issues and reduce future returns." },
          { icon: CheckCircle, title: "Policy Management", description: "Configure flexible return policies by product category, customer segment, and channel with automated enforcement." },
        ]}
      />
      <MetricsSection
        title="Returns Management Results"
        subtitle="Measurable improvements in returns operations with JioCommerce."
        metrics={[
          { value: "72h", label: "Avg Refund Time" },
          { value: "85%", label: "Customer Retention" },
          { value: "40%", label: "Cost Reduction" },
          { value: "30%", label: "Exchange Rate" },
        ]}
      />
      <BenefitsSection
        title="Why JioCommerce Returns?"
        benefits={[
          { title: "Reduce Return Costs", description: "Automated workflows, smart disposition, and fraud prevention significantly reduce the cost of processing each return." },
          { title: "Retain More Customers", description: "A hassle-free return experience is one of the top drivers of repeat purchases and long-term loyalty." },
          { title: "Recover More Revenue", description: "Instant exchanges and store credit offers convert returns into new sales, recovering revenue that would otherwise be lost." },
          { title: "Reduce Support Volume", description: "Proactive notifications and self-service tools dramatically reduce the number of return-related customer service contacts." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "How does the self-service returns portal work?", answer: "Customers log in, select the order and items to return, choose a reason, and receive an instant decision with a pre-printed return label. The entire process takes under 2 minutes." },
          { question: "How quickly are refunds processed?", answer: "Refunds to store credit are instant. Refunds to original payment method are processed within 24-72 hours depending on the payment provider and bank processing times." },
          { question: "How does return fraud prevention work?", answer: "Our ML models analyze return patterns including frequency, value, timing, and product type to assign a fraud risk score. High-risk returns are flagged for manual review before processing." },
          { question: "Can I configure different policies for different products?", answer: "Yes, you can set different return windows, conditions, and refund methods for different product categories, brands, or even individual SKUs." },
        ]}
      />
      <CTASection
        title="Transform Your Returns Experience"
        subtitle="See how JioCommerce Returns Management can reduce costs and improve customer loyalty."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
