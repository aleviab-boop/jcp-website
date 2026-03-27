import { useRef, useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import SiteLayout from "@/components/SiteLayout";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  ArrowRight, CheckCircle2, Clock, MapPin, Zap, Package,
  Truck, BarChart3, Store, Users, Star, Shield,
  RefreshCw, Bell, TrendingUp, Navigation, Timer,
} from "lucide-react";

/* ── Live Dispatch Hero ─────────────────────────────────────────────────────── */
function HyperlocalHeroDashboard() {
  const A = "#EA580C";
  const ALL_ORDERS = [
    { id: "#QC-4421", item: "Groceries (12 items)", eta: 8, status: "En route", color: "text-green-600 bg-green-50" },
    { id: "#QC-4420", item: "Pharmacy (3 items)", eta: 11, status: "Picking", color: "text-orange-600 bg-orange-50" },
    { id: "#QC-4419", item: "Snacks (6 items)", eta: 14, status: "Assigned", color: "text-blue-600 bg-blue-50" },
    { id: "#QC-4418", item: "Beverages (8 items)", eta: 9, status: "En route", color: "text-green-600 bg-green-50" },
    { id: "#QC-4417", item: "Dairy (5 items)", eta: 6, status: "En route", color: "text-green-600 bg-green-50" },
  ];
  const RIDER_POSITIONS = [
    [{ x: 30, y: 45 }, { x: 38, y: 40 }, { x: 45, y: 35 }, { x: 50, y: 30 }],
    [{ x: 65, y: 35 }, { x: 60, y: 42 }, { x: 55, y: 48 }, { x: 50, y: 55 }],
    [{ x: 45, y: 75 }, { x: 52, y: 68 }, { x: 58, y: 62 }, { x: 65, y: 58 }],
    [{ x: 80, y: 25 }, { x: 74, y: 32 }, { x: 68, y: 38 }, { x: 62, y: 44 }],
    [{ x: 15, y: 70 }, { x: 22, y: 64 }, { x: 28, y: 58 }, { x: 35, y: 52 }],
  ];
  const [orderIdx, setOrderIdx] = useState(0);
  const [riderStep, setRiderStep] = useState(0);
  const [activeOrders, setActiveOrders] = useState(847);
  const [etaCounters, setEtaCounters] = useState([8, 11, 14]);
  useEffect(() => {
    const t1 = setInterval(() => setOrderIdx(v => (v + 1) % ALL_ORDERS.length), 2000);
    const t2 = setInterval(() => setRiderStep(v => (v + 1) % 4), 1200);
    const t3 = setInterval(() => {
      setActiveOrders(v => v + Math.floor(Math.random() * 3));
      setEtaCounters(prev => prev.map(e => e <= 1 ? Math.floor(Math.random() * 8 + 6) : e - 1));
    }, 2000);
    return () => { clearInterval(t1); clearInterval(t2); clearInterval(t3); };
  }, []);
  const visibleOrders = [
    ALL_ORDERS[orderIdx % ALL_ORDERS.length],
    ALL_ORDERS[(orderIdx + 1) % ALL_ORDERS.length],
    ALL_ORDERS[(orderIdx + 2) % ALL_ORDERS.length],
  ];
  return (
    <div className="rounded-3xl p-6 border shadow-2xl" style={{ background: "#FFFFFF", borderColor: `${A}15` }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="font-bold text-sm" style={{ color: "#141414" }}>Live Dispatch Dashboard</div>
          <div className="text-xs text-gray-400">Mumbai Central Zone · <motion.span key={activeOrders} initial={{ y: -4, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{activeOrders}</motion.span> active orders</div>
        </div>
        <motion.div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
          style={{ background: `${A}10`, color: A }}>
          <motion.div className="w-1.5 h-1.5 rounded-full" style={{ background: A }}
            animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 1, repeat: Infinity }} />
          LIVE
        </motion.div>
      </div>
      {/* Animated map */}
      <div className="relative rounded-2xl overflow-hidden mb-4 h-36" style={{ background: "linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 100%)" }}>
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "linear-gradient(rgba(234,88,12,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(234,88,12,0.3) 1px, transparent 1px)",
          backgroundSize: "30px 30px"
        }} />
        {[{ x: "20%", y: "30%" }, { x: "55%", y: "20%" }, { x: "75%", y: "60%" }, { x: "35%", y: "65%" }].map((pos, i) => (
          <motion.div key={i} className="absolute w-6 h-6 rounded-lg flex items-center justify-center"
            style={{ left: pos.x, top: pos.y, background: A, transform: "translate(-50%,-50%)" }}
            animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}>
            <Store className="w-3 h-3 text-white" />
          </motion.div>
        ))}
        {RIDER_POSITIONS.map((path, i) => (
          <motion.div key={i} className="absolute w-4 h-4 rounded-full border-2 border-white shadow-md"
            style={{ background: i % 3 === 0 ? "#22C55E" : i % 3 === 1 ? "#3B82F6" : "#F59E0B", transform: "translate(-50%,-50%)" }}
            animate={{ left: `${path[riderStep].x}%`, top: `${path[riderStep].y}%` }}
            transition={{ duration: 1.2, ease: "easeInOut" }} />
        ))}
      </div>
      {/* Live orders */}
      <div className="space-y-1.5">
        <AnimatePresence mode="popLayout">
          {visibleOrders.map((o, i) => (
            <motion.div key={`${o.id}-${orderIdx}-${i}`}
              initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="flex items-center gap-3 p-2.5 rounded-xl border"
              style={{ background: "#F7F8FA", borderColor: "#E5E7EB" }}>
              <div className="text-xs font-mono font-bold text-gray-400 w-16 shrink-0">{o.id}</div>
              <div className="flex-1 text-xs text-gray-600 truncate">{o.item}</div>
              <div className="flex items-center gap-1 text-xs font-bold" style={{ color: A }}>
                <Clock className="w-3 h-3" />
                <motion.span key={etaCounters[i % 3]} initial={{ y: -4, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                  {etaCounters[i % 3]} min
                </motion.span>
              </div>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${o.color}`}>{o.status}</span>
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

// Accent: orange/amber — speed and urgency
const A = "#EA580C";
const A2 = "#F97316";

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
  { icon: Store, title: "Dark Store Management", desc: "Configure and manage hundreds of micro-fulfilment centres with real-time inventory, picking workflows, and capacity planning." },
  { icon: Navigation, title: "Real-Time Rider Allocation", desc: "AI-powered dispatch assigns the nearest available rider in under 2 seconds. Dynamic re-routing handles cancellations and delays automatically." },
  { icon: MapPin, title: "Hyperlocal Inventory", desc: "Maintain separate inventory pools per dark store with automatic replenishment triggers based on demand forecasting and lead times." },
  { icon: Timer, title: "SLA Management", desc: "Define delivery SLAs per zone, time slot, and order type. Real-time breach prediction with proactive customer communication." },
  { icon: BarChart3, title: "Zone-Level Analytics", desc: "Drill into performance by delivery zone, dark store, or rider. Identify bottlenecks and optimise routes with ML-driven insights." },
  { icon: RefreshCw, title: "Returns & Replacements", desc: "Instant replacement dispatch on failed deliveries. Automated return routing back to the nearest dark store." },
];

const METRICS = [
  { value: 12, suffix: " min", label: "Average delivery time" },
  { value: 98.5, suffix: "%", label: "On-time delivery rate" },
  { value: 60, suffix: "%", label: "Reduction in failed deliveries" },
  { value: 3.5, suffix: "×", label: "Increase in dark store throughput" },
];

const BENEFITS = [
  "Sub-2-second rider assignment algorithm",
  "Live map view of all riders and orders",
  "Automated slot booking and capacity management",
  "Customer ETA updates every 30 seconds",
  "Proof of delivery with photo and OTP",
  "Multi-temperature zone support (ambient, chilled, frozen)",
  "Integration with Dunzo, Swiggy Genie, and 20+ logistics APIs",
  "Demand heatmaps for dark store placement decisions",
];

const HOW_IT_WORKS = [
  { icon: Store, step: "01", title: "Set up dark stores", desc: "Configure your micro-fulfilment network — define zones, inventory pools, picking workflows, and capacity limits per store." },
  { icon: Package, step: "02", title: "Receive and route orders", desc: "Orders are instantly routed to the nearest dark store with available stock. Picking is triggered in under 3 seconds." },
  { icon: Navigation, step: "03", title: "Dispatch and track", desc: "The nearest available rider is assigned automatically. Customers get live tracking with 30-second ETA refreshes." },
  { icon: BarChart3, step: "04", title: "Optimise continuously", desc: "ML models learn from every delivery to improve routing, predict demand, and optimise dark store inventory levels." },
];

const TESTIMONIALS = [
  { quote: "JCP cut our average delivery time from 28 minutes to 11 minutes. The rider allocation algorithm is genuinely the best we've seen — it handles 4,000 concurrent orders without a hiccup.", name: "Vikram Nair", role: "Head of Operations, Blinkit Partner", stars: 5 },
  { quote: "Dark store management used to require 3 separate tools. JCP consolidates everything — inventory, dispatch, analytics — into one screen. Our ops team loves it.", name: "Ananya Singh", role: "VP Supply Chain, Zepto", stars: 5 },
];

const FAQS = [
  { q: "How many dark stores can JCP manage simultaneously?", a: "JCP has been tested with up to 2,000 dark stores in a single deployment. The architecture scales horizontally — adding stores has zero impact on performance." },
  { q: "Does JCP support slot-based delivery scheduling?", a: "Yes. JCP supports both on-demand (sub-30-minute) and slot-based delivery. Slots can be configured per zone with dynamic capacity based on rider availability." },
  { q: "How does the rider allocation algorithm work?", a: "JCP uses a combination of proximity, current load, historical performance, and traffic data to assign the optimal rider. The algorithm re-evaluates every 15 seconds." },
  { q: "Can JCP handle multi-temperature deliveries?", a: "Yes. JCP supports ambient, chilled, and frozen inventory pools with separate picking workflows and carrier requirements per temperature zone." },
];

export default function HyperlocalCommerce() {
  return (
    <SiteLayout>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden pt-24 pb-20" style={{ background: "linear-gradient(135deg, #FFF7ED 0%, #FFFFFF 60%, #F7F8FA 100%)" }}>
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
                  <Clock className="w-4 h-4" /> Hyperlocal / Quick Commerce
                </span>
              </motion.div>
              <motion.h1 className="font-serif text-5xl lg:text-6xl font-black leading-[1.05] mb-6" style={{ color: "#141414" }}
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: EASE }}>
                Deliver in{" "}
                <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  10 minutes, at scale
                </span>
              </motion.h1>
              <motion.p className="text-xl text-gray-500 leading-relaxed mb-8 max-w-lg"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease: EASE }}>
                Power your quick commerce operation with dark store management, sub-2-second rider dispatch, and hyperlocal inventory optimisation — all in one platform.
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
                {["12-min Avg Delivery", "2,000+ Dark Stores", "4K Concurrent Orders", "98.5% On-Time Rate"].map((b) => (
                  <div key={b} className="flex items-center gap-2 text-sm font-medium text-gray-500">
                    <CheckCircle2 className="w-4 h-4" style={{ color: A }} /> {b}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Hero visual — live dispatch dashboard */}
            <motion.div className="relative" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2, ease: EASE }}>
              <HyperlocalHeroDashboard />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── METRICS ── */}
      <Section bg="#F7F8FA" id="metrics">
        <div className="container">
          <motion.div className="text-center mb-12" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Proven Performance</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Speed that{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>speaks for itself</span>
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
              From order to door in{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>four steps</span>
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
              Built for the{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>speed of quick commerce</span>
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
                Every millisecond{" "}
                <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>matters in q-commerce</span>
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Quick commerce is won and lost on execution speed. JCP's hyperlocal engine was built with sub-second latency as a design constraint — not an afterthought.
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
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>Powering India's fastest deliveries</h2>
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
      <section className="py-24 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 60%, #EAB308 100%)` }}>
        <motion.div className="absolute inset-0 pointer-events-none"
          animate={{ background: [`linear-gradient(135deg, ${A} 0%, ${A2} 60%, #EAB308 100%)`, `linear-gradient(225deg, ${A} 0%, #EAB308 50%, ${A2} 100%)`, `linear-gradient(135deg, ${A} 0%, ${A2} 60%, #EAB308 100%)`] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
        <div className="container relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6 text-white/80 border border-white/20">
              Ready to go hyperlocal?
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              Start delivering in 10 minutes
            </h2>
            <p className="text-white/70 text-xl max-w-xl mx-auto mb-10">
              Set up your first dark store and go live in 2 weeks. No infrastructure investment required.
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
