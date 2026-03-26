import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Package, Scan, Zap, BarChart3, Shield, Users, Layers, RefreshCw, CheckCircle } from "lucide-react";

export default function PickAndPack() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Pick & Pack"
        title="Faster, More Accurate"
        highlight="Pick & Pack Operations"
        subtitle="Streamline your pick and pack workflows with intelligent task assignment, barcode scanning, and automated packing recommendations. Reduce errors and increase throughput without adding headcount."
        primaryCta={{ label: "Explore Pick & Pack", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        stats={[
          { value: "99.9%", label: "Pick Accuracy" },
          { value: "40%", label: "Faster Picking" },
          { value: "30%", label: "Error Reduction" },
        ]}
          heroImageKey="pick-pack"
      />
      <FeatureGrid
        badge="Pick & Pack Capabilities"
        title="Intelligent Pick & Pack Workflows"
        subtitle="Every picking strategy and packing optimization you need for efficient fulfillment."
        features={[
          { icon: Zap, title: "Multiple Picking Strategies", description: "Support for single-order, batch, zone, cluster, and wave picking strategies. Automatically select the optimal strategy based on order volume and warehouse layout." },
          { icon: Scan, title: "Barcode & RFID Scanning", description: "Scan-to-verify at every step eliminates picking errors. Support for 1D, 2D barcodes, and RFID for high-speed, accurate picking." },
          { icon: Layers, title: "Smart Task Assignment", description: "Intelligent task interleaving assigns picking, putaway, and replenishment tasks to associates based on proximity and priority to maximize productivity." },
          { icon: Package, title: "Packing Optimization", description: "AI-powered cartonization recommends the optimal box size for each order, reducing void fill, dimensional weight charges, and packaging costs." },
          { icon: BarChart3, title: "Real-Time Productivity", description: "Live dashboards show pick rates, accuracy, and throughput by associate, zone, and shift to identify bottlenecks and top performers." },
          { icon: Users, title: "Labor Management", description: "Track associate productivity against benchmarks, manage shift assignments, and forecast labor needs based on order volume." },
          { icon: Shield, title: "Quality Control", description: "Built-in QC checkpoints with photo capture and weight verification before packing to catch errors before they reach customers." },
          { icon: RefreshCw, title: "Returns Processing", description: "Streamlined returns receiving with condition grading, restocking, and disposition workflows integrated into the same picking interface." },
          { icon: CheckCircle, title: "Pack Verification", description: "Final scan verification before sealing ensures every item in the order is correct before the package leaves the warehouse." },
        ]}
      />
      <MetricsSection
        title="Pick & Pack Performance Results"
        subtitle="Measurable improvements in fulfillment operations with JioCommerce."
        metrics={[
          { value: "99.9%", label: "Pick Accuracy" },
          { value: "40%", label: "Faster Picking" },
          { value: "30%", label: "Error Reduction" },
          { value: "20%", label: "Packaging Cost Savings" },
        ]}
      />
      <BenefitsSection
        title="Why JioCommerce Pick & Pack?"
        benefits={[
          { title: "Eliminate Picking Errors", description: "Scan-to-verify workflows and barcode confirmation at every step reduce picking errors to near zero." },
          { title: "Increase Throughput", description: "Intelligent task assignment and optimized pick paths maximize associate productivity without adding headcount." },
          { title: "Reduce Packaging Costs", description: "AI cartonization selects the right box for every order, reducing void fill and dimensional weight surcharges." },
          { title: "Real-Time Visibility", description: "Live dashboards give operations managers complete visibility into fulfillment performance and emerging bottlenecks." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "What picking strategies are supported?", answer: "We support single-order picking, batch picking (multiple orders simultaneously), zone picking (associates work specific zones), cluster picking (cart-based multi-order), and wave picking for high-volume operations." },
          { question: "What hardware is required?", answer: "Our pick and pack system works with standard Android handheld scanners, wrist-mounted scanners, and voice-directed picking headsets. We support hardware from Zebra, Honeywell, and other major vendors." },
          { question: "How does cartonization work?", answer: "Our AI analyzes the dimensions and weight of each item in the order and recommends the optimal box size from your available carton library, minimizing void fill while ensuring items are protected." },
          { question: "Can it integrate with conveyor systems?", answer: "Yes, we have native integrations with major conveyor and sortation system vendors for automated routing of picked items to packing stations." },
        ]}
      />
      <CTASection
        title="Optimize Your Pick & Pack Operations"
        subtitle="See how JioCommerce can increase picking accuracy and throughput in your warehouse."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
