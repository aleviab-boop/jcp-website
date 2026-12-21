import SiteLayout from "@/components/SiteLayout";
import { Hero, FiftyFifty, Metrics, IndexFiftyFifty, Bento, Comparison, FAQ, Banner, Quote } from "@/sections";
import { heroImages } from "@/lib/heroImages";

export default function InStoreCommerce() {
  return (
    <SiteLayout>
      {/* Hero Section */}
      <Hero
        label="In-Store Commerce"
        title="Connect Store Operations with"
        accentText="Digital Commerce"
        subtext="JCP connects Smart POS, Scan & Go and Endless Aisle with catalog, inventory and order workflows. Give store teams the tools to assist shoppers, complete purchases and coordinate collection or delivery."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Explore Features", href: "#smart-checkout" }}
        trustBadges={["Smart POS", "Scan & Go", "Endless Aisle"]}
        imageUrl={heroImages["instore-commerce"]}
        imagePosition="right"
      />

      {/* Metrics Strip */}
      <Metrics
        title="Connected Store Workflows"
        subheading="Bring checkout, product availability and order handling into the store team’s daily workflow."
        metrics={[
          { value: "Checkout", bodyCopy: "Assisted and self-service journeys" },
          { value: "Catalog", bodyCopy: "Products beyond the store shelf" },
          { value: "Pickup", bodyCopy: "Online-to-store order handoff" },
          { value: "Inventory", bodyCopy: "Availability across locations" },
        ]}
      />

      {/* Smart Checkout Deep Dive */}
      <div id="smart-checkout">
        <FiftyFifty
          label="Smart Checkout"
          title="Support Assisted and Self-Service Checkout"
          subtext="Build checkout flows around scanning, cart review and payment. Validate the devices, supported payment methods and store procedures required for each rollout."
          image="https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/instore-smart-checkout-YDBJUETskLsvg2v38XbtKc.webp"
          imagePosition="right"
          pointers={[
            { title: "Scan & Go for product scanning and cart review" },
            { title: "Self-service checkout with configured payment methods" },
            { title: "Mobile POS for queue-busting during peak hours" },
            { title: "Check product availability during the shopping journey" },
            { title: "Define offline behavior and reconciliation for the selected POS setup" }
          ]}
        />
      </div>

      {/* BOPIS & Click-and-Collect */}
      <FiftyFifty
        label="BOPIS & Click-and-Collect"
        title="Connect Online Orders with Store Collection"
        subtext="Let customers choose collection from eligible stores. Coordinate availability, associate preparation and handover so the team can track each pickup order."
        image="https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/instore-bopis-h4yEa5W8Me4ZjBARmvwQ7v.webp"
        imagePosition="left"
        pointers={[
          { title: "Real-time inventory visibility across all store locations" },
          { title: "Ready-for-pickup updates through configured communication channels" },
          { title: "Store and collection instructions for customers" },
          { title: "Associate pick-and-pack workflows for collection orders" },
          { title: "Curbside pickup option for contactless collection" }
        ]}
      />

      {/* Mobile Store Associate / Clienteling */}
      <FiftyFifty
        label="Clienteling & Mobile Associate"
        title="Give Associates Product and Customer Context"
        subtext="Help associates review customer preferences where consent and access allow, find relevant products and check availability across connected locations."
        image="https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/instore-mobile-associate-Uhfa6xg5XbuNcQvoQRTNFJ.webp"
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
        title="Bring the Wider Catalog onto the Store Floor"
        subtext="Physical stores are limited by shelf space, but customer expectations are not. JCP's Endless Aisle solution places your complete digital catalog inside every store through interactive kiosks and associate tablets."
        image="https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/instore-endless-aisle-UavjX8T7aScq27XsD465Ms.webp"
        imagePosition="left"
        pointers={[
          { title: "Full digital catalog on interactive kiosks and tablets" },
          { title: "Ship-to-home and ship-to-store options for out-of-stock items" },
          { title: "Rich product detail pages with zoom, video, and size guides" },
          { title: "Cross-sell and upsell recommendations powered by AI" },
          { title: "Offer alternatives when a requested item is unavailable locally" }
        ]}
      />

      {/* Store Analytics */}
      <FiftyFifty
        label="Store Intelligence"
        title="Data-Driven Retail Operations with Real-Time Store Analytics"
        subtext="Review sales, orders and inventory activity across stores. Agree the operational measures and source systems needed to understand demand and staffing requirements."
        image="https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/instore-analytics-ZwTF2phJ8Ss2kAnVQMRFNf.webp"
        imagePosition="right"
        pointers={[
          { title: "Store-level sales and order activity" },
          { title: "Review product and category performance" },
          { title: "Associate performance leaderboards and coaching insights" },
          { title: "Use transaction patterns to inform staff scheduling" },
          { title: "Connect relevant POS and inventory data sources" }
        ]}
      />

      {/* How It Works */}
      <IndexFiftyFifty
        title="How JCP In-Store Commerce Works"
        subtext="Start with a scoped pilot, validate store workflows and expand once the operating model is ready."
        sections={[
          {
            id: "assess",
            indexLabel: "01",
            image: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/instore-hero-eFyNZUd6bhFsyMws7or2HU.webp",
            sectionTitle: "Assess & Plan",
            pointers: [{ title: "Our retail consultants audit your current store operations, identify high-impact opportunities, and design a phased implementation roadmap tailored to your brand's goals and infrastructure." }],
          },
          {
            id: "configure",
            indexLabel: "02",
            image: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/instore-smart-checkout-YDBJUETskLsvg2v38XbtKc.webp",
            sectionTitle: "Configure & Integrate",
            pointers: [{ title: "Map the required POS, inventory and customer-system integrations. Confirm supported interfaces, reconciliation and operational ownership before rollout." }],
          },
          {
            id: "pilot",
            indexLabel: "03",
            image: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/instore-bopis-h4yEa5W8Me4ZjBARmvwQ7v.webp",
            sectionTitle: "Pilot & Validate",
            pointers: [{ title: "Pilot in selected stores with staff training. Compare performance with the existing process and incorporate customer and associate feedback." }],
          },
          {
            id: "scale",
            indexLabel: "04",
            image: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/instore-analytics-ZwTF2phJ8Ss2kAnVQMRFNf.webp",
            sectionTitle: "Scale & Optimize",
            pointers: [{ title: "Expand to additional stores with centralized configuration, training and a review of local operating requirements." }],
          },
        ]}
      />

      {/* Bento Grid - Complementary Capabilities */}
      <Bento
        label="Complete In-Store Suite"
        title="Everything You Need for Modern Physical Retail"
        subtext="Beyond checkout and BOPIS — JCP delivers a comprehensive in-store commerce platform."
        cards={[
          { subtitle: "Offline-First Architecture", body: "Document the transactions and data available offline, then test recovery and reconciliation before deploying to stores." },
          { subtitle: "Queue Management", body: "Plan assisted and self-service checkout capacity around customer demand and store operations." },
          { subtitle: "Digital Signage", body: "Centrally manage in-store displays, promotional content, and pricing across all locations. Update messaging in real-time based on inventory levels and campaigns." },
          { subtitle: "Loyalty Integration", body: "Recognize loyalty members at checkout, apply personalized offers automatically, and track points earned and redeemed across online and offline channels." },
          { subtitle: "Returns & Exchanges", body: "Apply the return and exchange policies configured for eligible stores and sales channels, with appropriate refund and inventory handoffs." },
          { subtitle: "Staff Scheduling", body: "Use store activity and service requirements to inform staffing plans and review workload across shifts." },
        ]}
      />

      {/* Comparison Table */}
      <Comparison
        title="Prepare Your In-Store Rollout"
        featureGroups={[
          {
            title: "In-Store Capabilities",
            features: ["Scan & Go workflow", "Store pickup eligibility", "Associate product lookup", "Endless Aisle catalog", "Offline operating rules", "Store performance reporting", "Return and exchange policy", "Inventory reconciliation", "Staff training", "Pilot acceptance criteria"],
          },
        ]}
        columns={[
          { name: "Configure", values: [true, true, true, true, true, true, true, true, true, true] },
          { name: "Validate", values: [true, true, true, true, true, true, true, true, true, true] },
        ]}
        highlightColumn={0}
      />

      {/* Quote / Testimonial */}
      <Quote
        quote="A store pilot should test the full journey: find a product, check availability, complete payment and handle collection or returns."
        personName="Illustrative workflow"
        designation="Planning example — not a customer testimonial"
      />

      {/* FAQ */}
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "What hardware is required for JCP in-store commerce?", answer: "Review the intended checkout and associate workflows, then confirm compatible tablets, scanners, printers and payment devices. Test the chosen hardware before the store pilot." },
          { question: "What should we validate for offline operation?", answer: "Confirm which transactions and data remain available without connectivity, how payments behave, and how records reconcile after recovery. Offline scope depends on the selected deployment." },
          { question: "Can JCP integrate with our existing POS and ERP systems?", answer: "JCP uses an API-led integration approach. Review your existing POS and ERP interfaces, required data exchanges and ownership of inventory, payments and customer records." },
          { question: "How quickly can we go live with in-store commerce?", answer: "A rollout plan depends on integrations, devices, store procedures and training. Agree a pilot scope and acceptance criteria before setting deployment dates." },
          { question: "Is staff training included in the implementation?", answer: "Include associate training, operating guides and escalation ownership in the rollout plan. Validate everyday checkout, pickup and return scenarios during the pilot." },
          { question: "How does JCP handle multi-store inventory visibility?", answer: "Connected inventory supports availability lookup across stores and warehouses. Define update ownership and the eligibility rules for reservation, collection and delivery." },
        ]}
      />

      {/* CTA Banner */}
      <Banner
        type="purple"
        title="Ready to Transform Your Stores?"
        subtext="Explore how JCP can connect your store checkout, catalog and order workflows in a tailored demo."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Download Brochure", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
