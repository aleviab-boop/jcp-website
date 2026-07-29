import SiteLayout from "@/components/SiteLayout";
import { Hero, ProductCards, FeatureSplitSection, FiftyFifty, Metrics, FullWidthText, IndexFiftyFifty, IconBanners, Quote, Comparison, FAQ, Banner } from "@/sections";
import { Scan, Zap, Layers, Package, CheckCircle, BarChart3 } from "lucide-react";

const PNP_IMAGES = {
  hero: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/pnp-hero-2A3BH7W4W92E9p4QuWfvGE.webp',
  smartPicking: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/pnp-smart-picking-UKeZaFrT7rWQu3SLEHiwjX.webp',
  packingStation: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/pnp-packing-station-K5s9PPHEQM5CZk4pEZBXEi.webp',
  qualityCheck: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/pnp-quality-check-a3YHvoRySYksB7reJyiKhD.webp',
  dispatch: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/pnp-dispatch-UrqgEAynrT8V7pxvDVzyBP.webp',
  batchProcessing: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/pnp-batch-processing-LHKpUZZTTu7L2opdqRSu7u.webp',
};

export default function PickAndPack() {
  return (
    <SiteLayout>
      {/* 1. Hero — Bold headline with trust badges and hero image */}
      <Hero
        label="PICK & PACK"
        title="India's Fastest Pick & Pack"
        accentText="Fulfillment Engine"
        subtext="Achieve 99.9% pick accuracy and 40% faster fulfillment with AI-powered picking strategies and automated packing optimization. One of the best pick and pack solutions in India — trusted by leading D2C brands, marketplaces, and 3PL providers to process millions of orders daily."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Watch How It Works", href: "#how-it-works" }}
        imageUrl={PNP_IMAGES.hero}
        imagePosition="right"
        trustBadges={["99.9% Pick Accuracy", "40% Faster Fulfillment", "5M+ Orders/Day"]}
      />

      {/* 2. Metrics — Key performance indicators */}
      <Metrics
        title="Pick & Pack Performance at Scale"
        subheading="Measurable improvements in fulfillment operations across India's leading brands."
        metrics={[
          { value: "99.9%", bodyCopy: "Pick accuracy with scan-to-verify workflows" },
          { value: "40%", bodyCopy: "Faster order fulfillment vs manual processes" },
          { value: "30%", bodyCopy: "Reduction in packaging costs with AI cartonization" },
          { value: "5M+", bodyCopy: "Orders processed daily on the platform" },
        ]}
      />

      {/* 3. Feature Cards — 3-col grid like Shopify's Markets section */}
      <ProductCards
        type="wrap"
        grid="3-grid"
        showHeader={true}
        label="INTELLIGENT FULFILLMENT"
        title="Pick Smarter. Pack Faster. Ship Sooner."
        subtext="Every picking strategy and packing optimization you need — from a single platform built for India's fulfillment demands."
        cards={[
          {
            title: 'AI-Powered Pick Path Optimization',
            body: 'Our machine learning engine generates the shortest pick routes based on warehouse layout, item locations, and order clustering — reducing travel time by up to 45% and maximizing picks per hour.',
            pointers: [{ text: 'Zone-aware routing' }, { text: 'Multi-order batching' }, { text: 'Dynamic re-sequencing' }],
            cta: { label: 'Explore picking', href: '#smart-picking' },
          },
          {
            title: 'Scan-to-Verify Accuracy',
            body: 'Barcode confirmation at every pick and pack step eliminates errors before they reach the customer. Real-time validation against order data ensures the right item, right quantity, every time.',
            pointers: [{ text: 'Barcode validation' }, { text: 'Weight verification' }, { text: 'Photo confirmation' }],
            cta: { label: 'See accuracy', href: '#quality-check' },
          },
          {
            title: 'AI Cartonization & Packing',
            body: 'Automatically select the optimal box size for every order. Our AI analyzes item dimensions, fragility, and shipping zones to minimize void fill, reduce DIM weight charges, and protect items in transit.',
            pointers: [{ text: 'Smart box selection' }, { text: 'Void fill optimization' }, { text: 'DIM weight reduction' }],
            cta: { label: 'See packing', href: '#packing-station' },
          },
        ]}
      />

      {/* 4. FiftyFifty — Smart Picking with image */}
      <FiftyFifty
        imagePosition="right"
        label="SMART PICKING"
        title="Every Picking Strategy. One Platform."
        subtext="Support for single-order, batch, zone, cluster, and wave picking — all configurable from a single interface. The system automatically selects the optimal strategy based on order volume, warehouse layout, and SLA requirements."
        image={PNP_IMAGES.smartPicking}
        primaryCta={{ label: "Explore Picking Strategies", href: "/contact-us" }}
        pointers={[
          { title: "Wave Picking", subtext: "Group orders into waves based on priority, carrier cutoff times, and zone proximity for maximum throughput during peak hours." },
          { title: "Batch Picking", subtext: "Pick multiple orders simultaneously with intelligent cart assignment, reducing travel time by up to 60% compared to single-order picking." },
          { title: "Zone Picking", subtext: "Assign associates to specific warehouse zones with automated order splitting and consolidation at pack stations." },
        ]}
      />

      {/* 5. IconBanners — 6-card feature grid like Shopify's Localization section */}
      <IconBanners
        property="with-icons"
        showHeader={true}
        label="CAPABILITIES"
        title="Everything You Need for World-Class Fulfillment"
        subtext="Built-in features that eliminate errors, maximize throughput, and reduce costs at every step of the pick and pack process."
        cards={[
          { icon: <Scan className="w-5 h-5" />, heading: "Barcode Scanning", body: "Real-time scan verification at every pick and pack step with support for 1D, 2D, and QR codes across all major scanner hardware." },
          { icon: <Layers className="w-5 h-5" />, heading: "Multi-Strategy Picking", body: "Single, batch, zone, cluster, and wave picking strategies — auto-selected based on order volume and warehouse layout." },
          { icon: <Package className="w-5 h-5" />, heading: "AI Cartonization", body: "Machine learning selects the optimal box from your carton library, minimizing void fill and reducing DIM weight surcharges by 30%." },
          { icon: <CheckCircle className="w-5 h-5" />, heading: "Pack Verification", body: "Weight-based and scan-based verification catches errors before shipment, reducing returns and customer complaints to near zero." },
          { icon: <Zap className="w-5 h-5" />, heading: "Real-Time Task Assignment", body: "Intelligent work distribution balances load across associates, prioritizes urgent orders, and minimizes idle time." },
          { icon: <BarChart3 className="w-5 h-5" />, heading: "Performance Analytics", body: "Live dashboards for pick rates, accuracy, throughput per associate, and bottleneck identification with actionable insights." },
        ]}
      />

      {/* 6. Dark FullWidthText — Scale statement */}
      <FullWidthText
        onDarkBg={true}
        label="BUILT FOR SCALE"
        title="From 1,000 Orders to 1 Million — Without Missing a Beat"
        subtext="Whether it's a regular Tuesday or the biggest sale of the year, our pick and pack engine handles peak volumes effortlessly. Auto-scaling task assignment, intelligent load balancing, and real-time capacity management ensure your fulfillment never becomes a bottleneck."
      />

      {/* 7. FiftyFifty — Packing Station with image */}
      <FiftyFifty
        imagePosition="left"
        label="PACKING OPTIMIZATION"
        title="Pack Perfectly. Every Single Time."
        subtext="Ergonomic packing stations with guided workflows, automated label printing, and real-time order verification. Our system ensures every package is packed correctly, labeled accurately, and ready for dispatch in seconds — not minutes."
        image={PNP_IMAGES.packingStation}
        primaryCta={{ label: "See Packing Workflow", href: "/contact-us" }}
        pointers={[
          { title: "Guided Pack Workflows", subtext: "Step-by-step visual instructions guide packers through each order, showing item images, quantities, and special handling requirements." },
          { title: "Automated Label Printing", subtext: "Shipping labels, invoices, and packing slips print automatically as each order is verified — eliminating manual label lookup and application." },
          { title: "Custom Packaging Rules", subtext: "Configure brand-specific packaging requirements, gift wrapping options, and insert rules that trigger automatically based on order attributes." },
        ]}
      />

      {/* 8. IndexFiftyFifty — How It Works (3 steps) */}
      <IndexFiftyFifty
        label="HOW IT WORKS"
        title="From Order to Dispatch in 3 Steps"
        subtext="A streamlined workflow that transforms complex fulfillment into a simple, error-free process."
        sections={[
          {
            id: "pick",
            indexLabel: "01",
            sectionTitle: "Intelligent Order Batching & Pick Assignment",
            image: PNP_IMAGES.batchProcessing,
            pointers: [
              { title: "Orders are automatically grouped into optimal pick waves based on priority, zone proximity, and carrier cutoff times." },
              { title: "The system assigns pick tasks to available associates based on their zone, current workload, and skill level." },
              { title: "Pick paths are generated using AI to minimize travel distance and maximize picks per hour." },
            ],
            cta: { label: "See Batching", href: "/contact-us" },
          },
          {
            id: "verify",
            indexLabel: "02",
            sectionTitle: "Scan-to-Verify & Quality Assurance",
            image: PNP_IMAGES.qualityCheck,
            pointers: [
              { title: "Every picked item is scanned and validated against the order in real-time — wrong item, wrong quantity, or wrong SKU triggers an immediate alert." },
              { title: "Weight verification at pack stations catches discrepancies that barcode scanning alone might miss." },
              { title: "Photo capture for high-value items creates an auditable record of item condition before packing." },
            ],
            cta: { label: "See Verification", href: "/contact-us" },
          },
          {
            id: "dispatch",
            indexLabel: "03",
            sectionTitle: "Pack, Label & Dispatch",
            image: PNP_IMAGES.dispatch,
            pointers: [
              { title: "AI cartonization selects the optimal box, packing materials are recommended, and labels print automatically." },
              { title: "Packages are sorted by carrier and delivery zone for efficient handoff to logistics partners." },
              { title: "Real-time dispatch confirmation updates order status and triggers customer notifications instantly." },
            ],
            cta: { label: "See Dispatch", href: "/contact-us" },
          },
        ]}
      />

      {/* 9. FiftyFifty — Quality Control with image */}
      <FiftyFifty
        imagePosition="right"
        label="QUALITY ASSURANCE"
        title="Zero-Error Fulfillment. Guaranteed."
        subtext="Multi-layer verification at every stage — from pick to pack to dispatch — ensures that wrong items, missing items, and damaged goods never reach your customers. Our quality control system has helped brands achieve 99.9% order accuracy consistently."
        image={PNP_IMAGES.qualityCheck}
        primaryCta={{ label: "See Quality Controls", href: "/contact-us" }}
        pointers={[
          { title: "Multi-Point Verification", subtext: "Barcode scan at pick, weight check at pack, and final scan at dispatch create three layers of error prevention." },
          { title: "Exception Handling", subtext: "Automatic alerts for short-picks, damaged items, and inventory discrepancies route issues to supervisors in real-time." },
          { title: "Audit Trail", subtext: "Complete digital record of who picked, packed, and verified each order — enabling root cause analysis and accountability." },
        ]}
      />

      {/* 10. FeatureSplitSection — Advanced capabilities accordion */}
      <FeatureSplitSection
        label="ADVANCED CAPABILITIES"
        heading="Enterprise-Grade Pick & Pack Intelligence"
        subtext="Advanced features that separate world-class fulfillment operations from the rest."
        image={{ src: PNP_IMAGES.batchProcessing, alt: "Warehouse control room with wave picking dashboards" }}
        imagePosition="left"
        features={[
          {
            stepLabel: "Wave Planning & Optimization",
            body: "Automatically create pick waves based on carrier cutoff times, order priority, and warehouse capacity. The system balances workload across associates and zones to maximize throughput during peak periods.",
            pointers: [{ text: "Priority-based wave creation" }, { text: "Carrier cutoff awareness" }, { text: "Capacity-based throttling" }],
            defaultActive: true,
          },
          {
            stepLabel: "Put-to-Light & Pick-to-Light",
            body: "Integration with light-directed picking and packing systems for ultra-high-speed operations. LED indicators guide associates to exact locations, reducing training time and increasing accuracy.",
            pointers: [{ text: "LED-guided picking" }, { text: "Zero training time" }, { text: "99.99% accuracy" }],
          },
          {
            stepLabel: "Returns Processing Integration",
            body: "Seamless integration with returns workflows — returned items are inspected, graded, and restocked or disposed of automatically, keeping inventory accurate and reducing processing time by 50%.",
            pointers: [{ text: "Auto-inspection workflows" }, { text: "Grade-based routing" }, { text: "Instant restock" }],
          },
          {
            stepLabel: "Labor Management & Gamification",
            body: "Real-time productivity tracking, performance leaderboards, and incentive management keep associates motivated and managers informed. Identify top performers and coaching opportunities automatically.",
            pointers: [{ text: "Real-time leaderboards" }, { text: "Incentive tracking" }, { text: "Performance coaching" }],
          },
        ]}
      />

      {/* 11. Comparison — JioCommerce vs Legacy Pick & Pack */}
      <Comparison
        label="WHY SWITCH"
        title="JioCommerce Pick & Pack vs. Legacy Systems"
        subtext="See how our intelligent fulfillment engine compares to traditional pick and pack solutions."
        featureGroups={[
          {
            title: "Picking Intelligence",
            features: [
              "AI-optimized pick paths",
              "Multi-strategy support (wave, batch, zone, cluster)",
              "Real-time dynamic re-sequencing",
              "Automatic strategy selection based on volume",
            ],
          },
          {
            title: "Accuracy & Verification",
            features: [
              "Multi-point scan verification",
              "Weight-based pack validation",
              "Photo capture for high-value items",
              "Real-time exception alerts",
            ],
          },
          {
            title: "Packing & Dispatch",
            features: [
              "AI cartonization (optimal box selection)",
              "Automated label printing",
              "Carrier-sorted dispatch staging",
              "Real-time dispatch confirmation",
            ],
          },
          {
            title: "Analytics & Scale",
            features: [
              "Real-time performance dashboards",
              "Associate-level productivity tracking",
              "Auto-scaling during peak volumes",
              "Predictive capacity planning",
            ],
          },
        ]}
        columns={[
          { name: "JioCommerce", values: [true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true] },
          { name: "Legacy WMS", values: [false, false, false, false, true, false, false, false, false, false, false, false, false, false, false, false] },
          { name: "Manual Process", values: [false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false] },
        ]}
        highlightColumn={0}
      />

      {/* 12. Quote — Testimonial */}
      <Quote
        quote="JioCommerce's pick and pack system transformed our fulfillment operations. We went from 95% accuracy to 99.9% while processing 3x more orders with the same team. The AI-powered pick paths alone saved us 40% in labor costs during peak season."
        personName="Logistics Head"
        designation="Leading D2C Fashion Brand, India"
        showPersonnel={true}
        showDesignation={true}
      />

      {/* 13. FAQ — SEO/AEO optimized */}
      <FAQ
        title="Frequently Asked Questions"
        subtext="Everything you need to know about JioCommerce Pick & Pack."
        items={[
          { question: "What picking strategies does JioCommerce support?", answer: "JioCommerce supports single-order picking, batch picking (multiple orders simultaneously), zone picking (associates work specific warehouse zones), cluster picking (cart-based multi-order), and wave picking for high-volume operations. The system can automatically select the optimal strategy based on current order volume, warehouse layout, and SLA requirements." },
          { question: "What hardware is compatible with the pick and pack system?", answer: "Our system works with standard Android handheld barcode scanners, wrist-mounted scanners, ring scanners, and voice-directed picking headsets. We support hardware from Zebra, Honeywell, Datalogic, and other major vendors. The system also supports pick-to-light and put-to-light hardware for ultra-high-speed operations." },
          { question: "How does AI cartonization work?", answer: "Our AI analyzes the dimensions, weight, and fragility of each item in the order and recommends the optimal box size from your available carton library. It considers void fill requirements, DIM weight pricing from carriers, and item protection needs to minimize packaging costs while ensuring items arrive safely." },
          { question: "Can it handle peak season volumes like Big Billion Days or festive sales?", answer: "Absolutely. Our system auto-scales task assignment and wave planning during peak periods. Brands using JioCommerce have successfully processed 5-10x their normal daily volume during major sales events without adding temporary staff or compromising accuracy." },
          { question: "How does it integrate with existing WMS and OMS systems?", answer: "JioCommerce Pick & Pack integrates natively with our WMS and OMS modules, and also provides REST APIs and webhooks for integration with third-party systems. Most integrations are completed within 2-3 weeks with our implementation team's support." },
          { question: "What is the implementation timeline?", answer: "A standard implementation takes 4-6 weeks including warehouse mapping, hardware setup, associate training, and go-live support. For enterprises with complex multi-warehouse setups, we offer phased rollouts with dedicated implementation managers." },
          { question: "How does the system handle returns and reverse logistics?", answer: "Returned items flow through configurable inspection and grading workflows. Based on item condition, the system automatically routes items for restocking, refurbishment, or disposal — keeping inventory accurate and reducing returns processing time by up to 50%." },
          { question: "Is there a minimum order volume requirement?", answer: "JioCommerce Pick & Pack is designed for operations processing 500+ orders per day. For smaller volumes, our standard WMS module includes basic pick and pack workflows that can scale up as your business grows." },
        ]}
      />

      {/* 14. CTA Banner */}
      <Banner
        type="purple"
        title="Ready to Transform Your Fulfillment Operations?"
        subtext="See how JioCommerce Pick & Pack can increase accuracy to 99.9% and boost throughput by 40% — without adding headcount."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Talk to a Fulfillment Expert", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
