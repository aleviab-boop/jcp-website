import { useRef, useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import SiteLayout from "@/components/SiteLayout";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight, CheckCircle2, Store, Smartphone, Monitor, ShoppingBag,
  RefreshCw, Users, BarChart3, Zap, Shield, Globe, ChevronRight,
  Star, Package, CreditCard, Bell, TrendingUp, Layers,
} from "lucide-react";

/* ── Live hero components ──────────────────────────────────────────────────── */

function OmnichannelHeroCards() {
  const CHANNELS = [
    { icon: Monitor, label: "Web Store", color: "#3635F1", stat: "62% GMV" },
    { icon: Smartphone, label: "Mobile App", color: "#6464FF", stat: "28% GMV" },
    { icon: Store, label: "Physical Stores", color: "#8B5CF6", stat: "10% GMV" },
    { icon: Globe, label: "Marketplace", color: "#3635F1", stat: "Live sync" },
    { icon: Package, label: "Dark Stores", color: "#6464FF", stat: "Q-commerce" },
    { icon: ShoppingBag, label: "Social Commerce", color: "#8B5CF6", stat: "Growing" },
  ];
  const [activeIdx, setActiveIdx] = useState(0);
  const [syncCount, setSyncCount] = useState(0);
  useEffect(() => {
    const t1 = setInterval(() => setActiveIdx(v => (v + 1) % CHANNELS.length), 1600);
    const t2 = setInterval(() => setSyncCount(v => v + Math.floor(Math.random() * 3 + 1)), 800);
    return () => { clearInterval(t1); clearInterval(t2); };
  }, []);
  return (
    <>
      <div className="grid grid-cols-3 gap-3">
        {CHANNELS.map((ch, i) => {
          const Icon = ch.icon;
          return (
            <motion.div key={ch.label}
              className="flex flex-col items-center p-3 rounded-xl border text-center cursor-default"
              animate={{
                borderColor: i === activeIdx ? ch.color : "#E5E7EB",
                background: i === activeIdx ? `${ch.color}08` : "#F7F8FA",
                scale: i === activeIdx ? 1.05 : 1,
                y: i === activeIdx ? -3 : 0,
              }}
              transition={{ duration: 0.4 }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-1.5" style={{ background: `${ch.color}15` }}>
                <Icon className="w-4 h-4" style={{ color: ch.color }} />
              </div>
              <div className="text-xs font-semibold leading-tight" style={{ color: "#141414" }}>{ch.label}</div>
              <div className="text-[10px] text-gray-400 mt-0.5">{ch.stat}</div>
            </motion.div>
          );
        })}
      </div>
      <motion.div className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold"
        style={{ color: "#3635F1" }}>
        <motion.div className="w-2 h-2 rounded-full bg-green-500"
          animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
        Real-time sync active — <motion.span key={syncCount} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.2 }}>{syncCount.toLocaleString()}</motion.span> events synced
      </motion.div>
    </>
  );
}

/* ── Animation helpers ─────────────────────────────────────────────────────── */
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

function Section({ children, bg = "#FFFFFF", id, className = "" }: { children: React.ReactNode; bg?: string; id?: string; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.12 });
  return (
    <motion.section ref={ref} id={id} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.5 }} className={`py-24 ${className}`} style={{ background: bg }}>
      {children}
    </motion.section>
  );
}

/* ── Data ──────────────────────────────────────────────────────────────────── */
const FEATURES = [
  { icon: RefreshCw, title: "Real-Time Inventory Sync", desc: "One unified inventory pool across all channels — online, in-store, app, and marketplace. Prevent overselling and stockouts automatically." },
  { icon: Users, title: "Unified Customer Profile", desc: "Merge customer data from every touchpoint into a single 360° profile. Personalise every interaction based on full purchase history." },
  { icon: ShoppingBag, title: "Buy Anywhere, Fulfil Anywhere", desc: "Buy online, pick up in-store. Ship from store. Reserve online. Every fulfilment permutation, handled seamlessly." },
  { icon: CreditCard, title: "Consistent Pricing & Promotions", desc: "Run the same promotions across all channels simultaneously. Centralised pricing engine ensures no channel conflicts." },
  { icon: BarChart3, title: "Cross-Channel Analytics", desc: "Understand the full customer journey across online and offline. Attribution, basket analysis, and channel contribution in one dashboard." },
  { icon: Bell, title: "Unified Notifications", desc: "Consistent order updates, loyalty alerts, and personalised offers across email, SMS, push, and in-store screens." },
];

