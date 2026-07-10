import SiteLayout from "@/components/SiteLayout";
import { Hero, FiftyFifty, Metrics, IndexFiftyFifty, Bento, Comparison, FAQ, Banner, Quote } from "@/sections";
import { heroImages } from "@/lib/heroImages";

export default function InStoreCommerce() {
  return (
    <SiteLayout>
      {/* Hero Section */}
      <Hero
        label="In-Store Commerce"
        title="India's Leading In-Store Commerce Platform for"
        accentText="Future-Ready Retail"
        subtext="Transform physical stores into intelligent retail hubs. JCP's in-store commerce suite powers smart checkout, clienteling, BOPIS, and endless aisle — delivering one of the best omnichannel experiences trusted by India's top retail brands."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Explore Features", href: "#smart-checkout" }}
        trustBadges={["40% Faster Checkouts", "35% Higher Satisfaction", "25% Revenue Uplift"]}
        imageUrl={heroImages["instore-commerce"]}
        imagePosition="right"
      />

      {/* Metrics Strip */}
      <Metrics
        title="Proven Impact Across 500+ Stores"
        subheading="Leading retailers trust JCP to deliver measurable results from day one."
        metrics={[
          { value: "40%", bodyCopy: "Reduction in Checkout Time" },
          { value: "35%", bodyCopy: "Increase in Customer Satisfaction" },
          { value: "25%", bodyCopy: "Revenue Uplift per Store" },
          { value: "99.9%", bodyCopy: "Uptime SLA Guarantee" },
        ]}
      />

      {/* Smart Checkout Deep Dive */}
      <div id="smart-checkout">
        <FiftyFifty
          label="Smart Checkout"
          title="One of the Best Self-Checkout Experiences in Indian Retail"
          subtext="JCP's smart checkout eliminates long queues and transforms the payment experience. Customers scan items with their phone, review their cart on a touchscreen kiosk, and pay via UPI, card tap, or digital wallet — all in under 60 seconds."
          image="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/instore-smart-checkout-YDBJUETskLsvg2v38XbtKc.webp"
          imagePosition="right"
          pointers={[
            { title: "Scan-and-go with barcode, QR code, and RFID support" },
            { title: "Self-checkout kiosks with UPI, card tap, and wallet payments" },
            { title: "Mobile POS for queue-busting during peak hours" },
            { title: "Real-time inventory validation prevents overselling" },
            { title: "Offline-capable — transactions sync when connectivity resumes" }
          ]}
        />
      </div>

      {/* BOPIS & Click-and-Collect */}
      <FiftyFifty
        label="BOPIS & Click-and-Collect"
        title="Seamless Buy Online, Pick Up In Store — Leading the Omnichannel Shift"
        subtext="JCP powers one of the most reliable BOPIS implementations in Indian retail. Customers place orders online and collect them at their nearest store within hours — not days."
        image="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/instore-bopis-h4yEa5W8Me4ZjBARmvwQ7v.webp"
        imagePosition="left"
        pointers={[
          { title: "Real-time inventory visibility across all store locations" },
          { title: "Automated ready-for-pickup notifications via SMS, WhatsApp, and push" },
          { title: "In-app store navigation to the pickup counter" },
          { title: "65% faster order preparation with associate pick-pack workflows" },
          { title: "Curbside pickup option for contactless collection" }
        ]}
      />

      {/* Mobile Store Associate / Clienteling */}
      <FiftyFifty
        label="Clienteling & Mobile Associate"
        title="Empower Every Associate with AI-Driven Customer Intelligence"
        subtext="JCP's mobile clienteling platform turns every store associate into a personal shopping expert. When a loyalty member enters the store, associates instantly see their purchase history, style preferences, and personalized recommendations."
        image="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/instore-mobile-associate-Uhfa6xg5XbuNcQvoQRTNFJ.webp"
        imagePosition="right"
        pointers={[
          { title: "360° customer profiles with purchase history and preferences" },
          { title: "AI-powered product recommendations based on browsing and buying patterns" },
          { title: "Cross-store inventory lookup and reserve-for-customer" },
          { title: "Mobile payment processing — sell anywhere on the floor" },
          { title: "Appointment scheduling and post-visit follow-up automation" }
        ]}
      />

      {/* Endless Aisle */}
      <FiftyFifty
        label="Endless Aisle"
        title="Never Lose a Sale — Access Your Entire Catalog In-Store"
        subtext="Physical stores are limited by shelf space, but customer expectations are not. JCP's Endless Aisle solution places your complete digital catalog inside every store through interactive kiosks and associate tablets."
        image="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/instore-endless-aisle-UavjX8T7aScq27XsD465Ms.webp"
        imagePosition="left"
        pointers={[
          { title: "Full digital catalog on interactive kiosks and tablets" },
          { title: "Ship-to-home and ship-to-store options for out-of-stock items" },
          { title: "Rich product detail pages with zoom, video, and size guides" },
          { title: "Cross-sell and upsell recommendations powered by AI" },
          { title: "15% average recovery of otherwise lost sales" }
        ]}
      />

      {/* Store Analytics */}
      <FiftyFifty
        label="Store Intelligence"
        title="Data-Driven Retail Operations with Real-Time Store Analytics"
        subtext="JCP's store analytics platform provides one of the most comprehensive views into physical retail performance. Track foot traffic patterns with heatmaps, measure conversion rates by zone, and identify peak hours."
        image="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/instore-analytics-ZwTF2phJ8Ss2kAnVQMRFNf.webp"
        imagePosition="right"
        pointers={[
          { title: "Store floor heatmaps showing real-time customer movement" },
          { title: "Zone-level conversion rate tracking and optimization" },
          { title: "Associate performance leaderboards and coaching insights" },
          { title: "Peak hour prediction for optimal staff scheduling" },
          { title: "Integration with cameras, POS, and IoT sensors" }
        ]}
      />

      {/* How It Works */}
      <IndexFiftyFifty
        title="How JCP In-Store Commerce Works"
        subtext="From pilot to full rollout in weeks — not months. Our modular approach lets you start with one capability and expand as you grow."
        sections={[
          {
            id: "assess",
            indexLabel: "01",
            image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/instore-hero-eFyNZUd6bhFsyMws7or2HU.webp",
            sectionTitle: "Assess & Plan",
            pointers: [{ title: "Our retail consultants audit your current store operations, identify high-impact opportunities, and design a phased implementation roadmap tailored to your brand's goals and infrastructure." }],
          },
          {
            id: "configure",
            indexLabel: "02",
            image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/instore-smart-checkout-YDBJUETskLsvg2v38XbtKc.webp",
            sectionTitle: "Configure & Integrate",
            pointers: [{ title: "JCP connects with your existing POS, ERP, inventory, and CRM systems through pre-built connectors. No rip-and-replace — we layer intelligence on top of your current stack." }],
          },
          {
            id: "pilot",
            indexLabel: "03",
            image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/instore-bopis-h4yEa5W8Me4ZjBARmvwQ7v.webp",
            sectionTitle: "Pilot & Validate",
            pointers: [{ title: "Launch in 2-3 flagship stores with full training and support. Measure KPIs against baseline metrics and refine the experience based on real customer and associate feedback." }],
          },
          {
            id: "scale",
            indexLabel: "04",
            image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/instore-analytics-ZwTF2phJ8Ss2kAnVQMRFNf.webp",
            sectionTitle: "Scale & Optimize",
            pointers: [{ title: "Roll out across your entire store network with centralized management. AI continuously optimizes recommendations, layouts, and workflows based on performance data." }],
          },
        ]}
      />

      {/* Bento Grid - Complementary Capabilities */}
      <Bento
        label="Complete In-Store Suite"
        title="Everything You Need for Modern Physical Retail"
        subtext="Beyond checkout and BOPIS — JCP delivers a comprehensive in-store commerce platform."
        cards={[
          { subtitle: "Offline-First Architecture", body: "Process transactions, look up inventory, and serve customers even without internet. All data syncs automatically when connectivity resumes — zero revenue lost to outages." },
          { subtitle: "Queue Management", body: "Virtual queuing, appointment scheduling, and real-time wait-time displays reduce perceived wait times by 50% and improve customer satisfaction scores." },
          { subtitle: "Digital Signage", body: "Centrally manage in-store displays, promotional content, and pricing across all locations. Update messaging in real-time based on inventory levels and campaigns." },
          { subtitle: "Loyalty Integration", body: "Recognize loyalty members at checkout, apply personalized offers automatically, and track points earned and redeemed across online and offline channels." },
          { subtitle: "Returns & Exchanges", body: "Process omnichannel returns at any store regardless of purchase channel. Automated refund routing and instant exchange capabilities keep customers happy." },
          { subtitle: "Staff Scheduling", body: "AI-powered workforce management predicts traffic patterns and recommends optimal staffing levels by hour, reducing labor costs while maintaining service quality." },
        ]}
      />

      {/* Comparison Table */}
      <Comparison
        title="Why Leading Retailers Choose JCP Over Legacy POS"
        featureGroups={[
          {
            title: "In-Store Capabilities",
            features: [
              "Self-Checkout & Scan-and-Go",
              "BOPIS with Real-Time Inventory",
              "Mobile Clienteling with AI",
              "Endless Aisle (Full Catalog In-Store)",
              "Offline-First Architecture",
              "Store Floor Heatmaps & Analytics",
              "Omnichannel Returns at Any Store",
              "Unified Online + Offline Inventory",
              "AI-Powered Staff Scheduling",
              "Implementation in Weeks (Not Months)",
            ],
          },
        ]}
        columns={[
          { name: "JCP", values: [true, true, true, true, true, true, true, true, true, true] },
          { name: "Legacy POS", values: [false, false, false, false, false, false, true, false, false, false] },
        ]}
        highlightColumn={0}
      />

      {/* Quote / Testimonial */}
      <Quote
        quote="JCP's in-store commerce platform transformed our 200+ stores into intelligent retail hubs. Checkout times dropped 40%, BOPIS adoption grew 3x in six months, and our associates now have the tools to deliver truly personalized experiences."
        personName="VP of Retail Operations"
        designation="Leading Fashion Retail Chain"
      />

      {/* FAQ */}
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "What hardware is required for JCP in-store commerce?", answer: "JCP is device-agnostic and runs on standard tablets, smartphones, and browsers. No proprietary hardware is needed. We integrate with existing barcode scanners, receipt printers, payment terminals, and self-checkout kiosks from all major manufacturers." },
          { question: "How does offline mode ensure zero revenue loss?", answer: "JCP's offline-first architecture stores all critical data locally on the device. When connectivity drops, transactions, inventory lookups, and customer interactions continue seamlessly. All data is encrypted and syncs automatically when the connection resumes — with conflict resolution built in." },
          { question: "Can JCP integrate with our existing POS and ERP systems?", answer: "Yes. JCP offers pre-built connectors for all major POS systems (Oracle Retail, SAP, Microsoft Dynamics) and ERPs. Our API-first architecture also supports custom integrations for legacy systems, typically completed within 2-3 weeks during implementation." },
          { question: "How quickly can we go live with in-store commerce?", answer: "A single-store pilot is typically live within 2-3 weeks including integration, configuration, and staff training. Multi-store rollouts are phased over 4-8 weeks depending on the number of locations and customization requirements." },
          { question: "Is staff training included in the implementation?", answer: "Yes. JCP provides comprehensive onboarding including on-site training sessions, video tutorials, interactive guides, and ongoing support. Most associates achieve full productivity within 2-3 days. We also provide train-the-trainer programs for large-scale rollouts." },
          { question: "How does JCP handle multi-store inventory visibility?", answer: "JCP maintains a real-time unified inventory view across all stores and warehouses. When a customer searches for a product, the system checks availability across your entire network and can facilitate store-to-store transfers, ship-from-store, or ship-to-store fulfillment." },
        ]}
      />

      {/* CTA Banner */}
      <Banner
        type="purple"
        title="Ready to Transform Your Stores?"
        subtext="Join India's leading retailers who trust JCP to power their in-store commerce. Schedule a personalized demo and see the platform in action."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Download Brochure", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
