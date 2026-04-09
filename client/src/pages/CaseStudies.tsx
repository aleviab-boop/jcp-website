import { useRef, useState, useEffect, useCallback, useMemo } from "react";
import { useSEO } from "@/hooks/useSEO";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import SiteLayout from "@/components/SiteLayout";
import {
  OrbitRing, PulseDot, ScanLine, FloatingParticles, GlowHalo,
  DataStream, CornerBrackets, RippleCircle,
} from "@/components/AnimatedOverlay";
import {
  motion, useScroll, useTransform, useInView as useFMInView,
  AnimatePresence, useMotionValue, useSpring,
} from "framer-motion";
import {
  ArrowRight, ChevronRight, TrendingUp, ShoppingCart, Store,
  Package, BarChart3, Zap, Globe, Users, Star, Quote,
  CheckCircle2, Target, Rocket, Activity, Clock, MapPin,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════════════
   ANIMATION CONSTANTS
   ═══════════════════════════════════════════════════════════════════════════ */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SPRING = { type: "spring" as const, stiffness: 260, damping: 22 };

const spiralCard = (i: number) => ({
  hidden: {
    opacity: 0, scale: 0.6,
    rotate: (i % 2 === 0 ? -1 : 1) * (15 + i * 8),
    x: (i % 3 === 0 ? -80 : i % 3 === 1 ? 0 : 80),
    y: 60 + i * 10,
  },
  show: {
    opacity: 1, scale: 1, rotate: 0, x: 0, y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: EASE as any },
  },
});

/* Scroll-linked reveal */
function ScrollReveal({ children, className = "", id, ...rest }: { children: React.ReactNode; className?: string; id?: string; [k: string]: any }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.3"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [50, 0]);
  return (
    <motion.section ref={ref} id={id} className={className} style={{ opacity, y }} {...rest}>
      {children}
    </motion.section>
  );
}

