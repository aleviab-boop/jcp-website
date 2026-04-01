import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Truck, MapPin, BarChart3, Clock, Shield, Zap, Globe, RefreshCw, Bell } from "lucide-react";

export default function TransportManagement() {
  return (
    <SiteLayout>
      <Hero
        label="Transport Management"
        heading="End-to-End Transport Management for"
        accentText="Last-Mile Excellence"
        subheading="Optimize your entire transportation network from first-mile pickup to last-mile delivery. Reduce freight costs, improve delivery accuracy, and delight customers with real-time tracking."
        cta={{ label: "Explore TMS", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "/contact-us" }}
        trustBadges={["98% On-Time Delivery", "25% Freight Cost Savings", "50+ Carrier Partners"]}
        imageUrl={heroImages["transport-management"]}
        imagePosition="right"
        background="gradient"
      />
      <RichIconSection
        label="TMS Capabilities"
        heading="Complete Transportation Intelligence"
        subheading="From carrier selection to proof of delivery, manage every shipment with precision."
        cards={[
          { icon: <Truck className="w-5 h-5" />, title: "Carrier Management", body: "Manage relationships with 50+ carriers, negotiate rates, and automatically select the best carrier for each shipment based on cost, speed, and reliability." },
          { icon: <MapPin className="w-5 h-5" />, title: "Route Optimization", body: "AI-powered route planning reduces delivery distances by up to 30%, cutting fuel costs and improving delivery windows for customers." },
          { icon: <BarChart3 className="w-5 h-5" />, title: "Freight Audit & Pay", body: "Automated invoice validation catches billing errors and overcharges, saving an average of 3-5% on total freight spend." },
          { icon: <Clock className="w-5 h-5" />, title: "Real-Time Tracking", body: "Live shipment visibility across all carriers with proactive exception alerts and estimated delivery time updates." },
          { icon: <Shield className="w-5 h-5" />, title: "Claims Management", body: "Streamlined claims processing for lost, damaged, or delayed shipments with automated documentation and carrier communication." },
          { icon: <Zap className="w-5 h-5" />, title: "Dock Scheduling", body: "Appointment-based dock scheduling eliminates detention charges and optimizes inbound/outbound freight flow." },
          { icon: <Globe className="w-5 h-5" />, title: "Cross-Border Logistics", body: "Manage international shipments with customs documentation, duty calculation, and compliance checks for 50+ countries." },
          { icon: <RefreshCw className="w-5 h-5" />, title: "Returns Logistics", body: "Efficient reverse logistics with pre-printed return labels, drop-off network integration, and automated disposition workflows." },
          { icon: <Bell className="w-5 h-5" />, title: "Exception Management", body: "Proactive alerts for delays, weather disruptions, and carrier issues with automated customer notifications and rerouting options." },
        ]}
        columns={3}
        background="white"
      />
      <Metrics
        heading="Transport Management Results"
        subheading="Measurable improvements in freight operations with JioCommerce TMS."
        metrics={[
          { value: "98%", label: "On-Time Delivery" },
          { value: "25%", label: "Freight Cost Savings" },
          { value: "3-5%", label: "Audit Savings" },
          { value: "30%", label: "Route Optimization" },
        ]}
        background="primary"
        columns={4}
      />
      <FeatureSplitSection
        heading="Why JioCommerce TMS?"
        features={[
          { title: "Reduce Freight Costs", body: "Multi-carrier rate shopping, route optimization, and freight audit combine to deliver significant cost reductions." },
          { title: "Improve Customer Experience", body: "Real-time tracking and proactive notifications keep customers informed and reduce delivery anxiety." },
          { title: "Gain Full Visibility", body: "Single dashboard for all shipments across all carriers gives operations teams complete control." },
          { title: "Scale Confidently", body: "Handle peak volumes with automated carrier selection and capacity management across your entire network." },
        ]}
        background="soft"
      />
      <FAQ
        heading="Frequently Asked Questions"
        items={[
          { question: "Which carriers are supported?", answer: "We support 50+ carriers including BlueDart, Delhivery, DTDC, Ecom Express, Shadowfax, FedEx, DHL, and all major Indian and international logistics providers." },
          { question: "How does route optimization work?", answer: "Our AI analyzes historical delivery data, traffic patterns, and geographic clustering to create optimal delivery routes that minimize distance and time while meeting delivery windows." },
          { question: "Can it handle both B2B and B2C shipments?", answer: "Yes, our TMS handles both B2B freight (pallets, LTL, FTL) and B2C parcel delivery with different workflows, SLAs, and carrier preferences for each." },
          { question: "How is freight audit performed?", answer: "Every carrier invoice is automatically validated against contracted rates, actual shipment data, and accessorial charges. Discrepancies are flagged for review before payment." },
        ]}
        background="white"
      />
      <Banner
        variant="purple"
        heading="Optimize Your Transportation Network"
        subheading="See how JioCommerce TMS can reduce freight costs and improve delivery performance."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
