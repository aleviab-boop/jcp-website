import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Monitor, CreditCard, Package, Users, BarChart3, Zap, Shield, RefreshCw, Smartphone } from "lucide-react";

export default function OmniPOS() {
  return (
    <SiteLayout>
      <Hero
        label="OmniPOS"
        heading="The Point of Sale Built for"
        accentText="Omnichannel Retail"
        subheading="A unified POS system that connects your in-store and online operations. Accept any payment, access complete customer history, and fulfill from any location—all from a single, intuitive interface."
        cta={{ label: "Explore OmniPOS", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        trustBadges={["3s Avg Transaction Time", "99.9% Uptime", "50+ Payment Methods"]}
        imageUrl={heroImages["omnipos"]}
        imagePosition="right"
        background="gradient"
      />
      <RichIconSection
        label="OmniPOS Capabilities"
        heading="Every feature your store associates need to deliver exceptional customer experiences."
        subheading="Every feature your store associates need to deliver exceptional customer experiences."
        cards={[

        ]}
        columns={3}
        background="white"
      />
      <Metrics
        heading="OmniPOS Performance Results"
        subheading="Real outcomes from retailers using JioCommerce OmniPOS."
        metrics={[
          { value: "3s", label: "Avg Transaction Time" },
          { value: "99.9%", label: "Uptime" },
          { value: "50+", label: "Payment Methods" },
          { value: "40%", label: "Checkout Time Reduction" },
        ]}
        background="primary"
        columns={4}
      />
      <FeatureSplitSection
        heading="Why JioCommerce OmniPOS?"
        features={[
          { title: "True Omnichannel", body: "The only POS that's natively connected to your online store, giving associates complete customer context at the point of sale." },
          { title: "Easy to Use", body: "Intuitive interface designed for retail associates with minimal training required. New staff can be productive in under an hour." },
          { title: "Always On", body: "Offline mode ensures your store never stops selling even during internet outages. Transactions sync automatically when connectivity returns." },
          { title: "Enterprise Scale", body: "Manage hundreds of stores from a single admin with centralized product, pricing, and promotion management." },
        ]}
        background="soft"
      />
      <FAQ
        heading="Frequently Asked Questions"
        items={[
          { question: "What hardware is required?", answer: "OmniPOS works on standard Android tablets and iOS iPads. We support receipt printers, barcode scanners, and cash drawers from major hardware vendors including Epson, Star, and Zebra." },
          { question: "How does offline mode work?", answer: "When internet connectivity is lost, OmniPOS switches to offline mode automatically. Transactions are processed locally and synced to the cloud when connectivity is restored." },
          { question: "Can it handle multiple stores?", answer: "Yes, OmniPOS is designed for multi-store retailers. Each store has its own configuration, inventory, and reporting while sharing centralized product catalog and customer data." },
          { question: "How are returns from online orders handled?", answer: "Associates can look up any online order by order number, email, or phone number and process the return directly in OmniPOS. Refunds are processed to the original payment method automatically." },
        ]}
        background="white"
      />
      <Banner
        variant="purple"
        heading="Modernize Your In-Store Experience"
        subheading="See how JioCommerce OmniPOS can transform your retail operations."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
