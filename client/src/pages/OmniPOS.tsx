import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Monitor, CreditCard, Package, Users, BarChart3, Zap, Shield, RefreshCw, Smartphone } from "lucide-react";

export default function OmniPOS() {
  return (
    <SiteLayout>
      <HeroSection
        badge="OmniPOS"
        title="The Point of Sale Built for"
        highlight="Omnichannel Retail"
        subtitle="A unified POS system that connects your in-store and online operations. Accept any payment, access complete customer history, and fulfill from any location—all from a single, intuitive interface."
        primaryCta={{ label: "Explore OmniPOS", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        stats={[
          { value: "3s", label: "Avg Transaction Time" },
          { value: "99.9%", label: "Uptime" },
          { value: "50+", label: "Payment Methods" },
        ]}
          heroImageKey="omnipos"
      />
      <FeatureGrid
        badge="OmniPOS Capabilities"
        title="Complete Point of Sale for Modern Retail"
        subtitle="Every feature your store associates need to deliver exceptional customer experiences."
        features={[
          { icon: CreditCard, title: "Universal Payments", description: "Accept cash, cards, UPI, wallets, BNPL, gift cards, and loyalty points. Support for 50+ payment methods with automatic reconciliation." },
          { icon: Users, title: "Customer 360", description: "Access complete customer purchase history, loyalty points, preferences, and online cart from the POS to deliver personalized service." },
          { icon: Package, title: "Endless Aisle", description: "When an item is out of stock in-store, associates can order from any warehouse or store and ship directly to the customer." },
          { icon: Smartphone, title: "Mobile POS", description: "Untether your associates with mobile POS on tablets and smartphones. Queue-bust during peak hours and serve customers anywhere in the store." },
          { icon: RefreshCw, title: "Omnichannel Returns", description: "Accept returns for online purchases in-store with instant refund processing and automated inventory restocking." },
          { icon: Zap, title: "Offline Mode", description: "Continue processing transactions even when internet connectivity is lost. All data syncs automatically when connection is restored." },
          { icon: BarChart3, title: "Store Analytics", description: "Real-time dashboards for sales, conversion rates, basket size, and associate performance to optimize store operations." },
          { icon: Shield, title: "Loss Prevention", description: "Built-in controls including void tracking, discount approval workflows, and suspicious activity alerts to minimize shrinkage." },
          { icon: Monitor, title: "Customer Display", description: "Dual-screen support with customer-facing display showing itemized receipt, loyalty points earned, and promotional offers." },
        ]}
      />
      <MetricsSection
        title="OmniPOS Performance Results"
        subtitle="Real outcomes from retailers using JioCommerce OmniPOS."
        metrics={[
          { value: "3s", label: "Avg Transaction Time" },
          { value: "99.9%", label: "Uptime" },
          { value: "50+", label: "Payment Methods" },
          { value: "40%", label: "Checkout Time Reduction" },
        ]}
      />
      <BenefitsSection
        title="Why JioCommerce OmniPOS?"
        benefits={[
          { title: "True Omnichannel", description: "The only POS that's natively connected to your online store, giving associates complete customer context at the point of sale." },
          { title: "Easy to Use", description: "Intuitive interface designed for retail associates with minimal training required. New staff can be productive in under an hour." },
          { title: "Always On", description: "Offline mode ensures your store never stops selling even during internet outages. Transactions sync automatically when connectivity returns." },
          { title: "Enterprise Scale", description: "Manage hundreds of stores from a single admin with centralized product, pricing, and promotion management." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "What hardware is required?", answer: "OmniPOS works on standard Android tablets and iOS iPads. We support receipt printers, barcode scanners, and cash drawers from major hardware vendors including Epson, Star, and Zebra." },
          { question: "How does offline mode work?", answer: "When internet connectivity is lost, OmniPOS switches to offline mode automatically. Transactions are processed locally and synced to the cloud when connectivity is restored." },
          { question: "Can it handle multiple stores?", answer: "Yes, OmniPOS is designed for multi-store retailers. Each store has its own configuration, inventory, and reporting while sharing centralized product catalog and customer data." },
          { question: "How are returns from online orders handled?", answer: "Associates can look up any online order by order number, email, or phone number and process the return directly in OmniPOS. Refunds are processed to the original payment method automatically." },
        ]}
      />
      <CTASection
        title="Modernize Your In-Store Experience"
        subtitle="See how JioCommerce OmniPOS can transform your retail operations."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
