import React, { useRef, useState, useCallback, useEffect, useMemo } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SiteLayout from "@/components/SiteLayout";
import { ChapterNav } from "@/components/ChapterNav";
import {
  OrbitRing, PulseDot, ScanLine, FloatingParticles, GlowHalo,
  DataStream, CornerBrackets, NetworkNodes, StatusBeacon, HexGrid,
} from "@/components/AnimatedOverlay";
import { trpc } from "@/lib/trpc";
import {
  motion, useScroll, useTransform, useInView as useFMInView,
  AnimatePresence, useMotionValue, useSpring, useMotionValueEvent,
} from "framer-motion";
import {
  ArrowRight, Play, CheckCircle2, ChevronRight, Star,
  ShoppingCart, Store, Package, BarChart3, Truck, Brain,
  Globe, Layers, Zap, TrendingUp, Sparkles, ChevronDown,
  Quote, Code2, Puzzle, ChevronLeft, RefreshCw,
  Shield, Server, Headphones, Lock, Target, Rocket,
  MapPin, ShoppingBag, Clock, Award, Activity,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════════════
   ANIMATION CONSTANTS & HELPERS
   ═══════════════════════════════════════════════════════════════════════════ */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SPRING = { type: "spring" as const, stiffness: 260, damping: 22 };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } };
const staggerFast = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.02 } } };
const fadeUp = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE as any } } };
const fadeRight = { hidden: { opacity: 0, x: -50 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE as any } } };
const fadeLeft = { hidden: { opacity: 0, x: 50 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE as any } } };
const scaleIn = { hidden: { opacity: 0, scale: 0.88 }, show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: EASE as any } } };
/* Spiral/fan card: each card flies in from a different angle */
const spiralCard = (i: number) => ({
  hidden: {
    opacity: 0,
    scale: 0.6,
    rotate: (i % 2 === 0 ? -1 : 1) * (15 + i * 8),
    x: (i % 3 === 0 ? -80 : i % 3 === 1 ? 0 : 80),
    y: 60 + i * 10,
  },
  show: {
    opacity: 1, scale: 1, rotate: 0, x: 0, y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: EASE as any },
  },
});
/* Cascade: cards drop in from top with stagger */
const cascadeCard = (i: number) => ({
  hidden: { opacity: 0, y: -60, scale: 0.85, rotateX: 40 },
  show: {
    opacity: 1, y: 0, scale: 1, rotateX: 0,
    transition: { duration: 0.65, delay: i * 0.09, ease: EASE as any },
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

/* Stagger reveal for grids */
function StaggerReveal({ children, className = "", ...rest }: { children: React.ReactNode; className?: string; [k: string]: any }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useFMInView(ref, { once: true, amount: 0.15 });
  return (
    <motion.div ref={ref} className={className} initial="hidden" animate={inView ? "show" : "hidden"} variants={stagger} {...rest}>
      {children}
    </motion.div>
  );
}

/* 3D tilt card */
function TiltCard({ children, className = "", intensity = 8, ...rest }: { children: React.ReactNode; className?: string; intensity?: number; [k: string]: any }) {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 200, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 200, damping: 20 });
  const handleMouse = useCallback((e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(x * intensity); rotateX.set(-y * intensity);
  }, [intensity, rotateX, rotateY]);
  const handleLeave = useCallback(() => { rotateX.set(0); rotateY.set(0); }, [rotateX, rotateY]);
  return (
    <motion.div ref={ref} className={className} style={{ perspective: 900, rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }} onMouseMove={handleMouse} onMouseLeave={handleLeave} {...rest}>
      {children}
    </motion.div>
  );
}

/* Magnetic button — follows cursor with spring physics */
function MagneticButton({ children, className = "", strength = 0.35, ...rest }: { children: React.ReactNode; className?: string; strength?: number; [k: string]: any }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 20 });
  const sy = useSpring(y, { stiffness: 300, damping: 20 });
  const handleMouse = useCallback((e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  }, [strength, x, y]);
  const handleLeave = useCallback(() => { x.set(0); y.set(0); }, [x, y]);
  return (
    <motion.div ref={ref} style={{ x: sx, y: sy }} onMouseMove={handleMouse} onMouseLeave={handleLeave} className={className} {...rest}>
      {children}
    </motion.div>
  );
}

/* Cursor glow orb — follows mouse with spring lag */
function CursorGlow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 80, damping: 18 });
  const sy = useSpring(y, { stiffness: 80, damping: 18 });
  useEffect(() => {
    const move = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);
  return (
    <motion.div
      className="pointer-events-none fixed z-[9999] hidden md:block"
      style={{
        left: sx, top: sy,
        translateX: "-50%", translateY: "-50%",
        width: 320, height: 320,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(54,53,241,0.10) 0%, rgba(139,92,246,0.05) 40%, transparent 70%)",
        filter: "blur(2px)",
      }}
    />
  );
}

/* Scroll progress bar */
function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[9998] origin-left h-[3px]"
      style={{ scaleX, background: "linear-gradient(90deg, #3635F1, #8B5CF6, #6464FF)" }}
    />
  );
}

