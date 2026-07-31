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
        title="Ship Everywhere."
        accentText="Spend Less. Deliver Faster."
        subtext="One platform to manage your entire logistics network — from first-mile pickup to last-mile delivery across India and beyond. Trusted by leading retailers and D2C brands to reduce freight costs by 25% while achieving 98% on-time delivery."
        cta={{ label: "Start Free Trial", href: "/contact-us" }}
        secondaryCta={{ label: "See How It Works", href: "#how-it-works" }}
        imageUrl={TMS_IMAGES.hero}
        imagePosition="right"
        trustBadges={["98% On-Time Delivery", "50+ Carriers", "25% Cost Savings"]}
      />

      {/* 2. Metrics — Immediate social proof (like Shopify's brand logos strip) */}
      <Metrics
        title="Trusted by India's Fastest-Growing Brands"
        subheading="Real results from real logistics operations running on JioCommerce TMS."
        metrics={[
          { value: '10M+', bodyCopy: 'Shipments managed every month' },
          { value: '98%', bodyCopy: 'On-time delivery rate' },
          { value: '25%', bodyCopy: 'Average freight cost reduction' },
          { value: '2 Weeks', bodyCopy: 'Average go-live time' },
        ]}
      />

      {/* 3. Bento — Multi-Carrier Markets (like Shopify's "Markets" section) */}
      <Bento
        grid="assymetric-horizontal"
        label="CARRIER ECOSYSTEM"
        title="50+ Carriers. One Click. Best Rate."
        subtext="Automatically compare rates, select the optimal carrier, and book shipments across India's largest carrier network — all from a single dashboard."
        cards={[
          {
            imageSize: 'wide',
            image: TMS_IMAGES.carrierManagement,
            subtitle: 'Automated Rate Shopping',
            body: 'Compare rates across 50+ carriers in real-time. The system selects the best carrier for each shipment based on cost, speed, reliability, and serviceability — saving 15-25% on every shipment.',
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
            body: 'See all shipments across all carriers in one place — with real-time status, location, and ETA updates.',
          },
        ]}
        primaryCta={{ label: 'Explore Carrier Hub', href: '/contact-us' }}
      />

      {/* 4. IconBanners — 6-card Localization-style grid */}
      <IconBanners
        property="with-icons"
        showHeader={true}
        label="CAPABILITIES"
        title="Everything Your Logistics Team Needs"
        subtext="Built-in features that cover every aspect of transport management — from route planning to delivery confirmation."
        cards={[
          { icon: <MapPin className="w-5 h-5" />, heading: "AI Route Optimization", body: "Machine learning generates optimal delivery routes considering traffic, weather, time windows, and vehicle capacity — reducing distances by 30%." },
          { icon: <Truck className="w-5 h-5" />, heading: "Multi-Carrier Management", body: "Manage 50+ carriers from one interface. Auto-select the best carrier for each shipment based on cost, speed, and serviceability." },
          { icon: <Globe className="w-5 h-5" />, heading: "Cross-Border Shipping", body: "Automated customs documentation, duty calculations, and HS code mapping for international shipments to 50+ countries." },
          { icon: <Shield className="w-5 h-5" />, heading: "Freight Audit & Reconciliation", body: "Every invoice validated against contracted rates automatically. Detect billing errors and recover 3-5% of freight spend." },
          { icon: <Zap className="w-5 h-5" />, heading: "Proactive Exception Handling", body: "Detect delays, route deviations, and delivery failures before they escalate. Automated escalation workflows keep operations smooth." },
          { icon: <BarChart3 className="w-5 h-5" />, heading: "Predictive Analytics", body: "Forecast shipment volumes by zone and time period. Pre-negotiate capacity and avoid peak-season bottlenecks with AI-driven insights." },
        ]}
      />

      {/* 5. FiftyFifty — Route Optimization deep dive */}
      <FiftyFifty
        imagePosition="left"
        label="ROUTE INTELLIGENCE"
        title="Deliver Faster with AI-Optimized Routes"
        subtext="India's leading route optimization engine — powered by machine learning that gets smarter with every delivery. Reduce distances, cut fuel costs, and hit tighter delivery windows consistently."
        image={TMS_IMAGES.routeOptimization}
        primaryCta={{ label: "See Route Optimization", href: "/contact-us" }}
        pointers={[
          { title: "Dynamic Route Planning", subtext: "AI considers real-time traffic, weather, vehicle capacity, and delivery time windows to generate the most efficient routes — recalculating dynamically as conditions change." },
          { title: "Geographic Clustering", subtext: "Automatically group deliveries by proximity and sequence them optimally. Reduce empty miles by up to 35% while meeting every delivery window." },
          { title: "Multi-Stop Optimization", subtext: "Handle complex routes with 50+ stops per vehicle. Balance load capacity, time constraints, and priority levels to maximize deliveries per trip." },
        ]}
      />

      {/* 6. Dark FullWidthText — Pricing/Value statement (like Shopify's pricing banner) */}
      <FullWidthText
        onDarkBg={true}
        label="COST SAVINGS"
        title="Keep More of What You Earn"
        subtext="Brands using JioCommerce TMS save an average of 25% on freight costs through automated rate shopping, route optimization, and freight audit. No upfront costs, no long-term contracts — pay only for what you ship."
        primaryCta={{ label: "See Pricing", href: "/contact-us" }}
        showButtons={true}
      />

      {/* 7. FiftyFifty — Real-Time Tracking */}
      <FiftyFifty
        imagePosition="right"
        label="LIVE VISIBILITY"
        title="Track Every Shipment. Every Mile. Every Carrier."
        subtext="Give your operations team and customers real-time visibility into every shipment. Our unified tracking engine consolidates data from 50+ carriers into a single, actionable view with proactive exception management."
        image={TMS_IMAGES.tracking}
        primaryCta={{ label: "See Live Tracking", href: "/contact-us" }}
        pointers={[
          { title: "Unified Dashboard", subtext: "All shipments across all carriers in one place — with status, location, ETA, and exception flags updated in real-time." },
          { title: "Proactive Alerts", subtext: "Get notified before problems escalate. Detect delays, route deviations, and delivery failures with automated escalation workflows." },
          { title: "Customer Notifications", subtext: "Automated SMS, WhatsApp, and email updates keep customers informed at every milestone — reducing WISMO calls by 40%." },
        ]}
      />

      {/* 8. IndexFiftyFifty — How It Works (Shopify-style stepped onboarding) */}
      <IndexFiftyFifty
        label="HOW IT WORKS"
        title="Go Live in 2 Weeks — Not Months"
        subtext="A streamlined onboarding process that gets your transport operations running on the platform quickly, with zero disruption."
        sections={[
          {
            id: 'connect',
            indexLabel: '01',
            image: TMS_IMAGES.carrierManagement,
            sectionTitle: 'Connect Your Carriers',
            pointers: [
              { title: 'Pre-built integrations', subtext: 'Activate 50+ carrier connections with API keys — BlueDart, Delhivery, DTDC, FedEx, DHL, and more.' },
              { title: 'Custom carrier onboarding', subtext: 'For regional or specialized carriers, our team builds custom integrations within 48 hours.' },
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
              { title: 'AI learns your patterns', subtext: 'The system continuously learns from delivery data to improve route suggestions and carrier recommendations.' },
              { title: 'Scale without limits', subtext: 'Add new carriers, zones, and warehouses as you grow — the platform scales with your business.' },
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
        subtext="India's most efficient reverse logistics engine — automate return pickups, route items to the nearest processing center, and get products back on shelf faster. Reduce return-to-restock time by up to 60%."
        image={TMS_IMAGES.returns}
        primaryCta={{ label: "Explore Returns", href: "/contact-us" }}
        pointers={[
          { title: "Automated Return Scheduling", subtext: "Customers initiate returns and the system auto-schedules pickup with the nearest available carrier — no manual intervention needed." },
          { title: "Smart Disposition Routing", subtext: "AI categorizes returns and routes them to the optimal destination — warehouse, refurbishment center, or liquidation partner." },
          { title: "Cost Recovery Analytics", subtext: "Track return costs per category, carrier, and reason code. Identify patterns to reduce return rates and recover maximum value." },
        ]}
      />

      {/* 10. Comparison Table */}
      <Comparison
        label="WHY SWITCH"
        title="JioCommerce TMS vs. Legacy Solutions"
        subtext="See how India's most trusted transport management system compares to legacy tools and basic shipping platforms."
        featureGroups={[
          {
            title: 'Carrier Management',
            features: [
              '50+ pre-built carrier integrations',
              'Automated carrier selection engine',
              'Performance scorecards & SLA tracking',
              'Rate contract management',
            ],
          },
          {
            title: 'Intelligence & Optimization',
            features: [
              'AI-powered route optimization',
              'Predictive ETA calculations',
              'Dynamic re-routing on exceptions',
              'Demand forecasting',
            ],
          },
          {
            title: 'Visibility & Control',
            features: [
              'Unified multi-carrier tracking',
              'Proactive exception management',
              'Customer notification automation',
              'Freight audit & reconciliation',
            ],
          },
        ]}
        columns={[
          { name: 'JioCommerce TMS', values: [true, true, true, true, true, true, true, true, true, true, true, true] },
          { name: 'Legacy TMS', values: [true, false, true, true, false, false, false, false, true, false, false, true] },
          { name: 'Basic Shipping', values: [true, false, false, false, false, false, false, false, false, false, true, false] },
        ]}
        highlightColumn={0}
      />

      {/* 11. Dark Testimonial (like Shopify International's dark quote section) */}
      <Quote
        quote="JioCommerce TMS reduced our freight costs by 22% in the first quarter itself. The automated carrier selection and route optimization are brilliant — we're delivering faster while spending less. It's genuinely one of the best logistics platforms we've used."
        personName="Enterprise Client"
        designation="Head of Supply Chain, Leading Fashion Retailer"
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
            answer: 'We support 50+ carriers including BlueDart, Delhivery, DTDC, Ecom Express, Shadowfax, Xpressbees, FedEx, DHL, Aramex, and all major Indian and international logistics providers. New carrier integrations can be activated within 48 hours.',
          },
          {
            question: 'How does the AI route optimization work?',
            answer: 'Our machine learning engine analyzes historical delivery data, real-time traffic conditions, weather patterns, and geographic clustering to generate optimal delivery routes. It considers vehicle capacity, time windows, and priority levels — and recalculates dynamically when conditions change.',
          },
          {
            question: 'Can it handle both B2B freight and B2C parcel delivery?',
            answer: 'Yes. Our TMS manages both B2B freight operations (pallets, LTL, FTL, container shipments) and B2C last-mile delivery with separate workflows, SLA configurations, and carrier preferences for each mode.',
          },
          {
            question: 'How does freight audit and reconciliation work?',
            answer: 'Every carrier invoice is automatically validated against contracted rates, actual shipment dimensions/weight, zone mappings, and applicable surcharges. Discrepancies are flagged for review before payment — typically saving 3-5% on total freight spend through error detection alone.',
          },
          {
            question: 'What is the implementation timeline?',
            answer: 'Most businesses go live within 2 weeks. Our implementation team handles carrier API activation, rule configuration, team training, and parallel running to ensure zero disruption to your existing shipping operations.',
          },
          {
            question: 'Is there a minimum shipment volume requirement?',
            answer: 'No. Our TMS scales from startups shipping 100 orders per day to enterprise operations managing 500,000+ daily shipments. Pricing is flexible and grows with your business volume.',
          },
          {
            question: 'How does it integrate with existing OMS/WMS systems?',
            answer: 'We offer pre-built integrations with all major OMS and WMS platforms including Unicommerce, Vinculum, SAP, Oracle, and our own JioCommerce suite. Custom API integrations are also supported for proprietary systems.',
          },
          {
            question: 'What about international and cross-border shipping?',
            answer: 'Our TMS handles cross-border logistics with automated customs documentation, duty calculations, HS code mapping, and compliance checks for 50+ countries. Supports both commercial and personal shipments with carrier-specific international rate management.',
          },
        ]}
      />

      {/* 13. Final CTA Banner */}
      <Banner
        type="purple"
        title="Ready to Ship Smarter?"
        subtext="Join India's leading brands who trust JioCommerce TMS to deliver faster, cheaper, and smarter. Start your free trial today."
        cta={{ label: "Start Free Trial", href: "/contact-us" }}
        secondaryCta={{ label: "Talk to a Logistics Expert", href: "/contact-us" }}
        imagePosition="none"
        textAlign="center"
      />
    </SiteLayout>
  );
}
