import SiteLayout from "@/components/SiteLayout";
import { Hero, IconBanners, ProductCards, Accordion, FiftyFifty, Metrics, FullWidthText, Bento, IndexFiftyFifty, Quote, Comparison, FAQ, Banner } from "@/sections";
import { Truck, MapPin, BarChart3, Shield, Zap, Globe } from "lucide-react";

const TMS_IMAGES = {
  hero: '/manus-storage/tms-hero_19ee5230.png',
  routeOptimization: '/manus-storage/tms-route-optimization_61f8c76e.png',
  carrierManagement: '/manus-storage/tms-carrier-management_f0101db3.png',
  tracking: '/manus-storage/tms-tracking_f1870ff3.png',
  returns: '/manus-storage/tms-returns_65d82069.png',
  analytics: '/manus-storage/tms-analytics_7f0ba8d8.png',
};

export default function TransportManagement() {
  return (
    <SiteLayout>
      {/* 1. Hero — Shopify International style: label + bold headline + subtext + CTA */}
      <Hero
        label="TRANSPORT MANAGEMENT"
        title="Coordinate Your Shipments."
        accentText="From Allocation to Delivery."
        subtext="JCP TMS connects freight planning, carrier allocation, serviceability and shipment visibility. Review delivery requirements and contracted services in a shared transport workflow."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "See How It Works", href: "#how-it-works" }}
        imageUrl={TMS_IMAGES.hero}
        imagePosition="right"
        trustBadges={["Carrier Allocation", "Serviceability", "Freight Visibility"]}
      />

      {/* 2. Metrics — Immediate social proof (like Shopify's brand logos strip) */}
      <Metrics
        title="A Shared Transport Workflow"
        subheading="Bring serviceability, shipment planning, tracking and freight review into one operating view."
        metrics={[
          { value: "Plan", bodyCopy: "Review shipment requirements" },
          { value: "Allocate", bodyCopy: "Select eligible carrier services" },
          { value: "Track", bodyCopy: "Follow delivery milestones" },
          { value: "Audit", bodyCopy: "Review freight charges" },
        ]}
      />

      {/* 3. Bento — Multi-Carrier Markets (like Shopify's "Markets" section) */}
      <Bento
        grid="assymetric-horizontal"
        label="CARRIER ECOSYSTEM"
        title="Match Shipments to Eligible Carrier Services"
        subtext="Review configured carrier services, contracted rates and destination coverage before allocating a shipment."
        cards={[
          {
            imageSize: 'wide',
            image: TMS_IMAGES.carrierManagement,
            subtitle: 'Automated Rate Shopping',
            body: "Compare configured carrier rates and serviceability for the shipment. Apply the cost and delivery-priority rules agreed by your logistics team.",
            cta: { label: 'See carriers', href: '/contact-us' },
          },
          {
            imageSize: 'square',
            image: TMS_IMAGES.analytics,
            subtitle: 'Performance Scorecards',
            body: 'Track delivery success rates, damage incidents, and SLA compliance per carrier. Use data to negotiate better contracts.',
          },
          {
            imageSize: 'small',
            image: TMS_IMAGES.tracking,
            subtitle: 'Unified Tracking',
            body: "Consolidate available status, location and delivery estimates from the carriers connected to your operation.",
          },
        ]}
        primaryCta={{ label: 'Explore Carrier Hub', href: '/contact-us' }}
      />

      {/* 4. IconBanners — 6-card Localization-style grid */}
      <IconBanners
        property="with-icons"
        showHeader={true}
        label="CAPABILITIES"
        title="Connect Your Transport Workflows"
        subtext="Coordinate route planning, carrier allocation, shipment tracking and freight review."
        cards={[
          { icon: <MapPin className="w-5 h-5" />, heading: "AI Route Optimization", body: "Plan delivery routes around location, vehicle capacity and service windows, then review exceptions as operating conditions change." },
          { icon: <Truck className="w-5 h-5" />, heading: "Multi-Carrier Management", body: "Manage connected carriers and apply allocation rules based on serviceability, cost and delivery requirements." },
          { icon: <Globe className="w-5 h-5" />, heading: "Cross-Border Shipping", body: "Review documentation and customs requirements for the international services included in your shipping operation." },
          { icon: <Shield className="w-5 h-5" />, heading: "Freight Audit & Reconciliation", body: "Compare freight charges with contracted rates and shipment records; flag discrepancies for review." },
          { icon: <Zap className="w-5 h-5" />, heading: "Proactive Exception Handling", body: "Detect delays, route deviations, and delivery failures before they escalate. Automated escalation workflows keep operations smooth." },
          { icon: <BarChart3 className="w-5 h-5" />, heading: "Predictive Analytics", body: "Forecast shipment volumes by zone and time period. Pre-negotiate capacity and avoid peak-season bottlenecks with AI-driven insights." },
        ]}
      />

      {/* 5. FiftyFifty — Route Optimization deep dive */}
      <FiftyFifty
        imagePosition="left"
        label="ROUTE INTELLIGENCE"
        title="Plan Routes Around Delivery Requirements"
        subtext="Use shipment locations and delivery constraints to plan transport work. Review route performance and exceptions as operations change."
        image={TMS_IMAGES.routeOptimization}
        primaryCta={{ label: "See Route Optimization", href: "/contact-us" }}
        pointers={[
          { title: "Dynamic Route Planning", subtext: "Use shipment locations, vehicle capacity and service windows to plan routes. Review updates as operating conditions change." },
          { title: "Geographic Clustering", subtext: "Group deliveries by location and review sequencing against vehicle capacity and service windows." },
          { title: "Multi-Stop Optimization", subtext: "Plan multi-stop journeys around load capacity, time constraints and shipment priority." },
        ]}
      />

      {/* 6. Dark FullWidthText — Pricing/Value statement (like Shopify's pricing banner) */}
      <FullWidthText
        onDarkBg={true}
        label="FREIGHT CONTROL"
        title="Understand Your Freight Costs"
        subtext="Review carrier rates, shipment charges and invoice discrepancies together. Use the evidence to inform allocation decisions and contract discussions."
        primaryCta={{ label: "See Pricing", href: "/contact-us" }}
        showButtons={true}
      />

      {/* 7. FiftyFifty — Real-Time Tracking */}
      <FiftyFifty
        imagePosition="right"
        label="LIVE VISIBILITY"
        title="Follow Shipments Across Connected Carriers"
        subtext="Consolidate available shipment updates from connected carriers. Surface delivery progress and exceptions so operations teams can coordinate the next action."
        image={TMS_IMAGES.tracking}
        primaryCta={{ label: "See Live Tracking", href: "/contact-us" }}
        pointers={[
          { title: "Unified Dashboard", subtext: "Review available shipment status, location and delivery estimates from connected carrier services, with exceptions flagged for follow-up." },
          { title: "Proactive Alerts", subtext: "Get notified before problems escalate. Detect delays, route deviations, and delivery failures with automated escalation workflows." },
          { title: "Customer Notifications", subtext: "Send shipment milestone updates through the communication channels configured for your customer journey." },
        ]}
      />

      {/* 8. IndexFiftyFifty — How It Works (Shopify-style stepped onboarding) */}
      <IndexFiftyFifty
        label="HOW IT WORKS"
        title="Plan Your Transport Rollout"
        subtext="Map carrier services, allocation rules, shipment events and operational ownership before piloting the workflow."
        sections={[
          {
            id: 'connect',
            indexLabel: '01',
            image: TMS_IMAGES.carrierManagement,
            sectionTitle: 'Connect Your Carriers',
            pointers: [
              { title: "Carrier interface review", subtext: "Confirm the carrier interfaces, service regions and credentials required for the providers in your scope." },
              { title: 'Custom carrier onboarding', subtext: "Review the interfaces and operational requirements of regional or specialist carriers before agreeing an integration plan." },
            ],
            cta: { label: 'See Integrations', href: '/contact-us' },
          },
          {
            id: 'configure',
            indexLabel: '02',
            image: TMS_IMAGES.routeOptimization,
            sectionTitle: 'Configure Allocation Rules',
            pointers: [
              { title: 'Smart allocation rules', subtext: 'Set carrier selection rules based on weight, destination, speed, cost, or any custom parameter.' },
              { title: 'SLA definitions', subtext: 'Define delivery SLAs per zone, carrier, and service type. The system monitors compliance automatically.' },
            ],
            cta: { label: 'See Rules Engine', href: '/contact-us' },
          },
          {
            id: 'optimize',
            indexLabel: '03',
            image: TMS_IMAGES.analytics,
            sectionTitle: 'Optimize & Scale',
            pointers: [
              { title: "Review delivery patterns", subtext: "Use delivery history to review routing and carrier-selection rules with your operations team." },
              { title: "Expand the Operating Scope", subtext: 'Add new carriers, zones, and warehouses as you grow — the platform scales with your business.' },
            ],
            cta: { label: 'See Analytics', href: '/contact-us' },
          },
        ]}
      />

      {/* 9. FiftyFifty — Reverse Logistics */}
      <FiftyFifty
        imagePosition="left"
        label="REVERSE LOGISTICS"
        title="Turn Returns Into a Competitive Advantage"
        subtext="Coordinate return pickup, receiving and disposition through the configured reverse-logistics workflow. Track exceptions and the status of goods awaiting processing."
        image={TMS_IMAGES.returns}
        primaryCta={{ label: "Explore Returns", href: "/contact-us" }}
        pointers={[
          { title: "Automated Return Scheduling", subtext: "Collect return requests and coordinate pickup through eligible carrier services, with manual review for exceptions." },
          { title: "Smart Disposition Routing", subtext: "Apply return disposition rules to route goods for inspection, restocking or further processing." },
          { title: "Cost Recovery Analytics", subtext: "Track return costs by category, carrier and reason code to identify recurring issues and inform operational changes." },
        ]}
      />

      {/* 10. Comparison Table */}
      <Comparison
        label="Implementation checklist"
        title="Prepare Your Transport Operations"
        subtext="Use this checklist to configure, test and review the workflow with your implementation team."
        featureGroups={[
          {
            title: 'Carrier Management',
            features: ["Carrier service setup", "Allocation rules", "Service targets and reporting", "Rate contract management"],
          },
          {
            title: 'Intelligence & Optimization',
            features: ["Route planning", "Delivery estimates", "Exception routing", "Shipment volume planning"],
          },
          {
            title: 'Visibility & Control',
            features: ["Shipment tracking", "Exception ownership", "Customer notifications", "Freight reconciliation"],
          },
        ]}
        columns={[
          { name: "Configure", values: [true, true, true, true, true, true, true, true, true, true, true, true] },
          { name: "Validate", values: [true, true, true, true, true, true, true, true, true, true, true, true] },
          { name: "Review", values: [true, true, true, true, true, true, true, true, true, true, true, true] },
        ]}
        highlightColumn={0}
      />

      {/* 11. Dark Testimonial (like Shopify International's dark quote section) */}
      <Quote
        quote="Start with serviceability and carrier terms, then connect shipment events to the team responsible for each delivery exception."
        personName="Illustrative workflow"
        designation="Planning example — not a customer testimonial"
        showPersonnel={true}
        showDesignation={true}
      />

      {/* 12. FAQ — SEO/AEO optimized with comprehensive answers */}
      <FAQ
        title="Frequently Asked Questions"
        subtext="Everything you need to know about JioCommerce Transport Management System."
        items={[
          {
            question: 'Which carriers does JioCommerce TMS support?',
            answer: "Carrier coverage depends on the providers, service regions and shipment types in your implementation. Confirm required shipment, tracking and return interfaces with the team.",
          },
          {
            question: 'How does the AI route optimization work?',
            answer: "Route planning uses locations, service windows and operating constraints to organize deliveries. Validate the available inputs and exception handling for your delivery model.",
          },
          {
            question: 'Can it handle both B2B freight and B2C parcel delivery?',
            answer: "Review your freight and parcel requirements separately, including load types, service regions, carrier contracts and documentation. Confirm the modes and workflows supported in your implementation.",
          },
          {
            question: 'How does freight audit and reconciliation work?',
            answer: "Compare invoices with contracted rates, shipment details and applicable charges. Flag differences for review before approving freight costs.",
          },
          {
            question: 'What is the implementation timeline?',
            answer: "Timing depends on carrier interfaces, rate configuration, serviceability data and operating procedures. Agree a pilot plan and acceptance checks before setting a rollout date.",
          },
          {
            question: 'Is there a minimum shipment volume requirement?',
            answer: "Commercial scope depends on shipment volumes, providers and workflows. Review the expected workload and terms with the team rather than assuming a minimum or unlimited capacity.",
          },
          {
            question: 'How does it integrate with existing OMS/WMS systems?',
            answer: "Connect shipment and status handoffs with your OMS and WMS through agreed interfaces. Define the source of truth for orders, packages, dispatch and delivery events.",
          },
          {
            question: 'What about international and cross-border shipping?',
            answer: "Cross-border shipping needs a review of carrier coverage, documentation, customs and destination requirements. Confirm the supported services and responsibilities for each market.",
          },
        ]}
      />

      {/* 13. Final CTA Banner */}
      <Banner
        type="purple"
        title="Ready to Ship Smarter?"
        subtext="Review your freight, carrier and serviceability requirements in a JCP transport demo."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Talk to a Logistics Expert", href: "/contact-us" }}
        imagePosition="none"
        textAlign="center"
      />
    </SiteLayout>
  );
}
