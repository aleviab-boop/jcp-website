import SiteLayout from "@/components/SiteLayout";
import { Hero, ProductCards, FeatureSplitSection, FiftyFifty, Metrics, FullWidthText, Quote, FAQ, Banner } from "@/sections";

const WMS_IMAGES = {
  hero: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-hero-76kiHQChUnMEtuPUE7t2e4.webp',
  receiving: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-receiving-bmvx2Zk2u3Ffyujrqq9E7P.webp',
  picking: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-picking-VbAnxApxagTT5YnfxHFLPA.webp',
  packing: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-packing-hZzQH3VSkB9qrAWiDChJnw.webp',
  analytics: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-analytics-NTizvSBAtXkBpAYJqhpoDk.webp',
  automation: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-automation-gpT7Md8fwqqHxVJdgzU4eL.webp',
};

export default function WarehouseManagement() {
  return (
    <SiteLayout>
      {/* 1. Hero — Bold headline, left-aligned text + image right (like Flow) */}
      <Hero
        label="WAREHOUSE MANAGEMENT"
        title="Automate Your Warehouse."
        accentText="Accelerate Every Shipment."
        subtext="India's leading cloud-based Warehouse Management System that eliminates manual errors, optimizes space utilization, and delivers orders faster — trusted by top retail and D2C brands processing millions of shipments monthly."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Watch How It Works", href: "#how-it-works" }}
        imageUrl={WMS_IMAGES.hero}
        imagePosition="right"
        trustBadges={["99.9% Accuracy", "40% Faster Picking", "4-Week Go-Live"]}
      />

      {/* 2. Use-Case Cards (2x2 grid) — Like Shopify Flow's "Tailored solutions" */}
      <ProductCards
        type="wrap"
        grid="2-grid"
        showHeader={true}
        label="USE CASES"
        title="Tailored for Every Warehouse Operation"
        subtext="Whether you run a single fulfillment center or a multi-node distribution network, our WMS adapts to your workflow — not the other way around."
        cards={[
          {
            title: 'Inbound & Receiving',
            body: 'Automate purchase order matching, quality checks, and putaway with barcode-driven workflows. Reduce receiving time by up to 60% and eliminate misplaced inventory from day one.',
            pointers: [{ text: 'GRN automation' }, { text: 'Quality gate checks' }, { text: 'Smart putaway rules' }],
            cta: { label: 'Learn more', href: '#receiving' },
            showImage: false,
          },
          {
            title: 'Pick, Pack & Ship',
            body: 'AI-optimized pick paths, wave planning, and automated packing verification ensure every order leaves your warehouse accurately and on time — even during peak sales events.',
            pointers: [{ text: 'Wave & batch picking' }, { text: 'Zone-based routing' }, { text: 'Pack verification' }],
            cta: { label: 'Learn more', href: '#picking' },
            showImage: false,
          },
          {
            title: 'Inventory Accuracy',
            body: 'Real-time cycle counts, automated stock reconciliation, and location-level visibility keep your inventory accurate to 99.9% — without shutting down operations for full audits.',
            pointers: [{ text: 'Perpetual cycle counts' }, { text: 'ABC classification' }, { text: 'Shrinkage alerts' }],
            cta: { label: 'Learn more', href: '#inventory' },
            showImage: false,
          },
          {
            title: 'Returns & Reverse Logistics',
            body: 'Streamline return receiving, grading, refurbishment routing, and restocking with automated workflows that turn returns into revenue recovery opportunities.',
            pointers: [{ text: 'Return grading' }, { text: 'Refurbishment routing' }, { text: 'Auto-restocking' }],
            cta: { label: 'Learn more', href: '#returns' },
            showImage: false,
          },
        ]}
      />

      {/* 3. Feature Accordion with Image — "Create custom automations" style */}
      <FeatureSplitSection
        label="SMART RECEIVING"
        title="From Dock to Stock in Minutes, Not Hours"
        subtext="One of the best inbound management systems in India — our AI-powered receiving module validates shipments, assigns optimal storage locations, and updates inventory in real-time."
        image={{ src: WMS_IMAGES.receiving, alt: 'Warehouse worker scanning incoming shipment' }}
        imagePosition="left"
        features={[
          {
            title: 'Automated GRN Processing',
            description: 'Scan incoming shipments against purchase orders. The system auto-matches quantities, flags discrepancies, and generates Goods Receipt Notes instantly — no paperwork needed.',
            defaultActive: true,
          },
          {
            title: 'AI-Powered Putaway',
            description: 'Intelligent algorithms assign the optimal bin location based on product velocity, size, weight, and upcoming demand forecasts. Fast-moving SKUs stay closest to packing stations.',
          },
          {
            title: 'Quality Control Gates',
            description: 'Configure multi-stage quality checks with photo capture, defect categorization, and automatic quarantine routing for non-conforming items.',
          },
        ]}
        primaryCta={{ label: 'Explore Receiving', href: '/contact-us' }}
      />

      {/* 4. FiftyFifty — Picking & Fulfillment */}
      <FiftyFifty
        label="INTELLIGENT PICKING"
        title="Pick Faster. Ship Sooner. Delight Customers."
        subtext="Our leading pick optimization engine reduces walk time by up to 40% using AI-generated pick paths, batch consolidation, and zone-based wave planning — making your team one of the most efficient in the industry."
        image={WMS_IMAGES.picking}
        imagePosition="right"
        pointers={[
          { title: 'Wave Planning', subtext: 'Group orders by zone, carrier, priority, or SLA deadline to maximize picker efficiency across shifts.' },
          { title: 'Multi-Modal Picking', subtext: 'Support single-order, batch, cluster, and zone picking — all configurable per warehouse layout.' },
          { title: 'Real-Time Guidance', subtext: 'Mobile-guided picking with turn-by-turn navigation and barcode verification at each location.' },
        ]}
        primaryCta={{ label: 'See Picking in Action', href: '/contact-us' }}
      />

      {/* 5. FiftyFifty — Packing & Shipping (image left) */}
      <FiftyFifty
        label="PACK & SHIP"
        title="Zero-Error Packing. Automated Shipping Labels."
        subtext="Every item scanned, every box verified. Our packing stations integrate with 50+ carriers to auto-generate shipping labels, customs documentation, and tracking IDs the moment an order is packed."
        image={WMS_IMAGES.packing}
        imagePosition="left"
        pointers={[
          { title: 'Scan-to-Verify', subtext: 'Barcode verification at packing ensures the right items go into the right box — reducing mis-ships to near zero.' },
          { title: 'Auto Carrier Selection', subtext: 'Rules engine selects the optimal carrier based on cost, speed, destination, and package dimensions.' },
          { title: 'Batch Label Printing', subtext: 'Print shipping labels, invoices, and manifests in bulk — supporting thermal and laser printers.' },
        ]}
        primaryCta={{ label: 'Explore Packing', href: '/contact-us' }}
      />

      {/* 6. Dark Section — "Always On" + Big Stats (like Shopify Flow) */}
      <div className="bg-gray-950 pt-16 pb-8">
        <FullWidthText
          onDarkBg={true}
          label="ALWAYS RUNNING"
          title="Always On, So Your Warehouse Never Stops"
          subtext="Our WMS handles the pressure of flash sales, festive seasons, and daily peak hours — processing millions of operations without breaking a sweat. You focus on growth, we handle the heavy lifting."
          showLabel={true}
          showSubtext={true}
        />
      </div>
      <Metrics
        type="full-bleed"
        backgroundImage=""
        metrics={[
          { value: '12M+', bodyCopy: 'Orders processed monthly across all warehouses' },
          { value: '99.9%', bodyCopy: 'Inventory accuracy maintained in real-time' },
          { value: '40%', bodyCopy: 'Reduction in pick-to-ship time on average' },
          { value: '3x', bodyCopy: 'Faster returns processing vs. manual operations' },
        ]}
      />

      {/* 7. FiftyFifty — Analytics */}
      <FiftyFifty
        label="WAREHOUSE ANALYTICS"
        title="Data-Driven Decisions. Real-Time Visibility."
        subtext="One of the best warehouse analytics dashboards in India — monitor throughput, labor productivity, space utilization, and SLA compliance across every node from a single screen."
        image={WMS_IMAGES.analytics}
        imagePosition="right"
        pointers={[
          { title: 'Live Operations Dashboard', subtext: 'Track orders in progress, pending picks, packing queues, and dispatch status in real-time.' },
          { title: 'Labor Productivity Metrics', subtext: 'Measure picks per hour, packing speed, and idle time per associate to optimize shift planning.' },
          { title: 'Space Utilization Heatmaps', subtext: 'Visualize bin occupancy to identify dead zones and optimize slotting strategies.' },
        ]}
        primaryCta={{ label: 'See Analytics', href: '/contact-us' }}
      />

      {/* 8. FiftyFifty — Automation & Integrations */}
      <FiftyFifty
        label="AUTOMATION ENGINE"
        title="Automate Repetitive Tasks. Focus on Growth."
        subtext="From auto-replenishment triggers to carrier allocation rules — our leading automation engine handles the repetitive work so your team can focus on strategic improvements and scaling operations."
        image={WMS_IMAGES.automation}
        imagePosition="left"
        pointers={[
          { title: 'Rule-Based Workflows', subtext: 'Create if-then rules: auto-assign zones, trigger replenishment, escalate SLA breaches — all without code.' },
          { title: 'ERP & OMS Integration', subtext: 'Pre-built connectors for SAP, Oracle, Unicommerce, and 30+ systems keep your WMS in sync.' },
          { title: 'IoT & Hardware Ready', subtext: 'Connect barcode scanners, RFID readers, conveyor systems, and pick-to-light hardware seamlessly.' },
        ]}
        primaryCta={{ label: 'Explore Automation', href: '/contact-us' }}
      />

      {/* 9. Testimonial — Large quote */}
      <Quote
        quote="Switching to JioCommerce WMS transformed our fulfillment. We went from 5,000 orders per day to 25,000+ during peak season with the same team — the automation and pick optimization are game-changers for our operations."
        personName="Enterprise Client"
        designation="VP Operations, Leading D2C Fashion Brand"
        showPersonnel={true}
        showDesignation={true}
      />

      {/* 10. FAQ Section */}
      <FAQ
        title="Frequently Asked Questions"
        items={[
          {
            question: 'What is a Warehouse Management System (WMS)?',
            answer: 'A WMS is software that optimizes warehouse operations — from receiving and putaway to picking, packing, and shipping. It provides real-time inventory visibility, automates manual tasks, and ensures orders are fulfilled accurately and on time.',
            defaultOpen: true,
          },
          {
            question: 'How does JioCommerce WMS differ from legacy systems?',
            answer: 'Unlike legacy on-premise WMS solutions, our cloud-native platform requires no hardware investment, deploys in 4 weeks (not months), scales automatically during peak seasons, and integrates with 50+ carriers and marketplaces out of the box.',
          },
          {
            question: 'Can it handle multi-warehouse operations?',
            answer: 'Yes. Our WMS supports unlimited warehouse nodes with centralized visibility. Manage inventory across fulfillment centers, dark stores, and micro-warehouses from a single dashboard with inter-warehouse transfer capabilities.',
          },
          {
            question: 'What hardware is supported?',
            answer: 'We support all standard warehouse hardware including Zebra and Honeywell barcode scanners, RFID readers, pick-to-light systems, conveyor integrations, and both thermal and laser label printers. No proprietary hardware required.',
          },
          {
            question: 'How long does implementation take?',
            answer: 'Most warehouses go live within 4 weeks. Our implementation team handles data migration, hardware setup, staff training, and parallel running to ensure zero disruption to your existing operations.',
          },
          {
            question: 'Is there a minimum order volume requirement?',
            answer: 'No. Our WMS scales from startups processing 50 orders per day to enterprise operations handling 100,000+ daily shipments. Pricing is flexible and grows with your business.',
          },
        ]}
      />

      {/* 11. Final CTA Banner */}
      <Banner
        type="purple"
        title="Ready to Transform Your Warehouse Operations?"
        subtext="Join India's leading retailers who trust JioCommerce WMS to power their fulfillment. Get a personalized demo and see results in weeks, not months."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Talk to an Expert", href: "/contact-us" }}
        imagePosition="none"
        textAlign="center"
      />
    </SiteLayout>
  );
}