const METRICS = [
  { value: 340, suffix: "%", label: "Increase in repeat purchase rate" },
  { value: 28, suffix: "%", label: "Reduction in inventory holding cost" },
  { value: 4.8, suffix: "×", label: "Higher customer lifetime value" },
  { value: 99, suffix: "%", label: "Inventory accuracy across channels" },
];

const BENEFITS = [
  "Single admin console for all channels and storefronts",
  "Real-time stock visibility across every node",
  "Loyalty points earned and redeemed anywhere",
  "Centralised returns management across online and offline",
  "In-store staff app with full customer history access",
  "Automated channel-specific pricing rules",
  "POS integration with existing hardware",
  "Headless-ready APIs for any frontend",
];

const HOW_IT_WORKS = [
  { icon: Monitor, step: "01", title: "Unify your channels", desc: "Connect your website, mobile app, POS terminals, and marketplace listings to a single JCP instance in days, not months." },
  { icon: RefreshCw, step: "02", title: "Sync inventory in real time", desc: "Every sale, return, or transfer instantly updates the global inventory pool. No batch jobs, no lag, no overselling." },
  { icon: Users, step: "03", title: "Build unified customer profiles", desc: "Customer data from every channel is merged, deduplicated, and enriched automatically to power personalisation." },
  { icon: BarChart3, step: "04", title: "Measure and optimise", desc: "Cross-channel dashboards surface which channels drive the most value, so you can double down on what works." },
];

const TESTIMONIALS = [
  { quote: "JCP's omnichannel suite cut our inventory discrepancy from 12% to under 0.5% within 60 days of go-live. The real-time sync is genuinely best-in-class.", name: "Priya Mehta", role: "VP Commerce, Tira Beauty", stars: 5 },
  { quote: "Our customers now earn and redeem loyalty points in-store and online without any friction. The unified profile was the missing piece for us.", name: "Rahul Sharma", role: "Head of Digital, Reliance Retail", stars: 5 },
];

const FAQS = [
  { q: "How long does it take to go live with omnichannel?", a: "Most brands are fully live within 6–8 weeks. JCP ships with pre-built connectors for Shopify, Magento, SAP, and all major POS systems, so integration is fast." },
  { q: "Does JCP support BOPIS (Buy Online, Pick Up In-Store)?", a: "Yes. BOPIS, BORIS (Buy Online, Return In-Store), ship-from-store, and endless aisle are all native capabilities — no plugins required." },
  { q: "Can I keep my existing POS hardware?", a: "JCP integrates with all major POS vendors including Verifone, Ingenico, and NCR. You can also use our lightweight JCP POS app on any Android tablet." },
  { q: "How does inventory sync work across hundreds of stores?", a: "JCP uses an event-driven architecture with sub-second propagation. Each store node publishes inventory events to a central ledger, ensuring global consistency at scale." },
];

/* ── Animated count-up ─────────────────────────────────────────────────────── */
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
      className="text-center p-8 rounded-2xl border relative overflow-hidden"
      style={{ background: "rgba(54,53,241,0.04)", borderColor: "rgba(54,53,241,0.12)" }}
      whileHover={{ y: -8, boxShadow: "0 20px 50px rgba(54,53,241,0.15)", borderColor: "#3635F1" }}>
      <motion.div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(54,53,241,0.06) 0%, transparent 70%)" }} />
      <div className="text-5xl font-extrabold mb-2 tabular-nums" style={{ color: "#3635F1" }}>{count}{suffix}</div>
      <div className="text-gray-500 text-sm font-medium">{label}</div>
    </motion.div>
  );
}

