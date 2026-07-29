import SiteLayout from "@/components/SiteLayout";
import { Hero, FiftyFifty, IndexFiftyFifty, Bento, Metrics, Comparison, Quote, FAQ, Banner } from "@/sections";


export default function WarehouseManagement() {
  return (
    <SiteLayout>
      {/* Hero Section */}
      <Hero
        label="Warehouse Management System"
        title="One of the Best Warehouse Management Platforms for"
        accentText="Scalable Fulfillment"
        subtext="JioCommerce WMS is a leading warehouse management solution trusted by India's largest retailers. Automate receiving, picking, packing, and shipping — all from one intelligent platform that scales with your business."
        cta={{ label: "Get Started", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        trustBadges={["99.8% Inventory Accuracy", "40% Faster Picking", "30% Space Optimization"]}
        imageUrl="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-hero-76kiHQChUnMEtuPUE7t2e4.webp"
        imagePosition="right"
      />

      {/* Metrics Strip */}
      <Metrics
        title="Powering India's Leading Warehouses"
        subheading="Measurable improvements from day one of implementation."
        metrics={[
          { value: "99.8%", bodyCopy: "Inventory Accuracy" },
          { value: "40%", bodyCopy: "Faster Order Picking" },
          { value: "30%", bodyCopy: "Better Space Utilization" },
          { value: "3x", bodyCopy: "Peak Season Throughput" },
        ]}
      />

      {/* Feature Deep-Dive: Smart Receiving & Putaway */}
      <FiftyFifty
        label="Inbound Operations"
        title="Automated Receiving That Eliminates Manual Errors"
        subtext="From the moment goods arrive at your dock, JioCommerce WMS takes over. Our system automatically matches Advanced Shipping Notices (ASN), guides workers through barcode-verified receiving, and uses AI-optimized slotting to place inventory in the most efficient locations for fast retrieval."
        image="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-receiving-bmvx2Zk2u3Ffyujrqq9E7P.webp"
        pointers={[
          { title: "ASN Auto-Matching", subtext: "Automatically reconcile incoming shipments against purchase orders with zero manual data entry." },
          { title: "Barcode-Guided Putaway", subtext: "System-directed putaway ensures every item reaches its optimal storage location on the first attempt." },
          { title: "AI-Optimized Slotting", subtext: "Machine learning analyzes velocity, size, and pick frequency to recommend the best bin locations." },
        ]}
        primaryCta={{ label: "Explore Receiving", href: "/contact-us" }}
        imagePosition="right"
      />

      {/* Feature Deep-Dive: Intelligent Picking */}
      <FiftyFifty
        label="Order Fulfillment"
        title="Pick Smarter, Ship Faster with Intelligent Wave Planning"
        subtext="Our WMS uses advanced algorithms to batch orders, optimize pick paths, and minimize travel time across your warehouse floor. Whether you run batch picking, zone picking, or wave picking — the system adapts to your operation and continuously improves efficiency."
        image="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-picking-VbAnxApxagTT5YnfxHFLPA.webp"
        pointers={[
          { title: "Optimized Pick Paths", subtext: "Reduce travel time by up to 40% with algorithmically optimized routes through warehouse aisles." },
          { title: "Multi-Strategy Picking", subtext: "Support batch, zone, wave, and cluster picking strategies — switch between them based on order volume." },
          { title: "Real-Time Task Assignment", subtext: "Dynamically assign pick tasks to available workers based on proximity, skill level, and priority." },
        ]}
        primaryCta={{ label: "See Picking in Action", href: "/contact-us" }}
        imagePosition="left"
      />

      {/* Feature Deep-Dive: Pack & Ship */}
      <FiftyFifty
        label="Packing & Dispatch"
        title="From Packed Box to Doorstep in Record Time"
        subtext="Streamline your packing stations with scan-verified workflows that eliminate shipping errors. JioCommerce WMS automatically selects the right box size, prints labels, generates manifests, and hands off to the optimal carrier — all in seconds, not minutes."
        image="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-packing-hZzQH3VSkB9qrAWiDChJnw.webp"
        pointers={[
          { title: "Scan-Verified Packing", subtext: "Every item is scanned before boxing to ensure 99.9% order accuracy and eliminate mis-ships." },
          { title: "Auto Carrier Selection", subtext: "Intelligent carrier allocation based on cost, speed, destination, and SLA requirements." },
          { title: "One-Click Manifesting", subtext: "Generate shipping labels, invoices, and manifests for all carriers from a single interface." },
        ]}
        primaryCta={{ label: "Optimize Dispatch", href: "/contact-us" }}
        imagePosition="right"
      />

      {/* Feature Deep-Dive: Warehouse Analytics */}
      <FiftyFifty
        label="Operations Intelligence"
        title="Real-Time Visibility Across Every Square Foot"
        subtext="Make data-driven decisions with live dashboards that show throughput, accuracy, labor productivity, and space utilization across all your warehouse locations. Identify bottlenecks before they impact SLAs and continuously optimize your operation."
        image="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-analytics-NTizvSBAtXkBpAYJqhpoDk.webp"
        pointers={[
          { title: "Live KPI Dashboards", subtext: "Monitor throughput, accuracy, and labor productivity in real-time across all warehouse locations." },
          { title: "Predictive Alerts", subtext: "Get notified before issues happen — low stock, capacity constraints, or SLA risks flagged automatically." },
          { title: "Custom Reporting", subtext: "Build custom reports for management, operations, and finance teams with drag-and-drop report builder." },
        ]}
        primaryCta={{ label: "See Analytics", href: "/contact-us" }}
        imagePosition="left"
      />

      {/* Feature Deep-Dive: Automation & Robotics */}
      <FiftyFifty
        label="Warehouse Automation"
        title="Future-Ready with Robotics and Conveyor Integration"
        subtext="JioCommerce WMS seamlessly integrates with automated material handling equipment — conveyor systems, robotic arms, AGVs, and sortation systems. Scale your throughput without proportionally scaling headcount."
        image="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-automation-gpT7Md8fwqqHxVJdgzU4eL.webp"
        pointers={[
          { title: "Conveyor Integration", subtext: "Direct integration with conveyor systems for automated sorting, routing, and dispatch workflows." },
          { title: "Robotics Support", subtext: "Compatible with AMRs, AGVs, and robotic pick-and-place systems from leading manufacturers." },
          { title: "Scalable Architecture", subtext: "Handle 10x peak volumes without system degradation — built for Black Friday and festive season surges." },
        ]}
        primaryCta={{ label: "Explore Automation", href: "/contact-us" }}
        imagePosition="right"
      />

      {/* How It Works - IndexFiftyFifty */}
      <IndexFiftyFifty
        title="How JioCommerce WMS Works"
        subtext="A simple four-step workflow that transforms your warehouse operations from day one."
        sections={[
          { id: "receive", indexLabel: "01", image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-receiving-bmvx2Zk2u3Ffyujrqq9E7P.webp", sectionTitle: "Receive & Store", pointers: [{ title: "Goods arrive at your dock, get scanned and verified against ASNs, then automatically directed to optimal storage locations based on velocity and size." }] },
          { id: "pick", indexLabel: "02", image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-picking-VbAnxApxagTT5YnfxHFLPA.webp", sectionTitle: "Pick & Pack", pointers: [{ title: "Orders trigger optimized pick waves. Workers follow system-guided paths to collect items, then scan-verify at packing stations before boxing." }] },
          { id: "ship", indexLabel: "03", image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-packing-hZzQH3VSkB9qrAWiDChJnw.webp", sectionTitle: "Ship & Track", pointers: [{ title: "Packed orders are automatically allocated to the best carrier, labeled, manifested, and dispatched — with real-time tracking from warehouse to doorstep." }] },
          { id: "analyze", indexLabel: "04", image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/wms-analytics-NTizvSBAtXkBpAYJqhpoDk.webp", sectionTitle: "Analyze & Optimize", pointers: [{ title: "Continuous performance monitoring identifies bottlenecks, suggests improvements, and auto-adjusts slotting and routing for peak efficiency." }] },
        ]}
      />

      {/* Bento Grid - Additional Capabilities */}
      <Bento
        title="Built for Every Warehouse Challenge"
        subtext="Comprehensive capabilities that cover every aspect of modern warehouse operations."
        cards={[
          { subtitle: "Multi-Location Management", body: "Manage unlimited warehouses, dark stores, and fulfillment centers from a single unified platform." },
          { subtitle: "Cycle Counting", body: "Perpetual inventory counting without disrupting operations — maintain accuracy without full shutdowns." },
          { subtitle: "Barcode & RFID", body: "Support for 1D/2D barcodes and RFID tags for real-time inventory tracking at item and pallet level." },
          { subtitle: "Auto Replenishment", body: "Trigger replenishment from reserve to pick locations automatically when thresholds are reached." },
          { subtitle: "Quality Control", body: "Built-in QC workflows for inbound inspection, returns processing, and outbound verification." },
          { subtitle: "Labor Management", body: "Track worker productivity, assign tasks based on skill level, and optimize shift planning." },
        ]}
      />

      {/* Comparison Table */}
      <Comparison
        title="JioCommerce WMS vs. Legacy Systems"
        subtext="See why leading retailers are switching to JioCommerce for their warehouse operations."
        columns={[
          { name: "JioCommerce WMS", values: [true, true, true, true, true, true, true, true] },
          { name: "Legacy WMS", values: [false, false, false, false, false, false, false, false] },
        ]}
        featureGroups={[
          {
            title: "Core Operations",
            features: ["AI-Optimized Slotting", "Real-Time Inventory Updates", "Mobile-First Interface", "Unlimited Multi-Warehouse Support"],
          },
          {
            title: "Automation & Scale",
            features: ["Native Robotics Integration", "Auto-Scale for Peak Season (10x)", "4-6 Week Implementation", "Cloud-Native Zero Downtime"],
          },
        ]}
        highlightColumn={0}
      />

      {/* Testimonial */}
      <Quote
        quote="JioCommerce WMS transformed our fulfillment operations. We went from processing 5,000 orders per day to over 25,000 during peak season — with the same team size and better accuracy than before."
        personName="Rajesh Kumar"
        designation="VP of Supply Chain, Leading Fashion Retailer"
      />

      {/* FAQ Section */}
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "What hardware do I need to run JioCommerce WMS?", answer: "JioCommerce WMS works with standard Android devices, handheld barcode scanners (Zebra, Honeywell), and any web browser. No proprietary hardware required — use your existing infrastructure or we can recommend cost-effective options." },
          { question: "How long does implementation take?", answer: "A standard single-warehouse implementation takes 4-6 weeks including configuration, data migration, integration setup, and staff training. Multi-site rollouts are phased over 2-4 months depending on complexity." },
          { question: "Can it handle multiple warehouse locations?", answer: "Yes — JioCommerce WMS supports unlimited warehouse locations with centralized management, inter-warehouse transfers, consolidated reporting, and location-specific rules and workflows." },
          { question: "Does it integrate with our existing ERP and OMS?", answer: "We have pre-built integrations for SAP, Oracle, Microsoft Dynamics, Tally, and all major Indian ERPs. Our open API also supports custom integrations with any system in weeks, not months." },
          { question: "What happens during peak season or sale events?", answer: "Our cloud-native architecture auto-scales to handle 10x normal volume without degradation. The system handled over 2 million orders during the last festive season sale with 99.9% uptime." },
          { question: "Is training required for warehouse staff?", answer: "The mobile interface is designed to be intuitive — most warehouse workers are productive within 2 hours of training. We provide on-site training, video tutorials, and ongoing support for your team." },
        ]}
      />

      {/* Final CTA */}
      <Banner
        type="purple"
        title="Ready to Transform Your Warehouse Operations?"
        subtext="Join India's leading retailers who trust JioCommerce WMS to power their fulfillment. Get a personalized demo and see how we can optimize your warehouse in weeks, not months."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Download Brochure", href: "#" }}
      />
    </SiteLayout>
  );
}
