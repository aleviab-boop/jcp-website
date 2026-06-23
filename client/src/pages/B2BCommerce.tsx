import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import SiteLayout from "@/components/SiteLayout";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight, CheckCircle2, Building2, Users, ShoppingCart,
  CreditCard, FileText, Package, Truck, BarChart3, Shield,
  Globe, ChevronRight, Star, TrendingUp, Layers, Target,
  Briefcase, Receipt, UserCheck, Settings, Warehouse, Clock,
} from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

/* ─── animation helpers ─────────────────────────────────────────────────── */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const A = "#0057FF";
const A2 = "#6C63FF";

const spiral = (i: number) => ({
  hidden: { opacity: 0, scale: 0.65, rotate: (i % 2 === 0 ? -1 : 1) * (14 + i * 7), x: (i % 3 === 0 ? -70 : i % 3 === 1 ? 0 : 70), y: 50 + i * 8 },
  show: { opacity: 1, scale: 1, rotate: 0, x: 0, y: 0, transition: { duration: 0.7, delay: i * 0.1, ease: EASE as any } },
});
const cascade = (i: number) => ({
  hidden: { opacity: 0, y: -40, scale: 0.9, rotateX: 30 },
  show: { opacity: 1, y: 0, scale: 1, rotateX: 0, transition: { duration: 0.6, delay: i * 0.09, ease: EASE as any } },
});
const fadeUp = { hidden: { opacity: 0, y: 36 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE as any } } };

function Section({ bg, id, children }: { bg: string; id?: string; children: React.ReactNode }) {
  return <section className="py-24" style={{ background: bg }} id={id}>{children}</section>;
}

/* ─── CountUp ──────────────────────────────────────────────────────────── */
function CountUp({ target, suffix, prefix = "", label, index }: { target: number; suffix: string; prefix?: string; label: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const dur = 1800;
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / dur, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target]);
  return (
    <motion.div ref={ref} className="text-center" initial={spiral(index).hidden} whileInView={spiral(index).show} viewport={{ once: true, amount: 0.3 }}>
      <div className="text-4xl lg:text-5xl font-black mb-2" style={{ color: A }}>{prefix}{count}{suffix}</div>
      <div className="text-sm text-gray-500 font-medium">{label}</div>
    </motion.div>
  );
}