/* Floating particle field for hero background */
function ParticleField() {
  const particles = useMemo(() => Array.from({ length: 28 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 2 + Math.random() * 4,
    duration: 6 + Math.random() * 10,
    delay: Math.random() * 8,
    opacity: 0.15 + Math.random() * 0.25,
  })), []);
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`, top: `${p.y}%`,
            width: p.size, height: p.size,
            background: p.id % 3 === 0 ? "#3635F1" : p.id % 3 === 1 ? "#8B5CF6" : "#6464FF",
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -30, 0, 20, 0],
            x: [0, 15, -10, 5, 0],
            opacity: [p.opacity, p.opacity * 1.8, p.opacity, p.opacity * 0.5, p.opacity],
            scale: [1, 1.4, 0.8, 1.2, 1],
          }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

/* Feature card with cascade animation — extracted to avoid hooks-in-loop */
function FeatureCard({ feat, i }: { feat: { icon: any; title: string; desc: string }; i: number }) {
  const Icon = feat.icon;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useFMInView(ref, { once: true, amount: 0.2 });
  return (
    <motion.div
      ref={ref}
      initial={cascadeCard(i).hidden}
      animate={inView ? cascadeCard(i).show : cascadeCard(i).hidden}
      className="liquis-card p-7 group"
      style={{ transformStyle: "preserve-3d" }}
      whileHover={{ y: -10, scale: 1.03, boxShadow: "0 24px 60px rgba(54,53,241,0.14)", borderColor: "#3635F1" }}
    >
      <motion.div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
        style={{ background: "rgba(54,53,241,0.08)" }}
        whileHover={{ scale: 1.2, rotate: 12, background: "rgba(54,53,241,0.15)" }}
        transition={{ duration: 0.3 }}
      >
        <Icon className="w-6 h-6" style={{ color: "#3635F1" }} />
      </motion.div>
      <h3 className="text-lg font-bold mb-2" style={{ color: "#141414" }}>{feat.title}</h3>
      <p className="liquis-body-sm">{feat.desc}</p>
      <motion.div
        className="mt-4 flex items-center gap-1 text-sm font-semibold"
        style={{ color: "#3635F1" }}
        initial={{ opacity: 0, x: -8 }}
        whileHover={{ opacity: 1, x: 0 }}
      >
        Learn more <ChevronRight className="w-4 h-4" />
      </motion.div>
    </motion.div>
  );
}

/* Animated count-up */
function useCountUp(target: number, duration = 2000, start = false) {
  // SEO fix: start from the target value so search engines and screen readers
  // always see the real number. The visual animation is handled by the
  // scale/opacity entrance on MetricCard, not by counting from 0.
  const [count, setCount] = useState(target);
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

function MetricCard({ value, suffix, label, index = 0 }: { value: number; suffix: string; label: string; index?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useFMInView(ref, { once: true, amount: 0.4 });
  const count = useCountUp(value, 2200, inView);
  /* Spiral entrance: each card comes from a different angle */
  const angles = [-25, 15, -15, 25];
  const xOffsets = [-60, 0, 0, 60];
  return (
    <motion.div
      ref={ref}
      className="text-center p-8 relative group cursor-default"
      initial={{ opacity: 0, rotate: angles[index % 4], x: xOffsets[index % 4], y: 50, scale: 0.7 }}
      animate={inView ? { opacity: 1, rotate: 0, x: 0, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.75, delay: index * 0.13, ease: EASE }}
      whileHover={{ scale: 1.08, y: -8, transition: { duration: 0.25 } }}
    >
      {/* Hover glow ring */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ background: "radial-gradient(ellipse at center, rgba(54,53,241,0.08) 0%, transparent 70%)" }}
      />
      <motion.div
        className="text-5xl md:text-6xl font-extrabold mb-2 tabular-nums relative"
        style={{ color: "#3635F1" }}
        animate={inView ? { scale: [0.8, 1.12, 1] } : {}}
        transition={{ duration: 0.7, delay: 0.3 + index * 0.13 }}
      >
        {value === 99.9 ? "99.9" : count.toLocaleString()}{suffix}
      </motion.div>
      <div className="text-gray-500 text-base font-medium relative">{label}</div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PLATFORM IN ACTION COMPONENT
   ═══════════════════════════════════════════════════════════════════════════ */

/* ─── Platform Tab Screen Components ─────────────────────────────────────── */

function OrdersTabScreen() {
  const ALL_ORDERS = [
    { id: "#8841", status: "Dispatched", color: "#10B981", route: "Mumbai → Delhi" },
    { id: "#8840", status: "Processing", color: "#3635F1", route: "Bengaluru → Pune" },
    { id: "#8839", status: "Delivered", color: "#059669", route: "Chennai → Hyd" },
    { id: "#8838", status: "Pending", color: "#F59E0B", route: "Kolkata → Patna" },
    { id: "#8837", status: "Dispatched", color: "#10B981", route: "Ahmedabad → Surat" },
  ];
  const [top, setTop] = useState(3);
  useEffect(() => {
    const t = setInterval(() => setTop(v => v >= ALL_ORDERS.length ? 1 : v + 1), 1400);
    return () => clearInterval(t);
  }, []);
  const bars = [60, 80, 55, 90, 75, 95, 70, 85, 65, 100, 78, 88];
  return (
    <div className="w-full h-full flex flex-col gap-2 p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-500">Live Orders</span>
        <motion.span className="text-xs font-bold text-green-600 flex items-center gap-1"
          animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" /> LIVE
        </motion.span>
      </div>
      <div className="flex flex-col gap-1.5 flex-1">
        <AnimatePresence mode="popLayout">
          {ALL_ORDERS.slice(0, top).map((o) => (
            <motion.div key={o.id}
              initial={{ opacity: 0, x: -16, height: 0 }}
              animate={{ opacity: 1, x: 0, height: "auto" }}
              exit={{ opacity: 0, x: 16, height: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 border border-gray-100 shadow-sm">
              <div className="w-2 h-2 rounded-full shrink-0" style={{ background: o.color }} />
              <span className="text-xs font-mono font-bold text-gray-500 w-14 shrink-0">{o.id}</span>
              <span className="text-xs text-gray-500 flex-1 truncate">{o.route}</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full shrink-0"
                style={{ background: o.color + "20", color: o.color }}>{o.status}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <div className="flex items-end gap-0.5 h-10 mt-auto">
        {bars.map((h, i) => (
          <motion.div key={i} className="flex-1 rounded-t-sm bg-indigo-300"
            style={{ transformOrigin: "bottom" }}
            animate={{ scaleY: [0.4, 1, 0.6, 1, 0.8, 1] }}
            transition={{ duration: 5, delay: i * 0.15, repeat: Infinity, ease: "easeInOut" }}
            initial={{ scaleY: h / 100 }} />
        ))}
      </div>
    </div>
  );
}

function CatalogTabScreen() {
  const [enrichPct, setEnrichPct] = useState(42);
  const [activeIdx, setActiveIdx] = useState(0);
  const products = [
    { name: "Silk Kurta", sku: "SKU-001", status: "Live", img: "from-violet-100 to-indigo-100" },
    { name: "Denim Jacket", sku: "SKU-002", status: "Draft", img: "from-blue-100 to-cyan-100" },
    { name: "Sneakers", sku: "SKU-003", status: "Live", img: "from-pink-100 to-rose-100" },
    { name: "Tote Bag", sku: "SKU-004", status: "Review", img: "from-amber-100 to-yellow-100" },
    { name: "Sunglasses", sku: "SKU-005", status: "Live", img: "from-emerald-100 to-teal-100" },
    { name: "Watch", sku: "SKU-006", status: "Draft", img: "from-orange-100 to-red-100" },
  ];
  useEffect(() => {
    const t1 = setInterval(() => setEnrichPct(v => v >= 98 ? 30 : v + 2), 300);
    const t2 = setInterval(() => setActiveIdx(v => (v + 1) % products.length), 1800);
    return () => { clearInterval(t1); clearInterval(t2); };
  }, []);
  return (
    <div className="w-full h-full flex flex-col gap-2 p-4">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xs font-semibold text-gray-500">Product Catalog</span>
        <span className="ml-auto text-xs font-bold text-violet-600">{products.length} SKUs</span>
      </div>
      <div className="grid grid-cols-3 gap-2 flex-1">
        {products.map((p, i) => (
          <motion.div key={p.sku}
            className="rounded-xl overflow-hidden border bg-white shadow-sm"
            animate={{ borderColor: i === activeIdx ? "#7C3AED" : "#F3F4F6", scale: i === activeIdx ? 1.04 : 1 }}
            transition={{ duration: 0.4 }}>
            <div className={`h-14 bg-gradient-to-br ${p.img} flex items-center justify-center`}>
              <ShoppingBag className="w-5 h-5 text-violet-400" />
            </div>
            <div className="p-1.5">
              <div className="text-[10px] font-semibold text-gray-700 truncate">{p.name}</div>
              <div className={`text-[10px] mt-0.5 font-medium ${
                p.status === 'Live' ? 'text-green-600' : p.status === 'Draft' ? 'text-gray-400' : 'text-amber-600'
              }`}>{p.status}</div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="flex items-center gap-2 bg-violet-50 rounded-xl px-3 py-2">
        <Sparkles className="w-3.5 h-3.5 text-violet-500 shrink-0" />
        <div className="flex-1">
          <div className="text-[10px] font-semibold text-violet-700">AI enrichment</div>
          <div className="h-1.5 bg-violet-200 rounded-full mt-1 overflow-hidden">
            <motion.div className="h-full bg-violet-500 rounded-full"
              style={{ width: `${enrichPct}%` }}
              transition={{ duration: 0.3 }} />
          </div>
        </div>
        <div className="text-xs font-bold text-violet-600">{enrichPct}%</div>
      </div>
    </div>
  );
}

function AnalyticsTabScreen() {
  const [revenue, setRevenue] = useState(420);
  const [orders, setOrders] = useState(18420);
  const barHeights = [40, 55, 45, 70, 60, 80, 65, 90, 75, 95, 85, 100];
  useEffect(() => {
    const t = setInterval(() => {
      setRevenue(v => v + Math.floor(Math.random() * 8 + 2));
      setOrders(v => v + Math.floor(Math.random() * 5 + 1));
    }, 1600);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full flex flex-col gap-2 p-4">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xs font-semibold text-gray-500">Analytics</span>
        <div className="ml-auto flex gap-1">
          {["7D", "30D", "90D"].map((t, i) => (
            <div key={t} className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
              i === 1 ? 'bg-cyan-600 text-white' : 'bg-gray-100 text-gray-500'
            }`}>{t}</div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Revenue (L)", val: `₹${revenue}`, color: "#0891B2" },
          { label: "Orders", val: orders.toLocaleString(), color: "#059669" },
          { label: "Returns", val: "2.1%", color: "#EF4444" },
        ].map((k) => (
          <div key={k.label} className="bg-white rounded-xl p-2.5 border border-gray-100 shadow-sm">
            <div className="text-[10px] text-gray-400 mb-0.5">{k.label}</div>
            <motion.div className="text-xs font-extrabold" style={{ color: k.color }}
              key={k.val} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.3 }}>
              {k.val}
            </motion.div>
          </div>
        ))}
      </div>
      <div className="flex-1 bg-white rounded-xl border border-gray-100 shadow-sm p-3 flex flex-col">
        <div className="text-[10px] font-semibold text-gray-400 mb-1">Revenue trend</div>
        <div className="flex-1 flex items-end gap-0.5">
          {barHeights.map((h, i) => (
            <motion.div key={i} className="flex-1 rounded-t-sm"
              style={{ background: "linear-gradient(to top, #0891B2, #67E8F9)", transformOrigin: "bottom" }}
              animate={{ scaleY: [0.5, 1, 0.7, 1, 0.85, 1] }}
              transition={{ duration: 5.5, delay: i * 0.12, repeat: Infinity, ease: "easeInOut" }}
              initial={{ scaleY: h / 100 }} />
          ))}
        </div>
        <div className="flex justify-between mt-1">
          {["J","F","M","A","M","J","J","A","S","O","N","D"].map((m, idx) => (
            <div key={idx} className="flex-1 text-center text-[9px] text-gray-300">{m}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StorefrontTabScreen() {
  const [total, setTotal] = useState(7497);
  const [searchIdx, setSearchIdx] = useState(0);
  const queries = ["ethnic wear under ₹3000", "running shoes size 10", "gifts for her", "office formals"];
  useEffect(() => {
    const t1 = setInterval(() => setTotal(v => v + Math.floor(Math.random() * 200 + 50)), 2000);
    const t2 = setInterval(() => setSearchIdx(v => (v + 1) % queries.length), 2500);
    return () => { clearInterval(t1); clearInterval(t2); };
  }, []);
  const products = [
    { name: "Premium Kurta Set", price: "₹2,499", badge: "Bestseller", bc: "bg-emerald-100 text-emerald-700" },
    { name: "Ethnic Fusion Dress", price: "₹3,199", badge: "New", bc: "bg-blue-100 text-blue-700" },
    { name: "Casual Linen Shirt", price: "₹1,799", badge: "Sale", bc: "bg-red-100 text-red-700" },
  ];
  return (
    <div className="w-full h-full flex flex-col gap-2 p-4">
      <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2 border border-gray-100">
        <Sparkles className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
        <AnimatePresence mode="wait">
          <motion.span key={searchIdx} className="text-xs text-gray-400 flex-1"
            initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.3 }}>AI: &quot;{queries[searchIdx]}&quot;</motion.span>
        </AnimatePresence>
        <span className="text-xs font-semibold text-emerald-600">24 results</span>
      </div>
      <div className="flex gap-2 flex-1">
        <div className="flex-1 flex flex-col gap-1.5">
          {products.map((p, i) => (
            <motion.div key={p.name} className="flex items-center gap-2 bg-white rounded-xl p-2 border border-gray-100 shadow-sm"
              initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1, duration: 0.4 }}>
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center shrink-0">
                <ShoppingBag className="w-4 h-4 text-emerald-500" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-semibold text-gray-700 truncate">{p.name}</div>
                <div className="text-[10px] font-bold text-emerald-600">{p.price}</div>
              </div>
              <div className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full shrink-0 ${p.bc}`}>{p.badge}</div>
            </motion.div>
          ))}
        </div>
        <div className="w-24 bg-white rounded-xl border border-gray-100 shadow-sm p-2.5 flex flex-col gap-1.5">
          <div className="text-[10px] font-bold text-gray-700">Checkout</div>
          <motion.div className="text-sm font-extrabold text-gray-800"
            key={total} initial={{ scale: 1.15, color: "#059669" }} animate={{ scale: 1, color: "#111827" }}
            transition={{ duration: 0.4 }}>₹{total.toLocaleString()}</motion.div>
          <div className="h-px bg-gray-100" />
          <div className="flex gap-1">
            {["UPI", "Card"].map(m => (
              <div key={m} className="flex-1 text-center text-[10px] bg-gray-50 rounded-lg py-1 font-medium text-gray-600">{m}</div>
            ))}
          </div>
          <motion.div className="mt-auto bg-emerald-500 text-white text-[10px] font-bold text-center py-1.5 rounded-xl"
            animate={{ scale: [1, 1.04, 1] }} transition={{ duration: 2, repeat: Infinity }}>Pay Now</motion.div>
        </div>
      </div>
    </div>
  );
}

const DEMO_TABS = [
  {
    id: "orders",
    label: "Order Management",
    icon: Package,
    color: "#3635F1",
    headline: "Orchestrate every order, every channel",
    desc: "Route, track, and fulfil millions of orders across warehouses, dark stores, and 3PL partners — all in real time.",
    stats: [{ label: "On-time delivery", value: "99.2%" }, { label: "Avg. fulfilment time", value: "4.2h" }],
    screen: <OrdersTabScreen />,
  },
  {
    id: "catalog",
    label: "Catalog Management",
    icon: Layers,
    color: "#7C3AED",
    headline: "Millions of products, zero spreadsheet chaos",
    desc: "AI-enriched product data, bulk editing, and real-time syndication to every channel — from a single source of truth.",
    stats: [{ label: "SKUs managed", value: "10M+" }, { label: "Time-to-shelf", value: "10× faster" }],
    screen: <CatalogTabScreen />,
  },
  {
    id: "analytics",
    label: "Analytics & Insights",
    icon: BarChart3,
    color: "#0891B2",
    headline: "Turn commerce data into competitive advantage",
    desc: "Real-time dashboards, predictive demand signals, and AI-powered recommendations — all in one unified view.",
    stats: [{ label: "Data freshness", value: "< 30s" }, { label: "Conversion lift", value: "+34%" }],
    screen: <AnalyticsTabScreen />,
  },
  {
    id: "storefront",
    label: "Storefront & Checkout",
    icon: ShoppingCart,
    color: "#059669",
    headline: "Storefronts that convert at every touchpoint",
    desc: "Headless PWAs, one-click checkout, AI-powered search, and personalised product discovery — built for scale.",
    stats: [{ label: "Checkout speed", value: "< 2s" }, { label: "Conversion lift", value: "3.2×" }],
    screen: <StorefrontTabScreen />,
  },
];

/* ─── Video Demo Modal ─────────────────────────────────────────────────────── */
function VideoModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="video-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          style={{ background: "rgba(10, 10, 20, 0.88)", backdropFilter: "blur(14px)" }}
          onClick={onClose}
        >
          <motion.div
            key="video-modal-panel"
            initial={{ opacity: 0, scale: 0.92, y: 32 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 32 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Close demo video"
              className="absolute -top-10 right-0 flex items-center gap-1.5 text-white/70 hover:text-white transition-colors text-sm font-medium"
            >
              <span>Close</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            {/* Video container — 16:9 aspect ratio */}
            <div
              className="relative rounded-2xl overflow-hidden shadow-2xl"
              style={{ paddingBottom: "56.25%", height: 0, border: "1px solid rgba(255,255,255,0.12)" }}
            >
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/EnWBBhnEhSo?autoplay=1&rel=0&modestbranding=1&color=white"
                title="Jio Commerce Platform — Full Walkthrough Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            {/* Caption */}
            <p className="mt-3 text-center text-white/50 text-sm">
              Jio Commerce Platform — Full Walkthrough Demo &nbsp;·&nbsp; Powered by Fynd
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PlatformInAction() {
  const [activeTab, setActiveTab] = useState(0);
  const [isAutoCycling, setIsAutoCycling] = useState(true);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useFMInView(sectionRef, { once: false, amount: 0.3 });

  /* Auto-cycle tabs every 4 seconds when in view */
  useEffect(() => {
    if (!inView || !isAutoCycling) return;
    const timer = setInterval(() => {
      setActiveTab(prev => (prev + 1) % DEMO_TABS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [inView, isAutoCycling]);

  const tab = DEMO_TABS[activeTab];

  return (
    <ScrollReveal id="platform-demo" className="py-20" style={{ background: "#F7F8FA" }}>
      <div className="container" ref={sectionRef}>
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="liquis-chapter-label block mb-3">Platform in Action</span>
          <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>See the platform work for you</h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">Explore how JCP powers every layer of enterprise commerce — from orders to analytics to storefronts.</p>
          {/* Watch demo button */}
          <div className="mt-6 flex justify-center">
            <motion.button
              onClick={() => setIsVideoOpen(true)}
              className="group inline-flex items-center gap-3 px-6 py-3 rounded-full font-semibold text-sm"
              style={{ background: "#3635F1", color: "#FFFFFF", boxShadow: "0 4px 20px rgba(54,53,241,0.30)" }}
              whileHover={{ scale: 1.04, boxShadow: "0 6px 28px rgba(54,53,241,0.45)" }}
              whileTap={{ scale: 0.97 }}
            >
              <span
                className="flex items-center justify-center w-8 h-8 rounded-full transition-transform group-hover:scale-110"
                style={{ background: "rgba(255,255,255,0.20)" }}
              >
                <Play className="w-4 h-4 fill-white text-white ml-0.5" />
              </span>
              Watch full platform demo
              <span className="text-white/60 font-normal text-xs">6 min</span>
            </motion.button>
          </div>
        </div>
        {/* Video modal */}
        <VideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />

        {/* Tab selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {DEMO_TABS.map((t, i) => {
            const Icon = t.icon;
            const isActive = i === activeTab;
            return (
              <motion.button
                key={t.id}
                onClick={() => { setActiveTab(i); setIsAutoCycling(false); }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all"
                style={isActive
                  ? { background: t.color, color: "#FFFFFF", boxShadow: `0 4px 16px ${t.color}40` }
                  : { background: "#FFFFFF", color: "#6B7280", border: "1px solid #E5E7EB" }
                }
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </motion.button>
            );
          })}
        </div>

        {/* Main demo area */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left: description */}
          <AnimatePresence mode="wait">
            <motion.div
              key={tab.id + "-desc"}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="flex flex-col gap-6"
            >
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold mb-4"
                  style={{ background: `${tab.color}15`, color: tab.color }}>
                  {(() => { const Icon = tab.icon; return <Icon className="w-3.5 h-3.5" />; })()}
                  {tab.label}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold leading-tight mb-4" style={{ color: "#141414" }}>
                  {tab.headline}
                </h3>
                <p className="text-gray-500 text-base leading-relaxed">{tab.desc}</p>
              </div>
              {/* Stats */}
              <div className="flex gap-6">
                {tab.stats.map(s => (
                  <div key={s.label}>
                    <div className="text-2xl font-extrabold" style={{ color: tab.color }}>{s.value}</div>
                    <div className="text-sm text-gray-500 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
              {/* CTA */}
              <div className="flex items-center gap-3">
                <Button asChild style={{ background: tab.color, color: "#FFFFFF" }} className="rounded-full px-6">
                  <Link href="/request-demo">See live demo <ArrowRight className="w-4 h-4 ml-1" /></Link>
                </Button>
                <Button variant="ghost" asChild className="rounded-full text-gray-500 hover:text-gray-700">
                  <Link href="/platform">Learn more</Link>
                </Button>
              </div>
              {/* Progress dots */}
              <div className="flex items-center gap-2">
                {DEMO_TABS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setActiveTab(i); setIsAutoCycling(false); }}
                    className="rounded-full transition-all"
                    style={{
                      width: i === activeTab ? 24 : 8,
                      height: 8,
                      background: i === activeTab ? tab.color : "#D1D5DB",
                    }}
                  />
                ))}
                <button
                  onClick={() => setIsAutoCycling(p => !p)}
                  className="ml-2 text-xs text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {isAutoCycling ? "⏸ Auto" : "▶ Auto"}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right: animated screen mockup */}
          <AnimatePresence mode="wait">
            <motion.div
              key={tab.id + "-screen"}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -20 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <TiltCard intensity={4}>
                <div className="rounded-2xl overflow-hidden shadow-2xl border" style={{ borderColor: `${tab.color}20`, background: "#F1F5F9" }}>
                  {/* Browser chrome */}
                  <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ background: "#FFFFFF", borderColor: "#E5E7EB" }}>
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-amber-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                    <div className="flex-1" />
                    <div className="w-4 h-4 rounded-full" style={{ background: `${tab.color}30` }} />
                  </div>
                  {/* Screen content */}
                  <div className="relative h-72 overflow-hidden">
                    {tab.screen}
                    <ScanLine color={tab.color} opacity={0.08} speed={3.5} />
                    <DataStream color={tab.color} columns={4} />
                    <PulseDot color={tab.color} size={6} x="80%" y="25%" delay={0.3} />
                    <PulseDot color={tab.color} size={5} x="15%" y="70%" delay={1.1} />
                    <StatusBeacon label="LIVE" color="#10B981" bottom={8} right={8} />
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </ScrollReveal>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   LIVE DASHBOARD HERO PANEL
   ═══════════════════════════════════════════════════════════════════════════ */

const BAR_DATA = [62, 78, 55, 90, 71, 95, 68, 88, 74, 100, 82, 91];
const BAR_LABELS = ["J","F","M","A","M","J","J","A","S","O","N","D"];

function AnimatedBar({ height, delay, color }: { height: number; delay: number; color: string }) {
  return (
    <div className="flex-1 flex flex-col justify-end" style={{ height: "100%" }}>
      <motion.div
        className="w-full rounded-t-sm"
        style={{ background: color, minHeight: 2 }}
        animate={{ height: [`${height * 0.6}%`, `${height}%`, `${height * 0.8}%`, `${height}%`] }}
        transition={{ duration: 8, delay, repeat: Infinity, ease: "easeInOut" }}
        initial={{ height: `${height * 0.6}%` }}
      />
    </div>
  );
}

function LiveOrderFeed() {
  const allOrders = [
    { id: "#8841", status: "Dispatched", city: "Mumbai", color: "#10B981" },
    { id: "#8840", status: "Processing", city: "Delhi", color: "#3635F1" },
    { id: "#8839", status: "Delivered", city: "Bengaluru", color: "#059669" },
    { id: "#8838", status: "Pending", city: "Chennai", color: "#F59E0B" },
    { id: "#8837", status: "Dispatched", city: "Kolkata", color: "#10B981" },
  ];
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    // Cycle the top order every 4 seconds — calm, readable
    const t = setInterval(() => setOffset(o => (o + 1) % allOrders.length), 4000);
    return () => clearInterval(t);
  }, []);
  // Always show exactly 2 orders — stable layout, no height jumping
  const visible = [allOrders[offset % allOrders.length], allOrders[(offset + 1) % allOrders.length]];
  return (
    <div className="flex flex-col gap-1.5">
      <AnimatePresence mode="popLayout">
        {visible.map((o) => (
          <motion.div key={o.id}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 border border-gray-100 shadow-sm">
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: o.color }} />
            <span className="text-xs font-mono font-bold text-gray-500 w-14 shrink-0">{o.id}</span>
            <span className="text-xs text-gray-500 flex-1">{o.city}</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: o.color + "20", color: o.color }}>{o.status}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function TickingCounter({ target, suffix = "", prefix = "" }: { target: number; suffix?: string; prefix?: string }) {
  const isDecimal = target < 100 && !Number.isInteger(target);
  const [val, setVal] = useState(target);
  useEffect(() => {
    // Gently increment every 4 seconds — calm, not frantic
    const t = setInterval(() => {
      if (isDecimal) {
        setVal(v => parseFloat((v + (Math.random() * 0.02)).toFixed(2)));
      } else {
        setVal(v => v + Math.floor(Math.random() * 3 + 1));
      }
    }, 4000);
    return () => clearInterval(t);
  }, [target, isDecimal]);
  const display = isDecimal ? val.toFixed(2) : val.toLocaleString();
  return <span>{prefix}{display}{suffix}</span>;
}

function LiveDashboardPanel() {
  const [speedVal, setSpeedVal] = useState(99.2);
  useEffect(() => {
    // Slow, smooth needle sweep — changes every 5 seconds
    const t = setInterval(() => setSpeedVal(v => {
      const next = v + (Math.random() > 0.5 ? 0.2 : -0.2);
      return Math.max(98.5, Math.min(99.5, parseFloat(next.toFixed(1))));
    }), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="w-full h-full bg-gray-50 p-4 flex flex-col gap-3">
      {/* Top KPI row */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "GMV Today", val: 24.87, prefix: "₹", suffix: " Cr", color: "#3635F1" },
          { label: "Orders", val: 1.84, prefix: "", suffix: "L", color: "#059669" },
          { label: "Conversion", val: 4.2, prefix: "", suffix: "%", color: "#7C3AED" },
        ].map((k) => (
          <div key={k.label} className="bg-white rounded-xl p-2.5 border border-gray-100 shadow-sm">
            <div className="text-[10px] text-gray-400 mb-0.5">{k.label}</div>
            <div className="text-sm font-extrabold" style={{ color: k.color }}>
              <TickingCounter target={k.val} prefix={k.prefix} suffix={k.suffix} />
            </div>
          </div>
        ))}
      </div>

      {/* Middle: bar chart + speedometer */}
      <div className="flex gap-3 flex-1 min-h-0">
        {/* Bar chart */}
        <div className="flex-1 bg-white rounded-xl border border-gray-100 shadow-sm p-3 flex flex-col">
          <div className="text-[10px] font-semibold text-gray-400 mb-1">Revenue trend</div>
          <div className="flex-1 flex items-end gap-0.5" style={{ minHeight: 80 }}>
            {BAR_DATA.map((h, i) => (
              <AnimatedBar key={i} height={h} delay={i * 0.4} color={`hsl(${240 + i * 3}, 80%, ${50 + i}%)`} />
            ))}
          </div>
          <div className="flex justify-between mt-1">
            {BAR_LABELS.map((l, idx) => <div key={idx} className="flex-1 text-center text-[9px] text-gray-300">{l}</div>)}
          </div>
        </div>

        {/* Speedometer */}
        <div className="w-28 bg-white rounded-xl border border-gray-100 shadow-sm p-2 flex flex-col items-center justify-center">
          <div className="text-[10px] font-semibold text-gray-400 mb-1">Fulfilment</div>
          {/*
            SVG geometry:
            - viewBox 0 0 100 60
            - Centre of arc: cx=50, cy=52
            - Radius: 38
            - Arc spans from 180° (left) to 0° (right) — a clean semicircle
            - Arc path: M 12 52  A 38 38 0 0 1 88 52
            - Arc length ≈ π * 38 ≈ 119.4 → use strokeDasharray="120"
            - Needle: line from pivot (50,52) upward to (50,16) — length 36
              rotated from -90° (left/0%) to +90° (right/100%)
          */}
          <svg width="84" height="52" viewBox="0 0 100 60">
            {/* Track arc */}
            <path d="M 12 52 A 38 38 0 0 1 88 52"
              fill="none" stroke="#E5E7EB" strokeWidth="8" strokeLinecap="round" />
            {/* Filled arc — animates with speedVal */}
            <motion.path
              d="M 12 52 A 38 38 0 0 1 88 52"
              fill="none" stroke="#3635F1" strokeWidth="8" strokeLinecap="round"
              strokeDasharray="120"
              animate={{ strokeDashoffset: 120 - (speedVal / 100) * 120 }}
              initial={{ strokeDashoffset: 120 - (99.2 / 100) * 120 }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
            />

          </svg>
          <div className="text-base font-extrabold" style={{ color: "#3635F1" }}>{speedVal.toFixed(1)}%</div>
          <div className="text-[9px] text-gray-400">on-time rate</div>
        </div>
      </div>

      {/* Live order feed */}
      <div>
        <div className="flex items-center gap-1.5 mb-1.5">
          <motion.div className="w-2 h-2 rounded-full bg-green-500"
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }} />
          <span className="text-[10px] font-semibold text-gray-400">Live order feed</span>
        </div>
        <LiveOrderFeed />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   CHAPTER NAV CONFIG
   ═══════════════════════════════════════════════════════════════════════════ */

const CHAPTERS = [
  { id: "platform-demo", label: "Demo" },
  { id: "brands", label: "Brands" },
  { id: "metrics", label: "Metrics" },
  { id: "ai-value", label: "AI Platform" },
  { id: "scroll-story", label: "Platform" },
  { id: "features", label: "Capabilities" },
  { id: "use-cases", label: "Use Cases" },
  { id: "platform-tabs", label: "Channels" },
  { id: "video", label: "Demo" },
  { id: "ai-section", label: "AI Engine" },
  { id: "case-studies", label: "Success" },
  { id: "testimonials", label: "Testimonials" },
  { id: "enterprise", label: "Enterprise" },
  { id: "integrations", label: "Integrations" },
  { id: "editions", label: "Updates" },
  { id: "blog", label: "Blog" },
  { id: "cta", label: "Get Started" },
];

/* ═══════════════════════════════════════════════════════════════════════════
   STATIC DATA (content unchanged)
   ═══════════════════════════════════════════════════════════════════════════ */

const FEATURES = [
  { icon: ShoppingCart, title: "Omnichannel Commerce", desc: "Unified online, in-store, and mobile selling from a single platform. Sync inventory, orders, and customers in real time." },
  { icon: Brain, title: "AI-Powered Intelligence", desc: "Machine learning that personalises every touchpoint — product recommendations, dynamic pricing, demand forecasting." },
  { icon: Package, title: "Smart Order Management", desc: "Intelligent routing, multi-warehouse fulfilment, and SLA compliance monitoring built for enterprise scale." },
  { icon: Layers, title: "Catalog at Scale", desc: "Manage millions of SKUs with AI-assisted enrichment, variant management, and real-time sync across all channels." },
  { icon: Globe, title: "Global Commerce", desc: "Multi-currency, multi-language storefronts with localised checkout, tax compliance, and cross-border logistics." },
];

/* ═══════════════════════════════════════════════════════════════════════════
   PLATFORM TAB ANIMATED SCREENS — "Every channel, one platform"
   ═══════════════════════════════════════════════════════════════════════════ */

function ECommerceScreen() {
  const [cartCount, setCartCount] = useState(3);
  const [checkoutStep, setCheckoutStep] = useState(0);
  const [searchIdx, setSearchIdx] = useState(0);
  const queries = ["ethnic wear under ₹3000", "running shoes size 10", "gifts for her", "office formals"];
  const products = [
    { name: "Premium Kurta Set", price: "₹2,499", badge: "Bestseller", color: "#059669", stock: 24 },
    { name: "Ethnic Fusion Dress", price: "₹3,199", badge: "New", color: "#3635F1", stock: 8 },
    { name: "Casual Linen Shirt", price: "₹1,799", badge: "Sale", color: "#DC2626", stock: 51 },
    { name: "Silk Saree", price: "₹5,499", badge: "Trending", color: "#7C3AED", stock: 12 },
  ];
  const steps = ["Cart", "Address", "Payment", "Confirm"];
  useEffect(() => {
    const t1 = setInterval(() => setCartCount(v => v >= 8 ? 1 : v + 1), 2800);
    const t2 = setInterval(() => setCheckoutStep(v => (v + 1) % 4), 3200);
    const t3 = setInterval(() => setSearchIdx(v => (v + 1) % queries.length), 2400);
    return () => { clearInterval(t1); clearInterval(t2); clearInterval(t3); };
  }, []);
  return (
    <div className="w-full h-full flex flex-col gap-3 p-5 bg-white rounded-2xl" style={{ minHeight: 380 }}>
      {/* Browser bar */}
      <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2 border border-gray-100">
        <div className="flex gap-1">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 bg-white rounded-lg px-3 py-1 text-[10px] text-gray-400 border border-gray-100 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-indigo-400" />
          <AnimatePresence mode="wait">
            <motion.span key={searchIdx} initial={{ opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -3 }} transition={{ duration: 0.25 }}>
              {queries[searchIdx]}
            </motion.span>
          </AnimatePresence>
        </div>
        <motion.div className="relative" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 0.4, delay: 0 }} key={cartCount}>
          <ShoppingCart className="w-4 h-4 text-indigo-600" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-indigo-600 text-white text-[8px] font-bold flex items-center justify-center">{cartCount}</span>
        </motion.div>
      </div>
      {/* Product grid */}
      <div className="grid grid-cols-2 gap-2 flex-1">
        {products.map((p, i) => (
          <motion.div key={p.name}
            className="bg-gray-50 rounded-xl p-3 border border-gray-100 flex flex-col gap-1.5 cursor-pointer"
            whileHover={{ scale: 1.02, borderColor: "#3635F1" }}
            animate={{ borderColor: i === checkoutStep ? "#3635F1" : "#F3F4F6" }}
            transition={{ duration: 0.3 }}>
            <div className="h-16 rounded-lg flex items-center justify-center" style={{ background: p.color + "15" }}>
              <ShoppingBag className="w-7 h-7" style={{ color: p.color }} />
            </div>
            <div className="text-[10px] font-semibold text-gray-800 truncate">{p.name}</div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold" style={{ color: p.color }}>{p.price}</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded-full font-semibold" style={{ background: p.color + "20", color: p.color }}>{p.badge}</span>
            </div>
            <div className="text-[9px] text-gray-400">{p.stock} in stock</div>
          </motion.div>
        ))}
      </div>
      {/* Checkout progress */}
      <div className="bg-indigo-50 rounded-xl px-4 py-2.5 border border-indigo-100">
        <div className="flex items-center justify-between mb-1.5">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-1">
              <motion.div className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold"
                animate={{ background: i <= checkoutStep ? "#3635F1" : "#E5E7EB", color: i <= checkoutStep ? "#fff" : "#9CA3AF" }}
                transition={{ duration: 0.4 }}>{i + 1}</motion.div>
              <span className={`text-[9px] font-medium ${i <= checkoutStep ? "text-indigo-700" : "text-gray-400"}`}>{s}</span>
              {i < 3 && <div className="w-4 h-px bg-gray-200 mx-1" />}
            </div>
          ))}
        </div>
        <motion.div className="h-1 bg-indigo-200 rounded-full overflow-hidden">
          <motion.div className="h-full bg-indigo-600 rounded-full"
            animate={{ width: `${((checkoutStep + 1) / 4) * 100}%` }}
            transition={{ duration: 0.6, ease: "easeInOut" }} />
        </motion.div>
      </div>
    </div>
  );
}

function InStoreScreen() {
  const [txIdx, setTxIdx] = useState(0);
  const [syncPct, setSyncPct] = useState(78);
  const [staffIdx, setStaffIdx] = useState(0);
  const transactions = [
    { id: "TXN-4821", item: "Silk Kurta", amount: "₹2,499", method: "UPI", color: "#059669" },
    { id: "TXN-4822", item: "Sneakers", amount: "₹4,199", method: "Card", color: "#3635F1" },
    { id: "TXN-4823", item: "Sunglasses", amount: "₹1,299", method: "Cash", color: "#7C3AED" },
    { id: "TXN-4824", item: "Tote Bag", amount: "₹899", method: "UPI", color: "#0891B2" },
    { id: "TXN-4825", item: "Watch", amount: "₹8,999", method: "EMI", color: "#DC2626" },
  ];
  const staff = [
    { name: "Priya S.", sales: "₹24,800", txns: 18, pct: 82 },
    { name: "Rahul M.", sales: "₹19,200", txns: 14, pct: 64 },
    { name: "Anita K.", sales: "₹31,500", txns: 23, pct: 100 },
  ];
  useEffect(() => {
    const t1 = setInterval(() => setTxIdx(v => (v + 1) % transactions.length), 1600);
    const t2 = setInterval(() => setSyncPct(v => v >= 100 ? 45 : v + 3), 400);
    const t3 = setInterval(() => setStaffIdx(v => (v + 1) % staff.length), 2200);
    return () => { clearInterval(t1); clearInterval(t2); clearInterval(t3); };
  }, []);
  const tx = transactions[txIdx];
  return (
    <div className="w-full h-full flex flex-col gap-3 p-5 bg-white rounded-2xl" style={{ minHeight: 380 }}>
      {/* POS header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center">
            <Store className="w-4 h-4 text-indigo-600" />
          </div>
          <div>
            <div className="text-xs font-bold text-gray-800">JCP Smart POS</div>
            <div className="text-[10px] text-gray-400">Store #042 · Mumbai</div>
          </div>
        </div>
        <motion.div className="flex items-center gap-1 text-[10px] font-semibold text-green-600"
          animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <div className="w-1.5 h-1.5 rounded-full bg-green-500" /> ONLINE
        </motion.div>
      </div>
      {/* Live transaction */}
      <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
        <div className="text-[10px] font-semibold text-gray-400 mb-2">Latest Transaction</div>
        <AnimatePresence mode="wait">
          <motion.div key={tx.id}
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: tx.color + "15" }}>
              <ShoppingBag className="w-5 h-5" style={{ color: tx.color }} />
            </div>
            <div className="flex-1">
              <div className="text-xs font-bold text-gray-800">{tx.item}</div>
              <div className="text-[10px] text-gray-400">{tx.id} · {tx.method}</div>
            </div>
            <div className="text-sm font-extrabold" style={{ color: tx.color }}>{tx.amount}</div>
          </motion.div>
        </AnimatePresence>
      </div>
      {/* Inventory sync */}
      <div className="flex items-center gap-3 bg-blue-50 rounded-xl px-3 py-2 border border-blue-100">
        <RefreshCw className="w-4 h-4 text-blue-500 shrink-0" style={{ animation: "spin 2s linear infinite" }} />
        <div className="flex-1">
          <div className="text-[10px] font-semibold text-blue-700">Inventory sync</div>
          <div className="h-1.5 bg-blue-200 rounded-full mt-1 overflow-hidden">
            <motion.div className="h-full bg-blue-500 rounded-full" animate={{ width: `${syncPct}%` }} transition={{ duration: 0.3 }} />
          </div>
        </div>
        <div className="text-xs font-bold text-blue-600">{syncPct}%</div>
      </div>
      {/* Staff leaderboard */}
      <div className="flex-1">
        <div className="text-[10px] font-semibold text-gray-400 mb-2">Staff Performance</div>
        <div className="flex flex-col gap-1.5">
          {staff.map((s, i) => (
            <motion.div key={s.name} className="flex items-center gap-2"
              animate={{ opacity: i === staffIdx ? 1 : 0.55 }} transition={{ duration: 0.4 }}>
              <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-[9px] font-bold text-indigo-600">{s.name[0]}</div>
              <div className="flex-1">
                <div className="flex justify-between mb-0.5">
                  <span className="text-[10px] font-semibold text-gray-700">{s.name}</span>
                  <span className="text-[10px] font-bold text-indigo-600">{s.sales}</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div className="h-full bg-indigo-400 rounded-full"
                    animate={{ width: `${s.pct}%` }} transition={{ duration: 0.8, delay: i * 0.1 }} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function OrderMgmtScreen() {
  const [orders, setOrders] = useState([
    { id: "#9201", item: "Silk Kurta", stage: 0, city: "Mumbai", wh: "WH-North" },
    { id: "#9202", item: "Sneakers", stage: 1, city: "Delhi", wh: "WH-Central" },
    { id: "#9203", item: "Sunglasses", stage: 2, city: "Bengaluru", wh: "WH-South" },
    { id: "#9204", item: "Watch", stage: 3, city: "Chennai", wh: "WH-South" },
  ]);
  const [routeIdx, setRouteIdx] = useState(0);
  const stages = ["Placed", "Packed", "Shipped", "Delivered"];
  const stageColors = ["#F59E0B", "#3635F1", "#0891B2", "#059669"];
  const routes = [
    { from: "WH-North", to: "Delhi", sla: "4.2h", cost: "₹48" },
    { from: "WH-South", to: "Chennai", sla: "2.8h", cost: "₹32" },
    { from: "WH-Central", to: "Mumbai", sla: "5.1h", cost: "₹55" },
  ];
  useEffect(() => {
    const t1 = setInterval(() => {
      setOrders(prev => prev.map(o => ({ ...o, stage: (o.stage + 1) % 4 })));
    }, 2000);
    const t2 = setInterval(() => setRouteIdx(v => (v + 1) % routes.length), 2600);
    return () => { clearInterval(t1); clearInterval(t2); };
  }, []);
  const route = routes[routeIdx];
  return (
    <div className="w-full h-full flex flex-col gap-3 p-5 bg-white rounded-2xl" style={{ minHeight: 380 }}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-gray-800">Order Routing Engine</span>
        <motion.span className="text-[10px] font-semibold text-green-600 flex items-center gap-1"
          animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> LIVE
        </motion.span>
      </div>
      {/* Order pipeline */}
      <div className="flex flex-col gap-1.5 flex-1">
        {orders.map((o) => (
          <div key={o.id} className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2 border border-gray-100">
            <span className="text-[10px] font-mono font-bold text-gray-500 w-12 shrink-0">{o.id}</span>
            <span className="text-[10px] text-gray-600 flex-1 truncate">{o.item} · {o.city}</span>
            <div className="flex gap-0.5">
              {stages.map((s, si) => (
                <motion.div key={s}
                  className="h-1.5 w-6 rounded-full"
                  animate={{ background: si <= o.stage ? stageColors[o.stage] : "#E5E7EB" }}
                  transition={{ duration: 0.4 }} />
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.span key={o.stage}
                className="text-[9px] font-semibold px-2 py-0.5 rounded-full shrink-0"
                style={{ background: stageColors[o.stage] + "20", color: stageColors[o.stage] }}
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.25 }}>
                {stages[o.stage]}
              </motion.span>
            </AnimatePresence>
          </div>
        ))}
      </div>
      {/* AI routing suggestion */}
      <div className="bg-indigo-50 rounded-xl px-4 py-3 border border-indigo-100">
        <div className="flex items-center gap-2 mb-2">
          <Brain className="w-3.5 h-3.5 text-indigo-500" />
          <span className="text-[10px] font-semibold text-indigo-700">AI Route Optimisation</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={routeIdx}
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-indigo-800">{route.from}</span>
              <ArrowRight className="w-3 h-3 text-indigo-400" />
              <span className="text-[10px] font-bold text-indigo-800">{route.to}</span>
            </div>
            <div className="flex gap-3">
              <div className="text-center">
                <div className="text-[10px] font-extrabold text-indigo-700">{route.sla}</div>
                <div className="text-[9px] text-indigo-400">SLA</div>
              </div>
              <div className="text-center">
                <div className="text-[10px] font-extrabold text-green-600">{route.cost}</div>
                <div className="text-[9px] text-indigo-400">Cost</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function CatalogMgmtScreen() {
  const [enrichPct, setEnrichPct] = useState(34);
  const [activeProduct, setActiveProduct] = useState(0);
  const [tagIdx, setTagIdx] = useState(0);
  const products = [
    { name: "Silk Kurta", sku: "SKU-001", status: "Live", color: "#059669", img: "from-violet-100 to-indigo-100" },
    { name: "Denim Jacket", sku: "SKU-002", status: "Draft", color: "#6B7280", img: "from-blue-100 to-cyan-100" },
    { name: "Sneakers", sku: "SKU-003", status: "Live", color: "#059669", img: "from-pink-100 to-rose-100" },
    { name: "Tote Bag", sku: "SKU-004", status: "Review", color: "#F59E0B", img: "from-amber-100 to-yellow-100" },
    { name: "Sunglasses", sku: "SKU-005", status: "Live", color: "#059669", img: "from-emerald-100 to-teal-100" },
    { name: "Watch", sku: "SKU-006", status: "Draft", color: "#6B7280", img: "from-orange-100 to-red-100" },
  ];
  const aiTags = ["Occasion: Casual", "Material: Cotton", "Fit: Regular", "Style: Ethnic", "Season: Summer", "Gender: Women"];
  useEffect(() => {
    const t1 = setInterval(() => setEnrichPct(v => v >= 100 ? 18 : v + 2), 280);
    const t2 = setInterval(() => setActiveProduct(v => (v + 1) % products.length), 1800);
    const t3 = setInterval(() => setTagIdx(v => (v + 1) % aiTags.length), 900);
    return () => { clearInterval(t1); clearInterval(t2); clearInterval(t3); };
  }, []);
  return (
    <div className="w-full h-full flex flex-col gap-3 p-5 bg-white rounded-2xl" style={{ minHeight: 380 }}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-gray-800">Product Catalog</span>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-semibold text-violet-600">{products.length} SKUs</span>
          <span className="text-[10px] text-gray-400">·</span>
          <span className="text-[10px] font-semibold text-green-600">3 Live</span>
        </div>
      </div>
      {/* Product grid */}
      <div className="grid grid-cols-3 gap-2">
        {products.map((p, i) => (
          <motion.div key={p.sku}
            className="rounded-xl overflow-hidden border bg-white shadow-sm"
            animate={{ borderColor: i === activeProduct ? "#7C3AED" : "#F3F4F6", scale: i === activeProduct ? 1.05 : 1 }}
            transition={{ duration: 0.4 }}>
            <div className={`h-12 bg-gradient-to-br ${p.img} flex items-center justify-center`}>
              <ShoppingBag className="w-4 h-4 text-violet-400" />
            </div>
            <div className="p-1.5">
              <div className="text-[9px] font-semibold text-gray-700 truncate">{p.name}</div>
              <div className="text-[9px] font-medium mt-0.5" style={{ color: p.color }}>{p.status}</div>
            </div>
          </motion.div>
        ))}
      </div>
      {/* AI enrichment */}
      <div className="bg-violet-50 rounded-xl px-3 py-2.5 border border-violet-100">
        <div className="flex items-center gap-2 mb-1.5">
          <Sparkles className="w-3.5 h-3.5 text-violet-500" />
          <span className="text-[10px] font-semibold text-violet-700">AI Content Enrichment</span>
          <span className="ml-auto text-xs font-bold text-violet-600">{enrichPct}%</span>
        </div>
        <div className="h-1.5 bg-violet-200 rounded-full overflow-hidden mb-2">
          <motion.div className="h-full bg-violet-500 rounded-full" animate={{ width: `${enrichPct}%` }} transition={{ duration: 0.25 }} />
        </div>
        <div className="flex flex-wrap gap-1">
          {aiTags.slice(0, 3).map((tag, i) => (
            <motion.span key={tag}
              className="text-[9px] px-2 py-0.5 rounded-full bg-violet-100 text-violet-700 font-medium"
              animate={{ opacity: i === tagIdx % 3 ? 1 : 0.5, scale: i === tagIdx % 3 ? 1.05 : 1 }}
              transition={{ duration: 0.3 }}>
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
      {/* Bulk actions */}
      <div className="flex gap-2">
        {["Bulk Edit", "Sync Channels", "Export"].map((action, i) => (
          <motion.button key={action}
            className="flex-1 text-[10px] font-semibold py-1.5 rounded-lg border"
            style={{ borderColor: "#E5E7EB", color: "#6B7280" }}
            animate={{ borderColor: i === activeProduct % 3 ? "#7C3AED" : "#E5E7EB", color: i === activeProduct % 3 ? "#7C3AED" : "#6B7280" }}
            transition={{ duration: 0.4 }}>
            {action}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

const PLATFORM_TAB_SCREENS: Record<string, React.ReactElement> = {
  ecommerce: <ECommerceScreen />,
  instore: <InStoreScreen />,
  orders: <OrderMgmtScreen />,
  catalog: <CatalogMgmtScreen />,
};

const PLATFORM_TABS = [
  { id: "ecommerce", label: "E-Commerce", icon: ShoppingCart, headline: "Build storefronts that convert", sub: "From headless PWAs to fully managed stores, JCP gives you the flexibility to build the exact experience your customers expect.", points: ["Headless & composable architecture", "One-click checkout optimisation", "AI-powered search & discovery", "Real-time inventory sync"], image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ecommerce-tab-P23WQ3FMwT78FoKEhbbswe.webp", stat: { value: "3.2×", label: "avg. conversion lift" }, href: "/ecommerce-solutions" },
  { id: "instore", label: "In-Store", icon: Store, headline: "Bring digital intelligence to every store", sub: "Smart POS, BOPIS, queue-busting mobile checkout, and real-time inventory visibility — all connected to your central platform.", points: ["Smart POS with offline mode", "Buy Online, Pick Up In-Store", "Mobile-assisted selling", "Staff performance dashboards"], image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/instore-tab-PPkDdnDz73TKtJuyTAyavo.webp", stat: { value: "40%", label: "faster checkout" }, href: "/in-store-commerce" },
  { id: "orders", label: "Order Management", icon: Package, headline: "Orchestrate orders at enterprise scale", sub: "Route orders intelligently across warehouses, dark stores, and third-party fulfilment centres — all with SLA guarantees.", points: ["Rule-based order routing", "Multi-warehouse fulfilment", "Real-time order tracking", "Automated returns processing"], image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/order-management-tab-Hx2nNZbDjSh5pgn6Dhg3sR.webp", stat: { value: "99.2%", label: "on-time delivery" }, href: "/order-management-system" },
  { id: "catalog", label: "Catalog", icon: Layers, headline: "Manage millions of products effortlessly", sub: "AI-assisted content enrichment, bulk editing, and real-time syndication to every channel — without the spreadsheet chaos.", points: ["AI-powered content enrichment", "Bulk import & export tools", "Multi-channel syndication", "Variant & bundle management"], image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/catalog-tab-4Jayfa39MzumyfVVR463Mn.webp", stat: { value: "10×", label: "faster time-to-shelf" }, href: "/catalog-management" },
];

const TESTIMONIALS = [
  { quote: "JCP transformed how we manage our 500+ store network. The unified inventory and real-time analytics have been game-changers for our operations team.", name: "Ankit Sharma", title: "CTO, Reliance Retail", rating: 5 },
  { quote: "We went from 3-day order processing to same-day fulfilment within 6 months of deploying JCP's OMS. The ROI was visible within the first quarter.", name: "Priya Nair", title: "VP Operations, Nykaa", rating: 5 },
  { quote: "The AI-powered recommendations alone drove a 34% increase in average order value. JCP's platform is genuinely enterprise-grade.", name: "Rahul Mehta", title: "Head of Digital, JioMart", rating: 5 },
];

const CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ";
const INTEGRATIONS = [
  { name: "Razorpay",         category: "Payments",   logo: `${CDN}/razorpay_98f0cf80.webp` },
  { name: "Shiprocket",       category: "Logistics",  logo: `${CDN}/shiprocket_c08a3e3c.png` },
  { name: "Salesforce",       category: "CRM",        logo: `${CDN}/salesforce_f9488b54.png` },
  { name: "SAP",              category: "ERP",        logo: `${CDN}/sap_e95d9dda.png` },
  { name: "Google Analytics", category: "Analytics",  logo: `${CDN}/google-analytics_96b7aee9.png` },
  { name: "WhatsApp Business",category: "Messaging",  logo: `${CDN}/whatsapp-business_b3d8845f.webp` },
  { name: "Delhivery",        category: "Logistics",  logo: `${CDN}/delhivery_fd6c7365.png` },
  { name: "PayU",             category: "Payments",   logo: `${CDN}/payu_8cdaa61f.png` },
  { name: "CleverTap",        category: "Marketing",  logo: `${CDN}/clevertap_a926bb89.jpg` },
  { name: "Unicommerce",      category: "Inventory",  logo: `${CDN}/unicommerce_a9eb2ab7.png` },
  { name: "ONDC",             category: "Network",    logo: `${CDN}/ondc_e18dee5c.jpg` },
  { name: "Meta Ads",         category: "Advertising",logo: `${CDN}/meta-ads_f6d1aea7.png` },
];

const AI_VALUE_ITEMS = [
  { icon: TrendingUp, title: "Predict & optimise inventory", desc: "Predict demand and optimise inventory automatically — reduce stockouts by up to 40%." },
  { icon: Truck, title: "Auto-route for SLA at lowest cost", desc: "Auto-route orders to hit SLA at the lowest cost — saving 15–25% on logistics spend." },
  { icon: Sparkles, title: "Generate catalog content at scale", desc: "Generate and enrich catalog content at scale — 10× faster time-to-shelf with AI copywriting." },
  { icon: Target, title: "Personalise journeys in real time", desc: "Personalise journeys and offers in real time — driving 2× higher conversion with contextual recommendations." },
];

const SCROLL_STORY_CARDS = [
  { icon: ShoppingBag, title: "Commerce", subtitle: "Sell", desc: "Storefronts + checkout that converts. Build beautiful, high-performance storefronts with one-click checkout, AI search, and real-time inventory across every channel.", color: "#3635F1", metrics: ["3.2× conversion lift", "Sub-second page loads"] },
  { icon: Package, title: "Operations", subtitle: "Fulfil", desc: "Orders, inventory, warehouse, transport, and returns in one control plane. Orchestrate your entire supply chain with intelligent routing and SLA guarantees.", color: "#6464FF", metrics: ["99.2% on-time delivery", "40% faster fulfilment"] },
  { icon: BarChart3, title: "Growth", subtitle: "Optimise", desc: "Insights + automation that continuously improve revenue and efficiency. AI-driven analytics, personalised marketing, and dynamic pricing that learn and adapt.", color: "#8B5CF6", metrics: ["2.8× ROAS improvement", "34% higher AOV"] },
];

const USE_CASES = [
  { icon: Store, title: "Omnichannel Retail", desc: "Unify online and offline channels into a seamless customer experience. Sync inventory, orders, and loyalty across every touchpoint.", link: "/solutions/omnichannel-retail" },
  { icon: Globe, title: "Marketplace Scale", desc: "Power multi-vendor marketplaces with seller management, commission engines, and automated payouts at any scale.", link: "/solutions/marketplace" },
  { icon: Clock, title: "Hyperlocal / Quick Commerce", desc: "Enable 10-minute delivery with dark store management, real-time rider allocation, and hyperlocal inventory optimisation.", link: "/solutions/quick-commerce" },
  { icon: MapPin, title: "Global Expansion", desc: "Launch in new markets with multi-currency checkout, localised storefronts, cross-border logistics, and tax compliance built in.", link: "/solutions/global-expansion" },
];

const CASE_STUDIES = [
  { brand: "JioMart", logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jiomart-logo_cc56ebf3.png", logoWhite: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jiomart-white_d764985b.png", logoHeight: 36, outcome: "Scaled to 200+ cities with unified commerce operations and AI-powered demand forecasting.", metrics: ["200+ cities", "3× order growth", "99.9% uptime"] },
  { brand: "Tira Beauty", logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/tira-logo_9105094d.png", logoWhite: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/tira-white_e4bc4377.png", logoHeight: 28, outcome: "Launched omnichannel beauty retail with personalised recommendations driving 40% repeat purchases.", metrics: ["40% repeat rate", "2.5× AOV lift", "50+ stores"] },
  { brand: "Ajio", logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ajio-logo_b8d7f993.jpg", logoWhite: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ajio-white_c02f1ed6.png", logoHeight: 32, outcome: "Transformed marketplace operations with intelligent order routing and automated seller management.", metrics: ["10K+ sellers", "99.2% SLA", "25% cost reduction"] },
  { brand: "Netmeds", logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/netmeds-logo_71a1db42.png", logoWhite: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/netmeds-white_b9181a92.png", logoHeight: 40, outcome: "Enabled hyperlocal pharmacy delivery with real-time inventory sync across 1,000+ partner stores.", metrics: ["1,000+ stores", "30-min delivery", "95% fill rate"] },
];

const ENTERPRISE_TRUST = [
  { icon: Server, title: "99.9% Uptime SLA", desc: "Enterprise-grade infrastructure with multi-region redundancy, auto-scaling, and zero-downtime deployments." },
  { icon: Shield, title: "Security & Compliance", desc: "SOC 2 Type II, PCI DSS Level 1, GDPR compliant. End-to-end encryption with regular penetration testing." },
  { icon: Layers, title: "Scalable Architecture", desc: "Microservices-based platform handling 1B+ orders. Horizontally scalable to meet any traffic surge." },
  { icon: Headphones, title: "24/7 Expert Support", desc: "Dedicated success managers, priority SLA response, and proactive monitoring for enterprise accounts." },
];

/* ═══════════════════════════════════════════════════════════════════════════
   HERO HEADLINE (word-by-word reveal) — light theme
   ═══════════════════════════════════════════════════════════════════════════ */
function AnimatedHeadline() {
  const line1 = ["AI-native", "commerce", "that", "runs"];
  const line2 = ["your", "business"];
  return (
    <h1 className="liquis-heading-hero mb-6" style={{ color: "#141414" }}>
      {line1.map((word, i) => (
        <motion.span key={i} className="inline-block mr-[0.3em]" initial={{ opacity: 0, y: 40, rotateX: -40 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease: EASE }}>
          {word}
        </motion.span>
      ))}
      <br />
      {line2.map((word, i) => (
        <motion.span key={`l2-${i}`} className="inline-block mr-[0.3em]" initial={{ opacity: 0, y: 40, rotateX: -40 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 0.6, delay: 0.55 + i * 0.1, ease: EASE }}>
          {word}
        </motion.span>
      ))}
      <motion.span
        className="inline-block liquis-gradient-text"
        initial={{ opacity: 0, y: 40, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
      >
        end-to-end.
      </motion.span>
    </h1>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   COMMERCE CYCLE ANIMATED GRAPHIC  (new design — sell_fulfil_optimise)
   ═══════════════════════════════════════════════════════════════════════════ */

// CSS keyframe animations injected once via a <style> tag
// The orbit dot travels the full closed loop:
//   Sell (cx=140) → arc up → Fulfil (cx=340) → arc up → Optimise (cx=540) → arc down → back to Sell
// Path is defined as a single continuous cubic-bezier string used in both CSS offset-path and SVG <path>.
const ORBIT_PATH = "M 135 118 Q 295 48 345 118 Q 495 48 545 118 Q 340 218 135 142";

const CYCLE_CSS = `
  @keyframes jcp-dashflow { to{stroke-dashoffset:-24} }
  @keyframes jcp-orbitdot { 0%{offset-distance:0%} 100%{offset-distance:100%} }
  .jcp-conn-flow { animation: jcp-dashflow 0.7s linear infinite; }
  .jcp-conn-flow-rev { animation: jcp-dashflow 1.2s linear infinite reverse; }
  .jcp-orbit-dot {
    offset-path: path('${ORBIT_PATH}');
    offset-distance: 0%;
    animation: jcp-orbitdot 2.4s linear infinite;
  }
`;

function CommerceCycleGraphic({ activeIdx }: { activeIdx: number }) {
  const [localActive, setLocalActive] = useState(activeIdx);

  // Keep in sync with scroll-driven activeIdx but allow manual override
  useEffect(() => { setLocalActive(activeIdx); }, [activeIdx]);

  const isActive = (i: number) => localActive === i;

  return (
    <div className="w-full relative" style={{ maxWidth: 720, margin: "0 auto" }}>
      {/* Inject keyframe CSS once */}
      <style dangerouslySetInnerHTML={{ __html: CYCLE_CSS }} />

      <svg id="jcp-sv" width="100%" viewBox="0 0 680 260" style={{ display: "block", overflow: "visible" }}>
        <defs>
          <marker id="jcp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#6B63D8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </marker>
        </defs>

        {/* Connector arcs */}
        <path d="M 235 118 Q 295 68 345 118" fill="none" stroke="#6B63D8" strokeWidth="1.5"
          strokeDasharray="5 4" markerEnd="url(#jcp-arr)" opacity="0.5"
          className={isActive(0) || isActive(1) ? "jcp-conn-flow" : ""} />
        <path d="M 435 118 Q 495 68 545 118" fill="none" stroke="#6B63D8" strokeWidth="1.5"
          strokeDasharray="5 4" markerEnd="url(#jcp-arr)" opacity="0.5"
          className={isActive(1) || isActive(2) ? "jcp-conn-flow" : ""} />
        <path d="M 545 142 Q 340 215 135 142" fill="none" stroke="#6B63D8" strokeWidth="1"
          strokeDasharray="4 4" markerEnd="url(#jcp-arr)" opacity="0.3"
          className="jcp-conn-flow-rev" />

        {/* ── SELL ── cx=140 cy=118 */}
        <g style={{ cursor: "pointer" }} onClick={() => setLocalActive(0)}>
          <circle cx="140" cy="118" r="50" fill="none" stroke="#6B63D8" strokeWidth="2" opacity="0.55"/>
          <circle cx="140" cy="118" r="44"
            fill="#6B63D8"
            opacity={isActive(0) ? 0.92 : 0.13}/>
          {/* Storefront icon centred at 140,118 */}
          <g transform="translate(126,105)" fill="none"
            stroke={isActive(0) ? "#fff" : "#6B63D8"}
            strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="12" width="24" height="14" rx="1.5"
              fill={isActive(0) ? "rgba(255,255,255,0.18)" : "rgba(107,99,216,0.18)"}
              stroke={isActive(0) ? "#fff" : "#6B63D8"}/>
            <path d="M0 12 L3.5 3 h21 l3.5 9"/>
            <path d="M0 12 Q3.5 17 7 12 Q10.5 7 14 12 Q17.5 17 21 12 Q24.5 7 28 12"/>
            <rect x="10" y="17" width="8" height="9" rx="1"
              fill={isActive(0) ? "rgba(255,255,255,0.25)" : "rgba(107,99,216,0.25)"}
              stroke={isActive(0) ? "#fff" : "#6B63D8"}/>
          </g>
          <text fontSize="11" fill="#6B63D8" textAnchor="middle" x="140" y="56"
            fontFamily="Inter, sans-serif" letterSpacing="2" fontWeight="500">SELL</text>
          <text fontSize="13" fill={isActive(0) ? "#fff" : "#3d3b8e"} textAnchor="middle" x="140" y="184"
            fontFamily="Inter, sans-serif" fontWeight="500">Commerce</text>
          <text fontSize="11" fill={isActive(0) ? "#c8c6f0" : "#9895cc"} textAnchor="middle" x="140" y="199"
            fontFamily="Inter, sans-serif">Conversion</text>
        </g>

        {/* ── FULFIL ── cx=340 cy=118 */}
        <g style={{ cursor: "pointer" }} onClick={() => setLocalActive(1)}>
          <circle cx="340" cy="118" r="55" fill="none" stroke="#4B45C2" strokeWidth="2" opacity="0.65"/>
          <circle cx="340" cy="118" r="48"
            fill="#4B45C2" opacity={isActive(1) ? 0.95 : 0.75}/>
          {/* Package icon centred at 340,118 */}
          <g transform="translate(326,104)" fill="none" stroke="#fff"
            strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 1 L27 8 L27 22 L14 29 L1 22 L1 8 Z" fill="#fff" fillOpacity="0.15"/>
            <line x1="14" y1="1" x2="14" y2="29"/>
            <path d="M1 8 L14 15 L27 8"/>
            <path d="M7.5 4.5 L20.5 11.5"/>
          </g>
          <text fontSize="11" fill="#4B45C2" textAnchor="middle" x="340" y="56"
            fontFamily="Inter, sans-serif" letterSpacing="2" fontWeight="500">FULFIL</text>
          <text fontSize="13" fill="#fff" textAnchor="middle" x="340" y="184"
            fontFamily="Inter, sans-serif" fontWeight="500">Operations</text>
          <text fontSize="11" fill="#c8c6f0" textAnchor="middle" x="340" y="199"
            fontFamily="Inter, sans-serif">On-time</text>
        </g>

        {/* ── OPTIMISE ── cx=540 cy=118 */}
        <g style={{ cursor: "pointer" }} onClick={() => setLocalActive(2)}>
          <circle cx="540" cy="118" r="50" fill="none" stroke="#9895D8" strokeWidth="2" opacity="0.55"/>
          <circle cx="540" cy="118" r="44"
            fill="#6B63D8" opacity={isActive(2) ? 0.92 : 0.12}/>
          {/* Bar chart icon centred at 540,118 */}
          <g transform="translate(526,105)" fill="none"
            stroke={isActive(2) ? "#fff" : "#6B63D8"}
            strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <line x1="0" y1="26" x2="28" y2="26"/>
            <rect x="1" y="17" width="6" height="9" rx="1"
              fill={isActive(2) ? "rgba(255,255,255,0.2)" : "rgba(107,99,216,0.2)"}
              stroke={isActive(2) ? "#fff" : "#6B63D8"}/>
            <rect x="11" y="10" width="6" height="16" rx="1"
              fill={isActive(2) ? "rgba(255,255,255,0.3)" : "rgba(107,99,216,0.3)"}
              stroke={isActive(2) ? "#fff" : "#6B63D8"}/>
            <rect x="21" y="3" width="6" height="23" rx="1"
              fill={isActive(2) ? "rgba(255,255,255,0.45)" : "rgba(107,99,216,0.45)"}
              stroke={isActive(2) ? "#fff" : "#6B63D8"}/>
            <path d="M4 20 Q10 13 14 11 Q19 9 24 4"
              stroke={isActive(2) ? "#fff" : "#6B63D8"}
              strokeWidth="1.4" strokeDasharray="2 2" fill="none"/>
          </g>
          <text fontSize="11" fill="#9895D8" textAnchor="middle" x="540" y="56"
            fontFamily="Inter, sans-serif" letterSpacing="2" fontWeight="500">OPTIMISE</text>
          <text fontSize="13" fill={isActive(2) ? "#fff" : "#3d3b8e"} textAnchor="middle" x="540" y="184"
            fontFamily="Inter, sans-serif" fontWeight="500">Growth</text>
          <text fontSize="11" fill={isActive(2) ? "#c8c6f0" : "#9895cc"} textAnchor="middle" x="540" y="199"
            fontFamily="Inter, sans-serif">ROAS</text>
        </g>

        {/* ── Orbit dot — travels the full closed loop continuously ── */}
        <defs>
          <filter id="jcp-dot-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <radialGradient id="jcp-dot-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff" stopOpacity="1" />
            <stop offset="100%" stopColor="#4B45C2" stopOpacity="0.9" />
          </radialGradient>
        </defs>
        {/* Outer glow halo */}
        <circle r="9" fill="#4B45C2" opacity="0.25" filter="url(#jcp-dot-glow)"
          className="jcp-orbit-dot" />
        {/* Core dot */}
        <circle r="5.5" fill="url(#jcp-dot-grad)" filter="url(#jcp-dot-glow)"
          className="jcp-orbit-dot" />
        {/* Bright centre pinpoint */}
        <circle r="2" fill="#fff" opacity="0.95"
          className="jcp-orbit-dot" />
      </svg>

      <p style={{ textAlign: "center", fontSize: 12, color: "#9895cc", marginTop: 4 }}>
        Click a circle to activate
      </p>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   STICKY SCROLL STORY COMPONENT — light theme
   ═══════════════════════════════════════════════════════════════════════════ */
function ScrollStorySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const [activeIdx, setActiveIdx] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v < 0.33) setActiveIdx(0);
    else if (v < 0.66) setActiveIdx(1);
    else setActiveIdx(2);
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} id="scroll-story" className="relative" style={{ background: "#F7F8FA" }}>
      <div className="py-16">
        {/* Subtle background blobs */}
        <motion.div className="absolute inset-0 pointer-events-none" style={{ y: bgY }}>
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl liquis-blob liquis-blob-indigo" />
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl liquis-blob liquis-blob-violet" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-2xl" style={{ background: "rgba(100,100,255,0.05)", position: "absolute" }} />
         </motion.div>
        <div className="container relative pt-6">
          <div className="text-center mb-10">
            <h2 className="liquis-heading-lg mb-3" style={{ color: "#141414" }}>One platform. Every commerce motion.</h2>
            <p className="liquis-body max-w-xl mx-auto">Three pillars that cover the entire commerce lifecycle — from storefront to fulfilment to growth.</p>
          </div>

          {/* Commerce Cycle Graphic */}
          <div className="mb-8">
            <CommerceCycleGraphic activeIdx={activeIdx} />
          </div>

          {/* Progress bar */}
          <div className="max-w-md mx-auto mb-10">
            <div className="h-1 rounded-full overflow-hidden" style={{ background: "#E5E7EB" }}>
              <motion.div className="h-full rounded-full" style={{ width: progressWidth, background: "linear-gradient(90deg, #3635F1, #8B5CF6)" }} />
            </div>
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {SCROLL_STORY_CARDS.map((card, i) => {
              const Icon = card.icon;
              const isActive = activeIdx === i;
              return (
                <motion.div
                  key={card.title}
                  animate={{ scale: isActive ? 1.04 : 1, y: isActive ? -8 : 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="liquis-card p-7 cursor-default"
                  style={{ borderColor: isActive ? card.color : "#E5E7EB", boxShadow: isActive ? `0 16px 48px ${card.color}22` : undefined }}
                >
                  <motion.div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${card.color}15` }}
                    animate={{ rotate: isActive ? [0, 5, -5, 0] : 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="w-6 h-6" style={{ color: card.color }} />
                  </motion.div>
                  <div className="liquis-chapter-label mb-1">{card.subtitle}</div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: "#141414" }}>{card.title}</h3>
                  <p className="liquis-body-sm mb-4">{card.desc}</p>
                  <div className="flex flex-col gap-1.5">
                    {card.metrics.map((m) => (
                      <div key={m} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: card.color }} />
                        <span className="text-sm font-semibold" style={{ color: card.color }}>{m}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   WHAT'S NEW SECTION — CATEGORY-TABBED UPDATE LOG
   ═══════════════════════════════════════════════════════════════════════════ */

// Category definitions with product groupings
const UPDATE_CATEGORIES = [
  { id: "all", label: "All Updates", color: "#3635F1" },
  { id: "AI & ML", label: "AI & Automation", color: "#7C3AED" },
  { id: "Commerce", label: "Commerce", color: "#0EA5E9" },
  { id: "Media & Design", label: "Media & Design", color: "#EC4899" },
  { id: "Platform", label: "Platform", color: "#10B981" },
  { id: "Performance", label: "Performance", color: "#F59E0B" },
];

// Map product names to display categories
// DB stores all entries as "AI & ML"; we re-classify by product name client-side
function mapProductToCategory(product: string | null, _category: string): string {
  if (!product || product === "NULL") return "AI & ML";
  const p = product.toLowerCase();
  // Media & Design: image/creative tools
  if (["pixelbin", "magic canvas", "theme editor"].some((k) => p.includes(k))) return "Media & Design";
  // Commerce: storefront, orders, retail
  if (["jiocommerce", "jcp", "order management", "retail account"].some((k) => p.includes(k))) return "Commerce";
  // AI & Automation: AI agents, workflow automation, testing
  if (["kaily", "boltic", "ratl"].some((k) => p.includes(k))) return "AI & ML";
  // Platform: infrastructure, SDKs, integrations
  if (["fynd", "platform", "sdk", "api"].some((k) => p.includes(k))) return "Platform";
  // Default: keep as AI & ML since that's what the DB stores
  return "AI & ML";
}

function formatRelativeDate(date: Date | string): string {
  const d = new Date(date);
  const now = new Date();
  const diff = Math.floor((now.getTime() - d.getTime()) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 7 * 86400) return `${Math.floor(diff / 86400)}d ago`;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

// How many cards are visible at once (3 on desktop, 1 on mobile)
const CARDS_PER_PAGE = 3;

function WhatsNewSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [slideIndex, setSlideIndex] = useState(0);

  // Reset slider to start when category changes
  useEffect(() => { setSlideIndex(0); }, [activeCategory]);

  const { data, isLoading } = trpc.updateLog.list.useQuery(
    { limit: 100, offset: 0 },
    { staleTime: 5 * 60 * 1000 }
  );

  const allEntries = data?.entries ?? [];

  const entries = activeCategory === "all"
    ? allEntries
    : allEntries.filter((e) => mapProductToCategory(e.product ?? null, e.category) === activeCategory);

  const getCategoryColor = (catId: string) =>
    UPDATE_CATEGORIES.find((c) => c.id === catId)?.color ?? "#3635F1";

  const getCategoryLabel = (entry: { product: string | null; category: string }) => {
    const mapped = mapProductToCategory(entry.product, entry.category);
    return UPDATE_CATEGORIES.find((c) => c.id === mapped)?.label ?? entry.category;
  };

  const getCategoryColorForEntry = (entry: { product: string | null; category: string }) => {
    const mapped = mapProductToCategory(entry.product, entry.category);
    return getCategoryColor(mapped);
  };

  // Total pages: each page shows CARDS_PER_PAGE cards
  const totalPages = Math.max(1, Math.ceil(entries.length / CARDS_PER_PAGE));
  const clampedIndex = Math.min(slideIndex, totalPages - 1);
  const visibleEntries = entries.slice(clampedIndex * CARDS_PER_PAGE, clampedIndex * CARDS_PER_PAGE + CARDS_PER_PAGE);

  const goTo = (idx: number) => setSlideIndex(Math.max(0, Math.min(idx, totalPages - 1)));

  return (
    <ScrollReveal id="editions" className="py-20 relative overflow-hidden" style={{ background: "#F7F8FA" }}>
      {/* Decorative blobs */}
      <div className="liquis-blob liquis-blob-indigo" style={{ width: 500, height: 500, top: "-20%", left: "5%", opacity: 0.06, filter: "blur(100px)", position: "absolute", borderRadius: "50%", pointerEvents: "none" }} />
      <div className="liquis-blob liquis-blob-violet" style={{ width: 350, height: 350, bottom: "-10%", right: "5%", opacity: 0.05, filter: "blur(80px)", position: "absolute", borderRadius: "50%", pointerEvents: "none" }} />

      <div className="container relative">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="liquis-chapter-label block mb-3">What's New</span>
          <h2 className="liquis-heading-lg mb-4" style={{ color: "#141414" }}>What's new in JCP</h2>
          <p className="liquis-body max-w-xl mx-auto">The latest product launches and feature updates from the JioCommerce Platform team.</p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {UPDATE_CATEGORIES.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="px-4 py-2 rounded-full text-sm font-semibold border transition-all"
              style={{
                background: activeCategory === cat.id ? cat.color : "transparent",
                color: activeCategory === cat.id ? "#fff" : "#555",
                borderColor: activeCategory === cat.id ? cat.color : "#D1D5DB",
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              {cat.label}
            </motion.button>
          ))}
        </div>

        {/* Slider — fixed height so adding cards never grows the page */}
        <div className="relative">
          {/* Prev / Next arrows */}
          {totalPages > 1 && (
            <>
              <button
                onClick={() => goTo(clampedIndex - 1)}
                disabled={clampedIndex === 0}
                className="absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center transition-all hover:bg-[#3635F1] hover:border-[#3635F1] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Previous updates"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => goTo(clampedIndex + 1)}
                disabled={clampedIndex >= totalPages - 1}
                className="absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center transition-all hover:bg-[#3635F1] hover:border-[#3635F1] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Next updates"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Card viewport — drag/swipe wrapper for mobile */}
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={(_e, info) => {
              const SWIPE_THRESHOLD = 60;   // px offset
              const VEL_THRESHOLD   = 300;  // px/s velocity
              if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -VEL_THRESHOLD) {
                goTo(clampedIndex + 1);
              } else if (info.offset.x > SWIPE_THRESHOLD || info.velocity.x > VEL_THRESHOLD) {
                goTo(clampedIndex - 1);
              }
            }}
            style={{ cursor: totalPages > 1 ? "grab" : "default", touchAction: "pan-y" }}
            whileDrag={{ cursor: "grabbing" }}
          >
          {/* Card grid — fixed height, no overflow */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${clampedIndex}`}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.32, ease: EASE }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
              style={{ minHeight: 340 }}
            >
              {isLoading
                ? Array.from({ length: CARDS_PER_PAGE }).map((_, i) => (
                    <div key={i} className="liquis-card p-6 animate-pulse" style={{ minHeight: 320 }}>
                      <div className="h-4 w-24 bg-gray-200 rounded mb-4" />
                      <div className="h-5 w-full bg-gray-200 rounded mb-2" />
                      <div className="h-4 w-3/4 bg-gray-200 rounded" />
                    </div>
                  ))
                : entries.length === 0
                ? (
                    <div className="col-span-3 flex items-center justify-center" style={{ minHeight: 320 }}>
                      <div className="text-center text-gray-400">
                        <Sparkles className="w-10 h-10 mx-auto mb-3 opacity-30" />
                        <p>No updates in this category yet.</p>
                      </div>
                    </div>
                  )
                : visibleEntries.map((entry, i) => {
                    const catColor = getCategoryColorForEntry(entry);
                    const catLabel = getCategoryLabel(entry);
                    const displayTitle = (entry as any).displayTitle || entry.title;
                    const displaySummary = (entry as any).displaySummary || entry.summary;
                    const isNewEntry = (Date.now() - new Date(entry.publishedAt).getTime()) < 7 * 24 * 60 * 60 * 1000;
                    return (
                      <motion.div
                        key={entry.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: i * 0.06, ease: EASE }}
                        className="h-full"
                      >
                        <TiltCard intensity={4} className="h-full">
                          <div
                            className="liquis-card p-6 h-full flex flex-col gap-3"
                            style={{ borderTop: `3px solid ${catColor}`, minHeight: 320 }}
                          >
                            {/* Category badge + date */}
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <div className="flex items-center gap-2">
                                <span
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold text-white"
                                  style={{ background: catColor }}
                                >
                                  <Sparkles className="w-3 h-3" />
                                  {catLabel}
                                </span>
                                {isNewEntry && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600 border border-emerald-200">
                                    ✦ New
                                  </span>
                                )}
                              </div>
                              <span className="text-xs text-gray-400">{formatRelativeDate(entry.publishedAt)}</span>
                            </div>

                            {/* Title */}
                            <h3 className="text-[15px] font-bold leading-snug" style={{ color: "#141414" }}>
                              {displayTitle}
                            </h3>

                            {/* Summary — clamped to 4 lines so all cards stay the same height */}
                            <p className="text-sm text-gray-600 leading-relaxed flex-1" style={{ display: "-webkit-box", WebkitLineClamp: 5, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                              {displaySummary}
                            </p>

                            {/* Product tag */}
                            {entry.product && entry.product !== "NULL" && (
                              <div className="mt-auto pt-3 border-t border-gray-100">
                                <span className="text-xs font-medium text-gray-400">{entry.product}</span>
                              </div>
                            )}
                          </div>
                        </TiltCard>
                      </motion.div>
                    );
                  })}
            </motion.div>
          </AnimatePresence>
          </motion.div>{/* end drag wrapper */}

          {/* Dot pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Go to page ${i + 1}`}
                  className="transition-all rounded-full"
                  style={{
                    width: i === clampedIndex ? 24 : 8,
                    height: 8,
                    background: i === clampedIndex ? "#3635F1" : "#D1D5DB",
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* View all link */}
        <div className="text-center mt-10">
          <Link href="/update-log">
            <motion.button
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm border-2 transition-all"
              style={{ borderColor: "#3635F1", color: "#3635F1" }}
              whileHover={{ background: "#3635F1", color: "#fff", scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              View all updates <ArrowRight className="w-4 h-4" />
            </motion.button>
          </Link>
        </div>
      </div>
    </ScrollReveal>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   MAIN HOME COMPONENT
   ═══════════════════════════════════════════════════════════════════════════ */
export default function Home() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [blogIndex, setBlogIndex] = useState(0);

  const { data: brands = [] } = trpc.trustedBrands.list.useQuery();
  const { data: blogData } = trpc.content.getBlogPosts.useQuery({ page: 1, limit: 9 });
  const blogPosts = blogData?.posts ?? [];

  // ── SEO: title, description, keywords ──────────────────────────────────────
  useEffect(() => {
    // Title: 52 chars — within the 30–60 char target
    document.title = "Jio Commerce Platform — AI-Native Commerce OS";

    const setMeta = (name: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    // Description: 158 chars — within the 50–160 char target
    setMeta(
      "description",
      "JCP is India's AI-native unified commerce OS — powering omnichannel retail, order management, catalog, warehouse, and quick commerce for enterprise brands."
    );

    // Keywords covering the platform's core product surface
    setMeta(
      "keywords",
      "commerce platform, omnichannel retail, order management system, AI commerce, catalog management, warehouse management, quick commerce, JioMart, Tira Beauty, Ajio, Netmeds, India ecommerce, unified commerce OS"
    );

    return () => {
      document.title = "Jio Commerce Platform";
    };
  }, []);

  return (
    <SiteLayout>
      {/* Global kinetic polish */}
      <CursorGlow />
      <ScrollProgressBar />

      {/* ══════════════════════════════════════════════════════════════════════
          HERO — Liquis-style light theme
         ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden liquis-hero-bg pt-20">
        {/* Paint blob decorations */}
        <div className="liquis-blob liquis-blob-indigo animate-blob-float" style={{ width: 520, height: 520, top: "-10%", right: "-8%", opacity: 0.18 }} />
        <div className="liquis-blob liquis-blob-violet animate-blob-float-delay" style={{ width: 380, height: 380, bottom: "5%", left: "-6%", opacity: 0.14 }} />
        <div className="liquis-blob liquis-blob-coral" style={{ width: 220, height: 220, top: "30%", left: "20%", opacity: 0.08, filter: "blur(60px)", position: "absolute", borderRadius: "50%", pointerEvents: "none" }} />
        {/* Floating particle field */}
        <ParticleField />

        <div className="container relative z-10 pt-10 pb-14">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: text */}
            <div>
              {/* Eyebrow badge */}
              <a href="https://jiocommerce-v2.webflow.io/editions/playground" target="_blank" rel="noopener noreferrer">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border cursor-pointer hover:opacity-80 transition-opacity"
                  style={{ background: "rgba(54,53,241,0.06)", borderColor: "rgba(54,53,241,0.18)", color: "#3635F1" }}
                >
                  <motion.div animate={{ rotate: [0, 360] }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }}>
                    <Sparkles className="w-4 h-4" />
                  </motion.div>
                  <span className="text-sm font-semibold">Introducing JCP 2026 Edition</span>
                </motion.div>
              </a>

              <AnimatedHeadline />

              <motion.p
                className="liquis-body text-lg max-w-lg mb-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.0, ease: EASE }}
              >
                The unified commerce platform powering India's largest retail brands — from storefront to fulfilment, catalog to AI-driven growth.
              </motion.p>

              <motion.div
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.15, ease: EASE }}
              >
                <Link href="/contact-us">
                  <MagneticButton strength={0.4}>
                    <motion.div whileHover={{ scale: 1.06, y: -2 }} whileTap={{ scale: 0.96 }}>
                      <Button size="lg" className="liquis-btn-primary h-13 px-8 rounded-xl text-base font-semibold shadow-lg" style={{ background: "#3635F1", color: "#fff" }}>
                        Request a Demo <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </motion.div>
                  </MagneticButton>
                </Link>
                <a href="https://jiocommerce-v2.webflow.io/editions/playground" target="_blank" rel="noopener noreferrer">
                  <MagneticButton strength={0.3}>
                    <motion.div whileHover={{ scale: 1.06, y: -2 }} whileTap={{ scale: 0.96 }}>
                      <Button size="lg" variant="outline" className="h-13 px-8 rounded-xl text-base font-semibold border-2" style={{ borderColor: "#3635F1", color: "#3635F1", background: "transparent" }}>
                        <Play className="mr-2 w-4 h-4" /> Explore Editions 2025
                      </Button>
                    </motion.div>
                  </MagneticButton>
                </a>
              </motion.div>

              {/* Trust row */}
              <motion.div
                className="flex flex-wrap items-center gap-6 mt-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.4 }}
              >
                {["100+ enterprise brands", "1B+ orders processed", "99.9% uptime SLA"].map((t, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: "#3635F1" }} />
                    <span className="text-sm font-medium text-gray-600">{t}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: hero dashboard image */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
            >
              <TiltCard intensity={5}>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border" style={{ borderColor: "rgba(54,53,241,0.12)", height: 380 }}>
                  {/* Browser chrome */}
                  <div className="flex items-center gap-2 px-4 py-2.5 border-b" style={{ background: "#FFFFFF", borderColor: "#E5E7EB" }}>
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-amber-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                    <div className="flex-1" />
                    <motion.div className="flex items-center gap-1 text-xs font-semibold text-green-600"
                      animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                      <Activity className="w-3 h-3" /> LIVE
                    </motion.div>
                  </div>
                  <div className="h-full" style={{ height: "calc(100% - 40px)" }}>
                    <LiveDashboardPanel />
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 inset-x-0 h-24 pointer-events-none" style={{ background: "linear-gradient(to bottom, transparent, #FFFFFF)" }} />
      </section>

      {/* Chapter nav */}
      <ChapterNav chapters={CHAPTERS} />

      {/* ══════════════════════════════════════════════════════════════════════
          PLATFORM IN ACTION
         ══════════════════════════════════════════════════════════════════════ */}
      <PlatformInAction />

      {/* ══════════════════════════════════════════════════════════════════════
          TRUSTED BRANDS MARQUEE
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="brands" className="py-16 border-y" style={{ background: "#FFFFFF", borderColor: "#E5E7EB" }}>
        <div className="container mb-8 text-center">
          <span className="liquis-chapter-label">Trusted by India's leading brands</span>
        </div>
        <div className="overflow-hidden relative">
          <div className="flex animate-marquee gap-12 items-center">
            {[...brands, ...brands].map((brand: any, i: number) => (
              <div key={i} className="flex-shrink-0 flex flex-col items-center gap-2 px-4">
                <img
                  src={brand.logoUrl}
                  alt={brand.name}
                  className="h-10 w-auto object-contain"
                  style={{ filter: "grayscale(20%) opacity(0.8)" }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                    const parent = (e.target as HTMLImageElement).parentElement;
                    if (parent) {
                      const span = document.createElement("span");
                      span.className = "text-sm font-semibold text-gray-500";
                      span.textContent = brand.name;
                      parent.appendChild(span);
                    }
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          METRICS
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="metrics" className="py-20" style={{ background: "#F7F8FA" }}>
        <div className="container">
          <div className="text-center mb-12">
            <span className="liquis-chapter-label block mb-3">Platform Scale</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>The numbers that define enterprise commerce</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0" style={{ borderColor: "#E5E7EB", border: "1px solid #E5E7EB", borderRadius: "1rem", overflow: "hidden", background: "#FFFFFF" }}>
            {[
              { value: 100, suffix: "+", label: "Enterprise brands" },
              { value: 1, suffix: "B+", label: "Orders processed" },
              { value: 99.9, suffix: "%", label: "Platform uptime" },
              { value: 150, suffix: "+", label: "New features in 2025" },
            ].map((m, i) => (
              <MetricCard key={m.label} {...m} index={i} />
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          AI VALUE PROPOSITION
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="ai-value" className="py-24 relative overflow-hidden" style={{ background: "#FFFFFF" }}>
        {/* Decorative blobs */}
        <div className="liquis-blob liquis-blob-indigo" style={{ width: 400, height: 400, top: "10%", right: "-5%", opacity: 0.07, filter: "blur(80px)", position: "absolute", borderRadius: "50%", pointerEvents: "none" }} />
        <div className="liquis-blob liquis-blob-violet" style={{ width: 300, height: 300, bottom: "10%", left: "-5%", opacity: 0.06, filter: "blur(80px)", position: "absolute", borderRadius: "50%", pointerEvents: "none" }} />
        <div className="container relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="liquis-chapter-label block mb-4">AI Commerce Engine</span>
              <h2 className="liquis-heading-lg mb-6" style={{ color: "#141414" }}>
                AI that works for your business,{" "}
                <span className="liquis-gradient-text">not the other way around</span>
              </h2>
              <p className="liquis-body mb-8">
                JCP's AI layer is embedded across every module — from demand forecasting to personalised recommendations — so intelligence is built in, not bolted on.
              </p>
              <div className="space-y-0">
                {AI_VALUE_ITEMS.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      className="liquis-bullet-row"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.5, ease: EASE }}
                    >
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(54,53,241,0.08)" }}>
                        <Icon className="w-5 h-5" style={{ color: "#3635F1" }} />
                      </div>
                      <div>
                        <div className="font-semibold text-sm" style={{ color: "#141414" }}>{item.title}</div>
                        <div className="text-sm text-gray-500">{item.desc}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
              <div className="mt-8">
                <Link href="/ai-commerce-engine">
                  <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="inline-flex">
                    <Button className="h-12 px-7 rounded-xl font-semibold" style={{ background: "#3635F1", color: "#fff" }}>
                      Explore AI Engine <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </motion.div>
                </Link>
              </div>
            </div>
            <div className="relative">
              <TiltCard intensity={4}>
                <div className="relative rounded-2xl overflow-hidden shadow-xl border" style={{ borderColor: "rgba(54,53,241,0.1)" }}>
                  <img
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-commerce-Yr5XBGgZcHK84p4j9pwVpF.webp"
                    alt="JCP AI Commerce Engine"
                    className="w-full h-auto"
                    onError={(e) => { (e.target as HTMLImageElement).src = "https://placehold.co/700x450/EEF0FE/3635F1?text=AI+Commerce+Engine"; }}
                  />
                  {/* GIF-style AI overlays */}
                  <NetworkNodes color="#3635F1" nodeCount={6} />
                  <OrbitRing color="#8B5CF6" size={160} speed={12} opacity={0.18} />
                  <GlowHalo color="#3635F1" size={280} opacity={0.08} speed={5} />
                  <ScanLine color="#8B5CF6" opacity={0.08} speed={5} />
                  <PulseDot color="#F59E0B" size={9} x="75%" y="30%" delay={0.5} />
                  <PulseDot color="#3635F1" size={7} x="25%" y="65%" delay={1.2} />
                  <StatusBeacon label="AI ACTIVE" color="#8B5CF6" top={12} right={12} />
                </div>
              </TiltCard>
              {/* Floating AI badge */}
              <motion.div
                className="absolute -bottom-4 -left-4 px-5 py-3 rounded-2xl shadow-xl border"
                style={{ background: "#FFFFFF", borderColor: "rgba(54,53,241,0.15)" }}
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(54,53,241,0.1)" }}>
                    <Brain className="w-4 h-4" style={{ color: "#3635F1" }} />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 font-medium">AI Recommendation</div>
                    <div className="text-sm font-bold" style={{ color: "#141414" }}>+34% AOV uplift</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          SCROLL STORY (sticky)
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollStorySection />

      {/* ══════════════════════════════════════════════════════════════════════
          FEATURES GRID
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="features" className="py-24" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <div className="text-center mb-14">
            <span className="liquis-chapter-label block mb-3">Platform Capabilities</span>
            <h2 className="liquis-heading-lg mb-4" style={{ color: "#141414" }}>
              Everything you need to{" "}
              <span className="liquis-gradient-text">win in commerce</span>
            </h2>
            <p className="liquis-body max-w-xl mx-auto">A complete suite of commerce capabilities built for enterprise scale — deeply integrated, endlessly extensible.</p>
          </div>
          {/* Cascade 3D grid with perspective */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: 1200 }}>
            {FEATURES.map((feat, i) => (
              <FeatureCard key={feat.title} feat={feat} i={i} />
            ))}
            {/* CTA card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: FEATURES.length * 0.09, ease: EASE }}
              className="liquis-card-soft p-7 flex flex-col items-start justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: "rgba(54,53,241,0.08)" }}>
                  <Puzzle className="w-6 h-6" style={{ color: "#3635F1" }} />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: "#141414" }}>Extension Ecosystem</h3>
                <p className="liquis-body-sm">300+ pre-built integrations and a developer-first API platform to extend JCP for any use case.</p>
              </div>
              <Link href="/extension-ecosystem">
                <motion.div whileHover={{ x: 4 }} className="inline-flex items-center gap-2 mt-6 text-sm font-semibold" style={{ color: "#3635F1" }}>
                  Explore integrations <ArrowRight className="w-4 h-4" />
                </motion.div>
              </Link>
            </motion.div>
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          USE CASES — Liquis accordion style
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="use-cases" className="py-24" style={{ background: "#F7F8FA" }}>
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="lg:sticky lg:top-32">
              <span className="liquis-chapter-label block mb-4">Use Cases</span>
              <h2 className="liquis-heading-lg mb-6" style={{ color: "#141414" }}>
                Built for every{" "}
                <span className="liquis-gradient-text">commerce model</span>
              </h2>
              <p className="liquis-body mb-8">
                Whether you're running a single brand, a marketplace, or a hyperlocal delivery network — JCP adapts to your model.
              </p>
              <Link href="/solutions">
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="inline-flex">
                  <Button className="h-12 px-7 rounded-xl font-semibold" style={{ background: "#3635F1", color: "#fff" }}>
                    View all solutions <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </motion.div>
              </Link>
            </div>
            <div className="space-y-3">
              {USE_CASES.map((uc, i) => {
                const Icon = uc.icon;
                return (
                  <motion.div
                    key={uc.title}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5, ease: EASE }}
                  >
                    <Link href={uc.link}>
                      <motion.div
                        className="liquis-accordion-card group"
                        whileHover={{ scale: 1.01 }}
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(255,255,255,0.2)" }}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="font-semibold text-white">{uc.title}</div>
                            <div className="text-sm text-white/70 mt-0.5 hidden group-hover:block">{uc.desc}</div>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-white/60 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                      </motion.div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          PLATFORM TABS
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="platform-tabs" className="py-24" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <div className="text-center mb-12">
            <span className="liquis-chapter-label block mb-3">Commerce Channels</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Every channel,{" "}
              <span className="liquis-gradient-text">one platform</span>
            </h2>
          </div>

          {/* Tab buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {PLATFORM_TABS.map((tab, i) => {
              const Icon = tab.icon;
              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(i)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all"
                  style={activeTab === i
                    ? { background: "#3635F1", color: "#FFFFFF", boxShadow: "0 4px 16px rgba(54,53,241,0.25)" }
                    : { background: "#F7F8FA", color: "#6B7280", border: "1px solid #E5E7EB" }
                  }
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </motion.button>
              );
            })}
          </div>

          {/* Tab content */}
          <AnimatePresence mode="wait">
            {PLATFORM_TABS.map((tab, i) => activeTab === i && (
              <motion.div
                key={tab.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="grid lg:grid-cols-2 gap-12 items-center"
              >
                <div>
                  <h3 className="liquis-heading-sm mb-4" style={{ color: "#141414" }}>{tab.headline}</h3>
                  <p className="liquis-body mb-6">{tab.sub}</p>
                  <ul className="space-y-3 mb-8">
                    {tab.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(54,53,241,0.1)" }}>
                          <CheckCircle2 className="w-3.5 h-3.5" style={{ color: "#3635F1" }} />
                        </div>
                        <span className="text-sm font-medium" style={{ color: "#4A4A4A" }}>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-6">
                    <Link href={tab.href}>
                      <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="inline-flex">
                        <Button className="h-11 px-6 rounded-xl font-semibold" style={{ background: "#3635F1", color: "#fff" }}>
                          Learn more <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </motion.div>
                    </Link>
                    <div className="text-center">
                      <div className="text-2xl font-extrabold" style={{ color: "#3635F1" }}>{tab.stat.value}</div>
                      <div className="text-xs text-gray-500">{tab.stat.label}</div>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl shadow-xl border overflow-hidden" style={{ borderColor: "rgba(54,53,241,0.1)", background: "#FAFBFF" }}>
                  {PLATFORM_TAB_SCREENS[tab.id]}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          VIDEO / DEMO
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="video" className="py-24" style={{ background: "#F7F8FA" }}>
        <div className="container">
          <div className="text-center mb-10">
            <span className="liquis-chapter-label block mb-3">Platform Demo</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>See JCP in action</h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="relative rounded-2xl overflow-hidden shadow-2xl border cursor-pointer group"
              style={{ borderColor: "rgba(54,53,241,0.12)" }}
              whileHover={{ scale: 1.01 }}
              onClick={() => setVideoPlaying(true)}
            >
              {!videoPlaying ? (
                <>
                  <img
                    src={`https://img.youtube.com/vi/WWkdeqrfQFU/maxresdefault.jpg`}
                    alt="JCP Platform Demo"
                    className="w-full h-auto"
                    onError={(e) => { (e.target as HTMLImageElement).src = "https://placehold.co/1280x720/EEF0FE/3635F1?text=JCP+Platform+Demo"; }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(54,53,241,0.12)" }}>
                    <motion.div
                      className="w-20 h-20 rounded-full flex items-center justify-center shadow-2xl"
                      style={{ background: "#3635F1" }}
                      whileHover={{ scale: 1.15 }}
                      animate={{ boxShadow: ["0 0 0 0 rgba(54,53,241,0.4)", "0 0 0 24px rgba(54,53,241,0)"] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      <Play className="w-8 h-8 text-white ml-1" />
                    </motion.div>
                  </div>
                </>
              ) : (
                <iframe
                  src="https://www.youtube.com/embed/WWkdeqrfQFU?autoplay=1"
                  className="w-full aspect-video"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              )}
            </motion.div>
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          AI ENGINE DEEP DIVE
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="ai-section" className="py-24" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <div className="text-center mb-14">
            <span className="liquis-chapter-label block mb-3">AI Engine</span>
            <h2 className="liquis-heading-lg mb-4" style={{ color: "#141414" }}>
              Intelligence at every{" "}
              <span className="liquis-gradient-text">commerce touchpoint</span>
            </h2>
            <p className="liquis-body max-w-xl mx-auto">From demand forecasting to real-time personalisation, JCP's AI works silently across your entire operation.</p>
          </div>
          {/* Spiral card entrance for AI grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: TrendingUp, title: "Demand Forecasting", desc: "Predict demand with 94% accuracy using historical sales, seasonality, and external signals.", stat: "40% fewer stockouts", color: "#3635F1" },
              { icon: Target, title: "Personalisation Engine", desc: "Serve hyper-relevant product recommendations and dynamic pricing to every shopper.", stat: "2× conversion rate", color: "#6464FF" },
              { icon: Truck, title: "Smart Routing", desc: "Auto-assign orders to the optimal fulfilment node based on SLA, cost, and capacity.", stat: "25% logistics savings", color: "#8B5CF6" },
              { icon: Sparkles, title: "Content Generation", desc: "Generate product titles, descriptions, and SEO metadata at scale with AI copywriting.", stat: "10× faster time-to-shelf", color: "#3635F1" },
              { icon: BarChart3, title: "Revenue Analytics", desc: "Real-time dashboards with AI-driven insights on revenue, margins, and growth levers.", stat: "2.8× ROAS improvement", color: "#6464FF" },
              { icon: RefreshCw, title: "Returns Optimisation", desc: "Predict return likelihood and automate disposition decisions to reduce reverse logistics cost.", stat: "30% return cost reduction", color: "#8B5CF6" },
            ].map((item, i) => {
              const Icon = item.icon;
              const sv = spiralCard(i);
              return (
                <motion.div
                  key={item.title}
                  initial={sv.hidden}
                  whileInView={sv.show}
                  viewport={{ once: true, amount: 0.2 }}
                  className="liquis-card p-6 group"
                  whileHover={{ y: -8, scale: 1.03, boxShadow: "0 20px 50px rgba(54,53,241,0.13)" }}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <motion.div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${item.color}12` }}
                      whileHover={{ scale: 1.2, rotate: 10 }}
                    >
                      <Icon className="w-5 h-5" style={{ color: item.color }} />
                    </motion.div>
                    <div>
                      <h3 className="font-bold text-base mb-1" style={{ color: "#141414" }}>{item.title}</h3>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                  <motion.div
                    className="px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5"
                    style={{ background: `${item.color}10` }}
                    whileHover={{ scale: 1.06, background: `${item.color}20` }}
                  >
                    <Zap className="w-3.5 h-3.5" style={{ color: item.color }} />
                    <span className="text-xs font-bold" style={{ color: item.color }}>{item.stat}</span>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
          <div className="text-center mt-10">
            <Link href="/ai-commerce-engine">
              <MagneticButton strength={0.4}>
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="inline-flex">
                  <Button className="h-12 px-8 rounded-xl font-semibold" style={{ background: "#3635F1", color: "#fff" }}>
                    Explore AI Engine <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </motion.div>
              </MagneticButton>
            </Link>
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          CASE STUDIES
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="case-studies" className="py-24" style={{ background: "#F7F8FA" }}>
        <div className="container">
          <div className="text-center mb-14">
            <span className="liquis-chapter-label block mb-3">Customer Success</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Real results from{" "}
              <span className="liquis-gradient-text">real brands</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {CASE_STUDIES.map((cs, i) => (
              <motion.div
                key={cs.brand}
                initial={spiralCard(i).hidden}
                whileInView={spiralCard(i).show}
                viewport={{ once: true, amount: 0.2 }}
                className="liquis-card p-8 group"
                whileHover={{ y: -10, scale: 1.02, boxShadow: "0 24px 60px rgba(54,53,241,0.14)", borderColor: "#3635F1" }}
              >
                <div className="flex items-center mb-4" style={{ minHeight: 48 }}>
                  <img
                    src={cs.logo}
                    alt={cs.brand}
                    style={{ height: cs.logoHeight, maxWidth: 160, objectFit: "contain" }}
                    className="block"
                  />
                </div>
                <p className="liquis-body-sm mb-5">{cs.outcome}</p>
                <div className="flex flex-wrap gap-2">
                  {cs.metrics.map((m) => (
                    <span key={m} className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: "rgba(54,53,241,0.08)", color: "#3635F1" }}>{m}</span>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-1 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "#3635F1" }}>
                  Read case study <ChevronRight className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          TESTIMONIALS
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="testimonials" className="py-24" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <div className="text-center mb-14">
            <span className="liquis-chapter-label block mb-3">Testimonials</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              What our customers{" "}
              <span className="liquis-gradient-text">say about JCP</span>
            </h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="liquis-card p-10 text-center"
              >
                <div className="flex justify-center mb-4">
                  <Quote className="w-10 h-10" style={{ color: "rgba(54,53,241,0.2)" }} />
                </div>
                <div className="flex justify-center gap-1 mb-6">
                  {Array.from({ length: TESTIMONIALS[activeTestimonial].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" style={{ color: "#F5A920" }} />
                  ))}
                </div>
                <p className="text-xl font-medium leading-relaxed mb-8" style={{ color: "#141414" }}>
                  "{TESTIMONIALS[activeTestimonial].quote}"
                </p>
                <div>
                  <div className="font-bold" style={{ color: "#141414" }}>{TESTIMONIALS[activeTestimonial].name}</div>
                  <div className="text-sm text-gray-500">{TESTIMONIALS[activeTestimonial].title}</div>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="flex justify-center gap-2 mt-6">
              {TESTIMONIALS.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className="rounded-full transition-all"
                  style={{
                    width: activeTestimonial === i ? 24 : 8,
                    height: 8,
                    background: activeTestimonial === i ? "#3635F1" : "#E5E7EB",
                  }}
                  whileHover={{ scale: 1.2 }}
                />
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          ENTERPRISE TRUST
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="enterprise" className="py-24" style={{ background: "#F7F8FA" }}>
        <div className="container">
          <div className="text-center mb-14">
            <span className="liquis-chapter-label block mb-3">Enterprise Grade</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Built for scale,{" "}
              <span className="liquis-gradient-text">secured for enterprise</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ENTERPRISE_TRUST.map((item, i) => {
              const Icon = item.icon;
              const cv = cascadeCard(i);
              return (
                <motion.div
                  key={item.title}
                  initial={cv.hidden}
                  whileInView={cv.show}
                  viewport={{ once: true, amount: 0.2 }}
                  className="liquis-card p-7 text-center group"
                  whileHover={{ y: -10, scale: 1.04, boxShadow: "0 20px 50px rgba(54,53,241,0.14)", borderColor: "#3635F1" }}
                >
                  <motion.div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
                    style={{ background: "rgba(54,53,241,0.08)" }}
                    whileHover={{ scale: 1.25, rotate: 15, background: "rgba(54,53,241,0.15)" }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Icon className="w-7 h-7" style={{ color: "#3635F1" }} />
                  </motion.div>
                  <h3 className="font-bold text-base mb-2" style={{ color: "#141414" }}>{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          INTEGRATIONS
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="integrations" className="py-24" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <div className="text-center mb-14">
            <span className="liquis-chapter-label block mb-3">Ecosystem</span>
            <h2 className="liquis-heading-lg mb-4" style={{ color: "#141414" }}>
              Connects with your{" "}
              <span className="liquis-gradient-text">entire stack</span>
            </h2>
            <p className="liquis-body max-w-xl mx-auto">300+ pre-built integrations across payments, logistics, CRM, ERP, and marketing — ready to plug in.</p>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {INTEGRATIONS.map((intg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.5, rotate: (i % 2 === 0 ? -12 : 12) }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: (i % 12) * 0.04, ease: EASE }}
                whileHover={{ y: -8, scale: 1.1, boxShadow: "0 12px 30px rgba(54,53,241,0.18)", borderColor: "#3635F1", background: "rgba(54,53,241,0.06)" }}
                className="flex flex-col items-center justify-center p-4 rounded-2xl border cursor-pointer"
                style={{ background: "#F7F8FA", borderColor: "#E5E7EB" }}
              >
                <motion.div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-2 overflow-hidden bg-white"
                  style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.08)" }}
                  whileHover={{ scale: 1.12 }}
                >
                  <img
                    src={intg.logo}
                    alt={intg.name}
                    className="w-10 h-10 object-contain"
                    loading="lazy"
                  />
                </motion.div>
                <span className="text-xs font-semibold text-center leading-tight" style={{ color: "#141414" }}>{intg.name}</span>
                <span className="text-[10px] text-gray-400 mt-0.5">{intg.category}</span>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/extension-ecosystem">
              <MagneticButton strength={0.3}>
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="inline-flex">
                  <Button variant="outline" className="h-11 px-7 rounded-xl font-semibold border-2" style={{ borderColor: "#3635F1", color: "#3635F1" }}>
                    View all integrations <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </motion.div>
              </MagneticButton>
            </Link>
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          WHAT'S NEW — CATEGORY-TABBED UPDATE LOG
         ══════════════════════════════════════════════════════════════════════ */}
      <WhatsNewSection />

      {/* ══════════════════════════════════════════════════════════════════════
          BLOG
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="blog" className="py-24" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="liquis-chapter-label block mb-3">Insights</span>
              <h2 className="liquis-heading-sm" style={{ color: "#141414" }}>Latest from our blog</h2>
            </div>
            <div className="hidden md:flex gap-2">
              <motion.button
                onClick={() => setBlogIndex(Math.max(0, blogIndex - 1))}
                disabled={blogIndex === 0}
                className="w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-30 border transition-colors"
                style={{ borderColor: "#E5E7EB" }}
                whileHover={{ scale: 1.1, backgroundColor: "#F7F8FA" }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft className="w-4 h-4 text-gray-500" />
              </motion.button>
              <motion.button
                onClick={() => setBlogIndex(Math.min(blogPosts.length - 3, blogIndex + 1))}
                disabled={blogIndex >= blogPosts.length - 3}
                className="w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-30 border transition-colors"
                style={{ borderColor: "#E5E7EB" }}
                whileHover={{ scale: 1.1, backgroundColor: "#F7F8FA" }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </motion.button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.slice(blogIndex, blogIndex + 3).map((post: any, i: number) => (
              <motion.div
                key={post.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5, ease: EASE }}
              >
                <Link href={post.slug ? `/blog/${post.slug}` : "/blog"}>
                  <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
                    <Card className="group liquis-card overflow-hidden cursor-pointer h-full border-0">
                      <div className="flex items-center justify-center overflow-hidden relative rounded-t-2xl" style={{ background: "linear-gradient(135deg, rgba(54,53,241,0.08), rgba(139,92,246,0.05))" }}>
                        {post.featuredImageUrl ? (
                          <img src={post.featuredImageUrl} alt={post.title} className="w-full h-auto block" />
                        ) : (
                          <div className="flex flex-col items-center gap-2 opacity-40">
                            <BarChart3 className="w-10 h-10" style={{ color: "#3635F1" }} />
                            <span className="text-xs font-medium uppercase tracking-widest" style={{ color: "#3635F1" }}>{post.category}</span>
                          </div>
                        )}
                        <div className="absolute bottom-0 inset-x-0 h-1" style={{ background: "linear-gradient(to right, #3635F1, #8B5CF6, transparent)" }} />
                      </div>
                      <CardContent className="p-5">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "rgba(54,53,241,0.08)", color: "#3635F1" }}>{post.category}</span>
                          <span className="text-xs text-gray-400">{post.date}</span>
                          {post.readTime && <span className="text-xs text-gray-400">{post.readTime} min read</span>}
                        </div>
                        <h3 className="font-bold mb-2 group-hover:text-[#3635F1] transition-colors line-clamp-2" style={{ color: "#141414" }}>{post.title}</h3>
                        <p className="text-sm text-gray-500 line-clamp-2">{post.excerpt}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/blog">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="inline-flex">
                <Button variant="outline" className="h-11 px-7 rounded-xl font-semibold border-2" style={{ borderColor: "#3635F1", color: "#3635F1" }}>
                  View All Articles <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </motion.div>
            </Link>
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          FINAL CTA — indigo gradient (Liquis accent card style)
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="cta" className="py-28 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #3635F1 0%, #6464FF 50%, #8B5CF6 100%)" }}>
          <motion.div
            className="absolute -top-20 -right-20 w-80 h-80 rounded-full blur-3xl"
            style={{ background: "rgba(255,255,255,0.12)" }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.25, 0.1] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full blur-3xl"
            style={{ background: "rgba(255,255,255,0.08)" }}
            animate={{ scale: [1, 1.4, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          />
        </div>
        <div className="container relative text-center">
          <motion.h2
            className="liquis-heading-hero text-white mb-6"
            style={{ color: "#FFFFFF", fontStyle: "italic" }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            Ready to modernise your commerce with AI?
          </motion.h2>
          <motion.p
            className="text-white/80 text-xl mb-10 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          >
            Join 100+ enterprise brands already scaling with JCP. Get a personalised demo tailored to your business.
          </motion.p>
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          >
            <Link href="/contact-us">
              <MagneticButton strength={0.45}>
                <motion.div whileHover={{ scale: 1.08, y: -3 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="bg-white font-bold px-10 h-14 rounded-xl shadow-xl text-base" style={{ color: "#3635F1" }}>
                    Request a Demo <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
              </MagneticButton>
            </Link>
            <Link href="/contact-us">
              <MagneticButton strength={0.3}>
                <motion.div whileHover={{ scale: 1.08, y: -3 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 font-semibold px-10 h-14 rounded-xl text-base">
                    Talk to an Expert
                  </Button>
                </motion.div>
              </MagneticButton>
            </Link>
          </motion.div>
          <motion.p
            className="text-white/50 text-sm mt-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            No credit card required · Dedicated onboarding support · Go live in weeks
          </motion.p>
        </div>
      </ScrollReveal>

    </SiteLayout>
  );
}
