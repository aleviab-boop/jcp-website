import SiteLayout from "@/components/SiteLayout";
import { Hero, ProductCards, FeatureSplitSection, FiftyFifty, Metrics, FullWidthText, IndexFiftyFifty, Quote, Comparison, FAQ, Banner } from "@/sections";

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
      {/* 1. Hero — Bold headline with trust badges */}
      <Hero
        label="TRANSPORT MANAGEMENT"
        title="India's Most Trusted Transport"
        accentText="Management System"
        subtext="Optimize your entire logistics network from first-mile pickup to last-mile delivery. One of the best TMS platforms in India — trusted by leading retailers, D2C brands, and enterprise logistics teams to reduce freight costs by 25% and achieve 98% on-time delivery."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Watch How It Works", href: "#how-it-works" }}
        imageUrl={TMS_IMAGES.hero}
        imagePosition="right"
        trustBadges={["98% On-Time Delivery", "50+ Carrier Integrations", "25% Cost Reduction"]}
      />

      {/* 2. Built-in Feature Cards (3-col) — Like Shopify's "Cheetah fast" section */}
      <ProductCards
        type="wrap"
        grid="3-grid"
        showHeader={true}
        label="WHY LEADING BRANDS CHOOSE US"
        title="Built for Speed, Scale & Savings"
        subtext="Everything you need to run a world-class transportation operation — from a single platform."
        cards={[
          {
            title: 'AI-Powered Route Intelligence',
            body: 'Our machine learning engine analyzes traffic patterns, delivery windows, and geographic clusters to generate optimal routes — reducing delivery distances by up to 30% and fuel costs significantly.',
            pointers: [{ text: 'Dynamic re-routing' }, { text: 'Traffic-aware ETAs' }, { text: 'Multi-stop optimization' }],
            cta: { label: 'Explore routing', href: '#route-optimization' },
            showImage: false,
          },
          {
            title: 'Multi-Carrier Rate Shopping',
            body: 'Automatically compare rates across 50+ carriers in real-time. The system selects the best carrier for each shipment based on cost, speed, reliability, and serviceability — saving 15-25% on freight spend.',
            pointers: [{ text: 'Real-time rate comparison' }, { text: 'SLA-based selection' }, { text: 'Volume-based contracts' }],
            cta: { label: 'See carriers', href: '#carrier-management' },
            showImage: false,
          },
          {
            title: 'Live Shipment Visibility',
            body: 'Track every package across every carrier from a single dashboard. Proactive exception alerts, customer notifications, and predictive ETA updates keep everyone informed — from ops teams to end customers.',
            pointers: [{ text: 'Unified tracking' }, { text: 'Proactive alerts' }, { text: 'Customer notifications' }],
            cta: { label: 'See tracking', href: '#tracking' },
            showImage: false,
          },
        ]}
      />

      {/* 3. Metrics Strip */}
      <Metrics
        type="full-bleed"
        metrics={[
          { value: '98%', bodyCopy: 'On-time delivery rate across all carriers' },
          { value: '25%', bodyCopy: 'Average reduction in freight costs' },
          { value: '50+', bodyCopy: 'Carrier integrations pre-built and ready' },
          { value: '10M+', bodyCopy: 'Shipments managed monthly on platform' },
        ]}
      />

      {/* 4. Feature Accordion — Route Optimization Deep Dive */}
      <FeatureSplitSection
        label="ROUTE OPTIMIZATION"
        title="Deliver Faster with AI-Optimized Routes"
        subtext="India's leading route optimization engine — powered by machine learning that gets smarter with every delivery. Reduce distances, cut fuel costs, and hit tighter delivery windows consistently."
        image={{ src: TMS_IMAGES.routeOptimization, alt: 'Logistics professional planning delivery routes on digital map' }}
        imagePosition="left"
        features={[
          {
            title: 'Dynamic Route Planning',
            description: 'Our AI considers real-time traffic, weather, vehicle capacity, delivery time windows, and driver availability to generate the most efficient routes — recalculating dynamically as conditions change.',
            defaultActive: true,
          },
          {
            title: 'Geographic Clustering',
            description: 'Automatically group deliveries by proximity and sequence them optimally. Reduce empty miles by up to 35% while ensuring every delivery window is met.',
          },
          {
            title: 'Multi-Stop Optimization',
            description: 'Handle complex routes with 50+ stops per vehicle. The algorithm balances load capacity, time constraints, and priority levels to maximize deliveries per trip.',
          },
        ]}
        primaryCta={{ label: 'See Route Optimization', href: '/contact-us' }}
      />

      {/* 5. FiftyFifty — Carrier Management */}
      <FiftyFifty
        label="CARRIER MANAGEMENT"
        title="50+ Carriers. One Platform. Zero Hassle."
        subtext="Manage your entire carrier ecosystem from a single interface. Negotiate rates, track performance, and automatically allocate shipments to the best carrier for each delivery — one of the most comprehensive carrier management solutions in India."
        image={TMS_IMAGES.carrierManagement}
        imagePosition="right"
        pointers={[
          { title: 'Automated Carrier Selection', subtext: 'Rules engine evaluates cost, speed, serviceability, and past performance to select the optimal carrier for every shipment automatically.' },
          { title: 'Performance Scorecards', subtext: 'Track delivery success rates, damage incidents, and SLA compliance per carrier. Use data to negotiate better contracts and hold carriers accountable.' },
          { title: 'Rate Contract Management', subtext: 'Centralize all carrier contracts, zone-wise rates, and surcharge structures. The system auto-applies the correct rate for every shipment.' },
        ]}
        primaryCta={{ label: 'Explore Carrier Hub', href: '/contact-us' }}
      />

      {/* 6. Dark Section — Scale Statement */}
      <div className="bg-gray-950 pt-16 pb-8">
        <FullWidthText
          onDarkBg={true}
          label="BUILT FOR SCALE"
          title="From 100 Shipments to 1 Million — Without Breaking a Sweat"
          subtext="Whether it's a regular Tuesday or the biggest sale of the year, our TMS handles peak volumes effortlessly. Auto-scaling infrastructure, intelligent load balancing, and carrier capacity management ensure your logistics never become a bottleneck."
          showLabel={true}
          showSubtext={true}
        />
      </div>

      {/* 7. FiftyFifty — Real-Time Tracking */}
      <FiftyFifty
        label="REAL-TIME TRACKING"
        title="Complete Visibility. Every Shipment. Every Mile."
        subtext="Give your operations team and customers real-time visibility into every shipment — across all carriers, all modes, all geographies. Our unified tracking engine consolidates data from 50+ carriers into a single, actionable view."
        image={TMS_IMAGES.tracking}
        imagePosition="left"
        pointers={[
          { title: 'Unified Tracking Dashboard', subtext: 'See all shipments across all carriers in one place — with status, location, ETA, and exception flags updated in real-time.' },
          { title: 'Proactive Exception Alerts', subtext: 'Get notified before problems escalate. Our system detects delays, route deviations, and delivery failures and triggers automated escalation workflows.' },
          { title: 'Customer Communication', subtext: 'Automated SMS, WhatsApp, and email notifications keep customers informed at every milestone — reducing WISMO calls by up to 40%.' },
        ]}
        primaryCta={{ label: 'See Live Tracking', href: '/contact-us' }}
      />

      {/* 8. IndexFiftyFifty — How It Works */}
      <IndexFiftyFifty
        label="HOW IT WORKS"
        title="Go Live in 2 Weeks — Not Months"
        subtext="Our streamlined onboarding process gets your transport operations running on the platform quickly, with zero disruption to existing workflows."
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
          },
          {
            id: 'configure',
            indexLabel: '02',
            image: TMS_IMAGES.routeOptimization,
            sectionTitle: 'Configure Your Rules',
            pointers: [
              { title: 'Allocation rules', subtext: 'Set carrier selection rules based on weight, destination, speed, cost, or any custom parameter.' },
              { title: 'SLA definitions', subtext: 'Define delivery SLAs per zone, carrier, and service type. The system monitors compliance automatically.' },
            ],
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
          },
        ]}
      />

      {/* 9. FiftyFifty — Returns & Reverse Logistics */}
      <FiftyFifty
        label="REVERSE LOGISTICS"
        title="Turn Returns Into a Competitive Advantage"
        subtext="India's most efficient reverse logistics engine — automate return pickups, route items to the nearest processing center, and get products back on shelf faster. Reduce return-to-restock time by up to 60%."
        image={TMS_IMAGES.returns}
        imagePosition="right"
        pointers={[
          { title: 'Automated Return Scheduling', subtext: 'Customers initiate returns and the system auto-schedules pickup with the nearest available carrier — no manual intervention needed.' },
          { title: 'Smart Disposition Routing', subtext: 'AI categorizes returns and routes them to the optimal destination — warehouse, refurbishment center, or liquidation partner.' },
          { title: 'Cost Recovery Analytics', subtext: 'Track return costs per category, carrier, and reason code. Identify patterns to reduce return rates and recover maximum value.' },
        ]}
        primaryCta={{ label: 'Explore Returns', href: '/contact-us' }}
      />

      {/* 10. FiftyFifty — Analytics & Insights */}
      <FiftyFifty
        label="LOGISTICS ANALYTICS"
        title="Data-Driven Logistics. Actionable Insights."
        subtext="One of the best logistics analytics platforms in India — monitor carrier performance, delivery SLAs, cost trends, and customer satisfaction from a single dashboard. Make decisions backed by real-time data, not guesswork."
        image={TMS_IMAGES.analytics}
        imagePosition="left"
        pointers={[
          { title: 'Cost-per-Shipment Analysis', subtext: 'Break down freight costs by carrier, zone, weight slab, and service type. Identify savings opportunities instantly.' },
          { title: 'SLA Compliance Monitoring', subtext: 'Track on-time delivery rates, pickup adherence, and RTO percentages per carrier with automated penalty calculations.' },
          { title: 'Predictive Demand Forecasting', subtext: 'AI predicts shipment volumes by zone and time period — helping you pre-negotiate capacity and avoid peak-season bottlenecks.' },
        ]}
        primaryCta={{ label: 'See Analytics', href: '/contact-us' }}
      />

      {/* 11. Comparison Table — JioCommerce TMS vs Others */}
      <Comparison
        title="Why JioCommerce TMS Leads the Market"
        subtext="See how India's most trusted transport management system compares to legacy solutions and basic shipping tools."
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
          {
            name: 'JioCommerce TMS',
            values: [true, true, true, true, true, true, true, true, true, true, true, true],
          },
          {
            name: 'Legacy TMS',
            values: [true, false, true, true, false, false, false, false, true, false, false, true],
          },
          {
            name: 'Basic Shipping Tools',
            values: [true, false, false, false, false, false, false, false, false, false, true, false],
          },
        ]}
        highlightColumn={0}
      />

      {/* 12. Testimonial */}
      <Quote
        quote="JioCommerce TMS reduced our freight costs by 22% in the first quarter itself. The automated carrier selection and route optimization are brilliant — we're delivering faster while spending less. It's genuinely one of the best logistics platforms we've used."
        personName="Anita Sharma"
        designation="Head of Supply Chain, Leading Fashion Retailer"
        showPersonnel={true}
        showDesignation={true}
      />

      {/* 13. FAQ */}
      <FAQ
        title="Frequently Asked Questions"
        items={[
          {
            question: 'Which carriers does JioCommerce TMS support?',
            answer: 'We support 50+ carriers including BlueDart, Delhivery, DTDC, Ecom Express, Shadowfax, Xpressbees, FedEx, DHL, Aramex, and all major Indian and international logistics providers. New carrier integrations can be activated within 48 hours.',
            defaultOpen: true,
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
            question: 'How does freight audit work?',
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
            question: 'How does it integrate with our existing OMS/WMS?',
            answer: 'We offer pre-built integrations with all major OMS and WMS platforms including Unicommerce, Vinculum, SAP, Oracle, and our own JioCommerce suite. Custom API integrations are also supported for proprietary systems.',
          },
          {
            question: 'What about international shipping?',
            answer: 'Our TMS handles cross-border logistics with automated customs documentation, duty calculations, HS code mapping, and compliance checks for 50+ countries. Supports both commercial and personal shipments with carrier-specific international rate management.',
          },
        ]}
      />

      {/* 14. Final CTA Banner */}
      <Banner
        type="purple"
        title="Ready to Optimize Your Logistics?"
        subtext="Join India's leading brands who trust JioCommerce TMS to deliver faster, cheaper, and smarter. Get a personalized demo and see results in weeks."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Talk to a Logistics Expert", href: "/contact-us" }}
        imagePosition="none"
        textAlign="center"
      />
    </SiteLayout>
  );
}
