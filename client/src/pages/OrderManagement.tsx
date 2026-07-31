import SiteLayout from "@/components/SiteLayout";
import { Hero, FiftyFifty, IndexFiftyFifty, Metrics, FAQ, Banner, Bento, Quote, Comparison } from "@/sections";

export default function OrderManagement() {
  return (
    <SiteLayout>
      <Hero
        label="Order Management"
        title="India's Leading Intelligent"
        accentText="Order Management System"
        subtext="Route, fulfill, and manage every order across every channel with one of the best OMS platforms built for Indian commerce. From smart routing to automated returns, JioCommerce OMS reduces fulfillment costs by 20% while delivering orders 35% faster."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "See How It Works", href: "#how-it-works" }}
        trustBadges={["99.9% Order Accuracy", "35% Faster Fulfillment", "50+ Carrier Integrations"]}
        imageUrl="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-hero-QDnqaMzcVtGjdwg39CmRhe.webp"
        imagePosition="right"
      />

      {/* Metrics strip */}
      <Metrics
        title="Trusted by India's Largest Retailers"
        subheading="Real results from brands running their order operations on JioCommerce."
        metrics={[
          { value: "2M+", bodyCopy: "Orders Processed Daily" },
          { value: "99.9%", bodyCopy: "Order Accuracy Rate" },
          { value: "35%", bodyCopy: "Faster Fulfillment" },
          { value: "50+", bodyCopy: "Carrier Partners" },
          { value: "20%", bodyCopy: "Cost Reduction" },
        ]}
      />

      {/* Feature 1: Smart Order Routing */}
      <FiftyFifty
        label="Smart Order Routing"
        title="AI-Powered Routing That Picks the Fastest, Cheapest Fulfillment Path"
        subtext="JioCommerce's intelligent routing engine analyzes inventory availability, warehouse proximity, carrier SLAs, and shipping costs in real time — selecting the optimal fulfillment node for every order in under 50 milliseconds. This means your customers get faster deliveries while you save on shipping costs."
        image="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-smart-routing-MNEHTDVRPCs6zeawwTKB2L.webp"
        imagePosition="right"
        pointers={[
          { title: "Proximity-Based Allocation", subtext: "Automatically routes orders to the nearest warehouse with available stock, reducing last-mile delivery distance by up to 40%." },
          { title: "Cost-Optimized Selection", subtext: "Compares carrier rates, delivery speed, and reliability scores to find the best value option for each shipment." },
          { title: "Split-Order Intelligence", subtext: "When a single warehouse can't fulfill the complete order, the system intelligently splits across locations while minimizing total shipments." },
        ]}
        primaryCta={{ label: "Explore Routing Engine", href: "/contact-us" }}
      />

      {/* Feature 2: Multi-Carrier Shipping */}
      <FiftyFifty
        label="Multi-Carrier Shipping"
        title="50+ Carriers, One Integration — Ship with India's Best Logistics Partners"
        subtext="Connect with every major Indian and international carrier through a single API. JioCommerce aggregates BlueDart, Delhivery, DTDC, FedEx, DHL, Ecom Express, and 45+ more — with real-time rate comparison, automated label generation, and unified tracking across all partners."
        image="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-multi-carrier-9PCxd2QkLBsZRyyACtv4B3.webp"
        imagePosition="left"
        pointers={[
          { title: "Real-Time Rate Shopping", subtext: "Compare live rates from all connected carriers instantly — choose by speed, cost, or reliability for each shipment." },
          { title: "Automated Label Generation", subtext: "Generate shipping labels, manifests, and AWB numbers in bulk — process 10,000+ orders per hour without manual intervention." },
          { title: "Carrier Performance Scoring", subtext: "Track on-time delivery rates, damage incidents, and RTO percentages per carrier to make data-driven allocation decisions." },
        ]}
        primaryCta={{ label: "View Carrier Network", href: "/contact-us" }}
      />

      {/* Feature 3: Returns & Refunds */}
      <FiftyFifty
        label="Returns & Refunds"
        title="Automated Returns That Keep Customers Happy and Costs Low"
        subtext="JioCommerce provides one of the best returns management systems in Indian e-commerce. Automate eligibility checks, generate return labels, process refunds, and route returned inventory back to the right location — all without manual intervention. Reduce return processing time from days to hours."
        image="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-returns-T362Nxf6BiUf8QXYQgBZES.webp"
        imagePosition="right"
        pointers={[
          { title: "Smart Eligibility Engine", subtext: "Configurable rules check return window, product condition, and policy compliance before approving — reducing fraudulent returns by 30%." },
          { title: "Instant Refund Processing", subtext: "Trigger refunds automatically upon pickup confirmation or warehouse receipt, with full audit trails for finance teams." },
          { title: "Reverse Logistics Optimization", subtext: "Route returned items to the nearest warehouse, refurbishment center, or liquidation partner based on condition and demand." },
        ]}
        primaryCta={{ label: "Explore Returns Automation", href: "/contact-us" }}
      />

      {/* Feature 4: Real-Time Tracking */}
      <FiftyFifty
        label="Real-Time Tracking"
        title="Keep Every Customer Informed — From Dispatch to Doorstep"
        subtext="Reduce 'Where Is My Order' calls by 60% with proactive, real-time order tracking. JioCommerce sends automated notifications at every milestone — order confirmed, packed, shipped, out for delivery, and delivered — via SMS, WhatsApp, email, and push notifications."
        image="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-tracking-AP69xyP4NjyqbFZtFqXRvQ.webp"
        imagePosition="left"
        pointers={[
          { title: "Multi-Channel Notifications", subtext: "Reach customers on their preferred channel — SMS, WhatsApp, email, or app push — with branded tracking updates at every milestone." },
          { title: "Live Delivery Map", subtext: "Give customers a real-time map view of their delivery agent's location during the last-mile journey." },
          { title: "Proactive Exception Alerts", subtext: "Automatically notify customers about delays, address issues, or delivery attempts before they need to ask." },
        ]}
        primaryCta={{ label: "See Tracking in Action", href: "/contact-us" }}
      />

      {/* Feature 5: Order Analytics */}
      <FiftyFifty
        label="Order Analytics"
        title="Data-Driven Decisions with Real-Time Fulfillment Intelligence"
        subtext="Monitor every aspect of your order operations with comprehensive dashboards and reports. Track fulfillment KPIs, carrier performance, SLA adherence, and cost metrics in real time — giving operations teams the visibility they need to continuously optimize."
        image="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-analytics-3DY6BYTnmfsXZARu5Tnpsz.webp"
        imagePosition="right"
        pointers={[
          { title: "Fulfillment Performance Dashboard", subtext: "Track order-to-ship time, pick accuracy, packing speed, and dispatch rates across all fulfillment nodes in real time." },
          { title: "Carrier Scorecards", subtext: "Compare carrier performance on delivery speed, RTO rates, damage claims, and cost-per-shipment with automated weekly reports." },
          { title: "Predictive Demand Signals", subtext: "AI analyzes order patterns to forecast demand spikes, helping you pre-position inventory and staff fulfillment centers proactively." },
        ]}
        primaryCta={{ label: "Explore Analytics", href: "/contact-us" }}
      />

      {/* How It Works */}
      <IndexFiftyFifty
        label="How It Works"
        title="From Order Placed to Delivered — In Four Simple Steps"
        subtext="JioCommerce OMS orchestrates the entire fulfillment journey automatically."
        sections={[
          {
            id: "capture",
            indexLabel: "01",
            sectionTitle: "Capture Orders from Every Channel",
            image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-hero-QDnqaMzcVtGjdwg39CmRhe.webp",
            pointers: [
              { title: "Aggregate orders from website, app, marketplaces, and stores into one unified queue" },
              { title: "Validate payment, inventory, and address in real time before processing" },
            ],
          },
          {
            id: "route",
            indexLabel: "02",
            sectionTitle: "Route to Optimal Fulfillment Node",
            image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-smart-routing-MNEHTDVRPCs6zeawwTKB2L.webp",
            pointers: [
              { title: "AI selects the best warehouse based on proximity, stock, and carrier availability" },
              { title: "Split orders intelligently when needed to minimize delivery time" },
            ],
          },
          {
            id: "fulfill",
            indexLabel: "03",
            sectionTitle: "Pick, Pack, and Ship Automatically",
            image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-multi-carrier-9PCxd2QkLBsZRyyACtv4B3.webp",
            pointers: [
              { title: "Generate optimized pick lists, packing slips, and shipping labels in bulk" },
              { title: "Auto-select the best carrier based on cost, speed, and performance history" },
            ],
          },
          {
            id: "deliver",
            indexLabel: "04",
            sectionTitle: "Track and Deliver with Full Visibility",
            image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-tracking-AP69xyP4NjyqbFZtFqXRvQ.webp",
            pointers: [
              { title: "Real-time tracking updates sent to customers via SMS, WhatsApp, and email" },
              { title: "Exception handling triggers automatic re-routing or customer communication" },
            ],
          },
        ]}
      />

      {/* Bento grid — complementary capabilities */}
      <Bento
        label="Platform Capabilities"
        title="Everything You Need for World-Class Order Operations"
        grid="assymetric-horizontal"
        cards={[
          {
            imageSize: "wide",
            subtitle: "Omnichannel Order Aggregation",
            body: "Unify orders from 100+ sales channels — website, app, Amazon, Flipkart, Myntra, stores, and social commerce — into a single operational view.",
          },
          {
            imageSize: "square",
            subtitle: "Fraud Detection",
            body: "AI-powered fraud scoring flags suspicious orders before fulfillment, reducing chargebacks and losses.",
          },
          {
            imageSize: "square",
            subtitle: "SLA Management",
            body: "Set and monitor delivery SLAs per channel, region, and carrier with automated escalation workflows.",
          },
          {
            imageSize: "portrait",
            subtitle: "Bulk Processing",
            body: "Process 50,000+ orders per hour with batch operations for label generation, manifesting, and dispatch.",
          },
        ]}
      />

      {/* Comparison table */}
      <Comparison
        label="Why JioCommerce OMS"
        title="How JioCommerce Compares to Legacy Order Management"
        subtext="See why India's leading retailers choose JioCommerce over traditional OMS solutions."
        columnCount={3}
        featureGroups={[
          {
            title: "Order Routing",
            features: ["AI-powered smart routing", "Multi-node split fulfillment", "Real-time cost optimization", "Proximity-based allocation"],
          },
          {
            title: "Carrier Management",
            features: ["50+ carrier integrations", "Real-time rate comparison", "Automated label generation", "Performance-based allocation"],
          },
          {
            title: "Customer Experience",
            features: ["Multi-channel notifications", "Live delivery tracking", "Proactive exception alerts", "Branded tracking pages"],
          },
          {
            title: "Returns & Analytics",
            features: ["Automated return processing", "Instant refund triggers", "Real-time fulfillment dashboards", "Predictive demand forecasting"],
          },
        ]}
        columns={[
          { name: "JioCommerce OMS", values: [true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true] },
          { name: "Legacy OMS", values: [false, false, false, false, true, false, true, false, false, false, false, false, true, false, false, false] },
          { name: "Basic Shipping Tools", values: [false, false, false, false, true, true, true, false, true, false, false, false, false, false, false, false] },
        ]}
        highlightColumn={0}
      />

      {/* Testimonial */}
      <Quote
        quote="JioCommerce OMS transformed our fulfillment operations. We went from 48-hour average dispatch to same-day shipping for 80% of orders, and our WISMO tickets dropped by 60%. The AI routing alone saved us ₹2.3 crore in shipping costs last quarter."
        showPersonnel
        showDesignation
        personName="Enterprise Client"
        designation="VP Operations, Leading Fashion Retailer"
      />

      {/* FAQ */}
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "How does the AI order routing work?", answer: "Our routing engine analyzes inventory availability across all fulfillment nodes, calculates shipping costs from each location, evaluates carrier SLAs and performance history, and selects the optimal path — all in under 50 milliseconds per order. It considers proximity, cost, speed, and reliability to make the best decision." },
          { question: "Can I manage orders from multiple sales channels in one place?", answer: "Yes. JioCommerce OMS aggregates orders from your website, mobile app, marketplaces (Amazon, Flipkart, Myntra, Ajio), physical stores, social commerce, and any custom channel into a single unified dashboard. No more switching between platforms." },
          { question: "How are returns and refunds handled?", answer: "Returns are fully automated. When a customer initiates a return, the system validates eligibility against your configurable rules, generates a return label, assigns a pickup carrier, and processes the refund upon warehouse receipt. The entire flow happens without manual intervention." },
          { question: "What carriers are supported?", answer: "We integrate with 50+ carriers including BlueDart, Delhivery, DTDC, Ecom Express, Shadowfax, FedEx, DHL, Aramex, and all major Indian and international logistics providers. New carriers can be added within 48 hours." },
          { question: "How does JioCommerce handle peak sale volumes?", answer: "Our infrastructure auto-scales to handle 10x normal volumes during flash sales and festivals. The system processes 50,000+ orders per hour with batch label generation, automated carrier allocation, and intelligent queue management — no manual intervention needed." },
          { question: "Can I set different SLAs for different channels?", answer: "Absolutely. You can configure unique delivery SLAs per sales channel, product category, customer tier, and geography. The system monitors adherence in real time and triggers automated escalations when SLAs are at risk." },
          { question: "What analytics and reporting is available?", answer: "Real-time dashboards cover fulfillment KPIs (order-to-ship time, pick accuracy, dispatch rates), carrier performance (on-time delivery, RTO rates, cost per shipment), and customer metrics (WISMO rates, delivery satisfaction). All reports are exportable and schedulable." },
          { question: "How long does implementation take?", answer: "Standard implementation takes 4-6 weeks including carrier integrations, warehouse mapping, and team training. Our professional services team handles the entire setup with dedicated support throughout the onboarding process." },
        ]}
      />

      {/* Final CTA */}
      <Banner
        type="purple"
        title="Transform Your Order Operations Today"
        subtext="Join India's leading retailers who trust JioCommerce OMS to deliver faster, cheaper, and smarter. Get a personalized demo with your actual order data."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
