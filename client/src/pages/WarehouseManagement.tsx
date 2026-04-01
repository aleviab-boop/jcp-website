import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Package, BarChart3, Scan, MapPin, Users, Zap, Shield, RefreshCw, Layers, Truck } from "lucide-react";

export default function WarehouseManagement() {
  return (
    <SiteLayout>
      <Hero
        label="Warehouse Management"
        heading="Intelligent Warehouse Operations for"
        accentText="Modern Commerce"
        subheading="Optimize every square foot of your warehouse with AI-powered slotting, real-time inventory tracking, and automated pick-pack-ship workflows that scale with your business."
        cta={{ label: "Explore WMS", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        trustBadges={["99.8% Inventory Accuracy", "40% Faster Picking", "30% Space Utilization"]}
        imageUrl={heroImages["warehouse-management"]}
        imagePosition="right"
        background="gradient"
      />
      <RichIconSection
        label="WMS Capabilities"
        heading="From receiving to dispatch, optimize every warehouse operation with data-driven automation."
        subheading="From receiving to dispatch, optimize every warehouse operation with data-driven automation."
        cards={[

        ]}
        columns={3}
        background="white"
      />
      <Metrics
        heading="Warehouse Performance Benchmarks"
        subheading="Typical improvements seen after implementing JioCommerce WMS."
        metrics={[
          { value: "99.8%", label: "Inventory Accuracy" },
          { value: "40%", label: "Faster Picking" },
          { value: "30%", label: "Space Utilization" },
          { value: "25%", label: "Labor Cost Savings" },
        ]}
        background="primary"
        columns={4}
      />
      <FeatureSplitSection
        heading="Why JioCommerce WMS?"
        features={[
          { title: "Real-Time Visibility", body: "Know exactly where every SKU is at all times with live inventory positions across all warehouse locations." },
          { title: "Reduce Errors", body: "Barcode scanning and system-guided workflows eliminate picking errors and improve order accuracy to 99.9%." },
          { title: "Scale Seamlessly", body: "Handle peak seasons and rapid growth without adding proportional headcount through intelligent automation." },
          { title: "Integrate Everything", body: "Pre-built connectors for ERPs, order management systems, carriers, and automation equipment." },
        ]}
        background="soft"
      />
      <FAQ
        heading="Frequently Asked Questions"
        items={[
          { question: "What hardware is required?", answer: "Our WMS works with standard Android devices, handheld scanners, and desktop computers. We support Zebra, Honeywell, and most major hardware vendors. No proprietary hardware required." },
          { question: "How long does implementation take?", answer: "A standard single-warehouse implementation takes 6-8 weeks. Multi-site rollouts are phased over 3-6 months depending on complexity and customization requirements." },
          { question: "Can it handle multiple warehouse locations?", answer: "Yes, our WMS supports unlimited warehouse locations with centralized management, inter-warehouse transfers, and consolidated reporting across all sites." },
          { question: "Does it integrate with our ERP?", answer: "We have pre-built integrations for SAP, Oracle, Microsoft Dynamics, and Tally. Custom integrations are available through our API for other ERP systems." },
        ]}
        background="white"
      />
      <Banner
        variant="purple"
        heading="Optimize Your Warehouse Operations"
        subheading="See how JioCommerce WMS can transform your fulfillment operations and reduce costs."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
