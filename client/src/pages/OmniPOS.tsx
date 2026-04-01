import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Monitor, CreditCard, Package, Users, BarChart3, Zap, Shield, RefreshCw, Smartphone } from "lucide-react";

export default function OmniPOS() {
  return (
    <SiteLayout>
      <Hero
        label="OmniPOS"
        title="The Point of Sale Built for"
        accentText="Omnichannel Retail"
        subtext="A unified POS system that connects your in-store and online operations. Accept any payment, access complete customer history, and fulfill from any location—all from a single, intuitive interface."
        cta={{ label: "Explore OmniPOS", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        trustBadges={["3s Avg Transaction Time", "99.9% Uptime", "50+ Payment Methods"]}
        imageUrl={heroImages["omnipos"]}
        imagePosition="right"
      />
      <RichIconSection
        label="OmniPOS Capabilities"
        title="Every feature your store associates need to deliver exceptional customer experiences."
        subtext="Every feature your store associates need to deliver exceptional customer experiences."
        cards={[
          { icon: <Monitor className="w-5 h-5" />, subtitle: "Unified POS Interface", body: "Intuitive touchscreen interface for in-store transactions with access to full customer history, loyalty points, and online orders." },
          { icon: <CreditCard className="w-5 h-5" />, subtitle: "Universal Payments", body: "Accept cash, cards, UPI, wallets, gift cards, and BNPL with 3-second average transaction processing time." },
          { icon: <Package className="w-5 h-5" />, subtitle: "Endless Aisle", body: "Associates can order out-of-stock items from the full digital catalog for home delivery or inter-store transfer." },
          { icon: <Users className="w-5 h-5" />, subtitle: "Customer 360", body: "Instant access to purchase history, loyalty balance, preferences, and online cart for personalized in-store service." },
          { icon: <Smartphone className="w-5 h-5" />, subtitle: "Mobile POS", body: "Turn any smartphone or tablet into a POS terminal for queue-busting, pop-up stores, and assisted selling on the floor." },
          { icon: <RefreshCw className="w-5 h-5" />, subtitle: "Offline Mode", body: "Continue processing transactions without internet. All data is encrypted locally and synced automatically when connectivity returns." },
        ]}
      />
      <Metrics
        title="OmniPOS Performance Results"
        subheading="Real outcomes from retailers using JioCommerce OmniPOS."
        metrics={[
          { value: "3s", bodyCopy: "Avg Transaction Time" },
          { value: "99.9%", bodyCopy: "Uptime" },
          { value: "50+", bodyCopy: "Payment Methods" },
          { value: "40%", bodyCopy: "Checkout Time Reduction" },
        ]}
      />
      <FeatureSplitSection
        heading="Why JioCommerce OmniPOS?"
        features={[
          { stepLabel: "True Omnichannel", body: "The only POS that's natively connected to your online store, giving associates complete customer context at the point of sale." },
          { stepLabel: "Easy to Use", body: "Intuitive interface designed for retail associates with minimal training required. New staff can be productive in under an hour." },
          { stepLabel: "Always On", body: "Offline mode ensures your store never stops selling even during internet outages. Transactions sync automatically when connectivity returns." },
          { stepLabel: "Enterprise Scale", body: "Manage hundreds of stores from a single admin with centralized product, pricing, and promotion management." },
        ]}
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "What hardware is required?", answer: "OmniPOS works on standard Android tablets and iOS iPads. We support receipt printers, barcode scanners, and cash drawers from major hardware vendors including Epson, Star, and Zebra." },
          { question: "How does offline mode work?", answer: "When internet connectivity is lost, OmniPOS switches to offline mode automatically. Transactions are processed locally and synced to the cloud when connectivity is restored." },
          { question: "Can it handle multiple stores?", answer: "Yes, OmniPOS is designed for multi-store retailers. Each store has its own configuration, inventory, and reporting while sharing centralized product catalog and customer data." },
          { question: "How are returns from online orders handled?", answer: "Associates can look up any online order by order number, email, or phone number and process the return directly in OmniPOS. Refunds are processed to the original payment method automatically." },
        ]}
      />
      <Banner
        type="purple"
        title="Modernize Your In-Store Experience"
        subtext="See how JioCommerce OmniPOS can transform your retail operations."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