/* ── Main component ────────────────────────────────────────────────────────── */
export default function OmnichannelRetail() {
  return (
    <SiteLayout>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden pt-24 pb-20" style={{ background: "linear-gradient(135deg, #F0F0FE 0%, #FFFFFF 60%, #F7F8FA 100%)" }}>
        {/* Animated blobs */}
        <motion.div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(54,53,241,0.08) 0%, transparent 70%)", transform: "translate(30%, -30%)" }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(100,100,255,0.06) 0%, transparent 70%)", transform: "translate(-30%, 30%)" }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }} />

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                  style={{ background: "rgba(54,53,241,0.08)", color: "#3635F1" }}>
                  <Store className="w-4 h-4" /> Omnichannel Retail
                </span>
              </motion.div>
              <motion.h1 className="font-serif text-5xl lg:text-6xl font-black leading-[1.05] mb-6" style={{ color: "#141414" }}
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: EASE }}>
                One brand,{" "}
                <span style={{ background: "linear-gradient(135deg, #3635F1 0%, #6464FF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  every channel
                </span>
              </motion.h1>
              <motion.p className="text-xl text-gray-500 leading-relaxed mb-8 max-w-lg"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease: EASE }}>
                Unify your online store, mobile app, and physical retail into a single seamless experience. Real-time inventory, unified customer profiles, and consistent pricing — everywhere.
              </motion.p>
              <motion.div className="flex flex-wrap gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3, ease: EASE }}>
                <Link href="/contact-us">
                  <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Button size="lg" className="h-13 px-8 rounded-xl font-bold text-base shadow-lg" style={{ background: "#3635F1", color: "#fff" }}>
                      Request a Demo <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </motion.div>
                </Link>
                <Link href="/case-studies">
                  <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Button size="lg" variant="outline" className="h-13 px-8 rounded-xl font-semibold text-base border-2" style={{ borderColor: "#3635F1", color: "#3635F1" }}>
                      See Case Studies
                    </Button>
                  </motion.div>
                </Link>
              </motion.div>
              {/* Trust badges */}
              <motion.div className="flex flex-wrap gap-6 mt-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                {["500+ Brands", "99.9% Uptime", "Sub-second Sync", "PCI DSS Compliant"].map((b) => (
                  <div key={b} className="flex items-center gap-2 text-sm font-medium text-gray-500">
                    <CheckCircle2 className="w-4 h-4" style={{ color: "#3635F1" }} /> {b}
                  </div>
                ))}
              </motion.div>
            </div>
            {/* Hero visual — channel diagram */}
            <motion.div className="relative" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2, ease: EASE }}>
              <div className="relative rounded-3xl p-8 border shadow-2xl" style={{ background: "#FFFFFF", borderColor: "rgba(54,53,241,0.1)" }}>
                {/* Central hub */}
                <div className="flex items-center justify-center mb-6">
                  <motion.div className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-xl"
                    style={{ background: "linear-gradient(135deg, #3635F1 0%, #6464FF 100%)" }}
                    animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                    <Layers className="w-10 h-10 text-white" />
                  </motion.div>
                </div>
                <div className="text-center mb-6">
                  <div className="font-bold text-lg" style={{ color: "#141414" }}>JCP Commerce Hub</div>
                  <div className="text-sm text-gray-400">All channels, one platform</div>
                </div>
                {/* Channel cards with looping active highlight */}
                <OmnichannelHeroCards />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── METRICS ── */}
      <Section bg="#F7F8FA" id="metrics">
        <div className="container">
          <motion.div className="text-center mb-12" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Proven Results</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Numbers that speak for{" "}
              <span style={{ background: "linear-gradient(135deg, #3635F1 0%, #6464FF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>themselves</span>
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
              From siloed to unified{" "}
              <span style={{ background: "linear-gradient(135deg, #3635F1 0%, #6464FF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>in four steps</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div key={step.step} initial={cascade(i).hidden} whileInView={cascade(i).show} viewport={{ once: true, amount: 0.2 }}
                  className="relative p-7 rounded-2xl border group"
                  style={{ background: "#FFFFFF", borderColor: "rgba(54,53,241,0.1)" }}
                  whileHover={{ y: -10, boxShadow: "0 24px 60px rgba(54,53,241,0.12)", borderColor: "#3635F1" }}>
                  <div className="text-5xl font-black mb-4 leading-none" style={{ color: "rgba(54,53,241,0.08)" }}>{step.step}</div>
                  <motion.div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: "rgba(54,53,241,0.08)" }}
                    whileHover={{ scale: 1.2, rotate: 10, background: "rgba(54,53,241,0.15)" }}>
                    <Icon className="w-6 h-6" style={{ color: "#3635F1" }} />
                  </motion.div>
                  <h3 className="font-bold text-base mb-2" style={{ color: "#141414" }}>{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                  {i < HOW_IT_WORKS.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 z-10" style={{ background: "rgba(54,53,241,0.2)" }} />
                  )}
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
              Everything you need to{" "}
              <span style={{ background: "linear-gradient(135deg, #3635F1 0%, #6464FF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>unify retail</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: 1200 }}>
            {FEATURES.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <motion.div key={feat.title} initial={spiral(i).hidden} whileInView={spiral(i).show} viewport={{ once: true, amount: 0.2 }}
                  className="p-7 rounded-2xl border group"
                  style={{ background: "#FFFFFF", borderColor: "rgba(54,53,241,0.08)" }}
                  whileHover={{ y: -10, scale: 1.02, boxShadow: "0 24px 60px rgba(54,53,241,0.14)", borderColor: "#3635F1" }}>
                  <motion.div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: "rgba(54,53,241,0.08)" }}
                    whileHover={{ scale: 1.2, rotate: 12, background: "rgba(54,53,241,0.15)" }}>
                    <Icon className="w-6 h-6" style={{ color: "#3635F1" }} />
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
                Built for the complexity of{" "}
                <span style={{ background: "linear-gradient(135deg, #3635F1 0%, #6464FF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>modern retail</span>
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Most platforms bolt on omnichannel as an afterthought. JCP was architected from day one for unified commerce — which means no workarounds, no data silos, and no compromises.
              </p>
              <Link href="/contact-us">
                <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }} className="inline-flex">
                  <Button size="lg" className="h-12 px-8 rounded-xl font-bold" style={{ background: "#3635F1", color: "#fff" }}>
                    Talk to a Specialist <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
              </Link>
            </motion.div>
            <div className="grid grid-cols-1 gap-3">
              {BENEFITS.map((b, i) => (
                <motion.div key={b} initial={cascade(i).hidden} whileInView={cascade(i).show} viewport={{ once: true, amount: 0.1 }}
                  className="flex items-center gap-3 p-4 rounded-xl border"
                  style={{ background: "#F7F8FA", borderColor: "rgba(54,53,241,0.08)" }}
                  whileHover={{ x: 6, borderColor: "#3635F1", background: "rgba(54,53,241,0.04)" }}>
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" style={{ color: "#3635F1" }} />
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
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>Trusted by India's leading retailers</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={t.name} initial={spiral(i).hidden} whileInView={spiral(i).show} viewport={{ once: true, amount: 0.2 }}
                className="p-8 rounded-2xl border"
                style={{ background: "#FFFFFF", borderColor: "rgba(54,53,241,0.1)" }}
                whileHover={{ y: -8, boxShadow: "0 20px 50px rgba(54,53,241,0.12)", borderColor: "#3635F1" }}>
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
                style={{ background: "#F7F8FA", borderColor: "rgba(54,53,241,0.08)" }}
                whileHover={{ borderColor: "#3635F1" }}>
                <h3 className="font-bold mb-2" style={{ color: "#141414" }}>{faq.q}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── CTA ── */}
      <section className="py-24 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #3635F1 0%, #6464FF 60%, #8B5CF6 100%)" }}>
        <motion.div className="absolute inset-0 pointer-events-none"
          animate={{ background: ["linear-gradient(135deg, #3635F1 0%, #6464FF 60%, #8B5CF6 100%)", "linear-gradient(225deg, #3635F1 0%, #8B5CF6 50%, #6464FF 100%)", "linear-gradient(135deg, #3635F1 0%, #6464FF 60%, #8B5CF6 100%)"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
        <div className="container relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6 text-white/80 border border-white/20">
              Ready to unify your retail?
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              Start your omnichannel journey today
            </h2>
            <p className="text-white/70 text-xl max-w-xl mx-auto mb-10">
              Join 500+ brands that have unified their commerce operations on JCP. Go live in 6 weeks.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact-us">
                <motion.div whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scale: 0.96 }}>
                  <Button size="lg" className="bg-white font-bold px-10 h-14 rounded-xl shadow-xl text-base" style={{ color: "#3635F1" }}>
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
