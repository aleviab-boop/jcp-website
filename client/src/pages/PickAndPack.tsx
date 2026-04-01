import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Package, Scan, Zap, BarChart3, Shield, Users, Layers, RefreshCw, CheckCircle } from "lucide-react";

export default function PickAndPack() {
  return (
    <SiteLayout>
      <Hero
        label="Pick & Pack"
        title="Faster, More Accurate"
        accentText="Pick & Pack Operations"
        subtext="Streamline your pick and pack workflows with intelligent task assignment, barcode scanning, and automated packing recommendations. Reduce errors and increase throughput without adding headcount."
        cta={{ label: "Explore Pick & Pack", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        trustBadges={["99.9% Pick Accuracy", "40% Faster Picking", "30% Error Reduction"]}
        imageUrl={heroImages["pick-pack"]}
        imagePosition="right"
      />
      <RichIconSection
        label="Pick & Pack Capabilities"
        title="Every picking strategy and packing optimization you need for efficient fulfillment."
        subtext="Every picking strategy and packing optimization you need for efficient fulfillment."
        cards={[
          { icon: <Scan className="w-5 h-5" />, subtitle: "Scan-to-Verify Picking", body: "Barcode confirmation at every pick step eliminates errors and ensures 99.9% accuracy before items reach the packing station." },
          { icon: <Zap className="w-5 h-5" />, subtitle: "Intelligent Task Assignment", body: "Optimized pick paths and smart task batching maximize associate productivity and reduce travel time in the warehouse." },
          { icon: <Layers className="w-5 h-5" />, subtitle: "Multiple Picking Strategies", body: "Support for single, batch, zone, cluster, and wave picking strategies to match your warehouse layout and order volume." },
          { icon: <Package className="w-5 h-5" />, subtitle: "AI Cartonization", body: "Automatically select the optimal box size for every order to minimize void fill, reduce packaging costs, and protect items." },
          { icon: <CheckCircle className="w-5 h-5" />, subtitle: "Pack Verification", body: "Weight-based and scan-based pack verification catches errors before shipment, reducing returns and customer complaints." },
          { icon: <BarChart3 className="w-5 h-5" />, subtitle: "Fulfillment Analytics", body: "Real-time dashboards for pick rates, accuracy, throughput, and associate performance to identify and resolve bottlenecks." },
        ]}
      />
      <Metrics
        title="Pick & Pack Performance Results"
        subheading="Measurable improvements in fulfillment operations with JioCommerce."
        metrics={[
          { value: "99.9%", bodyCopy: "Pick Accuracy" },
          { value: "40%", bodyCopy: "Faster Picking" },
          { value: "30%", bodyCopy: "Error Reduction" },
          { value: "20%", bodyCopy: "Packaging Cost Savings" },
        ]}
      />
      <FeatureSplitSection
        heading="Why JioCommerce Pick & Pack?"
        features={[
          { stepLabel: "Eliminate Picking Errors", body: "Scan-to-verify workflows and barcode confirmation at every step reduce picking errors to near zero." },
          { stepLabel: "Increase Throughput", body: "Intelligent task assignment and optimized pick paths maximize associate productivity without adding headcount." },
          { stepLabel: "Reduce Packaging Costs", body: "AI cartonization selects the right box for every order, reducing void fill and dimensional weight surcharges." },
          { stepLabel: "Real-Time Visibility", body: "Live dashboards give operations managers complete visibility into fulfillment performance and emerging bottlenecks." },
        ]}
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "What picking strategies are supported?", answer: "We support single-order picking, batch picking (multiple orders simultaneously), zone picking (associates work specific zones), cluster picking (cart-based multi-order), and wave picking for high-volume operations." },
          { question: "What hardware is required?", answer: "Our pick and pack system works with standard Android handheld scanners, wrist-mounted scanners, and voice-directed picking headsets. We support hardware from Zebra, Honeywell, and other major vendors." },
          { question: "How does cartonization work?", answer: "Our AI analyzes the dimensions and weight of each item in the order and recommends the optimal box size from your available carton library, minimizing void fill while ensuring items are protected." },
          { question: "Can it integrate with conveyor systems?", answer: "Yes, we have native integrations with major conveyor and sortation system vendors for automated routing of picked items to packing stations." },
        ]}
      />
      <Banner
        type="purple"
        title="Optimize Your Pick & Pack Operations"
        subtext="See how JioCommerce can increase picking accuracy and throughput in your warehouse."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
