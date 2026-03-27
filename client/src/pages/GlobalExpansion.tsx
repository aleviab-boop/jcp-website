import { useRef, useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import SiteLayout from "@/components/SiteLayout";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  ArrowRight, CheckCircle2, Globe, MapPin, CreditCard, Shield,
  BarChart3, Truck, Star, TrendingUp, Package, Users,
  RefreshCw, Zap, Languages, Building2, DollarSign, FileText,
} from "lucide-react";

/* ── Live Global Dashboard Hero ──────────────────────────────────────────────── */
function GlobalHeroDashboard() {
  const A = "#0D9488";
  const ALL_MARKETS = [
    { name: "India", flag: "🇮🇳", currency: "INR ₹", status: "Live", gmv: "₹42Cr", pct: 68 },
    { name: "UAE", flag: "🇦🇪", currency: "AED د.إ", status: "Live", gmv: "₹11Cr", pct: 18 },
    { name: "UK", flag: "🇬🇧", currency: "GBP £", status: "Live", gmv: "₹5.5Cr", pct: 9 },
    { name: "USA", flag: "🇺🇸", currency: "USD $", status: "Expanding", gmv: "₹3.1Cr", pct: 5 },
    { name: "Singapore", flag: "🇸🇬", currency: "SGD S$", status: "Live", gmv: "₹2.8Cr", pct: 4 },
    { name: "Germany", flag: "🇩🇪", currency: "EUR €", status: "Expanding", gmv: "₹1.9Cr", pct: 3 },
    { name: "Australia", flag: "🇦🇺", currency: "AUD A$", status: "Live", gmv: "₹1.4Cr", pct: 2 },
    { name: "Canada", flag: "🇨🇦", currency: "CAD C$", status: "Expanding", gmv: "₹0.9Cr", pct: 1 },
  ];
  const [activeMarket, setActiveMarket] = useState(0);
  const [totalGmv, setTotalGmv] = useState(68.6);
  const [txCount, setTxCount] = useState(142891);
  const [barWidths, setBarWidths] = useState([68, 18, 9, 5]);
  useEffect(() => {
    const t1 = setInterval(() => setActiveMarket(v => (v + 1) % ALL_MARKETS.length), 1600);
    const t2 = setInterval(() => {
      setTotalGmv(v => parseFloat((v + (Math.random() * 0.1 + 0.05)).toFixed(1)));
      setTxCount(v => v + Math.floor(Math.random() * 8 + 2));
      setBarWidths(prev => prev.map((w, i) => {
        const delta = (Math.random() - 0.5) * 2;
        return Math.max(2, Math.min(i === 0 ? 80 : i === 1 ? 25 : 15, w + delta));
      }));
    }, 1800);
    return () => { clearInterval(t1); clearInterval(t2); };
  }, []);
  const REGIONS = [
    { region: "South Asia", color: A },
    { region: "Middle East", color: "#0891B2" },
    { region: "Europe", color: "#7C3AED" },
    { region: "Americas", color: "#059669" },
  ];
  return (
    <div className="rounded-3xl p-6 border shadow-2xl" style={{ background: "#FFFFFF", borderColor: `${A}15` }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="font-bold text-sm" style={{ color: "#141414" }}>Global Commerce Dashboard</div>
          <div className="text-xs text-gray-400">8 active markets · <motion.span key={txCount} initial={{ y: -4, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{txCount.toLocaleString()}</motion.span> transactions</div>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold" style={{ background: `${A}10`, color: A }}>
          <Globe className="w-3 h-3" /> 80+ Countries
        </div>
      </div>
      {/* Markets grid */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        {ALL_MARKETS.map((m, i) => (
          <motion.div key={m.name}
            className="flex items-center gap-2.5 p-2.5 rounded-xl border cursor-default"
            animate={{
              borderColor: i === activeMarket ? A : "#E5E7EB",
              background: i === activeMarket ? `${A}08` : "#F7F8FA",
              scale: i === activeMarket ? 1.03 : 1,
            }}
            transition={{ duration: 0.4 }}>
            <span className="text-xl">{m.flag}</span>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold truncate" style={{ color: "#141414" }}>{m.name}</div>
              <div className="text-[10px] text-gray-400">{m.currency}</div>
            </div>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
              m.status === "Live" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
            }`}>{m.status}</span>
          </motion.div>
        ))}
      </div>
      {/* Revenue bars */}
      <div className="text-xs font-semibold text-gray-400 mb-2">Revenue by Region (This Month)</div>
      {REGIONS.map((r, i) => (
        <div key={r.region} className="flex items-center gap-2 mb-2">
          <div className="text-xs text-gray-500 w-24 shrink-0">{r.region}</div>
          <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
            <motion.div className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${r.color}, ${r.color}99)` }}
              animate={{ width: `${barWidths[i] ?? 5}%` }}
              transition={{ duration: 0.8, ease: "easeInOut" }} />
          </div>
          <motion.div className="text-xs font-bold w-14 text-right" style={{ color: r.color }}
            key={barWidths[i]}
            initial={{ opacity: 0.6 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            {ALL_MARKETS[i]?.gmv}
          </motion.div>
        </div>
      ))}
      {/* Total GMV ticker */}
      <div className="mt-3 flex items-center justify-between bg-teal-50 rounded-xl px-4 py-2.5">
        <span className="text-xs font-semibold text-teal-700">Total GMV (Month)</span>
        <motion.span className="text-sm font-extrabold" style={{ color: A }}
          key={Math.floor(totalGmv)} initial={{ scale: 1.1, color: "#059669" }} animate={{ scale: 1, color: A }} transition={{ duration: 0.4 }}>
          ₹{totalGmv}Cr
        </motion.span>
      </div>
    </div>
  );
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const spiral = (i: number) => ({
  hidden: { opacity: 0, scale: 0.65, rotate: (i % 2 === 0 ? -1 : 1) * (14 + i * 7), x: (i % 3 === 0 ? -70 : i % 3 === 1 ? 0 : 70), y: 50 + i * 8 },
  show: { opacity: 1, scale: 1, rotate: 0, x: 0, y: 0, transition: { duration: 0.7, delay: i * 0.11, ease: EASE as any } },
});
const cascade = (i: number) => ({
  hidden: { opacity: 0, y: -50, scale: 0.88, rotateX: 35 },
  show: { opacity: 1, y: 0, scale: 1, rotateX: 0, transition: { duration: 0.6, delay: i * 0.09, ease: EASE as any } },
});
const fadeUp = { hidden: { opacity: 0, y: 36 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE as any } } };

// Accent: teal/emerald — global, trustworthy
const A = "#0D9488";
const A2 = "#10B981";

function Section({ children, bg = "#FFFFFF", id }: { children: React.ReactNode; bg?: string; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.12 });
  return (
    <motion.section ref={ref} id={id} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.5 }} className="py-24" style={{ background: bg }}>
      {children}
    </motion.section>
  );
}

