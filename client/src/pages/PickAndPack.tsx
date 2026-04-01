import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Package, Scan, Zap, BarChart3, Shield, Users, Layers, RefreshCw, CheckCircle } from "lucide-react";

export default function PickAndPack() {
  return (
    <SiteLayout>
      <Hero
        label="Pick & Pack"
        heading="Faster, More Accurate"
        accentText="Pick & Pack Operations"
        subheading="Streamline your pick and pack workflows with intelligent task assignment, barcode scanning, and automated packing recommendations. Reduce errors and increase throughput without adding headcount."
        cta={{ label: "Explore Pick & Pack", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        trustBadges={["99.9% Pick Accuracy", "40% Faster Picking", "30% Error Reduction"]}
        imageUrl={heroImages["pick-pack"]}
        imagePosition="right"
        background="gradient"
      />
      <RichIconSection
        label="Pick & Pack Capabilities"
        heading="Every picking strategy and packing optimization you need for efficient fulfillment."
        subheading="Every picking strategy and packing optimization you need for efficient fulfillment."
        cards={[

        ]}
        columns={3}
        background="white"
      />
      <Metrics
        heading="Pick & Pack Performance Results"
        subheading="Measurable improvements in fulfillment operations with JioCommerce."
        metrics={[
          { value: "99.9%", label: "Pick Accuracy" },
          { value: "40%", label: "Faster Picking" },
          { value: "30%", label: "Error Reduction" },
          { value: "20%", label: "Packaging Cost Savings" },
        ]}
        background="primary"
        columns={4}
      />
      <FeatureSplitSection
        heading="Why JioCommerce Pick & Pack?"
        features={[
          { title: "Eliminate Picking Errors", body: "Scan-to-verify workflows and barcode confirmation at every step reduce picking errors to near zero." },
          { title: "Increase Throughput", body: "Intelligent task assignment and optimized pick paths maximize associate productivity without adding headcount." },
          { title: "Reduce Packaging Costs", body: "AI cartonization selects the right box for every order, reducing void fill and dimensional weight surcharges." },
          { title: "Real-Time Visibility", body: "Live dashboards give operations managers complete visibility into fulfillment performance and emerging bottlenecks." },
        ]}
        background="soft"
      />
      <FAQ
        heading="Frequently Asked Questions"
        items={[
          { question: "What picking strategies are supported?", answer: "We support single-order picking, batch picking (multiple orders simultaneously), zone picking (associates work specific zones), cluster picking (cart-based multi-order), and wave picking for high-volume operations." },
          { question: "What hardware is required?", answer: "Our pick and pack system works with standard Android handheld scanners, wrist-mounted scanners, and voice-directed picking headsets. We support hardware from Zebra, Honeywell, and other major vendors." },
          { question: "How does cartonization work?", answer: "Our AI analyzes the dimensions and weight of each item in the order and recommends the optimal box size from your available carton library, minimizing void fill while ensuring items are protected." },
          { question: "Can it integrate with conveyor systems?", answer: "Yes, we have native integrations with major conveyor and sortation system vendors for automated routing of picked items to packing stations." },
        ]}
        background="white"
      />
      <Banner
        variant="purple"
        heading="Optimize Your Pick & Pack Operations"
        subheading="See how JioCommerce can increase picking accuracy and throughput in your warehouse."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
