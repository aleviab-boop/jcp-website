import SiteLayout from "@/components/SiteLayout";
import { Hero, ProductCards, FeatureSplitSection, FiftyFifty, Metrics, FullWidthText, Quote, FAQ, Banner } from "@/sections";

const WMS_IMAGES = {
  hero: 'https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-hero-76kiHQChUnMEtuPUE7t2e4.webp',
  receiving: 'https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-receiving-bmvx2Zk2u3Ffyujrqq9E7P.webp',
  picking: 'https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-picking-VbAnxApxagTT5YnfxHFLPA.webp',
  packing: 'https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-packing-hZzQH3VSkB9qrAWiDChJnw.webp',
  analytics: 'https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-analytics-NTizvSBAtXkBpAYJqhpoDk.webp',
  automation: 'https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-automation-gpT7Md8fwqqHxVJdgzU4eL.webp',
};

export default function WarehouseManagement() {
  return (
    <SiteLayout>
      {/* 1. Hero — Bold headline, left-aligned text + image right (like Flow) */}
      <Hero
        label="WAREHOUSE MANAGEMENT"
        title="Coordinate Your Warehouse."
        accentText="From Receiving to Dispatch."
        subtext="JCP WMS connects receiving, putaway, inventory, picking, packing and dispatch. Give warehouse teams a shared view of stock and work queues, with checks at each operational handoff."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Watch How It Works", href: "#how-it-works" }}
        imageUrl={WMS_IMAGES.hero}
        imagePosition="right"
        trustBadges={["Receiving & Putaway", "Pick & Pack", "Inventory Visibility"]}
      />

      {/* 2. Use-Case Cards (2x2 grid) — Like Shopify Flow's "Tailored solutions" */}
      <ProductCards
        type="wrap"
        grid="2-grid"
        showHeader={true}
        label="USE CASES"
        title="Coordinate Your Warehouse Operations"
        subtext="Whether you run a single fulfillment center or a multi-node distribution network, our WMS adapts to your workflow — not the other way around."
        cards={[
          {
            title: 'Inbound & Receiving',
            body: "Match incoming stock to purchase orders, record receipt and quality checks, and direct items to their storage locations.",
            pointers: [{ text: 'GRN automation' }, { text: 'Quality gate checks' }, { text: 'Smart putaway rules' }],
            cta: { label: 'Learn more', href: '#receiving' },
            showImage: false,
          },
          {
            title: 'Pick, Pack & Ship',
            body: "Group picking work by warehouse rules and verify items at packing before releasing shipments for dispatch.",
            pointers: [{ text: 'Wave & batch picking' }, { text: 'Zone-based routing' }, { text: 'Pack verification' }],
            cta: { label: 'Learn more', href: '#picking' },
            showImage: false,
          },
          {
            title: 'Inventory Accuracy',
            body: "Use cycle counts, location records and reconciliation to identify inventory differences while maintaining an operational stock view.",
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
        title="Track Stock from Receipt to Storage"
        subtext="Connect shipment receipt, quantity checks, storage assignment and inventory updates within one receiving workflow."
        image={{ src: WMS_IMAGES.receiving, alt: 'Warehouse worker scanning incoming shipment' }}
        imagePosition="left"
        features={[
          {
            title: 'Automated GRN Processing',
            description: "Compare received stock with purchase orders, record quantities and flag discrepancies when preparing Goods Receipt Notes.",
            defaultActive: true,
          },
          {
            title: 'AI-Powered Putaway',
            description: "Use product dimensions, movement and storage rules to plan bin assignments and review placement exceptions.",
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
        title="Coordinate Picking and Fulfillment."
        subtext="Plan picking work around order priority, location and warehouse layout. Use wave and batch workflows to coordinate the team and review exceptions before packing."
        image={WMS_IMAGES.picking}
        imagePosition="right"
        pointers={[
          { title: 'Wave Planning', subtext: 'Group orders by zone, carrier, priority, or SLA deadline to maximize picker efficiency across shifts.' },
          { title: 'Multi-Modal Picking', subtext: 'Support single-order, batch, cluster, and zone picking — all configurable per warehouse layout.' },
          { title: 'Real-Time Guidance', subtext: "Use mobile task guidance and barcode checks to verify items and locations during picking." },
        ]}
        primaryCta={{ label: 'See Picking in Action', href: '/contact-us' }}
      />

      {/* 5. FiftyFifty — Packing & Shipping (image left) */}
      <FiftyFifty
        label="PACK & SHIP"
        title="Verify Items Before Dispatch."
        subtext="Verify picked items against the order, prepare packing documents and hand shipment details to configured delivery services."
        image={WMS_IMAGES.packing}
        imagePosition="left"
        pointers={[
          { title: 'Scan-to-Verify', subtext: "Scan items at packing to compare the contents with the order and flag mismatches before dispatch." },
          { title: 'Auto Carrier Selection', subtext: 'Rules engine selects the optimal carrier based on cost, speed, destination, and package dimensions.' },
          { title: 'Batch Label Printing', subtext: 'Print shipping labels, invoices, and manifests in bulk — supporting thermal and laser printers.' },
        ]}
        primaryCta={{ label: 'Explore Packing', href: '/contact-us' }}
      />

      {/* 6. Dark Section — "Always On" + Big Stats (like Shopify Flow) */}
      <div className="bg-gray-950 pt-16 pb-8">
        <FullWidthText
          onDarkBg={true}
          label="WAREHOUSE OPERATIONS"
          title="Keep Warehouse Work Visible"
          subtext="Review inbound stock, pending picks, packing queues and dispatch work together. Plan capacity and escalation procedures ahead of peak demand."
          showLabel={true}
          showSubtext={true}
        />
      </div>
      <Metrics
        type="full-bleed"
        backgroundImage=""
        metrics={[
          { value: "Receive", bodyCopy: "Record and validate inbound stock" },
          { value: "Store", bodyCopy: "Track inventory by location" },
          { value: "Fulfill", bodyCopy: "Coordinate picking and packing" },
          { value: "Return", bodyCopy: "Inspect and restock eligible goods" },
        ]}
      />

      {/* 7. FiftyFifty — Analytics */}
      <FiftyFifty
        label="WAREHOUSE ANALYTICS"
        title="Data-Driven Decisions. Real-Time Visibility."
        subtext="Review throughput, work queues, stock movements and operational targets across warehouse locations. Agree the measures your team needs for daily decisions."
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
        subtext="Use rules to coordinate replenishment, allocation and operational handoffs. Keep exceptions visible so teams can review the work that needs intervention."
        image={WMS_IMAGES.automation}
        imagePosition="left"
        pointers={[
          { title: 'Rule-Based Workflows', subtext: 'Create if-then rules: auto-assign zones, trigger replenishment, escalate SLA breaches — all without code.' },
          { title: 'ERP & OMS Integration', subtext: "Map stock, product and order exchanges between the WMS, OMS and your enterprise systems using agreed interfaces." },
          { title: 'IoT & Hardware Ready', subtext: "Review compatibility and operating requirements for scanners, printers and warehouse automation hardware before rollout." },
        ]}
        primaryCta={{ label: 'Explore Automation', href: '/contact-us' }}
      />

      {/* 9. Testimonial — Large quote */}
      <Quote
        quote="Warehouse readiness means knowing where stock is, who owns the next task and how a discrepancy is resolved before an order leaves the building."
        personName="Illustrative workflow"
        designation="Planning example — not a customer testimonial"
        showPersonnel={true}
        showDesignation={true}
      />

      {/* 10. FAQ Section */}
      <FAQ
        title="Frequently Asked Questions"
        items={[
          {
            question: 'What is a Warehouse Management System (WMS)?',
            answer: "A Warehouse Management System coordinates receiving, storage, inventory, picking, packing and dispatch. It gives teams a record of stock locations and operational tasks, including discrepancies that need attention.",
            defaultOpen: true,
          },
          {
            question: 'How does JioCommerce WMS differ from legacy systems?',
            answer: "JCP WMS connects warehouse workflows with the wider catalog and order platform. Compare your receiving, inventory and dispatch needs against the proposed configuration during solution design.",
          },
          {
            question: 'Can it handle multi-warehouse operations?',
            answer: "Yes. Warehouse workflows can coordinate multiple locations. Review stock ownership, transfer rules and operational visibility for the nodes included in your implementation.",
          },
          {
            question: 'What hardware is supported?',
            answer: "Confirm compatibility for the scanners, printers and automation equipment you intend to use. Test the chosen devices and network conditions in the warehouse pilot.",
          },
          {
            question: 'How long does implementation take?',
            answer: "Implementation depends on data quality, warehouse layout, integrations, devices and staff training. Plan a pilot and cutover rehearsal before agreeing a go-live date.",
          },
          {
            question: 'Is there a minimum order volume requirement?',
            answer: "Discuss order volume, warehouse locations and operational complexity with the team. Confirm capacity and commercial requirements for the proposed deployment.",
          },
        ]}
      />

      {/* 11. Final CTA Banner */}
      <Banner
        type="purple"
        title="Ready to Transform Your Warehouse Operations?"
        subtext="Walk through receiving, inventory and fulfillment scenarios with the JCP team to scope your warehouse rollout."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Talk to an Expert", href: "/contact-us" }}
        imagePosition="none"
        textAlign="center"
      />
    </SiteLayout>
  );
}