/* ─── Hero animated component ──────────────────────────────────────────── */
function B2BHeroDashboard() {
  const ORDERS = [
    { company: "Metro Wholesale", items: 240, value: "₹18.4L", status: "Approved" },
    { company: "Kirana Hub Delhi", items: 86, value: "₹3.2L", status: "Processing" },
    { company: "Reliance Fresh", items: 1200, value: "₹92L", status: "Shipped" },
    { company: "DMart Wholesale", items: 560, value: "₹45L", status: "Approved" },
    { company: "BigBasket B2B", items: 320, value: "₹28L", status: "Processing" },
  ];
  const [activeIdx, setActiveIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActiveIdx(v => (v + 1) % ORDERS.length), 2200);
    return () => clearInterval(t);
  }, []);
  const statusColors: Record<string, string> = { Approved: "#10B981", Processing: "#F59E0B", Shipped: "#0057FF" };
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm font-bold" style={{ color: "#141414" }}>B2B Order Queue</div>
        <div className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-600 font-semibold">Live</div>
      </div>
      {ORDERS.map((order, i) => (
        <motion.div key={order.company}
          className="flex items-center justify-between p-3 rounded-xl border text-sm"
          animate={{
            borderColor: i === activeIdx ? A : "#E5E7EB",
            background: i === activeIdx ? "rgba(0,87,255,0.03)" : "#FAFAFA",
            scale: i === activeIdx ? 1.02 : 1,
          }}
          transition={{ duration: 0.4 }}>
          <div className="flex items-center gap-3">
            <Building2 className="w-4 h-4 text-gray-400" />
            <div>
              <div className="font-semibold text-xs" style={{ color: "#141414" }}>{order.company}</div>
              <div className="text-[10px] text-gray-400">{order.items} items</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-bold text-xs" style={{ color: "#141414" }}>{order.value}</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold"
              style={{ background: `${statusColors[order.status]}15`, color: statusColors[order.status] }}>
              {order.status}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ─── Images ───────────────────────────────────────────────────────────── */
const IMAGES = {
  hero: "/manus-storage/b2b-hero-boardroom_4818da88.webp",
  kirana: "/manus-storage/b2b-kirana-digital_7d66d5c6.jpg",
  warehouse: "/manus-storage/b2b-warehouse-tablet_ab42e1fd.jpg",
  meeting: "/manus-storage/b2b-business-meeting_27660fee.jpg",
};

/* ─── Data ─────────────────────────────────────────────────────────────── */
const CAPABILITIES = [
  { icon: Building2, title: "Company Accounts", desc: "Multi-buyer company profiles with location hierarchies, custom permissions, spending limits, and approval workflows." },
  { icon: FileText, title: "Custom Catalogs & Pricing", desc: "Buyer-specific catalogs with negotiated pricing, volume discounts, and contract-based rates per account." },
  { icon: ShoppingCart, title: "Bulk Ordering", desc: "Quick-order forms, CSV upload, reorder from history, and variant-level quantity selection for fast purchasing." },
  { icon: CreditCard, title: "Trade Credit & Net Terms", desc: "Extend credit lines with configurable payment terms (Net 30/60/90), credit limits, and automated collections." },
  { icon: Receipt, title: "Invoicing & GST", desc: "Auto-generated GST-compliant invoices, multi-entity billing, and integration with Tally and SAP for reconciliation." },
  { icon: UserCheck, title: "Sales Rep Portal", desc: "Dedicated interface for sales teams to place orders on behalf of buyers, manage territories, and track quotas." },
  { icon: Truck, title: "Scheduled Deliveries", desc: "Recurring delivery schedules, route optimization, and time-slot booking for predictable B2B fulfillment." },
  { icon: Shield, title: "Approval Workflows", desc: "Multi-level purchase approval chains with configurable thresholds, delegation rules, and audit trails." },
  { icon: BarChart3, title: "Buyer Analytics", desc: "Account-level dashboards showing purchase patterns, reorder frequency, credit utilization, and growth trends." },
];

const USE_CASES = [
  { icon: Package, title: "Kirana & FMCG Distribution", desc: "Digitize wholesale distribution to 12M+ kirana stores with route-based ordering, credit management, and delivery scheduling.", stat: "12M+ stores addressable" },
  { icon: Warehouse, title: "Enterprise Procurement", desc: "Self-serve procurement portals for large buyers with approval chains, budget controls, and ERP integration.", stat: "60% faster procurement" },
  { icon: Globe, title: "Cross-Border Wholesale", desc: "Multi-currency B2B with trade compliance, duty calculation, and international payment terms.", stat: "15+ countries supported" },
  { icon: Briefcase, title: "Franchise & Dealer Networks", desc: "Centralized ordering for franchise partners with territory-based pricing, minimum order quantities, and branded storefronts.", stat: "500+ dealer networks" },
  { icon: Target, title: "D2C + B2B Hybrid", desc: "Run consumer and business channels from one platform. Shared inventory, separate pricing, unified analytics.", stat: "One platform, two models" },
  { icon: Clock, title: "Subscription & Auto-Replenishment", desc: "Recurring B2B orders with flexible schedules, quantity adjustments, and predictive reordering based on consumption.", stat: "35% higher retention" },
];

const FAQS = [
  { q: "Can I run B2B and D2C from the same platform?", a: "Yes. JCP supports hybrid commerce where your B2B buyers and D2C consumers share the same inventory pool but see different catalogs, pricing, and checkout experiences. No duplicate systems needed." },
  { q: "How does trade credit work?", a: "You define credit limits and payment terms per company account. Buyers can place orders against their credit line, and JCP automatically tracks outstanding balances, sends payment reminders, and blocks orders when limits are exceeded." },
  { q: "Does JCP integrate with ERPs like SAP and Tally?", a: "Yes. Pre-built connectors for SAP, Oracle, Microsoft Dynamics, and Tally handle order sync, inventory updates, invoice reconciliation, and payment matching in real time." },
  { q: "How do approval workflows function?", a: "You configure approval chains based on order value thresholds, product categories, or buyer roles. Orders exceeding limits are routed to designated approvers via email/SMS with one-click approve/reject." },
  { q: "Can buyers upload orders via CSV or spreadsheet?", a: "Yes. Buyers can upload CSV/Excel files with SKU codes and quantities for instant cart population. The system validates SKUs, checks inventory, and flags any issues before submission." },
  { q: "What about GST compliance for Indian B2B?", a: "JCP auto-generates GST-compliant invoices with correct HSN codes, GSTIN validation, e-way bill integration, and supports both intra-state and inter-state tax calculations." },
  { q: "How does kirana distribution work on JCP?", a: "JCP powers route-based ordering where kiranas place orders via app or WhatsApp, distributors manage fulfillment with route optimization, and settlement happens automatically with configurable credit terms." },
];

/* ═══════════════════════════════════════════════════════════════════════════ */
export default function B2BCommerce() {
  useSEO({
    title: "B2B Commerce Platform | JioCommerce",
    description: "Sell to businesses at scale with custom catalogs, trade credit, bulk ordering, and GST-compliant invoicing. Run B2B and D2C from one platform.",
    keywords: "B2B commerce, wholesale platform, trade credit, bulk ordering, kirana distribution, enterprise procurement, B2B ecommerce India",
  });

  return (
    <SiteLayout>
      {/* ── HERO ── */}
      <section className="relative pt-32 pb-24 overflow-hidden" style={{ background: "#FFFFFF" }}>
        <motion.div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(54,53,241,0.08) 0%, transparent 70%)", transform: "translate(30%, -30%)" }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                  style={{ background: "rgba(54,53,241,0.08)", color: A }}>
                  <Building2 className="w-4 h-4" /> B2B Commerce
                </span>
              </motion.div>
              <motion.h1 className="font-serif text-5xl lg:text-6xl font-black leading-[1.05] mb-6" style={{ color: "#141414" }}
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: EASE }}>
                Wholesale at{" "}
                <span style={{ background: "linear-gradient(135deg, #0057FF 0%, #6464FF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  digital speed
                </span>
              </motion.h1>
              <motion.p className="text-xl text-gray-500 leading-relaxed mb-8 max-w-lg"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease: EASE }}>
                Custom catalogs, trade credit, bulk ordering, and GST-compliant invoicing — all from the same platform that powers your D2C. Built for India's wholesale economy.
              </motion.p>
              <motion.div className="flex flex-wrap gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3, ease: EASE }}>
                <Link href="/contact-us">
                  <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Button className="h-13 px-8 rounded-xl font-bold text-base shadow-lg" style={{ background: A, color: "#fff" }}>
                      Request a Demo <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </motion.div>
                </Link>
                <a href="#use-cases">
                  <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Button variant="outline" className="h-13 px-8 rounded-xl font-semibold text-base border-2" style={{ borderColor: A, color: A }}>
                      See Use Cases
                    </Button>
                  </motion.div>
                </a>
              </motion.div>
              <motion.div className="flex flex-wrap gap-6 mt-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                {["GST Compliant", "Net 30/60/90 Terms", "Multi-Entity Billing", "ERP Ready"].map((b) => (
                  <div key={b} className="flex items-center gap-2 text-sm font-medium text-gray-500">
                    <CheckCircle2 className="w-4 h-4" style={{ color: A }} /> {b}
                  </div>
                ))}
              </motion.div>
            </div>
            {/* Hero visual — B2B order dashboard */}
            <motion.div className="relative" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2, ease: EASE }}>
              <div className="relative rounded-3xl p-6 border shadow-2xl" style={{ background: "#FFFFFF", borderColor: "rgba(54,53,241,0.1)" }}>
                <B2BHeroDashboard />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── REAL IMAGE SECTION ── */}
      <Section bg="#F7F8FA" id="overview">
        <div className="container">
          <motion.div className="text-center mb-12" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Built for Business Buyers</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              The buying experience your B2B customers{" "}
              <span style={{ color: A }}>actually want</span>
            </h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Business buyers expect the same ease they get as consumers. JCP delivers self-serve portals, instant reordering, and transparent credit — no phone calls, no faxes, no friction.
            </p>
          </motion.div>
          <motion.div className="rounded-3xl overflow-hidden shadow-xl max-w-4xl mx-auto" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <img src={IMAGES.hero} alt="Indian business professionals in boardroom discussing B2B commerce strategy" className="w-full h-[400px] object-cover" />
          </motion.div>
        </div>
      </Section>

      {/* ── METRICS ── */}
      <Section bg="#FFFFFF" id="metrics">
        <div className="container">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Scale</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>B2B commerce at India scale</h2>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <CountUp target={50} suffix="K+" label="Business buyers active" index={0} />
            <CountUp target={12} suffix="M+" label="Kirana stores addressable" index={1} />
            <CountUp target={200} suffix="Cr+" prefix="₹" label="Monthly B2B GMV processed" index={2} />
            <CountUp target={98} suffix="%" label="On-time delivery rate" index={3} />
          </div>
        </div>
      </Section>

      {/* ── CAPABILITIES GRID ── */}
      <Section bg="#F7F8FA" id="capabilities">
        <div className="container">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Platform Capabilities</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Everything a B2B buyer needs,{" "}
              <span style={{ color: A }}>nothing they don't</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <motion.div key={cap.title} className="p-6 rounded-2xl border bg-white hover:shadow-lg transition-shadow"
                  style={{ borderColor: "rgba(54,53,241,0.08)" }}
                  initial={spiral(i).hidden} whileInView={spiral(i).show} viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ borderColor: A, y: -4 }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: `${A}10` }}>
                    <Icon className="w-6 h-6" style={{ color: A }} />
                  </div>
                  <h3 className="font-bold text-base mb-2" style={{ color: "#141414" }}>{cap.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{cap.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ── KIRANA IMAGE + CONTENT ── */}
      <Section bg="#FFFFFF" id="kirana">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div className="rounded-3xl overflow-hidden shadow-xl" initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
              <img src={IMAGES.kirana} alt="Digital kirana store in India adopting B2B commerce" className="w-full h-[360px] object-cover" />
            </motion.div>
            <motion.div initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
              <span className="liquis-chapter-label block mb-3">India-First</span>
              <h2 className="liquis-heading-lg mb-6" style={{ color: "#141414" }}>
                Digitizing India's{" "}
                <span style={{ color: A }}>wholesale backbone</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                India's ₹90 lakh crore retail market is powered by 12 million kirana stores. JCP connects brands to this distribution network with route-based ordering, credit management, and last-mile delivery scheduling — replacing manual processes with digital workflows.
              </p>
              <div className="space-y-4">
                {[
                  "WhatsApp-based ordering for kiranas with zero app downloads",
                  "Route optimization for 200+ delivery routes per city",
                  "Automated credit scoring and settlement for distributors",
                  "Real-time inventory visibility across warehouse and van stock",
                ].map((item, i) => (
                  <motion.div key={i} className="flex items-start gap-3" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                    <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: A }} />
                    <span className="text-sm text-gray-600">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ── USE CASES ── */}
      <Section bg="#F7F8FA" id="use-cases">
        <div className="container">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Use Cases</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              From kirana to enterprise,{" "}
              <span style={{ color: A }}>one platform</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {USE_CASES.map((uc, i) => {
              const Icon = uc.icon;
              return (
                <motion.div key={uc.title} className="p-6 rounded-2xl border bg-white"
                  style={{ borderColor: "rgba(54,53,241,0.08)" }}
                  initial={cascade(i).hidden} whileInView={cascade(i).show} viewport={{ once: true, amount: 0.1 }}
                  whileHover={{ borderColor: A, y: -4, boxShadow: "0 12px 40px rgba(0,87,255,0.08)" }}>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4" style={{ background: `${A}10` }}>
                    <Icon className="w-5 h-5" style={{ color: A }} />
                  </div>
                  <h3 className="font-bold text-base mb-2" style={{ color: "#141414" }}>{uc.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-3">{uc.desc}</p>
                  <div className="text-xs font-semibold px-3 py-1 rounded-full inline-block" style={{ background: `${A}08`, color: A }}>
                    {uc.stat}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ── WAREHOUSE IMAGE + FULFILLMENT ── */}
      <Section bg="#FFFFFF" id="fulfillment">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
              <span className="liquis-chapter-label block mb-3">Fulfillment</span>
              <h2 className="liquis-heading-lg mb-6" style={{ color: "#141414" }}>
                B2B fulfillment that{" "}
                <span style={{ color: A }}>scales with demand</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                From single-case deliveries to full truckloads, JCP orchestrates B2B fulfillment across warehouses, dark stores, and distribution centers with route-level precision.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Warehouse Locations", value: "50+" },
                  { label: "Delivery Routes", value: "2,000+" },
                  { label: "Avg Delivery Time", value: "< 24hrs" },
                  { label: "Order Accuracy", value: "99.4%" },
                ].map((stat, i) => (
                  <motion.div key={stat.label} className="p-4 rounded-xl border text-center"
                    style={{ borderColor: "rgba(54,53,241,0.08)", background: "#F7F8FA" }}
                    initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                    <div className="text-2xl font-black" style={{ color: A }}>{stat.value}</div>
                    <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div className="rounded-3xl overflow-hidden shadow-xl" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
              <img src={IMAGES.warehouse} alt="Indian warehouse workers using tablet for B2B order management" className="w-full h-[360px] object-cover" />
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ── COMPARISON ── */}
      <Section bg="#F7F8FA" id="comparison">
        <div className="container max-w-4xl">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Why JCP for B2B</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Purpose-built vs.{" "}
              <span style={{ color: A }}>bolted-on B2B</span>
            </h2>
          </motion.div>
          <motion.div className="rounded-2xl border overflow-hidden bg-white" style={{ borderColor: "rgba(54,53,241,0.1)" }}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: EASE }}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ background: "#F7F8FA" }}>
                    <th className="text-left p-4 font-bold" style={{ color: "#141414" }}>Capability</th>
                    <th className="text-center p-4 font-bold" style={{ color: A }}>JCP B2B</th>
                    <th className="text-center p-4 font-bold text-gray-400">Generic Platforms</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Company accounts with hierarchies", true, false],
                    ["Buyer-specific catalogs & pricing", true, false],
                    ["Trade credit (Net 30/60/90)", true, false],
                    ["GST-compliant invoicing", true, false],
                    ["Multi-level approval workflows", true, false],
                    ["Kirana/WhatsApp ordering", true, false],
                    ["Shared inventory with D2C", true, true],
                    ["ERP integration (SAP, Tally)", true, true],
                    ["Route-based delivery scheduling", true, false],
                    ["Sales rep portal", true, true],
                  ].map(([feature, jcp, generic], i) => (
                    <tr key={i} className="border-t" style={{ borderColor: "rgba(54,53,241,0.06)" }}>
                      <td className="p-4 text-gray-600">{feature as string}</td>
                      <td className="p-4 text-center">
                        {jcp ? <CheckCircle2 className="w-5 h-5 mx-auto" style={{ color: "#10B981" }} /> : <span className="text-gray-300">—</span>}
                      </td>
                      <td className="p-4 text-center">
                        {generic ? <CheckCircle2 className="w-5 h-5 mx-auto text-gray-300" /> : <span className="text-gray-300">—</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* ── FAQ ── */}
      <Section bg="#FFFFFF" id="faq">
        <div className="container max-w-3xl">
          <motion.div className="text-center mb-12" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">FAQ</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>Common questions</h2>
          </motion.div>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <motion.div key={faq.q} initial={cascade(i).hidden} whileInView={cascade(i).show} viewport={{ once: true, amount: 0.1 }}
                className="p-6 rounded-2xl border"
                style={{ background: "#F7F8FA", borderColor: "rgba(54,53,241,0.08)" }}
                whileHover={{ borderColor: A }}>
                <h3 className="font-bold mb-2" style={{ color: "#141414" }}>{faq.q}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── CTA ── */}
      <section className="py-24 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0057FF 0%, #6464FF 60%, #8B5CF6 100%)" }}>
        <motion.div className="absolute inset-0 pointer-events-none"
          animate={{ background: ["linear-gradient(135deg, #0057FF 0%, #6464FF 60%, #8B5CF6 100%)", "linear-gradient(225deg, #0057FF 0%, #8B5CF6 50%, #6464FF 100%)", "linear-gradient(135deg, #0057FF 0%, #6464FF 60%, #8B5CF6 100%)"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
        <div className="container relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6 text-white/80 border border-white/20">
              Ready to go B2B?
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              Launch your B2B channel in weeks, not months
            </h2>
            <p className="text-white/70 text-xl max-w-xl mx-auto mb-10">
              Join brands already processing ₹200Cr+ monthly B2B GMV on JCP. Same platform, new revenue stream.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact-us">
                <motion.div whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scale: 0.96 }}>
                  <Button className="bg-white font-bold px-10 h-14 rounded-xl shadow-xl text-base" style={{ color: A }}>
                    Request a Demo <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
              </Link>
              <Link href="/pricing">
                <motion.div whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scale: 0.96 }}>
                  <Button variant="outline" className="border-white/40 text-white hover:bg-white/10 font-semibold px-10 h-14 rounded-xl text-base">
                    View Pricing <ChevronRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </SiteLayout>
  );
}
