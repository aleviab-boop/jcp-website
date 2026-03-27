import { useRef, useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import SiteLayout from "@/components/SiteLayout";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  ArrowRight, CheckCircle2, Globe, Users, BarChart3, Zap,
  Store, CreditCard, Shield, TrendingUp, Package, Star,
  Layers, RefreshCw, Bell, ChevronRight, Award, Truck,
} from "lucide-react";

/* ── Live Marketplace Hero ─────────────────────────────────────────────────── */
function MarketplaceHeroDashboard() {
  const A = "#7C3AED";
  const ALL_SELLERS = [
    { name: "Reliance Digital", gmv: "₹1.2Cr", rating: 4.9, status: "Verified", delta: "+8%" },
    { name: "Croma Electronics", gmv: "₹89L", rating: 4.8, status: "Verified", delta: "+5%" },
    { name: "Vijay Sales", gmv: "₹67L", rating: 4.7, status: "Verified", delta: "+12%" },
    { name: "Sangeetha Mobiles", gmv: "₹45L", rating: 4.6, status: "Review", delta: "+3%" },
    { name: "Poorvika Mobiles", gmv: "₹38L", rating: 4.5, status: "Verified", delta: "+9%" },
  ];
  const [sellerIdx, setSellerIdx] = useState(0);
  const [gmv, setGmv] = useState(8.4);
  const [sellers, setSellers] = useState(42891);
  const [payouts, setPayouts] = useState(1.2);
  useEffect(() => {
    const t1 = setInterval(() => setSellerIdx(v => (v + 1) % ALL_SELLERS.length), 1800);
    const t2 = setInterval(() => {
      setGmv(v => parseFloat((v + (Math.random() * 0.05 + 0.01)).toFixed(2)));
      setSellers(v => v + Math.floor(Math.random() * 3 + 1));
      setPayouts(v => parseFloat((v + 0.01).toFixed(2)));
    }, 1500);
    return () => { clearInterval(t1); clearInterval(t2); };
  }, []);
  const visibleSellers = [
    ALL_SELLERS[sellerIdx % ALL_SELLERS.length],
    ALL_SELLERS[(sellerIdx + 1) % ALL_SELLERS.length],
    ALL_SELLERS[(sellerIdx + 2) % ALL_SELLERS.length],
    ALL_SELLERS[(sellerIdx + 3) % ALL_SELLERS.length],
  ];
  return (
    <div className="rounded-3xl p-6 border shadow-2xl" style={{ background: "#FFFFFF", borderColor: `${A}15` }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="font-bold text-sm" style={{ color: "#141414" }}>Marketplace Overview</div>
          <div className="text-xs text-gray-400">Live · Updated 2s ago</div>
        </div>
        <motion.div className="w-2 h-2 rounded-full bg-green-500"
          animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
      </div>
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: "Active Sellers", value: sellers.toLocaleString(), delta: "+234 today", color: A },
          { label: "GMV Today", value: `₹${gmv}Cr`, delta: "+12% WoW", color: "#059669" },
          { label: "Pending Payouts", value: `₹${payouts}Cr`, delta: "Due Friday", color: "#F59E0B" },
        ].map((s) => (
          <div key={s.label} className="p-3 rounded-xl border text-center" style={{ background: "#F7F8FA", borderColor: "#E5E7EB" }}>
            <div className="text-xs text-gray-400 mb-1">{s.label}</div>
            <motion.div className="font-bold text-sm" style={{ color: s.color }}
              key={s.value} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.3 }}>
              {s.value}
            </motion.div>
            <div className="text-[10px] font-semibold text-gray-400">{s.delta}</div>
          </div>
        ))}
      </div>
      <div className="text-xs font-semibold text-gray-400 mb-2">Top Sellers by GMV</div>
      <div className="space-y-1.5">
        <AnimatePresence mode="popLayout">
          {visibleSellers.map((s, i) => (
            <motion.div key={`${s.name}-${sellerIdx}-${i}`}
              initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="flex items-center gap-3 py-2 px-2 rounded-xl border"
              style={{ background: "#F7F8FA", borderColor: "#E5E7EB" }}>
              <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                style={{ background: `linear-gradient(135deg, ${A} 0%, #A855F7 100%)` }}>{s.name[0]}</div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold truncate" style={{ color: "#141414" }}>{s.name}</div>
                <div className="text-[10px] text-gray-400">★ {s.rating}</div>
              </div>
              <div className="text-xs font-bold" style={{ color: A }}>{s.gmv}</div>
              <div className="text-[10px] font-semibold text-green-600">{s.delta}</div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                s.status === "Verified" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
              }`}>{s.status}</span>
            </motion.div>
          ))}
        </AnimatePresence>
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

// Accent colour for this page: violet/purple
const A = "#7C3AED";
const A2 = "#A855F7";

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
  { icon: Store, title: "Seller Onboarding & KYC", desc: "Automated seller verification, document collection, and KYC workflows. Onboard thousands of sellers in days with self-serve portals." },
  { icon: CreditCard, title: "Commission & Payout Engine", desc: "Flexible commission structures per category, seller tier, or SKU. Automated payouts with reconciliation and tax deduction at source." },
  { icon: Package, title: "Catalogue Governance", desc: "AI-powered content moderation, duplicate detection, and quality scoring. Maintain catalogue integrity at millions of SKUs." },
  { icon: BarChart3, title: "Seller Analytics Dashboard", desc: "Give every seller real-time visibility into their GMV, returns, ratings, and growth levers — driving performance without manual intervention." },
  { icon: Shield, title: "Fraud & Trust Management", desc: "ML-based fraud detection, seller performance scoring, and automated suspension workflows to protect buyers and your platform reputation." },
  { icon: Truck, title: "Logistics Orchestration", desc: "Auto-assign orders to the best carrier per seller location, SLA, and cost. Integrated with 50+ logistics partners out of the box." },
];

const METRICS = [
  { value: 10, suffix: "M+", label: "SKUs managed per marketplace" },
  { value: 50, suffix: "K+", label: "Sellers onboarded per platform" },
  { value: 99.8, suffix: "%", label: "Payout accuracy rate" },
  { value: 3, suffix: "×", label: "Seller GMV growth in year one" },
];

const BENEFITS = [
  "Multi-tier seller hierarchy (brand, distributor, retailer)",
  "Configurable commission rules per category or SKU",
  "Automated TDS and GST deduction at source",
  "Seller performance scorecards and badges",
  "Buyer protection and dispute resolution workflows",
  "White-label seller portal with custom branding",
  "API-first architecture for custom seller apps",
  "Real-time GMV and take-rate dashboards",
];

const HOW_IT_WORKS = [
  { icon: Users, step: "01", title: "Onboard sellers at scale", desc: "Self-serve seller registration with automated KYC, document verification, and approval workflows. Go from zero to 10,000 sellers in weeks." },
  { icon: Package, step: "02", title: "Govern your catalogue", desc: "AI-powered content moderation ensures every listing meets your quality standards before it goes live to buyers." },
  { icon: CreditCard, step: "03", title: "Automate commissions & payouts", desc: "Define flexible commission rules, then let JCP handle reconciliation, TDS, and automated weekly payouts." },
  { icon: BarChart3, step: "04", title: "Scale with confidence", desc: "Real-time dashboards give you and your sellers full visibility. ML-based fraud detection protects your platform 24/7." },
];

const TESTIMONIALS = [
  { quote: "We scaled from 500 to 45,000 sellers in 18 months on JCP. The automated payout engine alone saved us 40 FTEs in reconciliation work.", name: "Amit Joshi", role: "CTO, JioMart", stars: 5 },
  { quote: "Catalogue governance at 8 million SKUs was our biggest challenge. JCP's AI moderation cut our listing rejection rate from 18% to under 2%.", name: "Sneha Patel", role: "VP Marketplace, Ajio", stars: 5 },
];

const FAQS = [
  { q: "How does JCP handle multi-currency payouts for international sellers?", a: "JCP supports payouts in 40+ currencies with automatic FX conversion, local bank integrations, and compliance with cross-border payment regulations." },
  { q: "Can we have different commission structures per category?", a: "Yes. JCP's commission engine supports unlimited rule combinations — per category, seller tier, GMV band, product type, or any custom attribute." },
  { q: "How does seller fraud detection work?", a: "JCP uses a combination of rule-based signals and ML models trained on marketplace fraud patterns. Suspicious sellers are automatically flagged for review or suspended." },
  { q: "Does JCP support B2B marketplace models?", a: "Yes. JCP supports B2B, B2C, and hybrid marketplace models with separate buyer/seller experiences, bulk ordering, credit terms, and invoice management." },
];

export default function MarketplaceScale() {
  return (
    <SiteLayout>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden pt-24 pb-20" style={{ background: "linear-gradient(135deg, #F5F3FF 0%, #FFFFFF 60%, #F7F8FA 100%)" }}>
        <motion.div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, ${A}12 0%, transparent 70%)`, transform: "translate(30%, -30%)" }}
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
                  <Globe className="w-4 h-4" /> Marketplace Scale
                </span>
              </motion.div>
              <motion.h1 className="font-serif text-5xl lg:text-6xl font-black leading-[1.05] mb-6" style={{ color: "#141414" }}
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: EASE }}>
                Power your{" "}
                <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  marketplace at any scale
                </span>
              </motion.h1>
              <motion.p className="text-xl text-gray-500 leading-relaxed mb-8 max-w-lg"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease: EASE }}>
                From seller onboarding and catalogue governance to automated payouts and fraud protection — JCP gives you the infrastructure to run a world-class multi-vendor marketplace.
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
                {["50K+ Sellers Supported", "10M+ SKUs", "40+ Currencies", "99.8% Payout Accuracy"].map((b) => (
                  <div key={b} className="flex items-center gap-2 text-sm font-medium text-gray-500">
                    <CheckCircle2 className="w-4 h-4" style={{ color: A }} /> {b}
                  </div>
                ))}
              </motion.div>
            </div>
            {/* Hero visual — live marketplace dashboard */}
            <motion.div className="relative" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2, ease: EASE }}>
              <MarketplaceHeroDashboard />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── METRICS ── */}
      <Section bg="#F7F8FA" id="metrics">
        <div className="container">
          <motion.div className="text-center mb-12" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Proven at Scale</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              The numbers behind{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>marketplace success</span>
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
              Launch your marketplace{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>in four steps</span>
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
              Everything to run a{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>world-class marketplace</span>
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
                Infrastructure built for{" "}
                <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>marketplace complexity</span>
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Running a marketplace is fundamentally different from running a single-brand store. JCP was designed with marketplace-first primitives — multi-tenancy, commission engines, and seller portals are core, not plugins.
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
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>Powering India's largest marketplaces</h2>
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
      <section className="py-24 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 60%, #3635F1 100%)` }}>
        <motion.div className="absolute inset-0 pointer-events-none"
          animate={{ background: [`linear-gradient(135deg, ${A} 0%, ${A2} 60%, #3635F1 100%)`, `linear-gradient(225deg, ${A} 0%, #3635F1 50%, ${A2} 100%)`, `linear-gradient(135deg, ${A} 0%, ${A2} 60%, #3635F1 100%)`] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
        <div className="container relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6 text-white/80 border border-white/20">
              Ready to build your marketplace?
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              Launch your marketplace on JCP
            </h2>
            <p className="text-white/70 text-xl max-w-xl mx-auto mb-10">
              From 100 sellers to 100,000 — JCP scales with your marketplace without re-platforming.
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
