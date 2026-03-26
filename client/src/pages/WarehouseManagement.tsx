import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Package, BarChart3, Scan, MapPin, Users, Zap, Shield, RefreshCw, Layers, Truck } from "lucide-react";

export default function WarehouseManagement() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Warehouse Management"
        title="Intelligent Warehouse Operations for"
        highlight="Modern Commerce"
        subtitle="Optimize every square foot of your warehouse with AI-powered slotting, real-time inventory tracking, and automated pick-pack-ship workflows that scale with your business."
        primaryCta={{ label: "Explore WMS", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        stats={[
          { value: "99.8%", label: "Inventory Accuracy" },
          { value: "40%", label: "Faster Picking" },
          { value: "30%", label: "Space Utilization" },
        ]}
          heroImageKey="warehouse-management"
      />
      <FeatureGrid
        badge="WMS Capabilities"
        title="End-to-End Warehouse Intelligence"
        subtitle="From receiving to dispatch, optimize every warehouse operation with data-driven automation."
        features={[
          { icon: Scan, title: "Receiving & Putaway", description: "Barcode and RFID-based receiving with AI-optimized putaway recommendations that minimize travel time and maximize space utilization." },
          { icon: MapPin, title: "Smart Slotting", description: "Dynamic slotting algorithms place high-velocity SKUs in optimal locations, reducing pick times and improving throughput." },
          { icon: Package, title: "Pick, Pack & Ship", description: "Multiple picking strategies including batch, zone, and wave picking with real-time guidance for associates and automated packing recommendations." },
          { icon: Layers, title: "Inventory Management", description: "Real-time inventory visibility with cycle counting, lot tracking, expiry management, and automated reorder triggers." },
          { icon: BarChart3, title: "Labor Management", description: "Track associate productivity, set performance benchmarks, and optimize workforce allocation based on workload forecasts." },
          { icon: Zap, title: "Automation Integration", description: "Native integrations with conveyor systems, sorters, AS/RS, and robotic picking solutions for lights-out operations." },
          { icon: RefreshCw, title: "Returns Processing", description: "Streamlined reverse logistics with automated grading, restocking, and disposition workflows for returned merchandise." },
          { icon: Shield, title: "Quality Control", description: "Built-in QC checkpoints with photo capture, defect logging, and automated hold workflows for non-conforming inventory." },
          { icon: Truck, title: "Dock Management", description: "Appointment scheduling, dock door assignment, and yard management to optimize inbound and outbound freight flow." },
        ]}
      />
      <MetricsSection
        title="Warehouse Performance Benchmarks"
        subtitle="Typical improvements seen after implementing JioCommerce WMS."
        metrics={[
          { value: "99.8%", label: "Inventory Accuracy" },
          { value: "40%", label: "Faster Picking" },
          { value: "30%", label: "Space Utilization" },
          { value: "25%", label: "Labor Cost Savings" },
        ]}
      />
      <BenefitsSection
        title="Why JioCommerce WMS?"
        benefits={[
          { title: "Real-Time Visibility", description: "Know exactly where every SKU is at all times with live inventory positions across all warehouse locations." },
          { title: "Reduce Errors", description: "Barcode scanning and system-guided workflows eliminate picking errors and improve order accuracy to 99.9%." },
          { title: "Scale Seamlessly", description: "Handle peak seasons and rapid growth without adding proportional headcount through intelligent automation." },
          { title: "Integrate Everything", description: "Pre-built connectors for ERPs, order management systems, carriers, and automation equipment." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "What hardware is required?", answer: "Our WMS works with standard Android devices, handheld scanners, and desktop computers. We support Zebra, Honeywell, and most major hardware vendors. No proprietary hardware required." },
          { question: "How long does implementation take?", answer: "A standard single-warehouse implementation takes 6-8 weeks. Multi-site rollouts are phased over 3-6 months depending on complexity and customization requirements." },
          { question: "Can it handle multiple warehouse locations?", answer: "Yes, our WMS supports unlimited warehouse locations with centralized management, inter-warehouse transfers, and consolidated reporting across all sites." },
          { question: "Does it integrate with our ERP?", answer: "We have pre-built integrations for SAP, Oracle, Microsoft Dynamics, and Tally. Custom integrations are available through our API for other ERP systems." },
        ]}
      />
      <CTASection
        title="Optimize Your Warehouse Operations"
        subtitle="See how JioCommerce WMS can transform your fulfillment operations and reduce costs."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
