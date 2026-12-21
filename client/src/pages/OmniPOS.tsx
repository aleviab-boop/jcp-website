import SiteLayout from "@/components/SiteLayout";
import { Hero, Metrics, FiftyFifty, IndexFiftyFifty, Bento, Comparison, Quote, FAQ, Banner } from "@/sections";

const IMAGES = {
  hero: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/omnipos-hero-new-DLP9WEYFZArCuVMXotMqbz.webp",
  unifiedCheckout: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/omnipos-unified-checkout-F8DaA4R7aWvMqcDedUjM8N.webp",
  mobilePOS: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/omnipos-mobile-pos-TFCtqg7Xf9H2oNCeKdWbTo.webp",
  offlineMode: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/omnipos-offline-mode-oAbnwskkaPkzgfMhENQBRi.webp",
  customer360: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/omnipos-customer360-CM2yTCs8ZJuu9myNS478me.webp",
  omnichannelSync: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/omnipos-omnichannel-sync-bEeXhwyoYsZwJSEAd7JDXv.webp",
};

export default function OmniPOS() {
  return (
    <SiteLayout>
      {/* ─── Hero ─── */}
      <Hero
        label="India's Leading POS System"
        title="The Point of Sale for"
        accentText="Every Sale"
        subtext="From single-store boutiques to 500+ location chains, JioCommerce OmniPOS is one of the best retail POS systems in India. Accept every payment method, access complete customer context, and sell across channels — all from one powerful, intuitive interface."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
        trustBadges={["3s Avg Transaction", "99.9% Uptime", "50+ Payment Methods"]}
        imageUrl={IMAGES.hero}
        imagePosition="right"
      />

      {/* ─── Retailer Types ─── */}
      <div className="py-20 bg-slate-50">
        <div className="container max-w-6xl">
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-3 text-center">Powering Retailers of Every Size</p>
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 mb-12">One POS, Every Selling Scenario</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-5">
                <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Single Store</h3>
              <p className="text-slate-600 leading-relaxed">Sell in-store with integrated hardware, software, and built-in payments. Get started in under 30 minutes with zero IT overhead.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-5">
                <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Multi-Store Chains</h3>
              <p className="text-slate-600 leading-relaxed">Streamline operations across 500+ locations with unified data, centralized reporting, and real-time inventory synchronization.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center mb-5">
                <svg className="w-6 h-6 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">On the Go</h3>
              <p className="text-slate-600 leading-relaxed">Use mobile POS to sell at pop-ups, trade shows, and markets. Turn any smartphone into a full-featured checkout terminal.</p>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Key Metrics ─── */}
      <Metrics
        title="Proven Performance at Scale"
        subheading="Measurable results from leading retailers running JioCommerce OmniPOS across India."
        metrics={[
          { value: "3s", bodyCopy: "Avg Transaction Time" },
          { value: "99.9%", bodyCopy: "Platform Uptime" },
          { value: "50+", bodyCopy: "Payment Methods Supported" },
          { value: "40%", bodyCopy: "Faster Checkout vs Legacy POS" },
        ]}
      />

      {/* ─── POS Software Section ─── */}
      <FiftyFifty
        label="POS Software"
        title="Connected Retail, the Way It Should Be"
        subtext="JioCommerce OmniPOS is more than a billing machine — it's a unified retail command center. Every transaction enriches your customer data, syncs inventory in real-time, and feeds your analytics engine. Your store associates get the context they need to deliver personalized experiences at the counter."
        image={IMAGES.unifiedCheckout}
        imagePosition="right"
        pointers={[
          { title: "Universal Payment Acceptance", subtext: "Cards, UPI, wallets, BNPL, gift cards, and cash — all processed in under 3 seconds with automatic reconciliation." },
          { title: "Smart Product Search", subtext: "Barcode scan, SKU lookup, or natural language search. Associates find any product across your entire catalog instantly." },
          { title: "Split Payments & Partial Returns", subtext: "Handle complex transactions with ease — split across payment methods, apply store credit, or process partial returns on the spot." },
        ]}
        primaryCta={{ label: "Explore POS Features", href: "/contact-us" }}
      />

      {/* ─── Mobile POS Section ─── */}
      <FiftyFifty
        label="Mobile POS"
        title="Sell Anywhere Your Customers Are"
        subtext="Break free from the counter. JioCommerce Mobile POS turns any smartphone or tablet into a powerful checkout terminal — perfect for queue-busting during peak hours, assisted selling on the floor, or running pop-up stores at events."
        image={IMAGES.mobilePOS}
        imagePosition="left"
        pointers={[
          { title: "Queue Busting", subtext: "Staff can check out customers anywhere in the store, reducing wait times by up to 60% during peak hours." },
          { title: "Clienteling on the Floor", subtext: "Access full customer profiles, wish lists, and purchase history while assisting shoppers — no need to walk back to the counter." },
          { title: "Pop-Up Ready", subtext: "Set up a complete POS at trade shows, markets, or temporary locations in minutes with just a phone and a card reader." },
        ]}
        primaryCta={{ label: "Learn About Mobile POS", href: "/contact-us" }}
      />

      {/* ─── Offline Mode Section ─── */}
      <FiftyFifty
        label="Always-On Reliability"
        title="Never Stop Selling — Even Without Internet"
        subtext="Internet outages shouldn't mean lost sales. JioCommerce OmniPOS features industry-leading offline capabilities that keep your store running smoothly regardless of connectivity. All transactions are encrypted locally and synced automatically when you're back online."
        image={IMAGES.offlineMode}
        imagePosition="right"
        pointers={[
          { title: "Seamless Failover", subtext: "Automatic switch to offline mode — no staff intervention needed. Customers won't even notice the difference." },
          { title: "End-to-End Encryption", subtext: "All offline transactions are encrypted with AES-256 and stored securely until sync. Zero data loss, zero security compromise." },
          { title: "Smart Sync Queue", subtext: "When connectivity returns, transactions sync in chronological order with conflict resolution. Inventory and reports update automatically." },
        ]}
        primaryCta={{ label: "See How It Works", href: "/contact-us" }}
      />

      {/* ─── Customer 360 Section ─── */}
      <FiftyFifty
        label="Customer Intelligence"
        title="Know Every Customer Before They Reach the Counter"
        subtext="JioCommerce OmniPOS gives your store associates a complete 360-degree view of every customer — their purchase history, loyalty tier, online browsing behavior, and preferences — right at the point of sale. This is what transforms a transaction into a relationship."
        image={IMAGES.customer360}
        imagePosition="left"
        pointers={[
          { title: "Unified Customer Profiles", subtext: "Online and offline purchase history merged into one view. See what they browsed, what they bought, and what they returned." },
          { title: "Loyalty & Rewards at Checkout", subtext: "Automatically apply loyalty points, suggest rewards, and enroll new members — all without slowing down the transaction." },
          { title: "Personalized Recommendations", subtext: "AI-powered suggestions based on purchase patterns help associates upsell and cross-sell with relevance, not guesswork." },
        ]}
        primaryCta={{ label: "Explore Customer Features", href: "/contact-us" }}
      />

      {/* ─── Omnichannel Sync Section ─── */}
      <FiftyFifty
        label="Omnichannel Sync"
        title="One Inventory, One Customer, Every Channel"
        subtext="Your online store, POS terminals, mobile app, and marketplace listings all share the same real-time data. When a product sells in-store, your website updates instantly. When a customer orders online for in-store pickup, your staff sees it immediately. This is true omnichannel retail."
        image={IMAGES.omnichannelSync}
        imagePosition="right"
        pointers={[
          { title: "Real-Time Inventory Sync", subtext: "Stock levels update across all channels within seconds of every sale, return, or transfer. No overselling, no manual reconciliation." },
          { title: "Buy Online, Pickup In-Store (BOPIS)", subtext: "Customers order from your website and collect at any store. Staff get instant notifications with pick-pack instructions." },
          { title: "Ship from Store", subtext: "Turn every store into a fulfillment center. Route online orders to the nearest location for faster delivery and lower shipping costs." },
        ]}
        primaryCta={{ label: "See Omnichannel in Action", href: "/contact-us" }}
      />

      {/* ─── How to Get Started ─── */}
      <IndexFiftyFifty
        label="Getting Started"
        title="Up and Running in Under 30 Minutes"
        subtext="Whether you're opening your first store or migrating from a legacy POS, JioCommerce makes the transition seamless."
        sections={[
          {
            id: "setup",
            indexLabel: "01",
            sectionTitle: "Quick Setup",
            image: IMAGES.unifiedCheckout,
            pointers: [
              { title: "Plug & Play Hardware", subtext: "Connect your tablet, card reader, and printer. Our pre-configured hardware bundles work out of the box — no IT team required." },
              { title: "Import Your Catalog", subtext: "Bulk import products from spreadsheets, your existing POS, or your online store. SKUs, variants, and pricing sync automatically." },
            ],
          },
          {
            id: "configure",
            indexLabel: "02",
            sectionTitle: "Configure Your Store",
            image: IMAGES.customer360,
            pointers: [
              { title: "Tax & Compliance", subtext: "Set up GST rules, HSN codes, and state-specific tax rates. The system handles calculations automatically at checkout." },
              { title: "Staff Permissions", subtext: "Create roles with granular access control — cashiers, managers, and admins each see only what they need." },
            ],
          },
          {
            id: "connect",
            indexLabel: "03",
            sectionTitle: "Connect Your Channels",
            image: IMAGES.omnichannelSync,
            pointers: [
              { title: "Link Online Store", subtext: "Connect your JioCommerce website or any eCommerce platform. Products, orders, and customers sync bidirectionally." },
              { title: "Enable Payments", subtext: "Activate 50+ payment methods with a single integration. Cards, UPI, wallets, and BNPL — all ready in minutes." },
            ],
          },
          {
            id: "launch",
            indexLabel: "04",
            sectionTitle: "Start Selling",
            image: IMAGES.mobilePOS,
            pointers: [
              { title: "Train Your Team", subtext: "The intuitive interface means new staff are productive in under an hour. In-app guides and video tutorials help with advanced features." },
              { title: "Go Live with Confidence", subtext: "Our onboarding team runs a parallel pilot alongside your existing system. Switch over only when you're 100% ready." },
            ],
          },
        ]}
      />

      {/* ─── Capabilities Bento Grid ─── */}
      <Bento
        label="Complete POS Capabilities"
        title="Everything Your Store Needs, Built In"
        subtext="No add-ons, no third-party plugins. Every feature your retail operation needs comes standard with JioCommerce OmniPOS."
        grid="symmetric"
        cards={[
          { subtitle: "Staff Management", body: "Set granular permissions, track individual performance, manage shifts, and monitor real-time activity across all terminals.", imageSize: "small" },
          { subtitle: "Inventory Alerts", body: "Automatic low-stock alerts, reorder point triggers, and dead-stock identification. Never miss a sale due to stockouts.", imageSize: "small" },
          { subtitle: "Returns & Exchanges", body: "Process returns from any channel — online or in-store. Automatic refund routing to original payment method with full audit trail.", imageSize: "small" },
          { subtitle: "Reporting & Analytics", body: "Real-time dashboards showing sales by hour, product performance, staff metrics, and customer insights. Export to any format.", imageSize: "small" },
          { subtitle: "Promotions Engine", body: "Create and deploy store-specific or chain-wide promotions. BOGO, percentage off, bundle deals, and loyalty multipliers — all from one interface.", imageSize: "small" },
          { subtitle: "Hardware Agnostic", body: "Works with Android tablets, iPads, Windows terminals, and dedicated POS hardware. Mix and match across locations as needed.", imageSize: "small" },
        ]}
      />

      {/* ─── Comparison Table ─── */}
      <Comparison
        label="Why JioCommerce OmniPOS"
        title="How We Compare to Legacy POS Systems"
        subtext="See why leading retailers are switching from traditional POS to JioCommerce OmniPOS."
        featureGroups={[
          {
            title: "Core POS",
            features: ["Cloud-native architecture", "Offline mode with auto-sync", "Mobile POS on any device", "Under 3s transaction time", "50+ payment methods"],
          },
          {
            title: "Omnichannel",
            features: ["Real-time inventory sync", "Buy online pickup in-store", "Ship from store", "Unified customer profiles", "Cross-channel returns"],
          },
          {
            title: "Intelligence",
            features: ["AI-powered recommendations", "Predictive inventory alerts", "Customer lifetime value scoring", "Staff performance analytics", "Automated reorder triggers"],
          },
        ]}
        columns={[
          { name: "JioCommerce OmniPOS", values: [true, true, true, true, true, true, true, true, true, true, true, true, true, true, true] },
          { name: "Legacy POS", values: [false, false, false, true, false, false, false, false, false, false, false, false, false, false, false] },
          { name: "Basic Cloud POS", values: [true, false, true, true, true, true, false, false, true, false, false, false, false, true, false] },
        ]}
        highlightColumn={0}
        columnCount={3}
      />

      {/* ─── Testimonial ─── */}
      <Quote
        quote="Switching to JioCommerce OmniPOS reduced our checkout time by 40% and gave our staff the customer context they needed to deliver truly personalized service. The offline mode alone has saved us from losing thousands in sales during connectivity issues."
        personName="Retail Operations Director"
        designation="Leading Fashion Chain, 200+ Stores"
        showPersonnel={true}
        showDesignation={true}
      />

      {/* ─── FAQ ─── */}
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "What is a POS system and why do I need one?", answer: "A Point of Sale (POS) system is the hardware and software retailers use to process transactions, manage inventory, and track customer data. JioCommerce OmniPOS goes beyond basic billing — it connects your in-store and online operations into a single unified platform, giving you real-time visibility across your entire business." },
          { question: "What hardware is required to run OmniPOS?", answer: "OmniPOS works on standard Android tablets (10\"+), iPads, and Windows terminals. We support receipt printers, barcode scanners, cash drawers, and card readers from major vendors including Epson, Star, Zebra, and PAX. Our pre-configured hardware bundles ship ready to use out of the box." },
          { question: "How does offline mode work?", answer: "When internet connectivity is lost, OmniPOS automatically switches to offline mode with zero disruption. Transactions are processed locally with AES-256 encryption. When connectivity returns, all data syncs in chronological order with intelligent conflict resolution. Your staff and customers won't notice any difference." },
          { question: "Can OmniPOS handle multiple store locations?", answer: "Yes — OmniPOS is built for multi-store retailers managing anywhere from 2 to 500+ locations. Each store has its own configuration, inventory, and staff permissions while sharing a centralized product catalog, customer database, and reporting dashboard. Chain-wide promotions and pricing updates deploy instantly." },
          { question: "How are online order returns handled in-store?", answer: "Associates can look up any online order by order number, email, or phone number and process the return directly at the POS. Refunds are automatically routed to the original payment method. The system handles partial returns, exchanges, and store credit — all with a complete audit trail." },
          { question: "What payment methods does OmniPOS support?", answer: "OmniPOS supports 50+ payment methods including all major credit/debit cards, UPI (Google Pay, PhonePe, Paytm), digital wallets, Buy Now Pay Later (BNPL), gift cards, store credit, and cash. Split payments across multiple methods are handled seamlessly in a single transaction." },
          { question: "How long does it take to set up OmniPOS?", answer: "Most single-store retailers are up and running within 30 minutes. Multi-store deployments typically take 1-2 weeks including data migration, staff training, and parallel testing. Our dedicated onboarding team handles the entire process — from catalog import to payment activation." },
          { question: "Is OmniPOS suitable for different retail verticals?", answer: "Absolutely. OmniPOS serves fashion & apparel, electronics, grocery, beauty & wellness, home furnishing, and specialty retail. The system adapts to vertical-specific needs like size/color variants for fashion, batch tracking for grocery, or serial numbers for electronics." },
        ]}
      />

      {/* ─── Final CTA ─── */}
      <Banner
        type="purple"
        title="Ready to Modernize Your Retail Operations?"
        subtext="Join hundreds of leading Indian retailers who trust JioCommerce OmniPOS to power their in-store experience. Get started with a free consultation today."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