function CountUp({ target, suffix, label, index }: { target: number; suffix: string; label: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const dur = 1800;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setCount(parseFloat((target * ease).toFixed(target % 1 !== 0 ? 1 : 0)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target]);
  return (
    <motion.div ref={ref} initial={spiral(index).hidden} animate={inView ? spiral(index).show : spiral(index).hidden}
      className="text-center p-8 rounded-2xl border"
      style={{ background: `${A}06`, borderColor: `${A}20` }}
      whileHover={{ y: -8, boxShadow: `0 20px 50px ${A}25`, borderColor: A }}>
      <div className="text-5xl font-extrabold mb-2 tabular-nums" style={{ color: A }}>{count}{suffix}</div>
      <div className="text-gray-500 text-sm font-medium">{label}</div>
    </motion.div>
  );
}

const FEATURES = [
  { icon: Languages, title: "Multi-Language Storefronts", desc: "Launch fully localised storefronts in any language with RTL support, locale-specific content, and AI-assisted translation workflows." },
  { icon: DollarSign, title: "Multi-Currency Checkout", desc: "Display prices and accept payments in 150+ currencies. Real-time FX rates, automatic rounding rules, and currency-specific pricing strategies." },
  { icon: FileText, title: "Cross-Border Tax & Compliance", desc: "Automated VAT, GST, and customs duty calculation for 80+ countries. Built-in GDPR and data residency controls." },
  { icon: Truck, title: "International Logistics", desc: "Pre-integrated with DHL, FedEx, UPS, and 40+ regional carriers. Automated customs documentation and HS code classification." },
  { icon: CreditCard, title: "Local Payment Methods", desc: "Accept UPI, Alipay, iDEAL, SEPA, Boleto, and 200+ local payment methods. No separate payment gateway contracts needed." },
  { icon: Shield, title: "Data Residency & Security", desc: "Choose where your data lives. JCP supports regional data residency in EU, US, India, and APAC with full GDPR and DPDP compliance." },
];

const METRICS = [
  { value: 80, suffix: "+", label: "Countries supported" },
  { value: 150, suffix: "+", label: "Currencies accepted" },
  { value: 200, suffix: "+", label: "Local payment methods" },
  { value: 6, suffix: " wk", label: "Average time to launch new market" },
];

const BENEFITS = [
  "Single admin console for all global storefronts",
  "Market-specific pricing and promotions",
  "Automated duty and import tax calculation",
  "GDPR, DPDP, and CCPA compliance built in",
  "Regional data residency options",
  "Multi-entity accounting and financial reporting",
  "Localised returns and refund policies per market",
  "Global inventory with market-specific allocation rules",
];

const HOW_IT_WORKS = [
  { icon: Globe, step: "01", title: "Configure your new market", desc: "Set up a localised storefront with market-specific language, currency, payment methods, and tax rules in a single configuration panel." },
  { icon: Package, step: "02", title: "Localise your catalogue", desc: "Translate product content, adapt pricing for local purchasing power, and configure market-specific availability rules." },
  { icon: Truck, step: "03", title: "Connect logistics & payments", desc: "Activate local carriers and payment methods from JCP's pre-integrated network. No separate contracts or integrations required." },
  { icon: BarChart3, step: "04", title: "Monitor and scale", desc: "Track performance per market with localised dashboards. Identify growth opportunities and expand to new markets with one click." },
];

const TESTIMONIALS = [
  { quote: "We launched in 8 new markets in 14 months using JCP. What used to take 6 months per market now takes 6 weeks. The tax and compliance automation alone saved us two full-time compliance hires.", name: "Deepak Malhotra", role: "Chief Digital Officer, Reliance Brands", stars: 5 },
  { quote: "JCP's multi-currency engine handles our 40-country operation flawlessly. The FX management and local payment method support have directly increased our international conversion rate by 34%.", name: "Kavya Reddy", role: "VP International Commerce, Nykaa", stars: 5 },
];

const FAQS = [
  { q: "How quickly can we launch in a new country?", a: "Most brands go live in a new market within 4–6 weeks on JCP. The platform ships with pre-configured tax rules, carrier integrations, and payment methods for 80+ countries." },
  { q: "How does JCP handle currency conversion and FX risk?", a: "JCP integrates with real-time FX rate providers and supports both live rates and fixed-rate strategies. You can set market-specific margins and rounding rules per currency." },
  { q: "Does JCP support B2B cross-border commerce?", a: "Yes. JCP supports B2B cross-border with features like trade credit, purchase order workflows, multi-entity invoicing, and country-specific payment terms." },
  { q: "How does data residency work for EU customers?", a: "JCP offers EU data residency with all customer data stored in Frankfurt-region infrastructure. This satisfies GDPR Article 44 requirements for data transfers without additional SCCs." },
];

const MARKETS = [
  { flag: "🇮🇳", name: "India", currency: "INR", status: "Live" },
  { flag: "🇦🇪", name: "UAE", currency: "AED", status: "Live" },
  { flag: "🇸🇬", name: "Singapore", currency: "SGD", status: "Live" },
  { flag: "🇺🇸", name: "United States", currency: "USD", status: "Live" },
  { flag: "🇬🇧", name: "United Kingdom", currency: "GBP", status: "Live" },
  { flag: "🇩🇪", name: "Germany", currency: "EUR", status: "Live" },
  { flag: "🇯🇵", name: "Japan", currency: "JPY", status: "Beta" },
  { flag: "🇧🇷", name: "Brazil", currency: "BRL", status: "Beta" },
];

export default function GlobalExpansion() {
  return (
    <SiteLayout>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden pt-24 pb-20" style={{ background: "linear-gradient(135deg, #F0FDFA 0%, #FFFFFF 60%, #F7F8FA 100%)" }}>
        <motion.div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, ${A}10 0%, transparent 70%)`, transform: "translate(30%, -30%)" }}
          animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, ${A2}08 0%, transparent 70%)`, transform: "translate(-30%, 30%)" }}
          animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }} />

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                  style={{ background: `${A}10`, color: A }}>
                  <MapPin className="w-4 h-4" /> Global Expansion
                </span>
              </motion.div>
              <motion.h1 className="font-serif text-5xl lg:text-6xl font-black leading-[1.05] mb-6" style={{ color: "#141414" }}
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: EASE }}>
                Sell everywhere,{" "}
                <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  manage from one place
                </span>
              </motion.h1>
              <motion.p className="text-xl text-gray-500 leading-relaxed mb-8 max-w-lg"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease: EASE }}>
                Launch in new markets in weeks, not months. Multi-currency checkout, localised storefronts, cross-border logistics, and tax compliance — all built into JCP.
              </motion.p>
              <motion.div className="flex flex-wrap gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3, ease: EASE }}>
                <Link href="/contact-us">
                  <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Button size="lg" className="h-13 px-8 rounded-xl font-bold text-base shadow-lg" style={{ background: A, color: "#fff" }}>
                      Request a Demo <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </motion.div>
                </Link>
                <Link href="/case-studies">
                  <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Button size="lg" variant="outline" className="h-13 px-8 rounded-xl font-semibold text-base border-2" style={{ borderColor: A, color: A }}>
                      See Case Studies
                    </Button>
                  </motion.div>
                </Link>
              </motion.div>
              <motion.div className="flex flex-wrap gap-6 mt-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                {["80+ Countries", "150+ Currencies", "200+ Payment Methods", "6-Week Launch"].map((b) => (
                  <div key={b} className="flex items-center gap-2 text-sm font-medium text-gray-500">
                    <CheckCircle2 className="w-4 h-4" style={{ color: A }} /> {b}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Hero visual — live global dashboard */}
            <motion.div className="relative" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2, ease: EASE }}>
              <GlobalHeroDashboard />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── METRICS ── */}
      <Section bg="#F7F8FA" id="metrics">
        <div className="container">
          <motion.div className="text-center mb-12" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Global Reach</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Commerce without{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>borders</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {METRICS.map((m, i) => <CountUp key={m.label} target={m.value} suffix={m.suffix} label={m.label} index={i} />)}
          </div>
        </div>
      </Section>

      {/* ── HOW IT WORKS ── */}
      <Section bg="#FFFFFF" id="how-it-works">
        <div className="container">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">How It Works</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              New market live in{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>six weeks</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div key={step.step} initial={cascade(i).hidden} whileInView={cascade(i).show} viewport={{ once: true, amount: 0.2 }}
                  className="relative p-7 rounded-2xl border group"
                  style={{ background: "#FFFFFF", borderColor: `${A}15` }}
                  whileHover={{ y: -10, boxShadow: `0 24px 60px ${A}18`, borderColor: A }}>
                  <div className="text-5xl font-black mb-4 leading-none" style={{ color: `${A}12` }}>{step.step}</div>
                  <motion.div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${A}10` }}
                    whileHover={{ scale: 1.2, rotate: 10, background: `${A}20` }}>
                    <Icon className="w-6 h-6" style={{ color: A }} />
                  </motion.div>
                  <h3 className="font-bold text-base mb-2" style={{ color: "#141414" }}>{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ── FEATURES ── */}
      <Section bg="#F7F8FA" id="features">
        <div className="container">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Platform Capabilities</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Everything for{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>cross-border commerce</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <motion.div key={feat.title} initial={spiral(i).hidden} whileInView={spiral(i).show} viewport={{ once: true, amount: 0.2 }}
                  className="p-7 rounded-2xl border group"
                  style={{ background: "#FFFFFF", borderColor: `${A}10` }}
                  whileHover={{ y: -10, scale: 1.02, boxShadow: `0 24px 60px ${A}18`, borderColor: A }}>
                  <motion.div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: `${A}10` }}
                    whileHover={{ scale: 1.2, rotate: 12, background: `${A}20` }}>
                    <Icon className="w-6 h-6" style={{ color: A }} />
                  </motion.div>
                  <h3 className="font-bold text-base mb-2" style={{ color: "#141414" }}>{feat.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{feat.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ── BENEFITS ── */}
      <Section bg="#FFFFFF" id="benefits">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
              <span className="liquis-chapter-label block mb-4">Why JCP</span>
              <h2 className="liquis-heading-lg mb-6" style={{ color: "#141414" }}>
                Global commerce is{" "}
                <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>complex — JCP isn't</span>
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Most platforms treat international commerce as an add-on. JCP was designed for global operations from the ground up — multi-entity, multi-currency, and multi-compliance are first-class primitives.
              </p>
              <Link href="/contact-us">
                <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }} className="inline-flex">
                  <Button size="lg" className="h-12 px-8 rounded-xl font-bold" style={{ background: A, color: "#fff" }}>
                    Talk to a Specialist <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
              </Link>
            </motion.div>
            <div className="grid grid-cols-1 gap-3">
              {BENEFITS.map((b, i) => (
                <motion.div key={b} initial={cascade(i).hidden} whileInView={cascade(i).show} viewport={{ once: true, amount: 0.1 }}
                  className="flex items-center gap-3 p-4 rounded-xl border"
                  style={{ background: "#F7F8FA", borderColor: `${A}10` }}
                  whileHover={{ x: 6, borderColor: A, background: `${A}05` }}>
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" style={{ color: A }} />
                  <span className="text-sm font-medium" style={{ color: "#141414" }}>{b}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ── TESTIMONIALS ── */}
      <Section bg="#F7F8FA" id="testimonials">
        <div className="container">
          <motion.div className="text-center mb-12" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Customer Stories</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>Trusted by global commerce leaders</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={t.name} initial={spiral(i).hidden} whileInView={spiral(i).show} viewport={{ once: true, amount: 0.2 }}
                className="p-8 rounded-2xl border"
                style={{ background: "#FFFFFF", borderColor: `${A}15` }}
                whileHover={{ y: -8, boxShadow: `0 20px 50px ${A}15`, borderColor: A }}>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, j) => <Star key={j} className="w-4 h-4 fill-current" style={{ color: "#F59E0B" }} />)}
                </div>
                <p className="text-gray-600 leading-relaxed mb-5 italic">"{t.quote}"</p>
                <div>
                  <div className="font-bold text-sm" style={{ color: "#141414" }}>{t.name}</div>
                  <div className="text-xs text-gray-400">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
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
                style={{ background: "#F7F8FA", borderColor: `${A}10` }}
                whileHover={{ borderColor: A }}>
                <h3 className="font-bold mb-2" style={{ color: "#141414" }}>{faq.q}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── CTA ── */}
      <section className="py-24 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 60%, #3B82F6 100%)` }}>
        <motion.div className="absolute inset-0 pointer-events-none"
          animate={{ background: [`linear-gradient(135deg, ${A} 0%, ${A2} 60%, #3B82F6 100%)`, `linear-gradient(225deg, ${A} 0%, #3B82F6 50%, ${A2} 100%)`, `linear-gradient(135deg, ${A} 0%, ${A2} 60%, #3B82F6 100%)`] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
        <div className="container relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6 text-white/80 border border-white/20">
              Ready to go global?
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              Your next market is 6 weeks away
            </h2>
            <p className="text-white/70 text-xl max-w-xl mx-auto mb-10">
              Join the brands that have expanded to 80+ countries on JCP without re-platforming.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact-us">
                <motion.div whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scale: 0.96 }}>
                  <Button size="lg" className="bg-white font-bold px-10 h-14 rounded-xl shadow-xl text-base" style={{ color: A }}>
                    Request a Demo <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
              </Link>
              <Link href="/pricing">
                <motion.div whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scale: 0.96 }}>
                  <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 font-semibold px-10 h-14 rounded-xl text-base">
                    View Pricing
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
