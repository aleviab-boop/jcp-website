import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Package, BarChart3, Scan, MapPin, Users, Zap, Shield, RefreshCw, Layers, Truck } from "lucide-react";

export default function WarehouseManagement() {
  return (
    <SiteLayout>
      <Hero
        label="Warehouse Management"
        title="Intelligent Warehouse Operations for"
        accentText="Modern Commerce"
        subtext="Optimize every square foot of your warehouse with AI-powered slotting, real-time inventory tracking, and automated pick-pack-ship workflows that scale with your business."
        cta={{ label: "Explore WMS", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        trustBadges={["99.8% Inventory Accuracy", "40% Faster Picking", "30% Space Utilization"]}
        imageUrl={heroImages["warehouse-management"]}
        imagePosition="right"
      />
      <RichIconSection
        label="WMS Capabilities"
        title="From receiving to dispatch, optimize every warehouse operation with data-driven automation."
        subtext="From receiving to dispatch, optimize every warehouse operation with data-driven automation."
        cards={[
          { icon: <Package className="w-5 h-5" />, subtitle: "Receiving & Putaway", body: "Streamline inbound with automated ASN matching, barcode-guided putaway, and AI-optimized slotting for fast retrieval." },
          { icon: <MapPin className="w-5 h-5" />, subtitle: "Location Management", body: "Manage bins, racks, aisles, and zones with real-time inventory positions and configurable storage rules per SKU." },
          { icon: <Scan className="w-5 h-5" />, subtitle: "Barcode & RFID Tracking", body: "Track every item from receiving to dispatch with barcode scanning and optional RFID for 99.8% inventory accuracy." },
          { icon: <Zap className="w-5 h-5" />, subtitle: "Automated Replenishment", body: "Trigger replenishment tasks automatically when pick locations fall below threshold, keeping operations flowing smoothly." },
          { icon: <Truck className="w-5 h-5" />, subtitle: "Dispatch & Shipping", body: "Automated carrier selection, label printing, and manifest generation for fast, accurate order dispatch at scale." },
          { icon: <BarChart3 className="w-5 h-5" />, subtitle: "Warehouse Analytics", body: "Real-time dashboards for throughput, accuracy, labor productivity, and space utilization across all warehouse locations." },
        ]}
      />
      <Metrics
        title="Warehouse Performance Benchmarks"
        subheading="Typical improvements seen after implementing JioCommerce WMS."
        metrics={[
          { value: "99.8%", bodyCopy: "Inventory Accuracy" },
          { value: "40%", bodyCopy: "Faster Picking" },
          { value: "30%", bodyCopy: "Space Utilization" },
          { value: "25%", bodyCopy: "Labor Cost Savings" },
        ]}
      />
      <FeatureSplitSection
        heading="Why JioCommerce WMS?"
        features={[
          { stepLabel: "Real-Time Visibility", body: "Know exactly where every SKU is at all times with live inventory positions across all warehouse locations." },
          { stepLabel: "Reduce Errors", body: "Barcode scanning and system-guided workflows eliminate picking errors and improve order accuracy to 99.9%." },
          { stepLabel: "Scale Seamlessly", body: "Handle peak seasons and rapid growth without adding proportional headcount through intelligent automation." },
          { stepLabel: "Integrate Everything", body: "Pre-built connectors for ERPs, order management systems, carriers, and automation equipment." },
        ]}
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "What hardware is required?", answer: "Our WMS works with standard Android devices, handheld scanners, and desktop computers. We support Zebra, Honeywell, and most major hardware vendors. No proprietary hardware required." },
          { question: "How long does implementation take?", answer: "A standard single-warehouse implementation takes 6-8 weeks. Multi-site rollouts are phased over 3-6 months depending on complexity and customization requirements." },
          { question: "Can it handle multiple warehouse locations?", answer: "Yes, our WMS supports unlimited warehouse locations with centralized management, inter-warehouse transfers, and consolidated reporting across all sites." },
          { question: "Does it integrate with our ERP?", answer: "We have pre-built integrations for SAP, Oracle, Microsoft Dynamics, and Tally. Custom integrations are available through our API for other ERP systems." },
        ]}
      />
      <Banner
        type="purple"
        title="Optimize Your Warehouse Operations"
        subtext="See how JioCommerce WMS can transform your fulfillment operations and reduce costs."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
