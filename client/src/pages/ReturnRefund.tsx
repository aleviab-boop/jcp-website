import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { RefreshCw, Package, CreditCard, BarChart3, Shield, Zap, Users, Truck, CheckCircle } from "lucide-react";

export default function ReturnRefund() {
  return (
    <SiteLayout>
      <Hero
        label="Returns & Refunds"
        heading="Turn Returns into"
        accentText="Customer Loyalty"
        subheading="Transform your returns process from a cost center into a competitive advantage. Streamline reverse logistics, automate refunds, and turn return experiences into repeat purchases."
        cta={{ label: "Explore Returns Management", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        trustBadges={["72h Avg Refund Time", "85% Customer Retention", "40% Cost Reduction"]}
        imageUrl={heroImages["return-refund"]}
        imagePosition="right"
        background="gradient"
      />
      <RichIconSection
        label="Returns Capabilities"
        heading="Every step of the returns process, automated and optimized for customer satisfaction."
        subheading="Every step of the returns process, automated and optimized for customer satisfaction."
        cards={[

        ]}
        columns={3}
        background="white"
      />
      <Metrics
        heading="Returns Management Results"
        subheading="Measurable improvements in returns operations with JioCommerce."
        metrics={[
          { value: "72h", label: "Avg Refund Time" },
          { value: "85%", label: "Customer Retention" },
          { value: "40%", label: "Cost Reduction" },
          { value: "30%", label: "Exchange Rate" },
        ]}
        background="primary"
        columns={4}
      />
      <FeatureSplitSection
        heading="Why JioCommerce Returns?"
        features={[
          { title: "Reduce Return Costs", body: "Automated workflows, smart disposition, and fraud prevention significantly reduce the cost of processing each return." },
          { title: "Retain More Customers", body: "A hassle-free return experience is one of the top drivers of repeat purchases and long-term loyalty." },
          { title: "Recover More Revenue", body: "Instant exchanges and store credit offers convert returns into new sales, recovering revenue that would otherwise be lost." },
          { title: "Reduce Support Volume", body: "Proactive notifications and self-service tools dramatically reduce the number of return-related customer service contacts." },
        ]}
        background="soft"
      />
      <FAQ
        heading="Frequently Asked Questions"
        items={[
          { question: "How does the self-service returns portal work?", answer: "Customers log in, select the order and items to return, choose a reason, and receive an instant decision with a pre-printed return label. The entire process takes under 2 minutes." },
          { question: "How quickly are refunds processed?", answer: "Refunds to store credit are instant. Refunds to original payment method are processed within 24-72 hours depending on the payment provider and bank processing times." },
          { question: "How does return fraud prevention work?", answer: "Our ML models analyze return patterns including frequency, value, timing, and product type to assign a fraud risk score. High-risk returns are flagged for manual review before processing." },
          { question: "Can I configure different policies for different products?", answer: "Yes, you can set different return windows, conditions, and refund methods for different product categories, brands, or even individual SKUs." },
        ]}
        background="white"
      />
      <Banner
        variant="purple"
        heading="Transform Your Returns Experience"
        subheading="See how JioCommerce Returns Management can reduce costs and improve customer loyalty."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