/* Count-up hook */
function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const p = Math.min((ts - startTime) / duration, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

/* Animated metric number */
function AnimMetric({ value, suffix = "", label, delay = 0 }: { value: number; suffix?: string; label: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useFMInView(ref, { once: true, amount: 0.5 });
  const count = useCountUp(value, 2000, inView);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.85 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className="text-center"
    >
      <div className="text-3xl md:text-4xl font-extrabold tabular-nums" style={{ color: "#3635F1" }}>
        {count}{suffix}
      </div>
      <div className="text-xs text-gray-500 mt-1 font-medium">{label}</div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   BRAND DATA
   ═══════════════════════════════════════════════════════════════════════════ */
const BRAND_ACCENT = {
  JioMart: { primary: "#E8001D", secondary: "#FF4D6D", bg: "rgba(232,0,29,0.06)", border: "rgba(232,0,29,0.2)" },
  Tira: { primary: "#FF4B2B", secondary: "#FF7043", bg: "rgba(255,75,43,0.06)", border: "rgba(255,75,43,0.2)" },
  Ajio: { primary: "#1B2A4A", secondary: "#2D4A7A", bg: "rgba(27,42,74,0.06)", border: "rgba(27,42,74,0.2)" },
  Netmeds: { primary: "#2E7D32", secondary: "#43A047", bg: "rgba(46,125,50,0.06)", border: "rgba(46,125,50,0.2)" },
};

/* ═══════════════════════════════════════════════════════════════════════════
   JIOMART ANIMATED DASHBOARD
   ═══════════════════════════════════════════════════════════════════════════ */
function JioMartDashboard() {
  const [orderCount, setOrderCount] = useState(1_580_000);
  const [cityCount, setCityCount] = useState(987);
  const [tick, setTick] = useState(0);
  const orders = useMemo(() => [
    { id: "#JM-8821", item: "Amul Butter 500g", city: "Mumbai", status: "Delivered", time: "8 min" },
    { id: "#JM-8822", item: "Tata Salt 1kg", city: "Delhi", status: "Out for Delivery", time: "12 min" },
    { id: "#JM-8823", item: "Aashirvaad Atta 5kg", city: "Bengaluru", status: "Packed", time: "18 min" },
    { id: "#JM-8824", item: "Surf Excel 2kg", city: "Hyderabad", status: "Picked", time: "22 min" },
    { id: "#JM-8825", item: "Maggi Noodles 12pk", city: "Chennai", status: "Delivered", time: "6 min" },
  ], []);
  const [visibleOrders, setVisibleOrders] = useState(orders.slice(0, 3));

  useEffect(() => {
    const interval = setInterval(() => {
      setOrderCount(c => c + Math.floor(Math.random() * 18 + 8));
      setCityCount(c => c + (Math.random() > 0.85 ? 1 : 0));
      setTick(t => t + 1);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleOrders(prev => {
        const next = [...prev.slice(1), orders[(orders.indexOf(prev[prev.length - 1]) + 1) % orders.length]];
        return next;
      });
    }, 2500);
    return () => clearInterval(interval);
  }, [orders]);

  const bars = [62, 74, 58, 81, 69, 88, 76, 95, 83, 100, 91, 98];

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden" style={{ background: "#0A0F1E", minHeight: 340 }}>
      {/* Animated overlays */}
      <ScanLine color="#E8001D" opacity={0.08} speed={5} />
      <FloatingParticles color="#E8001D" count={8} />
      <GlowHalo color="#E8001D" opacity={0.06} x="80%" y="20%" />

      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
          <span className="text-white/70 text-xs font-mono">jiomart.com / live-ops</span>
        </div>
        <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(232,0,29,0.2)", color: "#FF4D6D" }}>LIVE</span>
      </div>

      <div className="p-4 space-y-3">
        {/* KPI row */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Daily Orders", value: orderCount.toLocaleString("en-IN"), icon: ShoppingCart, color: "#E8001D" },
            { label: "Cities Active", value: cityCount.toLocaleString(), icon: MapPin, color: "#FF7043" },
            { label: "Pincodes", value: "5,000+", icon: Globe, color: "#FF9800" },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="rounded-xl p-2.5" style={{ background: "rgba(255,255,255,0.05)" }}>
              <Icon className="w-3.5 h-3.5 mb-1" style={{ color }} />
              <div className="text-white font-bold text-sm tabular-nums">{value}</div>
              <div className="text-white/40 text-[10px]">{label}</div>
            </div>
          ))}
        </div>

        {/* GMV bar chart */}
        <div className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.04)" }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/60 text-[10px] font-medium">Monthly GMV Growth</span>
            <span className="text-[10px] font-bold" style={{ color: "#E8001D" }}>+360% YoY</span>
          </div>
          <div className="flex items-end gap-1 h-14">
            {bars.map((h, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-sm"
                style={{ background: i === bars.length - 1 ? "#E8001D" : "rgba(232,0,29,0.4)" }}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.8, delay: i * 0.05, ease: EASE }}
              />
            ))}
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-white/30 text-[9px]">Jan</span>
            <span className="text-white/30 text-[9px]">Dec</span>
          </div>
        </div>

        {/* Live order feed */}
        <div className="rounded-xl overflow-hidden" style={{ background: "rgba(255,255,255,0.04)" }}>
          <div className="px-3 py-2 border-b border-white/10 flex items-center gap-2">
            <Activity className="w-3 h-3" style={{ color: "#E8001D" }} />
            <span className="text-white/60 text-[10px] font-medium">Live Order Feed</span>
          </div>
          <AnimatePresence mode="popLayout">
            {visibleOrders.map((o) => (
              <motion.div
                key={o.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.35 }}
                className="flex items-center justify-between px-3 py-1.5 border-b border-white/5"
              >
                <div>
                  <div className="text-white text-[10px] font-medium">{o.item}</div>
                  <div className="text-white/40 text-[9px]">{o.id} · {o.city}</div>
                </div>
                <div className="text-right">
                  <div className="text-[9px] font-bold" style={{ color: o.status === "Delivered" ? "#4CAF50" : "#FF9800" }}>{o.status}</div>
                  <div className="text-white/30 text-[9px]">{o.time}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   TIRA BEAUTY ANIMATED DASHBOARD
   ═══════════════════════════════════════════════════════════════════════════ */
function TiraDashboard() {
  const [aovTick, setAovTick] = useState(0);
  const [repeatRate, setRepeatRate] = useState(38);
  const [recIdx, setRecIdx] = useState(0);

  const products = useMemo(() => [
    { name: "Charlotte Tilbury Pillow Talk", brand: "Charlotte Tilbury", score: 97, price: "₹3,200" },
    { name: "Fenty Beauty Pro Filt'r", brand: "Fenty Beauty", score: 94, price: "₹4,100" },
    { name: "Rare Beauty Soft Pinch Blush", brand: "Rare Beauty", score: 91, price: "₹2,800" },
    { name: "Huda Beauty Lip Contour", brand: "Huda Beauty", score: 89, price: "₹2,400" },
    { name: "MAC Retro Matte Lipstick", brand: "MAC Cosmetics", score: 86, price: "₹1,950" },
  ], []);

  const channels = useMemo(() => [
    { label: "App", pct: 52, color: "#FF4B2B" },
    { label: "Web", pct: 28, color: "#FF7043" },
    { label: "In-Store", pct: 20, color: "#FFAB91" },
  ], []);

  useEffect(() => {
    const t1 = setInterval(() => setAovTick(t => t + 1), 3000);
    const t2 = setInterval(() => setRepeatRate(r => Math.min(42, r + (Math.random() > 0.5 ? 0.1 : 0))), 4000);
    const t3 = setInterval(() => setRecIdx(i => (i + 1) % products.length), 2800);
    return () => { clearInterval(t1); clearInterval(t2); clearInterval(t3); };
  }, [products.length]);

  const aovValues = [1840, 1920, 2050, 1980, 2150, 2280, 2400];
  const currentAov = aovValues[aovTick % aovValues.length];

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden" style={{ background: "#1A0A08", minHeight: 340 }}>
      <ScanLine color="#FF4B2B" opacity={0.07} speed={6} />
      <GlowHalo color="#FF4B2B" opacity={0.07} x="20%" y="80%" />
      <FloatingParticles color="#FF7043" count={6} />

      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-orange-400 animate-pulse" />
          <span className="text-white/70 text-xs font-mono">tira.com / analytics</span>
        </div>
        <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(255,75,43,0.2)", color: "#FF7043" }}>AI ACTIVE</span>
      </div>

      <div className="p-4 space-y-3">
        {/* KPI row */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Avg Order Value", value: `₹${currentAov.toLocaleString("en-IN")}`, color: "#FF4B2B" },
            { label: "Repeat Rate", value: `${repeatRate.toFixed(1)}%`, color: "#FF7043" },
            { label: "Stores", value: "50+", color: "#FFAB91" },
          ].map(({ label, value, color }) => (
            <div key={label} className="rounded-xl p-2.5" style={{ background: "rgba(255,255,255,0.05)" }}>
              <div className="text-white font-bold text-sm tabular-nums">{value}</div>
              <div className="text-white/40 text-[10px]">{label}</div>
              <motion.div className="h-0.5 mt-1.5 rounded-full" style={{ background: color }}
                animate={{ width: ["0%", "100%"] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} />
            </div>
          ))}
        </div>

        {/* Channel split */}
        <div className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.04)" }}>
          <div className="text-white/60 text-[10px] font-medium mb-2">Channel Revenue Split</div>
          <div className="space-y-1.5">
            {channels.map(({ label, pct, color }) => (
              <div key={label} className="flex items-center gap-2">
                <span className="text-white/50 text-[10px] w-12">{label}</span>
                <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div className="h-full rounded-full" style={{ background: color }}
                    initial={{ width: 0 }} animate={{ width: `${pct}%` }}
                    transition={{ duration: 1.2, ease: EASE }} />
                </div>
                <span className="text-white/60 text-[10px] w-8 text-right">{pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Recommendation cycling */}
        <div className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.04)" }}>
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-3 h-3" style={{ color: "#FF4B2B" }} />
            <span className="text-white/60 text-[10px] font-medium">AI Top Pick</span>
            <span className="ml-auto text-[9px] px-1.5 py-0.5 rounded-full" style={{ background: "rgba(255,75,43,0.2)", color: "#FF7043" }}>
              {products[recIdx].score}% match
            </span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={recIdx}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}>
              <div className="text-white text-xs font-semibold">{products[recIdx].name}</div>
              <div className="flex items-center justify-between mt-1">
                <span className="text-white/40 text-[10px]">{products[recIdx].brand}</span>
                <span className="font-bold text-[11px]" style={{ color: "#FF4B2B" }}>{products[recIdx].price}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   AJIO ANIMATED DASHBOARD
   ═══════════════════════════════════════════════════════════════════════════ */
function AjioDashboard() {
  const [gmv, setGmv] = useState(3279);
  const [sellers, setSellers] = useState(12400);
  const [catalogTick, setCatalogTick] = useState(0);

  const categories = useMemo(() => [
    { name: "Women's Fashion", share: 38, color: "#1B2A4A" },
    { name: "Men's Fashion", share: 31, color: "#2D4A7A" },
    { name: "Footwear", share: 18, color: "#4A6FA5" },
    { name: "Accessories", share: 13, color: "#7B9CC4" },
  ], []);

  const catalogItems = useMemo(() => [
    { sku: "AJ-W-8821", name: "Floral Midi Dress", brand: "AND", status: "Published", ai: true },
    { sku: "AJ-M-4432", name: "Slim Fit Chinos", brand: "Jack & Jones", status: "Enriching", ai: true },
    { sku: "AJ-F-2291", name: "White Sneakers", brand: "Puma", status: "Published", ai: false },
    { sku: "AJ-A-5512", name: "Leather Tote Bag", brand: "Hidesign", status: "Review", ai: true },
  ], []);

  useEffect(() => {
    const t1 = setInterval(() => setGmv(g => g + Math.floor(Math.random() * 5)), 3500);
    const t2 = setInterval(() => setSellers(s => s + Math.floor(Math.random() * 3)), 4000);
    const t3 = setInterval(() => setCatalogTick(t => t + 1), 2200);
    return () => { clearInterval(t1); clearInterval(t2); clearInterval(t3); };
  }, []);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden" style={{ background: "#060D1A", minHeight: 340 }}>
      <DataStream color="#1B2A4A" />
      <GlowHalo color="#2D4A7A" opacity={0.08} x="70%" y="30%" />
      <CornerBrackets color="#4A6FA5" />

      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-pulse" />
          <span className="text-white/70 text-xs font-mono">ajio.com / marketplace</span>
        </div>
        <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(27,42,74,0.4)", color: "#7B9CC4" }}>LIVE</span>
      </div>

      <div className="p-4 space-y-3">
        {/* KPI row */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Annual GMV", value: `$${gmv.toLocaleString()}M`, color: "#4A6FA5" },
            { label: "Active Sellers", value: sellers.toLocaleString("en-IN"), color: "#7B9CC4" },
            { label: "Market Share", value: "9%", color: "#A8C4E0" },
          ].map(({ label, value, color }) => (
            <div key={label} className="rounded-xl p-2.5" style={{ background: "rgba(255,255,255,0.05)" }}>
              <div className="text-white font-bold text-sm tabular-nums">{value}</div>
              <div className="text-white/40 text-[10px]">{label}</div>
            </div>
          ))}
        </div>

        {/* Category donut-style bars */}
        <div className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.04)" }}>
          <div className="text-white/60 text-[10px] font-medium mb-2">Category GMV Split</div>
          <div className="space-y-1.5">
            {categories.map(({ name, share, color }) => (
              <div key={name} className="flex items-center gap-2">
                <span className="text-white/50 text-[9px] w-24 truncate">{name}</span>
                <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div className="h-full rounded-full" style={{ background: color }}
                    initial={{ width: 0 }} animate={{ width: `${share}%` }}
                    transition={{ duration: 1.4, ease: EASE }} />
                </div>
                <span className="text-white/60 text-[10px] w-7 text-right">{share}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Catalog feed */}
        <div className="rounded-xl overflow-hidden" style={{ background: "rgba(255,255,255,0.04)" }}>
          <div className="px-3 py-2 border-b border-white/10 flex items-center gap-2">
            <Package className="w-3 h-3" style={{ color: "#4A6FA5" }} />
            <span className="text-white/60 text-[10px] font-medium">Live Catalog Updates</span>
          </div>
          {catalogItems.map((item, idx) => (
            <motion.div
              key={item.sku}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center justify-between px-3 py-1.5 border-b border-white/5"
            >
              <div>
                <div className="text-white text-[10px] font-medium">{item.name}</div>
                <div className="text-white/40 text-[9px]">{item.brand} · {item.sku}</div>
              </div>
              <div className="flex items-center gap-1.5">
                {item.ai && (
                  <span className="text-[8px] px-1 py-0.5 rounded" style={{ background: "rgba(74,111,165,0.3)", color: "#A8C4E0" }}>AI</span>
                )}
                <span className="text-[9px] font-bold" style={{
                  color: item.status === "Published" ? "#4CAF50" : item.status === "Enriching" ? "#FF9800" : "#7B9CC4"
                }}>{item.status}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   NETMEDS ANIMATED DASHBOARD
   ═══════════════════════════════════════════════════════════════════════════ */
function NetmedsDashboard() {
  const [users, setUsers] = useState(24_000_000);
  const [fillRate, setFillRate] = useState(94.2);
  const [orderTick, setOrderTick] = useState(0);

  const prescriptions = useMemo(() => [
    { id: "#NM-7712", drug: "Metformin 500mg", patient: "R. Sharma", city: "Delhi", eta: "28 min", status: "Dispatched" },
    { id: "#NM-7713", drug: "Amlodipine 5mg", patient: "P. Nair", city: "Kochi", eta: "35 min", status: "Packed" },
    { id: "#NM-7714", drug: "Atorvastatin 10mg", patient: "A. Gupta", city: "Pune", eta: "22 min", status: "Dispatched" },
    { id: "#NM-7715", drug: "Pantoprazole 40mg", patient: "S. Reddy", city: "Hyderabad", eta: "41 min", status: "Processing" },
    { id: "#NM-7716", drug: "Vitamin D3 60K", patient: "M. Joshi", city: "Mumbai", eta: "18 min", status: "Dispatched" },
  ], []);

  const [visibleOrders, setVisibleOrders] = useState(prescriptions.slice(0, 3));

  useEffect(() => {
    const t1 = setInterval(() => setUsers(u => u + Math.floor(Math.random() * 12 + 4)), 3000);
    const t2 = setInterval(() => setFillRate(f => Math.min(96, f + (Math.random() > 0.6 ? 0.05 : 0))), 5000);
    const t3 = setInterval(() => setOrderTick(t => t + 1), 2600);
    return () => { clearInterval(t1); clearInterval(t2); clearInterval(t3); };
  }, []);

  useEffect(() => {
    setVisibleOrders(prev => {
      const lastIdx = prescriptions.indexOf(prev[prev.length - 1]);
      const nextIdx = (lastIdx + 1) % prescriptions.length;
      return [...prev.slice(1), prescriptions[nextIdx]];
    });
  }, [orderTick, prescriptions]);

  const fulfillmentCenters = [
    { city: "Mumbai", load: 87 }, { city: "Delhi", load: 92 }, { city: "Bengaluru", load: 78 },
    { city: "Hyderabad", load: 83 }, { city: "Chennai", load: 71 },
  ];

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden" style={{ background: "#051A08", minHeight: 340 }}>
      <RippleCircle color="#2E7D32" maxSize={200} speed={3} x="85%" y="15%" />
      <ScanLine color="#43A047" opacity={0.07} speed={7} />
      <GlowHalo color="#2E7D32" opacity={0.07} x="15%" y="75%" />

      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
          <span className="text-white/70 text-xs font-mono">netmeds.com / dispatch</span>
        </div>
        <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(46,125,50,0.25)", color: "#66BB6A" }}>LIVE</span>
      </div>

      <div className="p-4 space-y-3">
        {/* KPI row */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Registered Users", value: `${(users / 1_000_000).toFixed(1)}M`, color: "#43A047" },
            { label: "Fill Rate", value: `${fillRate.toFixed(1)}%`, color: "#66BB6A" },
            { label: "Partner Stores", value: "1,000+", color: "#A5D6A7" },
          ].map(({ label, value, color }) => (
            <div key={label} className="rounded-xl p-2.5" style={{ background: "rgba(255,255,255,0.05)" }}>
              <div className="text-white font-bold text-sm tabular-nums">{value}</div>
              <div className="text-white/40 text-[10px]">{label}</div>
            </div>
          ))}
        </div>

        {/* Fulfillment center loads */}
        <div className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.04)" }}>
          <div className="text-white/60 text-[10px] font-medium mb-2">Fulfillment Centre Capacity</div>
          <div className="space-y-1.5">
            {fulfillmentCenters.map(({ city, load }) => (
              <div key={city} className="flex items-center gap-2">
                <span className="text-white/50 text-[10px] w-16">{city}</span>
                <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div className="h-full rounded-full"
                    style={{ background: load > 88 ? "#FF5722" : load > 78 ? "#FF9800" : "#43A047" }}
                    initial={{ width: 0 }} animate={{ width: `${load}%` }}
                    transition={{ duration: 1.2, ease: EASE }} />
                </div>
                <span className="text-white/60 text-[10px] w-8 text-right">{load}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Live prescription feed */}
        <div className="rounded-xl overflow-hidden" style={{ background: "rgba(255,255,255,0.04)" }}>
          <div className="px-3 py-2 border-b border-white/10 flex items-center gap-2">
            <Activity className="w-3 h-3" style={{ color: "#43A047" }} />
            <span className="text-white/60 text-[10px] font-medium">Live Prescription Orders</span>
          </div>
          <AnimatePresence mode="popLayout">
            {visibleOrders.map((o) => (
              <motion.div
                key={o.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.35 }}
                className="flex items-center justify-between px-3 py-1.5 border-b border-white/5"
              >
                <div>
                  <div className="text-white text-[10px] font-medium">{o.drug}</div>
                  <div className="text-white/40 text-[9px]">{o.id} · {o.city}</div>
                </div>
                <div className="text-right">
                  <div className="text-[9px] font-bold" style={{
                    color: o.status === "Dispatched" ? "#66BB6A" : o.status === "Packed" ? "#FF9800" : "#7B9CC4"
                  }}>{o.status}</div>
                  <div className="text-white/30 text-[9px]">ETA {o.eta}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   CASE STUDY DATA
   ═══════════════════════════════════════════════════════════════════════════ */
const CASE_STUDIES = [
  {
    id: "jiomart",
    brand: "JioMart",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jiomart-logo_cc56ebf3_11c82c3d.webp",
    logoWhite: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jiomart-white_d764985b_1c745663.webp",
    logoHeight: 32,
    industry: "Grocery & Quick Commerce",
    accent: BRAND_ACCENT.JioMart,
    tagline: "From zero to India's #2 quick-commerce player in 18 months",
    challenge: "JioMart needed to unify its O2O grocery model across 1,000+ cities, manage a rapidly expanding seller base, and compete with established quick-commerce players — all while keeping costs in check.",
    solution: "JCP's unified commerce OS connected JioMart's dark stores, kirana network, and digital storefront into a single operational layer. AI-powered demand forecasting reduced wastage, while intelligent order routing cut average delivery time below 30 minutes.",
    metrics: [
      { label: "Daily Orders", value: "1.6M", numVal: 1600000, suffix: "", source: "Economic Times, Dec 2025" },
      { label: "YoY Order Growth", value: "360%", numVal: 360, suffix: "%", source: "Economic Times, Dec 2025" },
      { label: "Cities Covered", value: "1,000+", numVal: 1000, suffix: "+", source: "Inc42, 2025" },
      { label: "Pincodes Served", value: "5,000+", numVal: 5000, suffix: "+", source: "Facebook / Reliance, 2025" },
      { label: "Partner Stores", value: "3,000+", numVal: 3000, suffix: "+", source: "Reliance Retail, 2025" },
      { label: "Seller Base Growth", value: "3×", numVal: 3, suffix: "×", source: "Reliance Q3 FY25" },
    ],
    outcomes: [
      "Scaled to 1.6 million daily orders — a 360% year-on-year jump",
      "Expanded quick-commerce coverage to 1,000+ cities and 5,000+ pincodes",
      "Tripled seller base in a single financial year",
      "Achieved 99.9% platform uptime during peak sale events",
    ],
    tags: ["Quick Commerce", "O2O", "Demand Forecasting", "Scale"],
    Dashboard: JioMartDashboard,
  },
  {
    id: "tira",
    brand: "Tira Beauty",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/tira-logo_9105094d_c78e3f12.webp",
    logoWhite: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/tira-white_e4bc4377_06dadbe3.webp",
    logoHeight: 26,
    industry: "Omnichannel Beauty Retail",
    accent: BRAND_ACCENT.Tira,
    tagline: "AI-powered personalisation driving 40% repeat purchase rates",
    challenge: "Entering a crowded beauty market dominated by Nykaa and Sephora, Tira needed to differentiate through hyper-personalised experiences across app, web, and 50+ physical stores — while building brand loyalty from scratch.",
    solution: "JCP's AI recommendation engine analysed purchase history, skin-type profiles, and browsing signals to serve personalised product suggestions across every channel. The unified inventory layer ensured in-store and online stock was always in sync.",
    metrics: [
      { label: "Repeat Purchase Rate", value: "40%", numVal: 40, suffix: "%", source: "Bloomberg, 2024" },
      { label: "AOV Lift", value: "2.5×", numVal: 2, suffix: "×", source: "Internal / Bloomberg" },
      { label: "Physical Stores", value: "50+", numVal: 50, suffix: "+", source: "Reliance Retail, 2024" },
      { label: "Brands on Platform", value: "2,000+", numVal: 2000, suffix: "+", source: "Tira.com, 2025" },
      { label: "AI Rec. Accuracy", value: "94%", numVal: 94, suffix: "%", source: "Internal" },
      { label: "Omnichannel Sync", value: "100%", numVal: 100, suffix: "%", source: "Internal" },
    ],
    outcomes: [
      "40% repeat purchase rate driven by AI personalisation engine",
      "2.5× average order value lift within 12 months of launch",
      "Launched 50+ physical stores with full omnichannel inventory sync",
      "Onboarded 2,000+ global and domestic beauty brands",
    ],
    tags: ["AI Personalisation", "Omnichannel", "Beauty", "Loyalty"],
    Dashboard: TiraDashboard,
  },
  {
    id: "ajio",
    brand: "Ajio",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ajio-logo_b8d7f993_4bb3acfa.webp",
    logoWhite: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ajio-white_c02f1ed6_a6ea5d3c.webp",
    logoHeight: 28,
    industry: "Fashion E-Commerce Marketplace",
    accent: BRAND_ACCENT.Ajio,
    tagline: "$3.3B GMV marketplace with 10K+ sellers and 9% market share",
    challenge: "Ajio needed to scale its marketplace from a curated fashion destination to a full-scale multi-seller platform, while maintaining catalog quality, reducing listing time, and improving seller SLA compliance.",
    solution: "JCP's marketplace OS automated seller onboarding, AI-enriched product catalogs at scale, and provided intelligent order routing that improved SLA compliance to 99.2%. The modular API layer let Ajio extend the platform with custom seller tools.",
    metrics: [
      { label: "Annual GMV", value: "$3.3B", numVal: 3279, suffix: "M", source: "ECDB, 2025" },
      { label: "Market Share", value: "9%", numVal: 9, suffix: "%", source: "ECDB, 2025" },
      { label: "Seller SLA", value: "99.2%", numVal: 99, suffix: "%", source: "Internal" },
      { label: "Cost Reduction", value: "25%", numVal: 25, suffix: "%", source: "Internal" },
      { label: "Catalog Listing Speed", value: "60%", numVal: 60, suffix: "% faster", source: "Internal" },
      { label: "User Growth", value: "18%", numVal: 18, suffix: "%", source: "ECDB, 2026" },
    ],
    outcomes: [
      "Reached $3.3B annual GMV — 9% of India's digital fashion market",
      "Seller SLA compliance improved to 99.2% with intelligent routing",
      "25% reduction in operational costs through automation",
      "60% faster product listing with AI catalog enrichment",
    ],
    tags: ["Marketplace", "Fashion", "Catalog AI", "Seller Management"],
    Dashboard: AjioDashboard,
  },
  {
    id: "netmeds",
    brand: "Netmeds",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/netmeds-logo_71a1db42_1b8be4de.webp",
    logoWhite: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/netmeds-white_b9181a92_d143daa2.webp",
    logoHeight: 36,
    industry: "Online Pharmacy & Healthcare",
    accent: BRAND_ACCENT.Netmeds,
    tagline: "24M+ registered users, 850+ cities, 95% prescription fill rate",
    challenge: "Netmeds needed to manage real-time inventory sync across 1,000+ partner pharmacies, ensure prescription compliance, and deliver medicines within 30 minutes in hyperlocal zones — at national scale.",
    solution: "JCP's hyperlocal commerce engine connected Netmeds' 26 fulfillment centres and 1,000+ partner stores into a live inventory mesh. AI-powered demand forecasting ensured critical medicines were always in stock, while the OMS routed each order to the nearest compliant pharmacy.",
    metrics: [
      { label: "Registered Users", value: "24M+", numVal: 24, suffix: "M+", source: "Tracxn / Growjo, 2023" },
      { label: "Cities Served", value: "850+", numVal: 850, suffix: "+", source: "Netmeds.com, 2023" },
      { label: "Prescription Fill Rate", value: "95%", numVal: 95, suffix: "%", source: "Internal" },
      { label: "Partner Stores", value: "1,000+", numVal: 1000, suffix: "+", source: "Reliance Retail" },
      { label: "Fulfillment Centres", value: "26", numVal: 26, suffix: "", source: "Express Computer, 2022" },
      { label: "Est. Annual Revenue", value: "$345M", numVal: 345, suffix: "M", source: "Growjo, 2023" },
    ],
    outcomes: [
      "24M+ registered users across 850+ cities in India",
      "95% prescription fill rate with real-time inventory sync",
      "30-minute delivery enabled in hyperlocal zones",
      "1,000+ partner pharmacies connected on a single inventory mesh",
    ],
    tags: ["Hyperlocal", "Healthcare", "Inventory Sync", "Quick Delivery"],
    Dashboard: NetmedsDashboard,
  },
];

/* ═══════════════════════════════════════════════════════════════════════════
   SINGLE CARD INNER CONTENT (no scroll logic here)
   ═══════════════════════════════════════════════════════════════════════════ */
function CaseStudyCardInner({ study, index }: { study: typeof CASE_STUDIES[0]; index: number }) {
  const isEven = index % 2 === 0;
  const { accent, Dashboard } = study;

  return (
    <div
      id={study.id}
      className="rounded-3xl border overflow-hidden"
      style={{
        background: "#fff",
        borderColor: "rgba(54,53,241,0.1)",
        boxShadow: "0 24px 64px rgba(54,53,241,0.12), 0 8px 24px rgba(0,0,0,0.1)",
        padding: "2.5rem",
        borderTop: `4px solid ${accent.primary}`,
      }}
    >
      {/* Section label */}
      <div className="flex items-center gap-3 mb-8">
        <div className="h-px flex-1" style={{ background: `linear-gradient(to right, ${accent.primary}40, transparent)` }} />
        <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border"
          style={{ color: accent.primary, borderColor: accent.border, background: accent.bg }}>
          Case Study {String(index + 1).padStart(2, "0")}
        </span>
        <div className="h-px flex-1" style={{ background: `linear-gradient(to left, ${accent.primary}40, transparent)` }} />
      </div>

      <div className={`grid lg:grid-cols-2 gap-12 items-start ${isEven ? "" : "lg:[direction:rtl]"}`}>
        {/* Left: content */}
        <div className={isEven ? "" : "lg:[direction:ltr]"}>
          {/* Logo */}
          <div className="mb-5 flex items-center gap-4">
            <div className="rounded-2xl p-3 border" style={{ background: accent.bg, borderColor: accent.border }}>
              <img src={study.logo} alt={study.brand}
                style={{ height: study.logoHeight, maxWidth: 140, objectFit: "contain", display: "block" }} loading="lazy" decoding="async" />
            </div>
            <div>
              <div className="text-xs text-gray-400 font-medium">{study.industry}</div>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {study.tags.map(t => (
                  <span key={t} className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                    style={{ background: accent.bg, color: accent.primary, border: `1px solid ${accent.border}` }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Tagline */}
          <h2 className="text-2xl md:text-3xl font-bold leading-snug mb-4" style={{ color: "#141414" }}>
            {study.tagline}
          </h2>

          {/* Challenge / Solution */}
          <div className="space-y-4 mb-6">
            <div className="rounded-xl p-4 border-l-4" style={{ background: "rgba(0,0,0,0.02)", borderColor: accent.primary }}>
              <div className="text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: accent.primary }}>The Challenge</div>
              <p className="text-sm text-gray-600 leading-relaxed">{study.challenge}</p>
            </div>
            <div className="rounded-xl p-4 border-l-4" style={{ background: "rgba(54,53,241,0.03)", borderColor: "#3635F1" }}>
              <div className="text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: "#3635F1" }}>JCP Solution</div>
              <p className="text-sm text-gray-600 leading-relaxed">{study.solution}</p>
            </div>
          </div>

          {/* Outcomes */}
          <div className="space-y-2 mb-6">
            {study.outcomes.map((o, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1, ease: EASE }}
                className="flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: accent.primary }} />
                <span className="text-sm text-gray-700">{o}</span>
              </motion.div>
            ))}
          </div>

          {/* Metrics grid */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {study.metrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={spiralCard(i).hidden}
                animate={spiralCard(i).show}
                className="rounded-xl p-3 text-center border"
                style={{ background: accent.bg, borderColor: accent.border }}
                whileHover={{ scale: 1.05, y: -4 }}
              >
                <div className="text-xl font-extrabold tabular-nums" style={{ color: accent.primary }}>{m.value}</div>
                <div className="text-[10px] text-gray-500 mt-0.5 leading-tight">{m.label}</div>
                <div className="text-[9px] text-gray-400 mt-1 italic">{m.source}</div>
              </motion.div>
            ))}
          </div>
          {/* Deep-dive link */}
          <Link href={`/case-studies/${study.id}`}>
            <Button variant="outline" className="gap-2 font-semibold border-2 hover:text-white transition-colors"
              style={{ borderColor: accent.primary, color: accent.primary }}
              onMouseEnter={e => (e.currentTarget.style.background = accent.primary)}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
              Read Full Story <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Right: animated dashboard */}
        <div className={isEven ? "" : "lg:[direction:ltr]"}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: isEven ? -15 : 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            className="relative"
            style={{ perspective: 1000 }}
          >
            {/* Glow behind dashboard */}
            <div className="absolute -inset-4 rounded-3xl blur-2xl opacity-20"
              style={{ background: `radial-gradient(ellipse, ${accent.primary} 0%, transparent 70%)` }} />
            {/* Browser chrome */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20"
              style={{ background: "#0A0F1E" }}>
              <Dashboard />
            </div>
            {/* Floating metric badge */}
            <motion.div
              className="absolute -bottom-4 -right-4 rounded-2xl px-4 py-2.5 shadow-xl border"
              style={{ background: "white", borderColor: accent.border }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="text-lg font-extrabold" style={{ color: accent.primary }}>
                {study.metrics[0].value}
              </div>
              <div className="text-[10px] text-gray-500">{study.metrics[0].label}</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   DECK-OF-CARDS SCROLL STACK
   ═══════════════════════════════════════════════════════════════════════════
   HOW IT WORKS:
   - The outer wrapper is a tall scrollable container (N * 100vh).
   - A sticky inner container stays in view as the wrapper scrolls.
   - Cards are absolutely stacked inside the sticky container.
   - A scroll listener maps wrapper scroll progress → card translateY.
   - Card i slides from 100% to 0% during its scroll segment,
     then stays at 0% (covered by the next card).
   ═══════════════════════════════════════════════════════════════════════════ */
function CaseStudiesDeck() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const total = CASE_STUDIES.length;

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const onScroll = () => {
      const rect = wrapper.getBoundingClientRect();
      const wrapperScrolled = -rect.top; // how many px we've scrolled into the wrapper
      const totalScrollable = rect.height - window.innerHeight;
      const progress = Math.max(0, Math.min(1, wrapperScrolled / totalScrollable));

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        if (i === 0) {
          // First card is always visible (starts at 0%)
          card.style.transform = "translateY(0%)";
          card.style.zIndex = "10";
          return;
        }
        // Cards 1..N-1: each slides in during its segment
        // Segment for card i: [(i-1)/(total-1), i/(total-1)]
        const segStart = (i - 1) / (total - 1);
        const segEnd = i / (total - 1);
        let ty: number;
        if (progress < segStart) {
          // Card hasn't arrived yet — below viewport
          ty = 100;
        } else if (progress < segEnd) {
          // Card is sliding in
          const t = (progress - segStart) / (segEnd - segStart);
          ty = 100 - t * 100;
        } else {
          // Card is fully in place
          ty = 0;
        }
        card.style.transform = `translateY(${ty}%)`;
        card.style.zIndex = String(10 + i);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    // Call immediately to set initial positions
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={wrapperRef}
      style={{
        /* Tall enough to give each card its own scroll segment.
           We use (total + 1) * 100vh so the last card has room to settle. */
        height: `calc(${total + 1} * 100vh)`,
        position: "relative",
      }}
    >
      {/* Sticky container: stays pinned while wrapper scrolls.
          Height matches a single card so it clips overflow correctly. */}
      <div
        style={{
          position: "sticky",
          top: 80,
          /* Use a fixed height that matches the card content */
          height: "calc(100vh - 80px)",
          /* clip cards that haven't arrived yet */
          overflow: "hidden",
          background: "#f5f5ff",
        }}
      >
        {CASE_STUDIES.map((study, i) => (
          <div
            key={study.id}
            ref={el => { cardRefs.current[i] = el; }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              willChange: "transform",
              /* Card 0 starts visible; others start below */
              transform: i === 0 ? "translateY(0%)" : "translateY(100%)",
              zIndex: 10 + i,
              overflowY: "auto",
              background: "#fff",
              borderRadius: "1.5rem",
              margin: "1rem",
              boxShadow: "0 8px 40px rgba(54,53,241,0.12)",
            }}
          >
            <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "2rem 1.5rem" }}>
              <CaseStudyCardInner study={study} index={i} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   HERO SECTION
   ═══════════════════════════════════════════════════════════════════════════ */
function CaseStudiesHero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div ref={heroRef} className="relative overflow-hidden" style={{ background: "#F5F5FF", minHeight: 480 }}>
      {/* Soft gradient background */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #F0F0FF 0%, #F8F8FF 50%, #EEF2FF 100%)" }} />

      {/* Overlay animations — light tones */}
      <div className="absolute inset-0 pointer-events-none">
        <FloatingParticles color="#3635F1" count={12} />
        <GlowHalo color="#3635F1" opacity={0.04} x="70%" y="50%" />
      </div>

      <motion.div className="relative container py-24 md:py-32" style={{ opacity }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6 border"
            style={{ background: "rgba(54,53,241,0.08)", borderColor: "rgba(54,53,241,0.2)", color: "#3635F1" }}>
            <Star className="w-3 h-3" /> Customer Success Stories
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight" style={{ color: "#0F172A" }}>
            Real brands.{" "}
            <span style={{ background: "linear-gradient(135deg, #3635F1, #8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Real results.
            </span>
          </h1>
          <p className="text-lg max-w-2xl leading-relaxed mb-8" style={{ color: "#475569" }}>
            India's most ambitious retail brands — JioMart, Tira Beauty, Ajio, Netmeds, Reliance Digital, and 100+ others — chose JCP to power their commerce transformation. Here's how they did it, with the numbers to prove it.
          </p>

          {/* Brand logo strip */}
          <div className="flex flex-wrap items-center gap-6">
            {CASE_STUDIES.map((cs) => (
              <motion.a
                key={cs.id}
                href={`#${cs.id}`}
                whileHover={{ scale: 1.08, y: -3 }}
                className="flex items-center justify-center px-4 py-2.5 rounded-xl border cursor-pointer"
                style={{ background: "rgba(255,255,255,0.85)", borderColor: "rgba(54,53,241,0.15)", boxShadow: "0 2px 8px rgba(54,53,241,0.08)" }}
              >
                <img src={cs.logo} alt={cs.brand}
                  style={{ height: cs.logoHeight * 0.75, maxWidth: 100, objectFit: "contain" }} loading="lazy" decoding="async" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Floating stat cards */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-4">
          {[
            { label: "Daily Orders", value: "1.6M", brand: "JioMart", color: "#E8001D" },
            { label: "Registered Users", value: "24M+", brand: "Netmeds", color: "#2E7D32" },
            { label: "Annual GMV", value: "$3.3B", brand: "Ajio", color: "#1B2A4A" },
          ].map((stat, i) => (
            <motion.div
              key={stat.brand}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.15, ease: EASE }}
              className="rounded-2xl px-5 py-3 border backdrop-blur-sm"
              style={{ background: "rgba(255,255,255,0.9)", borderColor: "rgba(54,53,241,0.15)", boxShadow: "0 4px 16px rgba(54,53,241,0.08)" }}
            >
              <div className="text-2xl font-extrabold tabular-nums" style={{ color: "#0F172A" }}>{stat.value}</div>
              <div className="text-[11px]" style={{ color: "#64748B" }}>{stat.label}</div>
              <div className="text-[10px] font-semibold mt-0.5" style={{ color: stat.color }}>{stat.brand}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   SUMMARY METRICS BAND
   ═══════════════════════════════════════════════════════════════════════════ */
function MetricsBand() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useFMInView(ref, { once: true, amount: 0.3 });
  const stats = [
    { value: 100, suffix: "+ brands", label: "Enterprise customers on JCP" },
    { value: 1600000, suffix: " daily orders", label: "Peak daily order volume (JioMart)" },
    { value: 24, suffix: "M+ users", label: "Registered users (Netmeds)" },
    { value: 3279, suffix: "M GMV", label: "Annual marketplace GMV (Ajio)" },
  ];
  return (
    <div ref={ref} className="py-12 border-y" style={{ background: "rgba(54,53,241,0.03)", borderColor: "rgba(54,53,241,0.1)" }}>
      <div className="container grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1, ease: EASE }}
            className="text-center"
          >
            <div className="text-3xl md:text-4xl font-extrabold tabular-nums mb-1" style={{ color: "#3635F1" }}>
              {s.value.toLocaleString("en-IN")}{s.suffix}
            </div>
            <div className="text-xs text-gray-500">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════════════════════════════ */
export default function CaseStudies() {
  useSEO({
    title: "Customer Case Studies — JCP Commerce Platform",
    description: "See how JioMart, Tira Beauty, Ajio, and Netmeds scaled commerce operations with JCP — real metrics, real results, and detailed transformation stories.",
    keywords: "JCP case studies, JioMart commerce, Tira Beauty omnichannel, Ajio marketplace, Netmeds hyperlocal, retail transformation, commerce platform results, India ecommerce success",
  });

  return (
    <SiteLayout>
      {/* Hero */}
      <CaseStudiesHero />

      {/* Metrics band */}
      <MetricsBand />

      {/* Deck-of-cards scroll stack */}
      <section className="bg-white" style={{ paddingTop: "5rem", paddingBottom: "10rem" }}>
        <CaseStudiesDeck />
      </section>

      {/* CTA section */}
      <ScrollReveal className="py-20" style={{ background: "linear-gradient(135deg, #0A0F1E 0%, #1a1040 100%)" }}>
        <div className="container text-center relative">
          <div className="absolute inset-0 pointer-events-none">
            <OrbitRing color="#3635F1" speed={18} opacity={0.1} />
            <GlowHalo color="#8B5CF6" opacity={0.08} />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6 border"
              style={{ background: "rgba(54,53,241,0.2)", borderColor: "rgba(54,53,241,0.4)", color: "#8B9CF6" }}>
              <Rocket className="w-3 h-3" /> Ready to scale?
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
              Write your own{" "}
              <span style={{ background: "linear-gradient(135deg, #3635F1, #8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                success story
              </span>
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto mb-10">
              Join 100+ enterprise brands that trust JCP to unify, automate, and scale their commerce operations.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact-us">
                <Button className="h-12 px-8 text-base font-semibold gap-2"
                  style={{ background: "linear-gradient(135deg, #3635F1, #6464FF)", color: "white" }}>
                  Request a Demo <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/pricing">
                <Button variant="outline" className="h-12 px-8 text-base font-semibold gap-2 border-white/20 text-white hover:bg-white/10">
                  View Pricing <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </ScrollReveal>
    </SiteLayout>
  );
}
