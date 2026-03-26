import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Truck, MapPin, BarChart3, Clock, Shield, Zap, Globe, RefreshCw, Bell } from "lucide-react";

export default function TransportManagement() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Transport Management"
        title="End-to-End Transport Management for"
        highlight="Last-Mile Excellence"
        subtitle="Optimize your entire transportation network from first-mile pickup to last-mile delivery. Reduce freight costs, improve delivery accuracy, and delight customers with real-time tracking."
        primaryCta={{ label: "Explore TMS", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        stats={[
          { value: "98%", label: "On-Time Delivery" },
          { value: "25%", label: "Freight Cost Savings" },
          { value: "50+", label: "Carrier Partners" },
        ]}
          heroImageKey="transport-management"
      />
      <FeatureGrid
        badge="TMS Capabilities"
        title="Complete Transportation Intelligence"
        subtitle="From carrier selection to proof of delivery, manage every shipment with precision."
        features={[
          { icon: Truck, title: "Carrier Management", description: "Manage relationships with 50+ carriers, negotiate rates, and automatically select the best carrier for each shipment based on cost, speed, and reliability." },
          { icon: MapPin, title: "Route Optimization", description: "AI-powered route planning reduces delivery distances by up to 30%, cutting fuel costs and improving delivery windows for customers." },
          { icon: BarChart3, title: "Freight Audit & Pay", description: "Automated invoice validation catches billing errors and overcharges, saving an average of 3-5% on total freight spend." },
          { icon: Clock, title: "Real-Time Tracking", description: "Live shipment visibility across all carriers with proactive exception alerts and estimated delivery time updates." },
          { icon: Shield, title: "Claims Management", description: "Streamlined claims processing for lost, damaged, or delayed shipments with automated documentation and carrier communication." },
          { icon: Zap, title: "Dock Scheduling", description: "Appointment-based dock scheduling eliminates detention charges and optimizes inbound/outbound freight flow." },
          { icon: Globe, title: "Cross-Border Logistics", description: "Manage international shipments with customs documentation, duty calculation, and compliance checks for 50+ countries." },
          { icon: RefreshCw, title: "Returns Logistics", description: "Efficient reverse logistics with pre-printed return labels, drop-off network integration, and automated disposition workflows." },
          { icon: Bell, title: "Exception Management", description: "Proactive alerts for delays, weather disruptions, and carrier issues with automated customer notifications and rerouting options." },
        ]}
      />
      <MetricsSection
        title="Transport Management Results"
        subtitle="Measurable improvements in freight operations with JioCommerce TMS."
        metrics={[
          { value: "98%", label: "On-Time Delivery" },
          { value: "25%", label: "Freight Cost Savings" },
          { value: "3-5%", label: "Audit Savings" },
          { value: "30%", label: "Route Optimization" },
        ]}
      />
      <BenefitsSection
        title="Why JioCommerce TMS?"
        benefits={[
          { title: "Reduce Freight Costs", description: "Multi-carrier rate shopping, route optimization, and freight audit combine to deliver significant cost reductions." },
          { title: "Improve Customer Experience", description: "Real-time tracking and proactive notifications keep customers informed and reduce delivery anxiety." },
          { title: "Gain Full Visibility", description: "Single dashboard for all shipments across all carriers gives operations teams complete control." },
          { title: "Scale Confidently", description: "Handle peak volumes with automated carrier selection and capacity management across your entire network." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "Which carriers are supported?", answer: "We support 50+ carriers including BlueDart, Delhivery, DTDC, Ecom Express, Shadowfax, FedEx, DHL, and all major Indian and international logistics providers." },
          { question: "How does route optimization work?", answer: "Our AI analyzes historical delivery data, traffic patterns, and geographic clustering to create optimal delivery routes that minimize distance and time while meeting delivery windows." },
          { question: "Can it handle both B2B and B2C shipments?", answer: "Yes, our TMS handles both B2B freight (pallets, LTL, FTL) and B2C parcel delivery with different workflows, SLAs, and carrier preferences for each." },
          { question: "How is freight audit performed?", answer: "Every carrier invoice is automatically validated against contracted rates, actual shipment data, and accessorial charges. Discrepancies are flagged for review before payment." },
        ]}
      />
      <CTASection
        title="Optimize Your Transportation Network"
        subtitle="See how JioCommerce TMS can reduce freight costs and improve delivery performance."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
