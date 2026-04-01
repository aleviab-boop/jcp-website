import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { RefreshCw, Package, CreditCard, BarChart3, Shield, Zap, Users, Truck, CheckCircle } from "lucide-react";

export default function ReturnRefund() {
  return (
    <SiteLayout>
      <Hero
        label="Returns & Refunds"
        title="Turn Returns into"
        accentText="Customer Loyalty"
        subtext="Transform your returns process from a cost center into a competitive advantage. Streamline reverse logistics, automate refunds, and turn return experiences into repeat purchases."
        cta={{ label: "Explore Returns Management", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        trustBadges={["72h Avg Refund Time", "85% Customer Retention", "40% Cost Reduction"]}
        imageUrl={heroImages["return-refund"]}
        imagePosition="right"
      />
      <RichIconSection
        label="Returns Capabilities"
        title="Every step of the returns process, automated and optimized for customer satisfaction."
        subtext="Every step of the returns process, automated and optimized for customer satisfaction."
        cards={[
          { icon: <RefreshCw className="w-5 h-5" />, subtitle: "Self-Service Returns Portal", body: "Customers initiate returns in under 2 minutes with instant eligibility checks, pre-printed labels, and real-time status tracking." },
          { icon: <CreditCard className="w-5 h-5" />, subtitle: "Instant Refunds", body: "Process refunds to store credit instantly or to original payment method within 72 hours with full audit trails." },
          { icon: <Truck className="w-5 h-5" />, subtitle: "Reverse Logistics", body: "Automated carrier selection, label generation, and pickup scheduling for efficient reverse logistics at scale." },
          { icon: <Package className="w-5 h-5" />, subtitle: "Smart Disposition", body: "AI-driven disposition rules route returned items to restock, refurbish, liquidate, or dispose based on condition and value." },
          { icon: <Shield className="w-5 h-5" />, subtitle: "Fraud Prevention", body: "ML models detect return fraud patterns and flag high-risk returns for review, reducing fraudulent refunds by 60%." },
          { icon: <CheckCircle className="w-5 h-5" />, subtitle: "Exchange & Upsell", body: "Offer instant exchanges and store credit at the return moment to convert returns into new sales and retain revenue." },
        ]}
      />
      <Metrics
        title="Returns Management Results"
        subheading="Measurable improvements in returns operations with JioCommerce."
        metrics={[
          { value: "72h", bodyCopy: "Avg Refund Time" },
          { value: "85%", bodyCopy: "Customer Retention" },
          { value: "40%", bodyCopy: "Cost Reduction" },
          { value: "30%", bodyCopy: "Exchange Rate" },
        ]}
      />
      <FeatureSplitSection
        heading="Why JioCommerce Returns?"
        features={[
          { stepLabel: "Reduce Return Costs", body: "Automated workflows, smart disposition, and fraud prevention significantly reduce the cost of processing each return." },
          { stepLabel: "Retain More Customers", body: "A hassle-free return experience is one of the top drivers of repeat purchases and long-term loyalty." },
          { stepLabel: "Recover More Revenue", body: "Instant exchanges and store credit offers convert returns into new sales, recovering revenue that would otherwise be lost." },
          { stepLabel: "Reduce Support Volume", body: "Proactive notifications and self-service tools dramatically reduce the number of return-related customer service contacts." },
        ]}
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "How does the self-service returns portal work?", answer: "Customers log in, select the order and items to return, choose a reason, and receive an instant decision with a pre-printed return label. The entire process takes under 2 minutes." },
          { question: "How quickly are refunds processed?", answer: "Refunds to store credit are instant. Refunds to original payment method are processed within 24-72 hours depending on the payment provider and bank processing times." },
          { question: "How does return fraud prevention work?", answer: "Our ML models analyze return patterns including frequency, value, timing, and product type to assign a fraud risk score. High-risk returns are flagged for manual review before processing." },
          { question: "Can I configure different policies for different products?", answer: "Yes, you can set different return windows, conditions, and refund methods for different product categories, brands, or even individual SKUs." },
        ]}
      />
      <Banner
        type="purple"
        title="Transform Your Returns Experience"
        subtext="See how JioCommerce Returns Management can reduce costs and improve customer loyalty."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
