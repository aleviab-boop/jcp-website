import SiteLayout from "@/components/SiteLayout";
import { Hero, FiftyFifty, IndexFiftyFifty, Metrics, FAQ, Banner, Bento, Quote, Comparison } from "@/sections";

export default function OrderManagement() {
  return (
    <SiteLayout>
      <Hero
        label="Order Management"
        title="Coordinate Every Order with"
        accentText="Order Management System"
        subtext="JCP OMS connects order capture, allocation, fulfillment, tracking and returns across sales channels. Define routing rules around inventory, delivery serviceability and operational priorities."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "See How It Works", href: "#how-it-works" }}
        trustBadges={["Order Routing", "Fulfillment Workflows", "Shipment Tracking"]}
        imageUrl="https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-hero-QDnqaMzcVtGjdwg39CmRhe.webp"
        imagePosition="right"
      />

      {/* Metrics strip */}
      <Metrics
        title="One View of the Order Journey"
        subheading="Connect the decisions and handoffs that move an order from placement to delivery."
        metrics={[
          { value: "Capture", bodyCopy: "Bring channel orders together" },
          { value: "Route", bodyCopy: "Allocate eligible inventory" },
          { value: "Fulfill", bodyCopy: "Coordinate warehouse handoffs" },
          { value: "Track", bodyCopy: "Review shipment milestones" },
          { value: "Return", bodyCopy: "Handle reverse workflows" },
        ]}
      />

      {/* Feature 1: Smart Order Routing */}
      <FiftyFifty
        label="Smart Order Routing"
        title="Route Orders Around Inventory and Serviceability"
        subtext="Evaluate available inventory, eligible fulfillment locations and delivery requirements before allocating an order. Configure the tradeoffs between proximity, service and shipping cost."
        image="https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-smart-routing-MNEHTDVRPCs6zeawwTKB2L.webp"
        imagePosition="right"
        pointers={[
          { title: "Proximity-Based Allocation", subtext: "Use location and stock availability to determine eligible fulfillment nodes." },
          { title: "Cost-Optimized Selection", subtext: "Compare configured carrier rates, serviceability and delivery requirements when selecting a service." },
          { title: "Split-Order Intelligence", subtext: "When a single warehouse can't fulfill the complete order, the system intelligently splits across locations while minimizing total shipments." },
        ]}
        primaryCta={{ label: "Explore Routing Engine", href: "/contact-us" }}
      />

      {/* Feature 2: Multi-Carrier Shipping */}
      <FiftyFifty
        label="Multi-Carrier Shipping"
        title="Coordinate Carrier Handoffs from the Order Workflow"
        subtext="Connect configured carriers to shipment creation, labels and tracking. Review provider coverage and serviceability for the destinations and parcel types you ship."
        image="https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-multi-carrier-9PCxd2QkLBsZRyyACtv4B3.webp"
        imagePosition="left"
        pointers={[
          { title: "Real-Time Rate Shopping", subtext: "Compare live rates from all connected carriers instantly — choose by speed, cost, or reliability for each shipment." },
          { title: "Automated Label Generation", subtext: "Generate shipping labels and manifests in batches, with exception handling for unsuccessful carrier responses." },
          { title: "Carrier Performance Scoring", subtext: "Track on-time delivery rates, damage incidents, and RTO percentages per carrier to make data-driven allocation decisions." },
        ]}
        primaryCta={{ label: "View Carrier Network", href: "/contact-us" }}
      />

      {/* Feature 3: Returns & Refunds */}
      <FiftyFifty
        label="Returns & Refunds"
        title="Automated Returns That Keep Customers Happy and Costs Low"
        subtext="Configure return eligibility, pickup, inspection and refund handoffs. Track returned stock through the appropriate warehouse or disposition process, including exceptions that need review."
        image="https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-returns-T362Nxf6BiUf8QXYQgBZES.webp"
        imagePosition="right"
        pointers={[
          { title: "Smart Eligibility Engine", subtext: "Check the return window, item eligibility and policy conditions before approval." },
          { title: "Refund Workflow Handoff", subtext: "Trigger refunds automatically upon pickup confirmation or warehouse receipt, with full audit trails for finance teams." },
          { title: "Reverse Logistics Optimization", subtext: "Route returned items to the nearest warehouse, refurbishment center, or liquidation partner based on condition and demand." },
        ]}
        primaryCta={{ label: "Explore Returns Automation", href: "/contact-us" }}
      />

      {/* Feature 4: Real-Time Tracking */}
      <FiftyFifty
        label="Real-Time Tracking"
        title="Keep Every Customer Informed — From Dispatch to Doorstep"
        subtext="Share order milestones from confirmation through dispatch and delivery. Use configured channels to keep customers informed when shipments progress or require attention."
        image="https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-tracking-AP69xyP4NjyqbFZtFqXRvQ.webp"
        imagePosition="left"
        pointers={[
          { title: "Multi-Channel Notifications", subtext: "Send branded tracking updates through configured communication channels and agreed shipment milestones." },
          { title: "Delivery Status Updates", subtext: "Present shipment status and available tracking information from the connected delivery provider." },
          { title: "Proactive Exception Alerts", subtext: "Automatically notify customers about delays, address issues, or delivery attempts before they need to ask." },
        ]}
        primaryCta={{ label: "See Tracking in Action", href: "/contact-us" }}
      />

      {/* Feature 5: Order Analytics */}
      <FiftyFifty
        label="Order Analytics"
        title="Data-Driven Decisions with Real-Time Fulfillment Intelligence"
        subtext="Monitor every aspect of your order operations with comprehensive dashboards and reports. Track fulfillment KPIs, carrier performance, SLA adherence, and cost metrics in real time — giving operations teams the visibility they need to continuously optimize."
        image="https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-analytics-3DY6BYTnmfsXZARu5Tnpsz.webp"
        imagePosition="right"
        pointers={[
          { title: "Fulfillment Performance Dashboard", subtext: "Track order-to-ship time, pick accuracy, packing speed, and dispatch rates across all fulfillment nodes in real time." },
          { title: "Carrier Scorecards", subtext: "Compare carrier performance on delivery speed, RTO rates, damage claims, and cost-per-shipment with automated weekly reports." },
          { title: "Predictive Demand Signals", subtext: "Review order patterns by product and location to inform inventory and fulfillment planning." },
        ]}
        primaryCta={{ label: "Explore Analytics", href: "/contact-us" }}
      />

      {/* How It Works */}
      <IndexFiftyFifty
        label="How It Works"
        title="From Order Placed to Delivered — In Four Simple Steps"
        subtext="JCP OMS connects order validation, routing, warehouse execution and delivery updates, with exceptions surfaced for operational review."
        sections={[
          {
            id: "capture",
            indexLabel: "01",
            sectionTitle: "Capture Orders from Every Channel",
            image: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-hero-QDnqaMzcVtGjdwg39CmRhe.webp",
            pointers: [
              { title: "Aggregate orders from website, app, marketplaces, and stores into one unified queue" },
              { title: "Validate payment, inventory, and address in real time before processing" },
            ],
          },
          {
            id: "route",
            indexLabel: "02",
            sectionTitle: "Route to Optimal Fulfillment Node",
            image: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-smart-routing-MNEHTDVRPCs6zeawwTKB2L.webp",
            pointers: [
              { title: "Apply allocation rules to eligible locations, stock and delivery services" },
              { title: "Split orders intelligently when needed to minimize delivery time" },
            ],
          },
          {
            id: "fulfill",
            indexLabel: "03",
            sectionTitle: "Coordinate Pick, Pack and Dispatch",
            image: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-multi-carrier-9PCxd2QkLBsZRyyACtv4B3.webp",
            pointers: [
              { title: "Generate optimized pick lists, packing slips, and shipping labels in bulk" },
              { title: "Apply carrier selection rules based on cost, serviceability and delivery requirements" },
            ],
          },
          {
            id: "deliver",
            indexLabel: "04",
            sectionTitle: "Track and Deliver with Full Visibility",
            image: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/oms-tracking-AP69xyP4NjyqbFZtFqXRvQ.webp",
            pointers: [
              { title: "Send tracking updates through configured customer communication channels" },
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
            body: "Bring orders from connected storefronts, marketplaces and stores into a shared operational view.",
          },
          {
            imageSize: "square",
            subtitle: "Fraud Detection",
            body: "Review suspicious or incomplete order details before releasing an order for fulfillment.",
          },
          {
            imageSize: "square",
            subtitle: "SLA Management",
            body: "Set and monitor delivery SLAs per channel, region, and carrier with automated escalation workflows.",
          },
          {
            imageSize: "portrait",
            subtitle: "Bulk Processing",
            body: "Group label, manifest and dispatch work into batches, and monitor failures that require retry or review.",
          },
        ]}
      />

      {/* Comparison table */}
      <Comparison
        label="Implementation checklist"
        title="Plan Your Order Operations"
        subtext="Use this checklist to configure, test and review the workflow with your implementation team."
        columnCount={3}
        featureGroups={[
          {
            title: "Order Routing",
            features: ["Allocation rules", "Split fulfillment", "Shipping cost rules", "Location eligibility"],
          },
          {
            title: "Carrier Management",
            features: ["Carrier connections", "Rate configuration", "Shipping labels", "Carrier performance"],
          },
          {
            title: "Customer Experience",
            features: ["Customer notifications", "Delivery tracking", "Exception handling", "Tracking experience"],
          },
          {
            title: "Returns & Analytics",
            features: ["Return eligibility", "Refund handoffs", "Fulfillment reporting", "Demand planning inputs"],
          },
        ]}
        columns={[
          { name: "Configure", values: [true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true] },
          { name: "Validate", values: [true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true] },
          { name: "Review", values: [true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true] },
        ]}
        highlightColumn={0}
      />

      {/* Testimonial */}
      <Quote
        quote="Define where an order can be fulfilled, how exceptions reach the team and when each shipment milestone is communicated to the customer."
        showPersonnel
        showDesignation
        personName="Illustrative workflow"
        designation="Planning example — not a customer testimonial"
      />

      {/* FAQ */}
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "How does order routing work?", answer: "Routing evaluates stock, eligible locations and delivery requirements against configured rules. Teams can balance proximity, shipping cost and service priorities, then review allocation exceptions." },
          { question: "Can I manage orders from multiple sales channels in one place?", answer: "Yes. JCP OMS brings orders from connected sales channels into a shared view. Confirm each channel interface and the mapping of products, inventory and order status during implementation." },
          { question: "How are returns and refunds handled?", answer: "Define return eligibility, pickup, inspection and refund steps according to your policies. Automation handles configured handoffs while exceptions and approval requirements remain visible to the team." },
          { question: "What carriers are supported?", answer: "Carrier availability depends on your deployment, provider contracts and service regions. Review the required shipment, tracking and returns interfaces with the implementation team." },
          { question: "How does JioCommerce handle peak sale volumes?", answer: "Prepare for peak events with capacity planning, batch operations and exception procedures. Test the expected order volume together with carrier and warehouse dependencies." },
          { question: "Can I set different SLAs for different channels?", answer: "Configure operational delivery targets for the channels and services in scope, then review how delays and exceptions are monitored and escalated." },
          { question: "What analytics and reporting is available?", answer: "Review fulfillment progress, dispatch timing, delivery outcomes and carrier activity. Agree reporting definitions and the available data for the decisions your operations team needs to make." },
          { question: "How long does implementation take?", answer: "Timing depends on channel interfaces, inventory mapping, warehouse workflows and carrier onboarding. Scope these dependencies and agree acceptance criteria before committing to a rollout date." },
        ]}
      />

      {/* Final CTA */}
      <Banner
        type="purple"
        title="Transform Your Order Operations Today"
        subtext="Walk through routing, fulfillment and returns using the order scenarios that matter to your team."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
