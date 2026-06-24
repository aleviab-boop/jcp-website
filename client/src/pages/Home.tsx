import React, { useRef, useState, useCallback, useEffect, useMemo } from "react";
import Lottie from "lottie-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { JioButton } from "@/sections/Foundation";
import {
  FiftyFifty,
  Metrics,
  IndexFiftyFifty,
  ProductCards,
  RichIconSection,
  Accordion,
  FullWidthMedia,
  CaseStudyAndSuccessStories,
  Banner,
} from "@/sections";
import { Card, CardContent } from "@/components/ui/card";
import SiteLayout from "@/components/SiteLayout";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { ChapterNav } from "@/components/ChapterNav";
import {
  OrbitRing, PulseDot, ScanLine, FloatingParticles, GlowHalo,
  DataStream, CornerBrackets, NetworkNodes, StatusBeacon, HexGrid,
  RippleCircle,
} from "@/components/AnimatedOverlay";
// SVG graphics — direct imports (each <70KB, negligible vs 2.5MB initial load)
import { IsometricHeroScene } from "@/components/IsometricHeroScene";
import { PlatformIsometricGraphic } from "@/components/PlatformIsometricGraphic";
import SolutionsHubGraphic from "@/components/SolutionsHubGraphic";
import { ExtensionEcosystem } from "@/components/ExtensionEcosystem";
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
  Warehouse, Tag, Bot, Eye, Cpu,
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
/* Fan card: each card fades up from a slight offset */
const spiralCard = (i: number) => ({
  hidden: {
    opacity: 0,
    y: 40,
    x: (i % 3 === 0 ? -20 : i % 3 === 1 ? 0 : 20),
  },
  show: {
    opacity: 1, y: 0, x: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: EASE as any },
  },
});
/* Cascade: cards fade up with stagger */
const cascadeCard = (i: number) => ({
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1, y: 0,
    transition: { duration: 0.55, delay: i * 0.09, ease: EASE as any },
  },
});

/* Scroll-linked reveal */
function AutoPlayVideo({ src }: { src: string }) {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.5 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full"
        controls
        muted
        playsInline
        preload="metadata"
        style={{ background: "#000" }}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}

function ScrollReveal({ children, className = "", id, ...rest }: { children: React.ReactNode; className?: string; id?: string; [k: string]: any }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.3"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <motion.section ref={ref} id={id} className={className} style={{ opacity, position: "relative" }} {...rest}>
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

/* Hover lift card — no 3D perspective to avoid repaint */
function TiltCard({ children, className = "", intensity = 8, ...rest }: { children: React.ReactNode; className?: string; intensity?: number; [k: string]: any }) {
  return (
    <motion.div
      className={className}
      whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
      {...rest}
    >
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
        background: "radial-gradient(circle, rgba(0,87,255,0.10) 0%, rgba(139,92,246,0.05) 40%, transparent 70%)",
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
      style={{ scaleX, background: "linear-gradient(90deg, #0057FF, #8B5CF6, #3B82F6)" }}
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
            background: p.id % 3 === 0 ? "#0057FF" : p.id % 3 === 1 ? "#8B5CF6" : "#3B82F6",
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
      whileHover={{ y: -10, scale: 1.03, boxShadow: "0 24px 60px rgba(0,87,255,0.14)", borderColor: "#0057FF" }}
    >
      <motion.div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
        style={{ background: "rgba(0,87,255,0.08)" }}
        whileHover={{ scale: 1.2, rotate: 12, background: "rgba(0,87,255,0.15)" }}
        transition={{ duration: 0.3 }}
      >
        <Icon className="w-6 h-6" style={{ color: "#0057FF" }} />
      </motion.div>
      <h3 className="text-lg font-bold mb-2" style={{ color: "#141414" }}>{feat.title}</h3>
      <p className="liquis-body-sm">{feat.desc}</p>
      <motion.div
        className="mt-4 flex items-center gap-1 text-sm font-semibold"
        style={{ color: "#0057FF" }}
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
        style={{ background: "radial-gradient(ellipse at center, rgba(0,87,255,0.08) 0%, transparent 70%)" }}
      />
      <motion.div
        className="text-5xl md:text-6xl font-extrabold mb-2 tabular-nums relative"
        style={{ color: "#0057FF" }}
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
    { id: "#8840", status: "Processing", color: "#0057FF", route: "Bengaluru → Pune" },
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
    color: "#0057FF",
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
    <ScrollReveal id="platform-demo" className="py-14 md:py-20 shopify-section-dark" style={{ background: 'linear-gradient(135deg, #0a1628 0%, #0d1f35 100%)' }}>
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
              style={{ background: "#0057FF", color: "#FFFFFF", boxShadow: "0 4px 20px rgba(0,87,255,0.30)" }}
              whileHover={{ scale: 1.04, boxShadow: "0 6px 28px rgba(0,87,255,0.45)" }}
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
                    <DataStream color={tab.color} />
                    <PulseDot color={tab.color} x="80%" y="25%" delay={0.3} />
                    <PulseDot color={tab.color} x="15%" y="70%" delay={1.1} />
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
    { id: "#8840", status: "Processing", city: "Delhi", color: "#0057FF" },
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
          { label: "GMV Today", val: 24.87, prefix: "₹", suffix: " Cr", color: "#0057FF" },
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
              fill="none" stroke="#0057FF" strokeWidth="8" strokeLinecap="round"
              strokeDasharray="120"
              animate={{ strokeDashoffset: 120 - (speedVal / 100) * 120 }}
              initial={{ strokeDashoffset: 120 - (99.2 / 100) * 120 }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
            />

          </svg>
          <div className="text-base font-extrabold" style={{ color: "#0057FF" }}>{speedVal.toFixed(1)}%</div>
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
   LIGHT-TONED ANIMATED GRAPHICS — Hero, AI Commerce Engine, Enterprise Ready
   ═══════════════════════════════════════════════════════════════════════════ */

/**
 * HeroCommerceGraphic — light-toned animated commerce dashboard for the Hero section.
 */
function HeroCommerceGraphic() {
  const [gmv, setGmv] = useState(2487);
  const [orders, setOrders] = useState(1840);
  const [conv, setConv] = useState(4.2);
  const [orderIdx, setOrderIdx] = useState(0);
  const [barPhase, setBarPhase] = useState(0);
  const orderRows = [
    { id: "#8841", city: "Mumbai",    status: "Dispatched", color: "#10B981" },
    { id: "#8840", city: "Delhi",     status: "Processing", color: "#0057FF" },
    { id: "#8839", city: "Bengaluru", status: "Delivered",  color: "#059669" },
    { id: "#8838", city: "Chennai",   status: "Pending",    color: "#F59E0B" },
    { id: "#8837", city: "Kolkata",   status: "Dispatched", color: "#10B981" },
  ];
  const barBase = [62, 78, 55, 90, 71, 95, 68, 88, 74, 100, 82, 91];
  const barLabels = ["J","F","M","A","M","J","J","A","S","O","N","D"];
  useEffect(() => {
    const t1 = setInterval(() => setGmv(v => v + Math.floor(Math.random() * 5 + 1)), 3000);
    const t2 = setInterval(() => setOrders(v => v + Math.floor(Math.random() * 3 + 1)), 2500);
    const t3 = setInterval(() => setConv(v => parseFloat((v + (Math.random() > 0.5 ? 0.01 : -0.01)).toFixed(2))), 4000);
    const t4 = setInterval(() => setOrderIdx(v => (v + 1) % orderRows.length), 3500);
    const t5 = setInterval(() => setBarPhase(v => v + 1), 6000);
    return () => { clearInterval(t1); clearInterval(t2); clearInterval(t3); clearInterval(t4); clearInterval(t5); };
  }, []);
  const visibleOrders = [orderRows[orderIdx % orderRows.length], orderRows[(orderIdx + 1) % orderRows.length]];
  const kpis = [
    { label: "GMV Today",    val: `\u20b9${(gmv / 100).toFixed(2)} Cr`, color: "#0057FF" },
    { label: "Order Volume", val: `${(orders / 100).toFixed(2)}L`,        color: "#059669" },
    { label: "Conversion",   val: `${conv.toFixed(2)}%`,                  color: "#7C3AED" },
    { label: "Fulfillment",  val: "99.2%",                                color: "#0891B2" },
  ];
  return (
    <div className="w-full" style={{ background: "#F8F9FF", borderRadius: 20, padding: 16, fontFamily: 'JioTypeW05, sans-serif' }}>
      {/* App bar */}
      <div className="flex items-center gap-2 mb-3 pb-3" style={{ borderBottom: "1px solid #EEF0FF" }}>
        <div className="flex gap-1">
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FCA5A5" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FCD34D" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#6EE7B7" }} />
        </div>
        <div className="flex gap-1.5 ml-2">
          {["E-Commerce","In-Store","Order Mgmt","Catalog"].map((tab, i) => (
            <span key={tab} className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{
              background: i === 0 ? "#0057FF" : "transparent",
              color: i === 0 ? "#fff" : "#9CA3AF",
            }}>{tab}</span>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-1">
          <motion.div className="w-1.5 h-1.5 rounded-full" style={{ background: "#10B981" }}
            animate={{ scale: [1, 1.6, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }} />
          <span className="text-[10px] font-semibold" style={{ color: "#10B981" }}>LIVE</span>
        </div>
      </div>
      {/* KPI row */}
      <div className="grid grid-cols-4 gap-2 mb-3">
        {kpis.map(k => (
          <div key={k.label} className="rounded-xl p-2.5" style={{ background: "#FFFFFF", border: "1px solid #EEF0FF", boxShadow: "0 1px 4px rgba(0,87,255,0.06)" }}>
            <div className="text-[9px] font-medium mb-0.5" style={{ color: "#9CA3AF" }}>{k.label}</div>
            <motion.div className="text-xs font-extrabold" style={{ color: k.color }}
              key={k.val} initial={{ y: -4, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.3 }}>
              {k.val}
            </motion.div>
          </div>
        ))}
      </div>
      {/* Charts row */}
      <div className="flex gap-2 mb-3">
        <div className="flex-1 rounded-xl p-3" style={{ background: "#FFFFFF", border: "1px solid #EEF0FF", boxShadow: "0 1px 4px rgba(0,87,255,0.06)" }}>
          <div className="text-[9px] font-semibold mb-2" style={{ color: "#9CA3AF" }}>Revenue Trend (Last 30 Days)</div>
          <div className="flex items-end gap-0.5" style={{ height: 56 }}>
            {barBase.map((h, i) => (
              <motion.div key={i} className="flex-1 rounded-t-sm"
                style={{ background: `linear-gradient(to top, #0057FF, #818CF8)`, transformOrigin: "bottom" }}
                animate={{ scaleY: [h/100 * 0.8, h/100, h/100 * 0.9, h/100] }}
                transition={{ duration: 6 + (i % 3), delay: (i * 0.15 + barPhase * 0.3) % 2, repeat: Infinity, ease: "easeInOut" }}
                initial={{ scaleY: h / 100 }}
              />
            ))}
          </div>
          <div className="flex justify-between mt-1">
            {barLabels.map((l, idx) => <div key={idx} className="flex-1 text-center" style={{ fontSize: 7, color: "#D1D5DB" }}>{l}</div>)}
          </div>
        </div>
        <div className="w-24 rounded-xl p-2 flex flex-col items-center justify-center" style={{ background: "#FFFFFF", border: "1px solid #EEF0FF", boxShadow: "0 1px 4px rgba(0,87,255,0.06)" }}>
          <div className="text-[9px] font-semibold mb-1" style={{ color: "#9CA3AF" }}>Fulfillment</div>
          <svg width="72" height="44" viewBox="0 0 100 60">
            <path d="M 12 52 A 38 38 0 0 1 88 52" fill="none" stroke="#EEF0FF" strokeWidth="8" strokeLinecap="round" />
            <motion.path d="M 12 52 A 38 38 0 0 1 88 52" fill="none" stroke="#0057FF" strokeWidth="8" strokeLinecap="round"
              strokeDasharray="120"
              animate={{ strokeDashoffset: [120 - 0.985 * 120, 120 - 0.992 * 120, 120 - 0.988 * 120, 120 - 0.992 * 120] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>
          <div className="text-sm font-extrabold" style={{ color: "#0057FF" }}>99.2%</div>
          <div style={{ fontSize: 8, color: "#9CA3AF" }}>on-time rate</div>
        </div>
      </div>
      {/* Live order feed */}
      <div className="rounded-xl p-3" style={{ background: "#FFFFFF", border: "1px solid #EEF0FF", boxShadow: "0 1px 4px rgba(0,87,255,0.06)" }}>
        <div className="flex items-center gap-1.5 mb-2">
          <motion.div className="w-1.5 h-1.5 rounded-full" style={{ background: "#10B981" }}
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }} />
          <span className="text-[9px] font-semibold" style={{ color: "#9CA3AF" }}>Live Order Feed</span>
        </div>
        <div className="grid grid-cols-4 gap-1 mb-1.5">
          {["Order ID","Customer","City","Status"].map(h => (
            <div key={h} className="text-[8px] font-semibold" style={{ color: "#D1D5DB" }}>{h}</div>
          ))}
        </div>
        <AnimatePresence mode="popLayout">
          {visibleOrders.map(o => (
            <motion.div key={o.id}
              initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-4 gap-1 py-1.5" style={{ borderTop: "1px solid #F3F4F6" }}>
              <span className="text-[9px] font-mono font-bold" style={{ color: "#6B7280" }}>{o.id}</span>
              <span className="text-[9px]" style={{ color: "#6B7280" }}>—</span>
              <span className="text-[9px]" style={{ color: "#6B7280" }}>{o.city}</span>
              <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full text-center" style={{ background: o.color + "18", color: o.color }}>{o.status}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

/**
 * AICommerceGraphic — light-toned animated AI engine hub diagram.
 */
function AICommerceGraphic() {
  // Fixed 560×360 canvas. Hub at (280, 180). Cards at fixed pixel positions.
  const W = 560, H = 360;
  const hubX = W / 2, hubY = H / 2;
  // Each module: label, metric, sub, color, and fixed card anchor (cx, cy) = card centre
  const modules = [
    { label: "Demand Forecasting",   metric: "40%", sub: "fewer stockouts",    color: "#6366F1", cx: 80,  cy: 290 },
    { label: "Personalisation",      metric: "2×",  sub: "conversion",         color: "#8B5CF6", cx: 80,  cy: 170 },
    { label: "Route Optimisation",   metric: "15%", sub: "logistics savings",  color: "#0891B2", cx: 80,  cy: 60  },
    { label: "Catalog AI",           metric: "30%", sub: "faster indexing",    color: "#7C3AED", cx: 480, cy: 60  },
    { label: "Pricing Intelligence", metric: "10%", sub: "margin improvement", color: "#6366F1", cx: 480, cy: 170 },
    { label: "Fraud Detection",      metric: "95%", sub: "accuracy",           color: "#059669", cx: 480, cy: 290 },
  ];
  return (
    <div className="w-full" style={{ background: "linear-gradient(135deg, #F8F9FF 0%, #F0F4FF 100%)", borderRadius: 20, overflow: "hidden", fontFamily: 'JioTypeW05, sans-serif' }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: "block" }}>
        {/* Background glow */}
        <defs>
          <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0057FF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0057FF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <motion.ellipse cx={hubX} cy={hubY} rx={90} ry={90} fill="url(#hubGlow)"
          animate={{ rx: [90, 110, 90], ry: [90, 110, 90] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Connection lines from hub to each card */}
        {modules.map((m, i) => (
          <g key={i}>
            <line
              x1={hubX} y1={hubY} x2={m.cx} y2={m.cy}
              stroke={m.color} strokeWidth="1" strokeOpacity="0.2"
              strokeDasharray="5 4"
            />
            {/* Travelling dot along the line */}
            <motion.circle r="3" fill={m.color} fillOpacity="0.7"
              animate={{
                cx: [hubX, m.cx, hubX],
                cy: [hubY, m.cy, hubY],
              }}
              transition={{ duration: 2.5 + i * 0.3, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
            />
          </g>
        ))}
        {/* Hub box */}
        <motion.rect
          x={hubX - 44} y={hubY - 44} width={88} height={88} rx={18}
          fill="url(#hubGrad)"
          animate={{ filter: ["drop-shadow(0 4px 16px rgba(0,87,255,0.25))", "drop-shadow(0 6px 28px rgba(0,87,255,0.4))", "drop-shadow(0 4px 16px rgba(0,87,255,0.25))"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <defs>
          <linearGradient id="hubGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0057FF" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
        </defs>
        {/* Hub label */}
        <text x={hubX} y={hubY + 2} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="11" fontWeight="700">JCP AI</text>
        <text x={hubX} y={hubY + 16} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="11" fontWeight="700">Engine</text>
        {/* Module cards */}
        {modules.map((m, i) => {
          const cardW = 120, cardH = 64;
          const cardX = m.cx - cardW / 2;
          const cardY = m.cy - cardH / 2;
          return (
            <g key={i}>
              <rect x={cardX} y={cardY} width={cardW} height={cardH} rx={12}
                fill="white" stroke={m.color} strokeOpacity="0.18" strokeWidth="1"
                style={{ filter: `drop-shadow(0 2px 8px ${m.color}20)` }}
              />
              <text x={m.cx} y={cardY + 14} textAnchor="middle" fill="#9CA3AF" fontSize="8" fontWeight="500">{m.label}</text>
              <text x={m.cx} y={cardY + 34} textAnchor="middle" fill={m.color} fontSize="18" fontWeight="800">{m.metric}</text>
              <text x={m.cx} y={cardY + 52} textAnchor="middle" fill="#6B7280" fontSize="8">{m.sub}</text>
            </g>
          );
        })}

      </svg>
    </div>
  );
}

/**
 * EnterpriseReadyShopify — Shopify-style dark section with bold stats on left,
 * interactive checkout/dashboard mockup on right, floating product cards & Indian avatars.
 */
function EnterpriseReadyShopify() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<'checkout' | 'dashboard'>('checkout');

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.unobserve(el); }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Auto-switch tabs
  useEffect(() => {
    if (!visible) return;
    const timer = setInterval(() => {
      setActiveTab(prev => prev === 'checkout' ? 'dashboard' : 'checkout');
    }, 6000);
    return () => clearInterval(timer);
  }, [visible]);

  const JIO = "'JioTypeW05', sans-serif";

  const AVATARS = [
    'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/avatar-indian-woman1-X7k8X2dEhoGepp2y3Ubcd7.webp',
    'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/avatar-indian-man1-7mFAb28f5WzqNtAJAkzFn7.webp',
    'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/avatar-indian-woman2-MLjDEf9ts7LrQTFdSbcVCh.webp',
  ];

  const PRODUCTS = [
    { name: 'Silk Saree', variant: 'Magenta / Gold', price: '₹ 12,499', img: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/product-saree-XqFchhY8rVjJX89Zk8Hwnc.webp' },
    { name: 'Sport Sneakers', variant: 'White / Blue', price: '₹ 4,299', img: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/product-sneakers-4FtckSTGed9cfpHEWEn9Wq.webp' },
    { name: 'Classic Watch', variant: 'Silver / Dark', price: '₹ 8,999', img: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/product-watch-JADS5nR2CZsRXNSzZok2ic.webp' },
  ];

  const STATS = [
    { label: 'ORDERS / DAY', value: '700K+', icon: <ShoppingCart size={16} /> },
    { label: 'PEAK / HOUR', value: '350K', icon: <TrendingUp size={16} /> },
    { label: 'CHANNELS LIVE', value: '78', icon: <Store size={16} /> },
  ];

  return (
    <section
      ref={sectionRef as React.Ref<HTMLElement>}
      className="shopify-section-dark"
      style={{
        background: 'linear-gradient(145deg, #020818 0%, #040d24 40%, #020d1e 100%)',
        padding: 'clamp(64px, 8vw, 120px) 0',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: JIO,
      }}
    >
      {/* Subtle grid background */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.03,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* Ambient glow orbs */}
      <div style={{
        position: 'absolute', top: '10%', left: '5%', width: 400, height: 400,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,169,32,0.08) 0%, transparent 70%)',
        filter: 'blur(80px)', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', right: '10%', width: 350, height: 350,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,198,255,0.06) 0%, transparent 70%)',
        filter: 'blur(80px)', pointerEvents: 'none',
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px, 5vw, 80px)', alignItems: 'center' }}
          className="max-lg:!grid-cols-1"
        >
          {/* ── LEFT COLUMN: Bold headline + stats ── */}
          <div style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(40px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}>
            {/* Label pill */}
            <span style={{
              display: 'inline-block', marginBottom: 20,
              padding: '5px 14px', borderRadius: 999,
              fontSize: 11, fontWeight: 600, letterSpacing: '0.1em',
              textTransform: 'uppercase' as const,
              color: '#F5A920', background: 'rgba(245,169,32,0.1)',
              border: '1px solid rgba(245,169,32,0.25)',
            }}>
              Enterprise Ready
            </span>

            {/* Bold headline */}
            <h2 style={{
              fontFamily: JIO, fontSize: 'clamp(1.75rem, 6vw, 3.2rem)',
              fontWeight: 500, lineHeight: 1.12, letterSpacing: '-0.03em',
              color: '#FFFFFF', marginBottom: 28,
            }}>
              India's highest-converting{' '}
              <span style={{
                background: 'linear-gradient(135deg, #3B82F6 0%, #0057FF 40%, #1ECAAE 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>commerce platform</span>
            </h2>

            {/* Stats row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'clamp(12px, 3vw, 24px)', marginBottom: 36 }}>
              {STATS.map((stat, i) => (
                <div key={stat.label} style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(20px)',
                  transition: `opacity 0.6s ease ${0.3 + i * 0.15}s, transform 0.6s ease ${0.3 + i * 0.15}s`,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                    <span style={{ color: '#F5A920' }}>{stat.icon}</span>
                    <span style={{
                      fontSize: 10, fontWeight: 700, letterSpacing: '0.12em',
                      textTransform: 'uppercase' as const, color: '#F5A920',
                    }}>{stat.label}</span>
                  </div>
                  <div style={{
                    fontFamily: JIO, fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                    fontWeight: 700, lineHeight: 1, letterSpacing: '-0.04em',
                    color: '#FFFFFF',
                  }}>{stat.value}</div>
                </div>
              ))}
            </div>

            {/* Supporting text */}
            <p style={{
              fontSize: '1rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.5)',
              maxWidth: 480, marginBottom: 32,
            }}>
              350K orders/hour tested with headroom held. One platform powering 100+ enterprise brands, 200M+ customers, and 30K+ stores across India.
            </p>

            {/* CTA buttons */}
            <div className="jcp-hero-ctas" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' as const }}>
              <Link href="/contact-us">
                <button style={{
                  fontFamily: JIO, fontSize: 14, fontWeight: 600,
                  padding: '12px 28px', borderRadius: 10,
                  background: 'linear-gradient(135deg, #0057FF, #3B82F6)', color: '#FFFFFF', border: 'none',
                  cursor: 'pointer', transition: 'all 0.2s ease',
                }}>
                  Request a Demo
                </button>
              </Link>
              <Link href="/case-studies">
                <button style={{
                  fontFamily: JIO, fontSize: 14, fontWeight: 600,
                  padding: '12px 28px', borderRadius: 10,
                  background: 'transparent', color: 'rgba(255,255,255,0.7)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  cursor: 'pointer', transition: 'all 0.2s ease',
                }}>
                  View Case Studies
                </button>
              </Link>
            </div>
          </div>

          {/* ── RIGHT COLUMN: Interactive checkout/dashboard mockup ── */}
          <div style={{
            position: 'relative',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(40px)',
            transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s',
          }}>
            {/* Floating avatars */}
            {AVATARS.map((av, i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.8 }}
                style={{
                  position: 'absolute', zIndex: 10,
                  width: 48 + i * 4, height: 48 + i * 4,
                  borderRadius: '50%', overflow: 'hidden',
                  border: '3px solid rgba(255,255,255,0.15)',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                  ...(i === 0 ? { top: -10, right: 40 } : i === 1 ? { top: '45%', left: -20 } : { bottom: 20, right: -10 }),
                }}
              >
                <img src={av} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </motion.div>
            ))}

            {/* Tab switcher */}
            <div style={{
              display: 'flex', gap: 2, marginBottom: 16,
              background: 'rgba(0,0,0,0.06)', borderRadius: 10, padding: 3,
              width: 'fit-content',
            }}>
              {(['checkout', 'dashboard'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    fontFamily: JIO, fontSize: 12, fontWeight: 600,
                    padding: '7px 18px', borderRadius: 8, border: 'none',
                    cursor: 'pointer', transition: 'all 0.25s ease',
                    textTransform: 'capitalize' as const,
                    background: activeTab === tab ? '#0057FF' : 'rgba(255,255,255,0.12)',
                    color: activeTab === tab ? '#FFFFFF' : 'rgba(255,255,255,0.75)',
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Mockup card — shiny JCP turquoise border */}
            <div className="jcp-shiny-border" style={{
              padding: 2.5,
              borderRadius: 22,
              boxShadow: '0 0 28px rgba(30,202,174,0.5), 0 0 56px rgba(30,202,174,0.22), 0 20px 60px rgba(0,0,0,0.28)',
            }}>
            <div style={{
              background: '#FFFFFF',
              borderRadius: 20, padding: 0, overflow: 'hidden',
            }}>
              <AnimatePresence mode="wait">
                {activeTab === 'checkout' ? (
                  <motion.div
                    key="checkout"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.4, ease: EASE as any }}
                    style={{ padding: 'clamp(20px, 3vw, 32px)' }}
                  >
                    {/* Checkout header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(0,0,0,0.4)', letterSpacing: '0.08em', textTransform: 'uppercase' as const }}>Express Checkout</div>
                        <div style={{ fontSize: 18, fontWeight: 600, color: '#0a0f1a', marginTop: 4 }}>Jio Pay</div>
                      </div>
                      <div style={{
                        display: 'flex', gap: 6,
                      }}>
                        {['UPI', 'Cards', 'COD'].map(method => (
                          <span key={method} style={{
                            fontSize: 10, fontWeight: 600, padding: '5px 10px',
                            borderRadius: 6, background: 'rgba(0,87,255,0.08)',
                            color: '#0057FF', border: '1px solid rgba(0,87,255,0.2)',
                          }}>{method}</span>
                        ))}
                      </div>
                    </div>

                    {/* Product items in cart */}
                    <div style={{ display: 'flex', flexDirection: 'column' as const, gap: 12, marginBottom: 20 }}>
                      {PRODUCTS.map((prod, i) => (
                        <div key={prod.name} style={{
                          display: 'flex', alignItems: 'center', gap: 12,
                          background: '#F8F9FF', borderRadius: 12,
                          padding: '10px 14px',
                          border: '1px solid rgba(0,0,0,0.06)',
                        }}>
                          <div style={{
                            width: 48, height: 48, borderRadius: 10, overflow: 'hidden',
                            background: '#EEF0FB', flexShrink: 0,
                          }}>
                            <img src={prod.img} alt={prod.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 13, fontWeight: 600, color: '#0a0f1a' }}>{prod.name}</div>
                            <div style={{ fontSize: 11, color: 'rgba(0,0,0,0.4)' }}>{prod.variant}</div>
                          </div>
                          <div style={{ fontSize: 13, fontWeight: 700, color: '#0a0f1a', whiteSpace: 'nowrap' as const }}>{prod.price}</div>
                        </div>
                      ))}
                    </div>

                    {/* Totals */}
                    <div style={{
                      borderTop: '1px solid rgba(0,0,0,0.08)',
                      paddingTop: 16,
                    }}>
                      {[
                        { label: 'Subtotal', value: '₹ 25,797' },
                        { label: 'Shipping', value: 'FREE', highlight: true },
                        { label: 'GST (18%)', value: '₹ 4,643' },
                      ].map(row => (
                        <div key={row.label} style={{
                          display: 'flex', justifyContent: 'space-between',
                          marginBottom: 8, fontSize: 12,
                        }}>
                          <span style={{ color: 'rgba(0,0,0,0.5)' }}>{row.label}</span>
                          <span style={{ color: row.highlight ? '#0057FF' : 'rgba(0,0,0,0.7)', fontWeight: 600 }}>{row.value}</span>
                        </div>
                      ))}
                      <div style={{
                        display: 'flex', justifyContent: 'space-between',
                        marginTop: 12, paddingTop: 12,
                        borderTop: '1px solid rgba(0,0,0,0.08)',
                      }}>
                        <span style={{ fontSize: 14, fontWeight: 700, color: '#0a0f1a' }}>Total</span>
                        <span style={{ fontSize: 18, fontWeight: 800, color: '#0a0f1a' }}>₹ 30,440</span>
                      </div>
                    </div>

                    {/* Pay button */}
                    <button style={{
                      width: '100%', marginTop: 20, padding: '14px 0',
                      borderRadius: 12, border: 'none',
                      background: 'linear-gradient(135deg, #F5A920, #FFD747)',
                      color: '#0a0f1a', fontSize: 15, fontWeight: 700,
                      cursor: 'pointer', fontFamily: JIO,
                      boxShadow: '0 4px 20px rgba(245,169,32,0.35)',
                    }}>
                      Pay with Jio Pay
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="dashboard"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.4, ease: EASE as any }}
                    style={{ padding: 'clamp(20px, 3vw, 32px)' }}
                  >
                    {/* Dashboard header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(0,0,0,0.4)', letterSpacing: '0.08em', textTransform: 'uppercase' as const }}>Live Dashboard</div>
                        <div style={{ fontSize: 18, fontWeight: 600, color: '#0a0f1a', marginTop: 4 }}>Today's Performance</div>
                      </div>
                      <div style={{
                        display: 'flex', alignItems: 'center', gap: 6,
                        background: 'rgba(0,87,255,0.08)', borderRadius: 99, padding: '4px 12px',
                      }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#0057FF', display: 'inline-block' }} />
                        <span style={{ fontSize: 10, fontWeight: 700, color: '#0057FF' }}>LIVE</span>
                      </div>
                    </div>

                    {/* Metric cards */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 24 }}>
                      {[
                        { label: 'Revenue', value: '₹ 4.2L', change: '+12.3%', up: true },
                        { label: 'Orders', value: '1,847', change: '+8.7%', up: true },
                        { label: 'AOV', value: '₹ 2,274', change: '+3.1%', up: true },
                      ].map(m => (
                        <div key={m.label} style={{
                          background: '#F8F9FF', borderRadius: 12,
                          padding: '14px 12px', border: '1px solid rgba(0,0,0,0.06)',
                        }}>
                          <div style={{ fontSize: 10, fontWeight: 600, color: 'rgba(0,0,0,0.4)', marginBottom: 6 }}>{m.label}</div>
                          <div style={{ fontSize: 18, fontWeight: 700, color: '#0a0f1a', marginBottom: 4 }}>{m.value}</div>
                          <div style={{ fontSize: 11, fontWeight: 600, color: m.up ? '#0057FF' : '#EF4444' }}>{m.change}</div>
                        </div>
                      ))}
                    </div>

                    {/* Mini bar chart */}
                    <div style={{
                      background: '#F8F9FF', borderRadius: 14,
                      padding: '16px 14px', border: '1px solid rgba(0,0,0,0.06)',
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: 'rgba(0,0,0,0.6)' }}>Hourly Orders</span>
                        <span style={{ fontSize: 10, fontWeight: 600, color: 'rgba(0,0,0,0.3)' }}>Last 12h</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 80 }}>
                        {[35, 52, 78, 45, 90, 68, 95, 82, 60, 88, 72, 55].map((h, i) => (
                          <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            animate={visible ? { height: `${h}%` } : {}}
                            transition={{ duration: 0.6, delay: 0.5 + i * 0.05, ease: EASE as any }}
                            style={{
                              flex: 1, borderRadius: 4,
                              background: i === 6 ? 'linear-gradient(180deg, #0057FF, #3B82F6)' : 'rgba(0,87,255,0.12)',
                              minHeight: 4,
                            }}
                          />
                        ))}
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                        <span style={{ fontSize: 9, color: 'rgba(0,0,0,0.3)' }}>6 AM</span>
                        <span style={{ fontSize: 9, color: 'rgba(0,0,0,0.3)' }}>12 PM</span>
                        <span style={{ fontSize: 9, color: 'rgba(0,0,0,0.3)' }}>6 PM</span>
                      </div>
                    </div>

                    {/* Top products */}
                    <div style={{ marginTop: 16 }}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: 'rgba(0,0,0,0.4)', marginBottom: 10, letterSpacing: '0.05em' }}>TOP SELLING</div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        {PRODUCTS.map((p, i) => (
                          <div key={p.name} style={{
                            flex: 1, display: 'flex', alignItems: 'center', gap: 8,
                            background: '#F8F9FF', borderRadius: 10,
                            padding: '8px 10px', border: '1px solid rgba(0,0,0,0.06)',
                          }}>
                            <div style={{ width: 32, height: 32, borderRadius: 8, overflow: 'hidden', flexShrink: 0 }}>
                              <img src={p.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div style={{ minWidth: 0 }}>
                              <div style={{ fontSize: 11, fontWeight: 600, color: '#0a0f1a', whiteSpace: 'nowrap' as const, overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</div>
                              <div style={{ fontSize: 10, color: 'rgba(0,0,0,0.4)' }}>{p.price}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            </div>{/* end shiny border wrapper */}

            {/* Floating Jio Pay badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute', bottom: -16, left: 30, zIndex: 10,
                background: 'linear-gradient(135deg, #0057FF 0%, #1ECAAE 100%)',
                borderRadius: 14, padding: '10px 20px',
                boxShadow: '0 8px 32px rgba(0,87,255,0.3)',
                display: 'flex', alignItems: 'center', gap: 8,
              }}
            >
              <Lock size={14} color="#FFFFFF" />
              <span style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF', fontFamily: JIO }}>Jio Pay</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * EnterpriseReadyGraphic — light-toned animated infrastructure diagram.
 */
function EnterpriseReadyGraphic() {
  // Fixed SVG canvas: 560 x 340
  // Node pixel positions (cx, cy):
  //   Primary DC  : 140, 100
  //   Failover DC : 420, 100
  //   Global CDN  : 280, 190
  //   Dark Store  : 140, 280
  //   3PL Partner : 420, 280
  return (
    <div className="w-full" style={{
      background: "linear-gradient(135deg, #F0FDF8 0%, #F0F4FF 100%)",
      borderRadius: 20,
      padding: "20px 16px 16px",
      fontFamily: 'JioTypeW05, sans-serif',
    }}>
      <style>{`
        @keyframes jcp-er-dash { to { stroke-dashoffset: -20; } }
        @keyframes jcp-er-travel0 { 0%{offset-distance:0%} 100%{offset-distance:100%} }
        @keyframes jcp-er-travel1 { 0%{offset-distance:0%} 100%{offset-distance:100%} }
        @keyframes jcp-er-travel2 { 0%{offset-distance:0%} 100%{offset-distance:100%} }
        @keyframes jcp-er-travel3 { 0%{offset-distance:0%} 100%{offset-distance:100%} }
        @keyframes jcp-er-travel4 { 0%{offset-distance:0%} 100%{offset-distance:100%} }
        @keyframes jcp-er-travel5 { 0%{offset-distance:0%} 100%{offset-distance:100%} }
        .jcp-er-conn { animation: jcp-er-dash 0.9s linear infinite; }
        .jcp-er-t0 { offset-path: path('M140 100 L280 190'); animation: jcp-er-travel0 2.0s linear infinite; }
        .jcp-er-t1 { offset-path: path('M420 100 L280 190'); animation: jcp-er-travel1 2.0s linear infinite 0.35s; }
        .jcp-er-t2 { offset-path: path('M140 280 L280 190'); animation: jcp-er-travel2 2.0s linear infinite 0.7s; }
        .jcp-er-t3 { offset-path: path('M420 280 L280 190'); animation: jcp-er-travel3 2.0s linear infinite 1.05s; }
        .jcp-er-t4 { offset-path: path('M140 100 L420 100'); animation: jcp-er-travel4 2.4s linear infinite 0.2s; }
        .jcp-er-t5 { offset-path: path('M140 280 L420 280'); animation: jcp-er-travel5 2.4s linear infinite 0.9s; }
      `}</style>

      {/* Header bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", letterSpacing: "0.02em" }}>Infrastructure Overview</span>
        <span style={{ display: "flex", alignItems: "center", gap: 5, background: "rgba(16,185,129,0.1)", borderRadius: 99, padding: "3px 10px" }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#10B981", display: "inline-block" }} />
          <span style={{ fontSize: 9, fontWeight: 700, color: "#10B981", letterSpacing: "0.06em" }}>ALL SYSTEMS OPERATIONAL</span>
        </span>
      </div>

      {/* SVG diagram */}
      <svg viewBox="0 0 560 340" width="100%" style={{ display: "block", overflow: "visible" }}>
        {/* Connection lines */}
        <line className="jcp-er-conn" x1="140" y1="100" x2="280" y2="190" stroke="#0057FF" strokeWidth="1" strokeDasharray="5 4" strokeOpacity="0.25"/>
        <line className="jcp-er-conn" x1="420" y1="100" x2="280" y2="190" stroke="#6366F1" strokeWidth="1" strokeDasharray="5 4" strokeOpacity="0.25"/>
        <line className="jcp-er-conn" x1="140" y1="280" x2="280" y2="190" stroke="#0891B2" strokeWidth="1" strokeDasharray="5 4" strokeOpacity="0.25"/>
        <line className="jcp-er-conn" x1="420" y1="280" x2="280" y2="190" stroke="#059669" strokeWidth="1" strokeDasharray="5 4" strokeOpacity="0.25"/>
        <line className="jcp-er-conn" x1="140" y1="100" x2="420" y2="100" stroke="#0057FF" strokeWidth="1" strokeDasharray="5 4" strokeOpacity="0.18"/>
        <line className="jcp-er-conn" x1="140" y1="280" x2="420" y2="280" stroke="#0891B2" strokeWidth="1" strokeDasharray="5 4" strokeOpacity="0.18"/>

        {/* Travelling dots */}
        <circle className="jcp-er-t0" r="4" fill="#0057FF" opacity="0.7"/>
        <circle className="jcp-er-t1" r="4" fill="#6366F1" opacity="0.7"/>
        <circle className="jcp-er-t2" r="4" fill="#0891B2" opacity="0.7"/>
        <circle className="jcp-er-t3" r="4" fill="#059669" opacity="0.7"/>
        <circle className="jcp-er-t4" r="3" fill="#0057FF" opacity="0.5"/>
        <circle className="jcp-er-t5" r="3" fill="#0891B2" opacity="0.5"/>

        {/* ── Primary DC ── 140, 100 */}
        <rect x="108" y="68" width="64" height="64" rx="14" fill="#FFFFFF" stroke="#0057FF30" strokeWidth="1.5"/>
        {/* Server icon */}
        <g transform="translate(126,82)" fill="none" stroke="#0057FF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="0" y="0" width="28" height="10" rx="2" fill="#0057FF" fillOpacity="0.1"/>
          <rect x="0" y="14" width="28" height="10" rx="2" fill="#0057FF" fillOpacity="0.1"/>
          <circle cx="4" cy="5" r="1.5" fill="#0057FF"/>
          <circle cx="4" cy="19" r="1.5" fill="#0057FF"/>
          <line x1="10" y1="5" x2="22" y2="5"/>
          <line x1="10" y1="19" x2="22" y2="19"/>
        </g>
        <text fontSize="11" fill="#374151" textAnchor="middle" x="140" y="148" fontFamily="inherit" fontWeight="600">Primary DC</text>
        <circle cx="140" cy="158" r="4" fill="#10B981"/>

        {/* ── Failover DC ── 420, 100 */}
        <rect x="388" y="68" width="64" height="64" rx="14" fill="#FFFFFF" stroke="#6366F130" strokeWidth="1.5"/>
        <g transform="translate(406,82)" fill="none" stroke="#6366F1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="0" y="0" width="28" height="10" rx="2" fill="#6366F1" fillOpacity="0.1"/>
          <rect x="0" y="14" width="28" height="10" rx="2" fill="#6366F1" fillOpacity="0.1"/>
          <circle cx="4" cy="5" r="1.5" fill="#6366F1"/>
          <circle cx="4" cy="19" r="1.5" fill="#6366F1"/>
          <line x1="10" y1="5" x2="22" y2="5"/>
          <line x1="10" y1="19" x2="22" y2="19"/>
        </g>
        <text fontSize="11" fill="#374151" textAnchor="middle" x="420" y="148" fontFamily="inherit" fontWeight="600">Failover DC</text>
        <circle cx="420" cy="158" r="4" fill="#10B981"/>

        {/* ── Global CDN ── 280, 190 (centre hub) */}
        <rect x="244" y="154" width="72" height="72" rx="16" fill="#FFFFFF" stroke="#7C3AED30" strokeWidth="2"/>
        {/* Globe icon */}
        <g transform="translate(260,170)" fill="none" stroke="#7C3AED" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="20" cy="20" r="18" fill="#7C3AED" fillOpacity="0.08"/>
          <ellipse cx="20" cy="20" rx="8" ry="18"/>
          <line x1="2" y1="20" x2="38" y2="20"/>
          <path d="M4 12 Q20 16 36 12"/>
          <path d="M4 28 Q20 24 36 28"/>
        </g>
        <text fontSize="11" fill="#374151" textAnchor="middle" x="280" y="242" fontFamily="inherit" fontWeight="600">Global CDN</text>
        <circle cx="280" cy="252" r="4" fill="#10B981"/>

        {/* ── Dark Store ── 140, 280 */}
        <rect x="108" y="248" width="64" height="64" rx="14" fill="#FFFFFF" stroke="#0891B230" strokeWidth="1.5"/>
        {/* Store icon */}
        <g transform="translate(126,262)" fill="none" stroke="#0891B2" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="12" width="24" height="14" rx="1.5" fill="#0891B2" fillOpacity="0.1"/>
          <path d="M0 12 L3.5 3 h21 l3.5 9"/>
          <path d="M0 12 Q3.5 17 7 12 Q10.5 7 14 12 Q17.5 17 21 12 Q24.5 7 28 12"/>
          <rect x="10" y="17" width="8" height="9" rx="1" fill="#0891B2" fillOpacity="0.2"/>
        </g>
        <text fontSize="11" fill="#374151" textAnchor="middle" x="140" y="328" fontFamily="inherit" fontWeight="600">Dark Store</text>
        <circle cx="140" cy="338" r="4" fill="#10B981"/>

        {/* ── 3PL Partner ── 420, 280 */}
        <rect x="388" y="248" width="64" height="64" rx="14" fill="#FFFFFF" stroke="#05966930" strokeWidth="1.5"/>
        {/* Truck icon */}
        <g transform="translate(404,262)" fill="none" stroke="#059669" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="0" y="6" width="20" height="14" rx="2" fill="#059669" fillOpacity="0.1"/>
          <path d="M20 10 L28 10 L28 20 L20 20"/>
          <path d="M20 12 L26 12 L26 20"/>
          <circle cx="5" cy="22" r="2.5" fill="#059669" fillOpacity="0.3"/>
          <circle cx="23" cy="22" r="2.5" fill="#059669" fillOpacity="0.3"/>
        </g>
        <text fontSize="11" fill="#374151" textAnchor="middle" x="420" y="328" fontFamily="inherit" fontWeight="600">3PL Partner</text>
        <circle cx="420" cy="338" r="4" fill="#10B981"/>
      </svg>

      {/* Metrics row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 8 }}>
        {[
          { label: "Uptime SLA", val: "99.9%",  color: "#10B981" },
          { label: "Regions",    val: "3+",     color: "#0057FF" },
          { label: "Latency",    val: "< 50ms", color: "#0891B2" },
        ].map(m => (
          <div key={m.label} style={{ background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: 12, padding: "8px 4px", textAlign: "center" }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: m.color }}>{m.val}</div>
            <div style={{ fontSize: 9, fontWeight: 500, color: "#9CA3AF", marginTop: 2 }}>{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * PlatformOrbitGraphic — Sell → Fulfil → Optimise orbit-dot animation (wide, light tones).
 * Used in the FullWidthMedia Platform Overview section.
 */
// Exact path the orbit dot must follow — traces the connector arcs end-to-end:
// Sell right edge (235,130) → arc up → Fulfil right edge (445,130) → straight → Optimise left edge (490,130)
// → arc down → Sell left edge (235,152) → close
const PO_ORBIT_PATH = "M 235 130 Q 340 65 445 130 L 490 130 Q 340 225 135 152 Q 185 141 235 130";

function PlatformOrbitGraphic() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const NS = 'http://www.w3.org/2000/svg';
    const XLINK = 'http://www.w3.org/1999/xlink';
    // Add the track path to defs
    const defs = svg.querySelector('defs') as SVGDefsElement;
    let track = svg.querySelector('#jcp-po-track') as SVGPathElement | null;
    if (!track) {
      track = document.createElementNS(NS, 'path') as SVGPathElement;
      track.setAttribute('id', 'jcp-po-track');
      track.setAttribute('d', PO_ORBIT_PATH);
      track.setAttribute('fill', 'none');
      defs.appendChild(track);
    }
    // Remove old injected circles
    svg.querySelectorAll('.jcp-po-injected').forEach(el => el.remove());
    // Helper
    function makeCircle(r: string, fill: string, opacity: string, filter?: string) {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', r);
      c.setAttribute('fill', fill);
      c.setAttribute('opacity', opacity);
      if (filter) c.setAttribute('filter', filter);
      const am = document.createElementNS(NS, 'animateMotion');
      am.setAttribute('dur', '3s');
      am.setAttribute('repeatCount', 'indefinite');
      const mp = document.createElementNS(NS, 'mpath');
      mp.setAttributeNS(XLINK, 'href', '#jcp-po-track');
      am.appendChild(mp);
      c.appendChild(am);
      c.classList.add('jcp-po-injected');
      return c;
    }
    // Add glow filter to defs if not present
    if (!svg.querySelector('#jcp-po-glow')) {
      const filter = document.createElementNS(NS, 'filter');
      filter.setAttribute('id', 'jcp-po-glow');
      filter.setAttribute('x', '-100%'); filter.setAttribute('y', '-100%');
      filter.setAttribute('width', '300%'); filter.setAttribute('height', '300%');
      const blur = document.createElementNS(NS, 'feGaussianBlur');
      blur.setAttribute('stdDeviation', '3'); blur.setAttribute('result', 'blur');
      const merge = document.createElementNS(NS, 'feMerge');
      const n1 = document.createElementNS(NS, 'feMergeNode'); n1.setAttribute('in', 'blur');
      const n2 = document.createElementNS(NS, 'feMergeNode'); n2.setAttribute('in', 'SourceGraphic');
      merge.appendChild(n1); merge.appendChild(n2);
      filter.appendChild(blur); filter.appendChild(merge);
      defs.appendChild(filter);
    }
    const halo = makeCircle('10', '#4B45C2', '0.2', 'url(#jcp-po-glow)');
    const core = makeCircle('6', '#4B45C2', '1', 'url(#jcp-po-glow)');
    const pin = makeCircle('2.5', '#fff', '0.95');
    svg.appendChild(halo);
    svg.appendChild(core);
    svg.appendChild(pin);
    return () => { halo.remove(); core.remove(); pin.remove(); };
  }, []);

  return (
    <div className="w-full" style={{
      background: "linear-gradient(135deg, #F4F4FF 0%, #EEF0FF 100%)",
      padding: "40px 24px 32px",
      fontFamily: 'JioTypeW05, sans-serif',
    }}>
      <style>{`
        @keyframes jcp-po-dashflow { to{stroke-dashoffset:-24} }
        .jcp-po-conn { animation: jcp-po-dashflow 0.7s linear infinite; }
        .jcp-po-conn-rev { animation: jcp-po-dashflow 1.2s linear infinite reverse; }
      `}</style>

      <svg ref={svgRef} viewBox="0 0 680 280" width="100%" style={{ display: "block", overflow: "visible" }}>
        <defs>
          <marker id="jcp-po-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#6B63D8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </marker>
        </defs>

        {/* Connector arcs — forward top arcs */}
        <path className="jcp-po-conn" d="M 235 130 Q 340 65 445 130" fill="none" stroke="#6B63D8" strokeWidth="1.5" strokeDasharray="5 4" markerEnd="url(#jcp-po-arr)" opacity="0.5"/>
        {/* Return arc — bottom */}
        <path className="jcp-po-conn-rev" d="M 545 152 Q 340 225 135 152" fill="none" stroke="#6B63D8" strokeWidth="1" strokeDasharray="4 4" markerEnd="url(#jcp-po-arr)" opacity="0.3"/>

        {/* ── SELL ── cx=140 cy=130 */}
        <g>
          <circle cx="140" cy="130" r="50" fill="none" stroke="#6B63D8" strokeWidth="2" opacity="0.55"/>
          <circle cx="140" cy="130" r="44" fill="#6B63D8" opacity="0.13"/>
          {/* Storefront icon */}
          <g transform="translate(126,117)" fill="none" stroke="#6B63D8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="12" width="24" height="14" rx="1.5" fill="#6B63D8" fillOpacity="0.18" stroke="#6B63D8"/>
            <path d="M0 12 L3.5 3 h21 l3.5 9"/>
            <path d="M0 12 Q3.5 17 7 12 Q10.5 7 14 12 Q17.5 17 21 12 Q24.5 7 28 12"/>
            <rect x="10" y="17" width="8" height="9" rx="1" fill="#6B63D8" fillOpacity="0.25" stroke="#6B63D8"/>
          </g>
          <text fontSize="11" fill="#6B63D8" textAnchor="middle" x="140" y="68" fontFamily="inherit" letterSpacing="2" fontWeight="500">SELL</text>
          <text fontSize="13" fill="#3d3b8e" textAnchor="middle" x="140" y="196" fontFamily="inherit" fontWeight="500">Commerce</text>
          <text fontSize="11" fill="#9895cc" textAnchor="middle" x="140" y="211" fontFamily="inherit">Conversion</text>
        </g>

        {/* ── FULFIL ── cx=340 cy=130 */}
        <g>
          <circle cx="340" cy="130" r="55" fill="none" stroke="#4B45C2" strokeWidth="2" opacity="0.65"/>
          <circle cx="340" cy="130" r="48" fill="#4B45C2" opacity="0.75"/>
          {/* Package icon */}
          <g transform="translate(326,116)" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 1 L27 8 L27 22 L14 29 L1 22 L1 8 Z" fill="#fff" fillOpacity="0.15"/>
            <line x1="14" y1="1"  x2="14" y2="29"/>
            <path d="M1 8 L14 15 L27 8"/>
            <path d="M7.5 4.5 L20.5 11.5"/>
          </g>
          <text fontSize="11" fill="#4B45C2" textAnchor="middle" x="340" y="68" fontFamily="inherit" letterSpacing="2" fontWeight="500">FULFIL</text>
          <text fontSize="13" fill="#fff"    textAnchor="middle" x="340" y="196" fontFamily="inherit" fontWeight="500">Operations</text>
          <text fontSize="11" fill="#c8c6f0" textAnchor="middle" x="340" y="211" fontFamily="inherit">On-time</text>
        </g>

        {/* ── OPTIMISE ── cx=540 cy=130 */}
        <g>
          <circle cx="540" cy="130" r="50" fill="none" stroke="#9895D8" strokeWidth="2" opacity="0.55"/>
          <circle cx="540" cy="130" r="44" fill="#6B63D8" opacity="0.12"/>
          {/* Bar chart icon */}
          <g transform="translate(526,117)" fill="none" stroke="#6B63D8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <line x1="0" y1="26" x2="28" y2="26"/>
            <rect x="1"  y="17" width="6"  height="9"  rx="1" fill="#6B63D8" fillOpacity="0.2"  stroke="#6B63D8"/>
            <rect x="11" y="10" width="6"  height="16" rx="1" fill="#6B63D8" fillOpacity="0.3"  stroke="#6B63D8"/>
            <rect x="21" y="3"  width="6"  height="23" rx="1" fill="#6B63D8" fillOpacity="0.45" stroke="#6B63D8"/>
            <path d="M4 20 Q10 13 14 11 Q19 9 24 4" stroke="#6B63D8" strokeWidth="1.4" strokeDasharray="2 2" fill="none"/>
          </g>
          <text fontSize="11" fill="#9895D8" textAnchor="middle" x="540" y="68" fontFamily="inherit" letterSpacing="2" fontWeight="500">OPTIMISE</text>
          <text fontSize="13" fill="#3d3b8e" textAnchor="middle" x="540" y="196" fontFamily="inherit" fontWeight="500">Growth</text>
          <text fontSize="11" fill="#9895cc" textAnchor="middle" x="540" y="211" fontFamily="inherit">ROAS</text>
        </g>

        {/* Orbit dot circles are injected via useEffect DOM manipulation (animateMotion) */}
      </svg>

      <p style={{ textAlign: "center", fontSize: 12, color: "#9895cc", marginTop: 8, marginBottom: 0 }}>
        Sell · Fulfil · Optimise — powered by JCP
      </p>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PLATFORM OVERVIEW — Shopify-inspired channel cards grid
   ═══════════════════════════════════════════════════════════════════════════ */

const OVERVIEW_CHANNELS = [
  {
    label: "E-Commerce",
    desc: "Headless storefronts that convert browsers into buyers across web and mobile.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/channel-ecommerce-QATszwcMyzbLvgNfQdDEna.webp",
    icon: ShoppingCart,
    span: "col-span-1 md:col-span-2",
    tall: true,
    href: "/ecommerce-solutions",
  },
  {
    label: "In-Store POS",
    desc: "Unified point-of-sale for modern retail experiences.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/channel-instore-QKEa7hSXXWAraanjo2FoXn.webp",
    icon: Store,
    span: "col-span-1",
    tall: false,
    href: "/in-store-commerce",
  },
  {
    label: "Order Management",
    desc: "Intelligent routing and multi-warehouse fulfilment at scale.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/channel-orders-iKPVYrjkgGdpfEaenKZXfD.webp",
    icon: Package,
    span: "col-span-1",
    tall: false,
    href: "/order-management-system",
  },
  {
    label: "Catalog",
    desc: "Manage millions of SKUs with AI-assisted enrichment and real-time sync.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/channel-catalog-hbkV4T5QEN2JPKCVxBQyka.webp",
    icon: Layers,
    span: "col-span-1",
    tall: false,
    href: "/catalog-management",
  },
  {
    label: "Quick Commerce",
    desc: "10-minute delivery infrastructure for hyperlocal fulfilment.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/channel-quickcommerce-g9WcCDDJ7NayqgHHGQfgNB.webp",
    icon: Clock,
    span: "col-span-1",
    tall: false,
    href: "/channels",
  },
  {
    label: "Warehouse",
    desc: "Automated warehouse management with robotic picking and smart routing.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/channel-warehouse-j4AGdjP3NraTSGVZyzhJus.webp",
    icon: Truck,
    span: "col-span-1 md:col-span-2",
    tall: true,
    href: "/warehouse-management",
  },
];

function PlatformOverviewChannels() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useFMInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section
      ref={sectionRef}
      className="shopify-section"
      style={{ background: "#F1F3FE", padding: "80px 0 60px" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <span className="liquis-chapter-label block mb-4">Platform Overview</span>
          <h2
            style={{
              fontFamily: 'JioTypeW05, sans-serif',
              fontSize: "clamp(2rem, 5vw, 3.25rem)",
              fontWeight: 500,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "#131313",
              margin: 0,
              maxWidth: 700,
            }}
          >
            One platform.{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #1ECAAE 0%, #7AE9D7 50%, #1ECAAE 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                filter: "drop-shadow(0 1px 6px rgba(30,202,174,0.35))",
              }}
            >
              Every commerce channel.
            </span>
          </h2>
          <p
            className="liquis-body mt-5"
            style={{ maxWidth: 620, color: "#4B4F56" }}
          >
            JCP unifies e-commerce, in-store, order management, catalog, and
            warehouse into a single composable platform &mdash; built for
            enterprise scale.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {OVERVIEW_CHANNELS.map((ch, i) => (
            <Link key={ch.label} href={ch.href} className={`block ${ch.span}`}>
            <motion.div
              className={`group relative rounded-2xl overflow-hidden cursor-pointer w-full`}
              style={{
                height: ch.tall ? 420 : 320,
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.55), inset 1px 0 0 rgba(255,255,255,0.25), inset -1px 0 0 rgba(255,255,255,0.12), 0 2px 12px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05)",
              }}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.65, delay: 0.1 + i * 0.09, ease: EASE }}
              whileHover={{ y: -6 }}
            >
              {/* Image */}
              <img
                src={ch.image}
                alt={ch.label}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              {/* Gradient overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.02) 100%)",
                }}
              />
              {/* Category pill */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <div
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md"
                  style={{
                    background: "rgba(255,255,255,0.92)",
                    color: "#131313",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                  }}
                >
                  <ch.icon className="w-3.5 h-3.5" style={{ color: "#1ECAAE" }} />
                  {ch.label}
                </div>
              </div>
              {/* Hover overlay — Explore CTA */}
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "rgba(0,0,0,0.28)" }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    background: 'rgba(255,255,255,0.95)',
                    color: '#131313',
                    borderRadius: 999,
                    padding: '10px 22px',
                    fontSize: 13,
                    fontWeight: 700,
                    fontFamily: "'JioTypeW05', sans-serif",
                    letterSpacing: '0.02em',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
                    transform: 'translateY(4px)',
                    transition: 'transform 0.3s ease',
                  }}
                  className="group-hover:translate-y-0"
                >
                  Explore
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2 7h10M8 3l4 4-4 4" stroke="#1ECAAE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </div>
              {/* Bottom text */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p
                  className="text-sm font-medium leading-relaxed"
                  style={{ color: "rgba(255,255,255,0.92)" }}
                >
                  {ch.desc}
                </p>
              </div>
            </motion.div>
            </Link>
          ))}
        </div>

        {/* CTAs */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8, ease: EASE }}
        >
          <Link href="/contact-us">
            <Button
              className="h-12 px-8 rounded-xl font-semibold text-white"
              style={{ background: "#0057FF" }}
            >
              Request a Demo <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
          <Link href="/products">
            <Button
              variant="outline"
              className="h-12 px-8 rounded-xl font-semibold border-2"
              style={{ borderColor: "#0057FF", color: "#0057FF" }}
            >
              View All Features
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   POWERING COMMERCE ACROSS RELIANCE RETAIL — Lottie animation from jiocommerce.io
   ═══════════════════════════════════════════════════════════════════════════ */

const LOTTIE_CDN_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/powering-commerce-lottie_6d0fa66e.json";

function PoweringCommerceRelianceRetail() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useFMInView(sectionRef, { once: true, amount: 0.15 });
  const [lottieData, setLottieData] = useState<any>(null);

  useEffect(() => {
    fetch(LOTTIE_CDN_URL)
      .then(r => r.json())
      .then(data => setLottieData(data))
      .catch(() => {});
  }, []);

  return (
    <section
      ref={sectionRef}
      className="shopify-section"
      style={{ background: "#F1F3FE" }}
      aria-label="Powering Commerce across Reliance Retail"
    >
      <div className="container py-16 md:py-24">
        {/* Heading */}
        <motion.div
          className="text-center mb-8 md:mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-tight"
            style={{ color: "#141414", fontFamily: "'JioTypeW05', sans-serif" }}
          >
            Powering Commerce across Reliance Retail
          </h2>
        </motion.div>

        {/* Lottie Animation */}
        <motion.div
          className="w-full max-w-7xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        >
          <div className="w-full aspect-[1440/800] relative">
            {lottieData ? (
              <Lottie
                animationData={lottieData}
                loop
                autoPlay
                className="absolute inset-0 w-full h-full"
              />
            ) : (
              <div className="absolute inset-0 bg-gray-50 rounded-2xl animate-pulse flex items-center justify-center">
                <RefreshCw className="h-8 w-8 text-gray-300 animate-spin" />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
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
    { name: "Ethnic Fusion Dress", price: "₹3,199", badge: "New", color: "#0057FF", stock: 8 },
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
            whileHover={{ scale: 1.02, borderColor: "#0057FF" }}
            animate={{ borderColor: i === checkoutStep ? "#0057FF" : "#F3F4F6" }}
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
                animate={{ background: i <= checkoutStep ? "#0057FF" : "#E5E7EB", color: i <= checkoutStep ? "#fff" : "#9CA3AF" }}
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
    { id: "TXN-4822", item: "Sneakers", amount: "₹4,199", method: "Card", color: "#0057FF" },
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
  const stageColors = ["#F59E0B", "#0057FF", "#0891B2", "#059669"];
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
  { id: "ecommerce", label: "E-Commerce", icon: ShoppingCart, headline: "Build storefronts that convert", sub: "From headless PWAs to fully managed stores, JCP gives you the flexibility to build the exact experience your customers expect.", points: ["Headless & composable architecture", "One-click checkout optimisation", "AI-powered search & discovery", "Real-time inventory sync"], image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/channel-ecommerce-KzpvWYrpm55jwTkTyKHpZf.webp", stat: { value: "3.2×", label: "avg. conversion lift" }, href: "/ecommerce-solutions" },
  { id: "instore", label: "In-Store", icon: Store, headline: "Bring digital intelligence to every store", sub: "Smart POS, BOPIS, queue-busting mobile checkout, and real-time inventory visibility — all connected to your central platform.", points: ["Smart POS with offline mode", "Buy Online, Pick Up In-Store", "Mobile-assisted selling", "Staff performance dashboards"], image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/channel-instore-PPChmsRRdLG8wjc38vnMSt.webp", stat: { value: "40%", label: "faster checkout" }, href: "/in-store-commerce" },
  { id: "orders", label: "Order Management", icon: Package, headline: "Orchestrate orders at enterprise scale", sub: "Route orders intelligently across warehouses, dark stores, and third-party fulfilment centres — all with SLA guarantees.", points: ["Rule-based order routing", "Multi-warehouse fulfilment", "Real-time order tracking", "Automated returns processing"], image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/channel-ordermgmt-B8Pc6puRMzKgJede7CmRwP.webp", stat: { value: "99.2%", label: "on-time delivery" }, href: "/order-management-system" },
  { id: "catalog", label: "Catalog", icon: Layers, headline: "Manage millions of products effortlessly", sub: "AI-assisted content enrichment, bulk editing, and real-time syndication to every channel — without the spreadsheet chaos.", points: ["AI-powered content enrichment", "Bulk import & export tools", "Multi-channel syndication", "Variant & bundle management"], image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/channel-catalog-dCwZNo66oMfvLAdgqc9H22.webp", stat: { value: "10×", label: "faster time-to-shelf" }, href: "/catalog-management" },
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
  { icon: TrendingUp, title: "+7.4–10.7% revenue per search", desc: "Vertex Search shipped to 5 channels — 90M+ A/B searches over 70+ days. Zero-result queries dropped 53–75%. Click-through up 23% on Tira." },
  { icon: Sparkles, title: "40 hours → 2 minutes per 1,000 SKUs", desc: "Web Grounding cataloging live on Netmeds, Reliance Digital, and Tira. 89% attribute accuracy vs ground truth. Vendor cost collapsed to near-zero." },
  { icon: Brain, title: "88% agent engagement on AJIO", desc: "ZIP, the AJIO Commerce Agent, covers 100% of 2.6M+ SKUs with natural-language search and recommendations. Featured on Google Cloud Next '26." },
  { icon: Target, title: "JIIA on Google Cloud Next '26", desc: "JioMart's Gemini multimodal pipeline indexes 40M+ catalog images. Intent → bundle in one step. Featured on the Google Cloud Next main stage, 29 Apr 2026." },
];

const SCROLL_STORY_CARDS = [
  { icon: ShoppingBag, title: "Commerce", subtitle: "Sell", desc: "Storefronts + checkout that converts. Build beautiful, high-performance storefronts with one-click checkout, AI search, and real-time inventory across every channel.", color: "#0057FF", metrics: ["3.2× conversion lift", "Sub-second page loads"] },
  { icon: Package, title: "Operations", subtitle: "Fulfil", desc: "Orders, inventory, warehouse, transport, and returns in one control plane. Orchestrate your entire supply chain with intelligent routing and SLA guarantees.", color: "#3B82F6", metrics: ["99.2% on-time delivery", "40% faster fulfilment"] },
  { icon: BarChart3, title: "Growth", subtitle: "Optimise", desc: "Insights + automation that continuously improve revenue and efficiency. AI-driven analytics, personalised marketing, and dynamic pricing that learn and adapt.", color: "#8B5CF6", metrics: ["2.8× ROAS improvement", "34% higher AOV"] },
];

const USE_CASES = [
  { icon: Store, title: "Omnichannel Retail", desc: "Unify online and offline channels into a seamless customer experience. Sync inventory, orders, and loyalty across every touchpoint.", link: "/solutions/omnichannel-retail" },
  { icon: Globe, title: "Marketplace Scale", desc: "Power multi-vendor marketplaces with seller management, commission engines, and automated payouts at any scale.", link: "/solutions/marketplace" },
  { icon: Clock, title: "Hyperlocal / Quick Commerce", desc: "Enable 10-minute delivery with dark store management, real-time rider allocation, and hyperlocal inventory optimisation.", link: "/solutions/quick-commerce" },
  { icon: MapPin, title: "Global Expansion", desc: "Launch in new markets with multi-currency checkout, localised storefronts, cross-border logistics, and tax compliance built in.", link: "/solutions/global-expansion" },
];

const CASE_STUDIES = [
  { brand: "JioMart", logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jiomart-logo_2c175930.webp", logoWhite: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jiomart-white_5aa07fd2.webp", logoHeight: 36, outcome: "Scaled to 200+ cities with unified commerce operations and AI-powered demand forecasting.", metrics: ["200+ cities", "3× order growth", "99.9% uptime"] },
  { brand: "Tira Beauty", logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/tira-logo_13f4d803.webp", logoWhite: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/tira-white_47bf4ad2.webp", logoHeight: 28, outcome: "Vertex Search drove +7.4% revenue per search on Tira in 71 days of A/B testing. Zero-result queries dropped 53% and CTR rose 23%.", metrics: ["+7.4% revenue/search", "2.5× AOV uplift", "−53% zero-results"] },
  { brand: "Ajio", logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ajio-logo_b4465741.webp", logoWhite: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ajio-white_c02f1ed6.png", logoHeight: 32, outcome: "ZIP, the AJIO Commerce Agent, delivers conversational AI shopping with 88% positive engagement across 100% of 2.6M+ SKUs.", metrics: ["12.4K sellers", "88% agent engagement", "2.6M+ SKUs covered"] },
  { brand: "Netmeds", logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/netmeds-logo_d2c2eb34.webp", logoWhite: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/netmeds-white_fa4bed58.webp", logoHeight: 40, outcome: "Enabled hyperlocal pharmacy delivery with real-time inventory sync across 1,000+ partner stores.", metrics: ["1,000+ stores", "30-min delivery", "95% fill rate"] },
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
/* ═══════════════════════════════════════════════════════════════════════════
   IVENTIONS-STYLE ANIMATION COMPONENTS
   ═══════════════════════════════════════════════════════════════════════════ */

/* ── Page Loader: curtain reveal with counter ─────────────────────────────── */
/* PageLoader removed for faster mobile load */

/* ── AI Commerce Dark Card — Shopify-style full-width dark section ─────────── */
const AI_CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ";

const AI_FEATURES = [
  {
    tag: "Vertex Search",
    title: "+7.4–10.7% revenue per search",
    desc: "Live across 5 channels — Tira, Netmeds, Reliance Digital, Swadesh, Urban Ladder. 90M+ production searches, 70+ days of A/B vs Algolia. Zero-result queries dropped 53–75%. Zero-downtime cutover.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-catalog-VYMzopjKwqEapoNkerh2tf.webp",
    stat: "+9%",
    statLabel: "avg revenue per search",
  },
  {
    tag: "Web Grounding",
    title: "40 hours → 2 minutes per 1,000 SKUs",
    desc: "Cataloging live on Netmeds, Reliance Digital, and Tira. 89% attribute accuracy vs ground truth. 332 of 382 attributes auto-filled. Vendor enrichment cost collapsed to near-zero.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-inventory-P7fXa9TJwEhWzmX6mQtuYZ.webp",
    stat: "89%",
    statLabel: "attribute accuracy",
  },
  {
    tag: "Agentic Commerce",
    title: "ZIP & JIIA — L4 agentic shopping",
    desc: "ZIP on AJIO: 88% positive engagement, 100% catalog coverage of 2.6M+ SKUs. JIIA on JioMart: Gemini multimodal pipeline over 40M+ images. Featured on Google Cloud Next '26 main stage.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-personalisation-d6VujnnPPCdFuUUgs8dySR.webp",
    stat: "88%",
    statLabel: "agent engagement",
  },
];

function AICommerceDarkCard() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useFMInView(ref, { once: true, amount: 0.2 });

  // Auto-cycle — pauses when user interacts
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % AI_FEATURES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [paused]);

  const handleSelect = (i: number) => {
    setActive(i);
    setPaused(true);
    // Resume auto-advance after 8s of inactivity
    setTimeout(() => setPaused(false), 8000);
  };

  const feat = AI_FEATURES[active];

  return (
    <section
      ref={ref}
      className="shopify-section-dark"
      style={{
        background: "linear-gradient(135deg, #0a1628 0%, #0d2137 40%, #0f1f2e 70%, #0c1a2e 100%)",
        padding: "0 16px",
      }}
    >
      <div className="ai-mobile-container" style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 0" }}>

        {/* Feature tag pill */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.3 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: "rgba(99,100,255,0.18)",
                border: "1px solid rgba(99,100,255,0.35)",
                borderRadius: 999,
                padding: "6px 14px",
                color: "#a5b4fc",
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: "0.01em",
              }}
            >
              <Sparkles size={13} />
              {feat.tag}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3D Card Stage — perspective container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "relative",
            height: 340,
            marginBottom: 56,
            perspective: "1200px",
            perspectiveOrigin: "50% 50%",
          }}
        >
          {/* Background glow */}
          <div style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(99,100,255,0.18) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />

          {/* Three-panel row */}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 20, height: "100%" }}>

            {/* Left ghost panel — clickable, rotated inward for 3D depth */}
            <motion.div
              whileHover={{ opacity: 0.65, scale: 0.92 }}
              animate={{ opacity: 0.38, scale: 0.88 }}
              onClick={() => handleSelect((active + 2) % AI_FEATURES.length)}
              style={{
                width: 220,
                height: 210,
                borderRadius: 18,
                overflow: "hidden",
                border: "2px solid transparent",
                backgroundImage: "linear-gradient(rgba(255,255,255,0.04), rgba(255,255,255,0.04)), linear-gradient(135deg, #1ECAAE 0%, #7AE9D7 40%, #1ECAAE 70%, #0DA88E 100%)",
                backgroundOrigin: "border-box",
                backgroundClip: "padding-box, border-box",
                flexShrink: 0,
                transform: "translateX(12px) scale(0.92)",
                transformOrigin: "right center",
                boxShadow: "8px 24px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.05), 0 0 20px rgba(30,202,174,0.25)",
                cursor: "pointer",
                position: "relative",
              }}
              className="hidden md:block"
            >
              <img
                src={AI_FEATURES[(active + 2) % AI_FEATURES.length].image}
                alt={AI_FEATURES[(active + 2) % AI_FEATURES.length].title}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              {/* Dark tint overlay */}
              <div style={{ position: "absolute", inset: 0, background: "rgba(10,18,40,0.45)", transition: "background 0.25s" }} />
              {/* Click hint arrow */}
              <div style={{
                position: "absolute",
                bottom: 12,
                right: 12,
                width: 28,
                height: 28,
                borderRadius: "50%",
                background: "rgba(99,100,255,0.7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backdropFilter: "blur(8px)",
              }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 6h6M7 4l2 2-2 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </motion.div>

            {/* Centre main panel — 3D depth card */}
            <div style={{ position: "relative", flexShrink: 0, zIndex: 2 }}>
              {/* Shadow layer 3 (deepest) */}
              <div style={{
                position: "absolute",
                inset: 0,
                borderRadius: 22,
                background: "rgba(60,60,180,0.18)",
                transform: "translateY(18px) translateX(6px) scale(0.97)",
                filter: "blur(18px)",
                zIndex: 0,
              }} />
              {/* Shadow layer 2 */}
              <div style={{
                position: "absolute",
                inset: 0,
                borderRadius: 22,
                background: "rgba(0,0,0,0.55)",
                transform: "translateY(10px) translateX(3px) scale(0.98)",
                filter: "blur(10px)",
                zIndex: 0,
              }} />
              {/* Main card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    position: "relative",
                    width: "min(520px, 82vw)",
                    height: 270,
                    borderRadius: 22,
                    overflow: "hidden",
                    border: "2px solid transparent",
                    backgroundImage: "linear-gradient(#0a1628, #0a1628), linear-gradient(135deg, #1ECAAE 0%, #7AE9D7 30%, #1ECAAE 60%, #0DA88E 100%)",
                    backgroundOrigin: "border-box",
                    backgroundClip: "padding-box, border-box",
                    boxShadow: [
                      "0 2px 0 rgba(255,255,255,0.08) inset",   /* top edge highlight */
                      "0 40px 80px rgba(0,0,0,0.7)",             /* deep drop shadow */
                      "0 0 24px rgba(30,202,174,0.35)",          /* turquoise glow */
                      "20px 20px 60px rgba(0,0,0,0.5)",          /* right-bottom depth */
                    ].join(", "),
                    transformStyle: "preserve-3d",
                    zIndex: 1,
                  }}
                >
                  <img
                    src={feat.image}
                    alt={feat.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  {/* Top-left gloss streak */}
                  <div style={{
                    position: "absolute",
                    top: 0, left: 0, right: 0,
                    height: "45%",
                    background: "linear-gradient(160deg, rgba(255,255,255,0.09) 0%, transparent 60%)",
                    pointerEvents: "none",
                  }} />
                  {/* Bottom vignette */}
                  <div style={{
                    position: "absolute",
                    bottom: 0, left: 0, right: 0,
                    height: "40%",
                    background: "linear-gradient(to top, rgba(5,10,30,0.7) 0%, transparent 100%)",
                    pointerEvents: "none",
                  }} />
                  {/* Stat badge — floating with backdrop blur */}
                  <div style={{
                    position: "absolute",
                    bottom: 18,
                    right: 18,
                    background: "rgba(8,16,38,0.82)",
                    backdropFilter: "blur(16px)",
                    WebkitBackdropFilter: "blur(16px)",
                    border: "1px solid rgba(99,100,255,0.4)",
                    borderRadius: 14,
                    padding: "11px 18px",
                    textAlign: "center",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)",
                  }}>
                    <div style={{ fontSize: 23, fontWeight: 700, color: "#a5b4fc", lineHeight: 1 }}>{feat.stat}</div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginTop: 3 }}>{feat.statLabel}</div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right ghost panel — clickable, rotated inward for 3D depth */}
            <motion.div
              whileHover={{ opacity: 0.65, scale: 0.92 }}
              animate={{ opacity: 0.38, scale: 0.88 }}
              onClick={() => handleSelect((active + 1) % AI_FEATURES.length)}
              style={{
                width: 220,
                height: 210,
                borderRadius: 18,
                overflow: "hidden",
                border: "2px solid transparent",
                backgroundImage: "linear-gradient(rgba(255,255,255,0.04), rgba(255,255,255,0.04)), linear-gradient(135deg, #1ECAAE 0%, #7AE9D7 40%, #1ECAAE 70%, #0DA88E 100%)",
                backgroundOrigin: "border-box",
                backgroundClip: "padding-box, border-box",
                flexShrink: 0,
                transform: "translateX(-12px) scale(0.92)",
                transformOrigin: "left center",
                boxShadow: "-8px 24px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.05), 0 0 20px rgba(30,202,174,0.25)",
                cursor: "pointer",
                position: "relative",
              }}
              className="hidden md:block"
            >
              <img
                src={AI_FEATURES[(active + 1) % AI_FEATURES.length].image}
                alt={AI_FEATURES[(active + 1) % AI_FEATURES.length].title}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              {/* Dark tint overlay */}
              <div style={{ position: "absolute", inset: 0, background: "rgba(10,18,40,0.45)", transition: "background 0.25s" }} />
              {/* Click hint arrow */}
              <div style={{
                position: "absolute",
                bottom: 12,
                left: 12,
                width: 28,
                height: 28,
                borderRadius: "50%",
                background: "rgba(99,100,255,0.7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backdropFilter: "blur(8px)",
              }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M9 6H3M5 4L3 6l2 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom: two-column text layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "48px 64px",
            alignItems: "start",
          }}
          className="ai-dark-card-grid"
        >
          {/* Left: main heading + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              marginBottom: 16,
              color: "#3B82F6",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}>
              <Brain size={14} />
              AI Commerce Engine
            </div>
            <h2 style={{
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              color: "#ffffff",
              margin: "0 0 20px",
            }}>
              AI that works for your business,{" "}
              <span style={{ color: "#a5b4fc" }}>not the other way around</span>
            </h2>
            <p style={{
              fontSize: "1rem",
              lineHeight: 1.65,
              color: "rgba(255,255,255,0.6)",
              margin: "0 0 28px",
            }}>
              JCP's AI layer is embedded across every module — from demand forecasting to personalised recommendations — so intelligence is built in, not bolted on.
            </p>
            <a
              href="/ai-commerce-engine"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#0057FF",
                color: "#fff",
                borderRadius: 10,
                padding: "12px 24px",
                fontSize: 15,
                fontWeight: 600,
                textDecoration: "none",
                transition: "background 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "#2827c4")}
              onMouseLeave={e => (e.currentTarget.style.background = "#0057FF")}
            >
              Explore AI Engine <ArrowRight size={16} />
            </a>
          </motion.div>

          {/* Right: feature selector tabs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.35 }}
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            {/* Interaction hint */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              marginBottom: 4,
              fontSize: 12,
              color: 'rgba(255,255,255,0.35)',
              fontFamily: "'JioTypeW05', sans-serif",
              userSelect: 'none',
              pointerEvents: 'none',
            }}>
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true"><path d="M4.5 2C4.5 1.17 5.17 0.5 6 0.5S7.5 1.17 7.5 2v3.75l1.25 1.25a1.25 1.25 0 0 1 0 1.77l-.75.75A1.25 1.25 0 0 1 7 9.5H5.5A2.5 2.5 0 0 1 3 7V4.5A1.5 1.5 0 0 1 4.5 3" stroke="rgba(255,255,255,0.35)" strokeWidth="1.1" strokeLinecap="round"/></svg>
              Click a feature to explore
            </div>
            {AI_FEATURES.map((f, i) => (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                style={{
                  textAlign: "left",
                  background: active === i ? "rgba(99,100,255,0.12)" : "transparent",
                  border: active === i ? "1px solid rgba(99,100,255,0.3)" : "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 14,
                  padding: "16px 20px",
                  cursor: "pointer",
                  transition: "all 0.25s",
                }}
              >
                <div style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: active === i ? "#e0e7ff" : "rgba(255,255,255,0.55)",
                  marginBottom: 4,
                  transition: "color 0.25s",
                }}>
                  {f.title}
                </div>
                <div style={{ minHeight: active === i ? 40 : 0, overflow: "hidden", transition: "min-height 0.3s ease" }}>
                  <AnimatePresence>
                    {active === i && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", margin: "4px 0 0", lineHeight: 1.5 }}>
                          {f.desc}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                {active === i && (
                  <motion.div
                    style={{
                      height: 2,
                      background: "#3B82F6",
                      borderRadius: 2,
                      marginTop: 12,
                      originX: 0,
                    }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 3.8, ease: "linear" }}
                  />
                )}
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Responsive CSS */}
      <style>{`
        @media (max-width: 768px) {
          .ai-dark-card-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
        @media (max-width: 640px) {
          .ai-mobile-container { padding-left: 16px !important; padding-right: 16px !important; }
        }
      `}</style>
    </section>
  );
}

/* ── Commerce Channels: Shopify-style dark world map section ─── */
const CHANNEL_DATA = [
  {
    id: "ecommerce",
    label: "E-Commerce",
    icon: ShoppingCart,
    headline: "Build storefronts that convert",
    pill: "Headless Commerce",
    stat: "3.2×",
    statLabel: "avg. conversion lift",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/channel-ecommerce-KzpvWYrpm55jwTkTyKHpZf.webp",
    ctaLabel: "Explore E-Commerce",
    href: "/ecommerce-solutions",
    panelTitle: "Storefront Capabilities",
    panelItems: [
      { label: "Headless & composable", meta: "Recommended", highlight: true },
      { label: "One-click checkout", meta: "3.2× lift" },
      { label: "AI-powered search", meta: "Built-in" },
      { label: "Real-time inventory sync", meta: "< 50ms" },
      { label: "Progressive Web App", meta: "Default" },
    ],
  },
  {
    id: "instore",
    label: "In-Store",
    icon: Store,
    headline: "Bring digital intelligence to every store",
    pill: "Smart POS",
    stat: "40%",
    statLabel: "faster checkout",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/channel-instore-PPChmsRRdLG8wjc38vnMSt.webp",
    ctaLabel: "Explore In-Store",
    href: "/in-store-commerce",
    panelTitle: "In-Store Features",
    panelItems: [
      { label: "Smart POS with offline mode", meta: "Recommended", highlight: true },
      { label: "Buy Online, Pick Up In-Store", meta: "BOPIS" },
      { label: "Mobile-assisted selling", meta: "Built-in" },
      { label: "Staff performance dashboards", meta: "Default" },
      { label: "Queue-busting checkout", meta: "< 30s" },
    ],
  },
  {
    id: "orders",
    label: "Order Management",
    icon: Package,
    headline: "Orchestrate orders at enterprise scale",
    pill: "Smart Routing",
    stat: "99.2%",
    statLabel: "on-time delivery",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/channel-ordermgmt-B8Pc6puRMzKgJede7CmRwP.webp",
    ctaLabel: "Explore OMS",
    href: "/order-management-system",
    panelTitle: "OMS Capabilities",
    panelItems: [
      { label: "Rule-based order routing", meta: "Recommended", highlight: true },
      { label: "Multi-warehouse fulfilment", meta: "Enterprise" },
      { label: "Real-time order tracking", meta: "Built-in" },
      { label: "Automated returns", meta: "Default" },
      { label: "SLA monitoring", meta: "99.2%" },
    ],
  },
  {
    id: "catalog",
    label: "Catalog",
    icon: Layers,
    headline: "Manage millions of products effortlessly",
    pill: "AI Enrichment",
    stat: "10×",
    statLabel: "faster time-to-shelf",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/channel-catalog-dCwZNo66oMfvLAdgqc9H22.webp",
    ctaLabel: "Explore Catalog",
    href: "/catalog-management",
    panelTitle: "Catalog Features",
    panelItems: [
      { label: "AI content enrichment", meta: "Recommended", highlight: true },
      { label: "Bulk import & export", meta: "Millions of SKUs" },
      { label: "Multi-channel syndication", meta: "Built-in" },
      { label: "Variant & bundle mgmt", meta: "Default" },
      { label: "Real-time sync", meta: "< 100ms" },
    ],
  },
];

/* ── Hover Lift Hook (replaces 3D tilt to prevent repaint jank) ── */
function use3DTilt(_maxTilt = 12) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const raf = useRef(0);

  const handleMove = useCallback(() => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      setStyle({ transform: 'translateY(-4px)', transition: 'transform 0.15s ease-out' });
    });
  }, []);

  const handleLeave = useCallback(() => {
    cancelAnimationFrame(raf.current);
    setStyle({ transform: 'translateY(0)', transition: 'transform 0.35s ease-out' });
  }, []);

  return { ref, style, handleMove, handleLeave };
}

function CommerceChannelsSection() {
  const [active, setActive] = useState(0);
  const [prevActive, setPrevActive] = useState<number | null>(null);
  const [pillKey, setPillKey] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useFMInView(sectionRef, { once: true, amount: 0.15 });
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const cardTilt = use3DTilt(10);
  const panelTilt = use3DTilt(8);

  const handleSelect = (i: number) => {
    if (i === active) return;
    setPrevActive(active);
    setActive(i);
    setPillKey(k => k + 1);
    setProgress(0);
    progressRef.current = 0;
  };

  // Auto-cycle with progress bar
  useEffect(() => {
    const CYCLE_MS = 5000;
    const TICK_MS = 30;
    const increment = (TICK_MS / CYCLE_MS) * 100;
    const t = setInterval(() => {
      progressRef.current += increment;
      setProgress(progressRef.current);
      if (progressRef.current >= 100) {
        progressRef.current = 0;
        setProgress(0);
        setActive(prev => {
          const next = (prev + 1) % CHANNEL_DATA.length;
          setPillKey(k => k + 1);
          return next;
        });
      }
    }, TICK_MS);
    return () => clearInterval(t);
  }, []);

  const ch = CHANNEL_DATA[active];

  return (
    <section
      ref={sectionRef}
      id="channels"
      className="shopify-section-dark"
      style={{
        background: "#080e1a",
        padding: "80px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Full-section dot grid background */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "radial-gradient(circle, rgba(0,100,255,0.28) 1.5px, transparent 1.5px)",
        backgroundSize: "28px 28px",
        pointerEvents: "none",
        zIndex: 0,
      }} aria-hidden />

      {/* Dotted world map SVG background */}
      <svg
        viewBox="0 0 1200 600"
        style={{
          position: "absolute",
          right: "-5%",
          top: "50%",
          transform: "translateY(-50%)",
          width: "72%",
          height: "auto",
          opacity: 0.18,
          animation: "mapPulse 4s ease-in-out infinite",
          pointerEvents: "none",
          zIndex: 1,
        }}
        aria-hidden
      >
        <defs>
          <pattern id="dot" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2.5" fill="#0057FF" />
          </pattern>
        </defs>
        <mask id="worldMask">
          <ellipse cx="220" cy="220" rx="160" ry="130" fill="white" />
          <ellipse cx="180" cy="310" rx="80" ry="60" fill="white" />
          <ellipse cx="290" cy="420" rx="80" ry="110" fill="white" />
          <ellipse cx="560" cy="190" rx="80" ry="70" fill="white" />
          <ellipse cx="570" cy="360" rx="90" ry="130" fill="white" />
          <ellipse cx="820" cy="220" rx="200" ry="140" fill="white" />
          <ellipse cx="750" cy="310" rx="55" ry="70" fill="white" />
          <ellipse cx="920" cy="330" rx="70" ry="60" fill="white" />
          <ellipse cx="960" cy="450" rx="90" ry="65" fill="white" />
        </mask>
        <rect x="0" y="0" width="1200" height="600" fill="url(#dot)" mask="url(#worldMask)" />
      </svg>

      {/* Ambient floating particles */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }} aria-hidden>
        {[...Array(6)].map((_, i) => (
          <div key={i} style={{
            position: "absolute",
            width: 4 + i * 2,
            height: 4 + i * 2,
            borderRadius: "50%",
            background: `rgba(0,87,255,${0.15 + i * 0.04})`,
            left: `${10 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
            animation: `ccFloat${i % 3} ${4 + i}s ease-in-out infinite`,
            filter: "blur(1px)",
          }} />
        ))}
      </div>

      <style>{`
        @keyframes mapPulse {
          0%, 100% { opacity: 0.08; }
          50% { opacity: 0.16; }
        }
        @keyframes ccFloat0 {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.3; }
          50% { transform: translateY(-30px) translateX(10px); opacity: 0.7; }
        }
        @keyframes ccFloat1 {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.2; }
          50% { transform: translateY(20px) translateX(-15px); opacity: 0.6; }
        }
        @keyframes ccFloat2 {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.25; }
          50% { transform: translateY(-20px) translateX(20px); opacity: 0.65; }
        }
        @keyframes ccTabGlow {
          0%, 100% { box-shadow: 0 0 12px rgba(0,87,255,0.35); }
          50% { box-shadow: 0 0 24px rgba(0,87,255,0.65), 0 0 48px rgba(0,87,255,0.2); }
        }
        @keyframes ccShine {
          0% { left: -100%; }
          100% { left: 200%; }
        }
        .cc-glow-border {
          position: relative;
          border-radius: 20px;
        }
        .cc-glow-border-panel {
          position: relative;
          border-radius: 18px;
        }
        /* 3D scene depth */
        .cc-scene {
          perspective: 1200px;
          perspective-origin: 50% 40%;
        }
        .cc-scene-inner {
          transform-style: preserve-3d;
        }
        /* Left/right two-column layout */
        .cc-layout {
          display: grid !important;
          grid-template-columns: 280px 1fr !important;
          gap: 48px !important;
          align-items: start !important;
        }
        /* Left column: header + vertical tabs */
        .cc-left-col {
          flex-direction: column !important;
          gap: 10px !important;
          justify-content: flex-start !important;
          flex-wrap: nowrap !important;
        }
        .cc-content-row { display: flex; align-items: flex-start; gap: 28px; width: 100%; justify-content: center; }
        .cc-3d-card { transform-style: preserve-3d; will-change: transform; transition: transform 0.1s ease-out, box-shadow 0.3s ease; }
        .cc-3d-card .cc-card-shine {
          position: absolute; inset: 0; pointer-events: none; z-index: 2;
          background: linear-gradient(105deg, transparent 30%, rgba(0,150,255,0.08) 40%, rgba(0,180,255,0.18) 50%, rgba(0,150,255,0.08) 60%, transparent 70%);
          opacity: 0; transition: opacity 0.3s;
          border-radius: inherit;
        }
        .cc-3d-card:hover .cc-card-shine { opacity: 1; }
        .cc-3d-card:hover { box-shadow: 0 0 40px rgba(0,87,255,0.25), 0 20px 60px rgba(0,0,0,0.5) !important; }
        .cc-panel-item {
          transition: all 0.2s ease;
        }
        .cc-panel-item:hover {
          background: rgba(0,150,255,0.12) !important;
          transform: translateX(4px);
        }
        /* 3D floor grid — static, GPU-isolated */
        .cc-floor-grid {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 220px;
          background-image:
            linear-gradient(rgba(0,87,255,0.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,87,255,0.12) 1px, transparent 1px);
          background-size: 60px 60px;
          transform: perspective(600px) rotateX(55deg) translateZ(0);
          transform-origin: bottom center;
          pointer-events: none;
          will-change: transform;
          contain: strict;
          mask-image: linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 100%);
          -webkit-mask-image: linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 100%);
        }
        /* Floating depth layers */
        .cc-depth-layer {
          transform: translateZ(20px);
        }
        @media (max-width: 900px) {
          .cc-layout { grid-template-columns: 1fr !important; }
          .cc-right-panel { display: none !important; }
          .cc-content-row { flex-direction: column !important; }
          .cc-left-col { flex-direction: row !important; flex-wrap: wrap !important; justify-content: flex-start !important; }
        }
        @media (max-width: 640px) {
          .cc-mobile-container { padding-left: 16px !important; padding-right: 16px !important; }
        }
      `}</style>

      {/* 3D floor grid */}
      <div className="cc-floor-grid" aria-hidden />

      <div className="cc-mobile-container" style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Main 2-column layout: left = header+tabs, right = content */}
        <div
          className="cc-layout"
          style={{ display: "grid" }}
        >
          {/* LEFT COLUMN: header + vertical tab buttons */}
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, ease: "easeOut" }}
              style={{ marginBottom: 36 }}
            >
              <div style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#00C6FF",
                marginBottom: 12,
              }}>Commerce Channels</div>
              <h2 style={{
                fontSize: "clamp(1.6rem, 3vw, 2.6rem)",
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "#ffffff",
                margin: 0,
              }}>Every channel,<br />one platform</h2>
              <p style={{
                marginTop: 16,
                fontSize: 14,
                color: "rgba(255,255,255,0.45)",
                lineHeight: 1.6,
              }}>From e-commerce to in-store, order management to catalog — JCP unifies every channel.</p>
              {/* Interaction hint */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                marginTop: 14,
                fontSize: 12,
                color: 'rgba(0,198,255,0.55)',
                fontFamily: "'JioTypeW05', sans-serif",
                userSelect: 'none',
                pointerEvents: 'none',
              }}>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true"><rect x="1" y="1" width="11" height="11" rx="2" stroke="rgba(0,198,255,0.55)" strokeWidth="1.1"/><path d="M4 6.5h5M7 4.5l2 2-2 2" stroke="rgba(0,198,255,0.55)" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Click a channel to see details
              </div>
            </motion.div>

            {/* Vertical tab buttons */}
            <motion.div
              className="cc-left-col"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              style={{ display: "flex", flexDirection: "column", gap: 10 }}
            >
            {CHANNEL_DATA.map((c, i) => {
              const Icon = c.icon;
              const isActive = i === active;
              return (
                <button
                  key={c.id}
                  onClick={() => handleSelect(i)}
                  style={{
                    width: "100%",
                    height: "auto",
                    borderRadius: 14,
                    border: isActive
                      ? "1.5px solid rgba(0,87,255,0.7)"
                      : "1.5px solid rgba(0,87,255,0.12)",
                    background: isActive
                      ? "linear-gradient(135deg, rgba(0,87,255,0.25) 0%, rgba(0,60,200,0.15) 100%)"
                      : "rgba(255,255,255,0.03)",
                    boxShadow: isActive
                      ? "0 0 20px rgba(0,87,255,0.3), inset 0 1px 0 rgba(255,255,255,0.08)"
                      : "none",
                    animation: isActive ? "ccTabGlow 2s ease-in-out infinite" : "none",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "stretch",
                    justifyContent: "center",
                    gap: 0,
                    cursor: "pointer",
                    transition: "all 0.25s cubic-bezier(0.4,0,0.2,1)",
                    transform: isActive ? "translateX(4px)" : "translateX(0)",
                    padding: "14px 18px 10px",
                    position: "relative",
                    overflow: "hidden",
                    textAlign: "left",
                  }}
                  onMouseEnter={e => {
                    if (!isActive) {
                      (e.currentTarget as HTMLButtonElement).style.transform = "translateX(4px)";
                      (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 8px 24px rgba(0,87,255,0.2)";
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(0,87,255,0.35)";
                      (e.currentTarget as HTMLButtonElement).style.background = "rgba(0,87,255,0.08)";
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isActive) {
                      (e.currentTarget as HTMLButtonElement).style.transform = "translateX(0)";
                      (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(0,87,255,0.12)";
                      (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.03)";
                    }
                  }}
                >
                  {/* Active left accent bar */}
                  {isActive && (
                    <div style={{
                      position: "absolute",
                      left: 0,
                      top: 8,
                      bottom: 8,
                      width: 3,
                      borderRadius: 2,
                      background: "linear-gradient(180deg, #0057FF, #00C6FF)",
                    }} />
                  )}
                  <div style={{ display: "flex", alignItems: "center", gap: 10, paddingLeft: isActive ? 8 : 0 }}>
                    <div style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      background: isActive ? "rgba(0,87,255,0.3)" : "rgba(255,255,255,0.06)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      transition: "background 0.25s",
                    }}>
                      <Icon size={15} color={isActive ? "#60a5fa" : "rgba(255,255,255,0.4)"} />
                    </div>
                    <span style={{
                      fontSize: 14,
                      fontWeight: 600,
                      color: isActive ? "#e2e8f0" : "rgba(255,255,255,0.45)",
                      whiteSpace: "nowrap",
                      letterSpacing: "0.01em",
                    }}>{c.label}</span>
                  </div>
                  {/* Progress bar at bottom of active tab */}
                  {isActive && (
                    <div style={{
                      width: "100%",
                      height: 2,
                      borderRadius: 1,
                      background: "rgba(255,255,255,0.08)",
                      marginTop: 10,
                      overflow: "hidden",
                    }}>
                      <div style={{
                        width: `${progress}%`,
                        height: "100%",
                        borderRadius: 1,
                        background: "linear-gradient(90deg, #0057FF, #00C6FF)",
                        transition: "width 0.03s linear",
                      }} />
                    </div>
                  )}
                </button>
              );
            })}
          </motion.div>
          </div>{/* end left column */}

          {/* RIGHT COLUMN: 3D card + panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {/* content row: 3D card + 3D panel side by side */}
          <div className="cc-content-row">

          {/* CENTER: 3D floating product card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
            style={{ flex: "1 1 auto", minWidth: 0, position: "relative" }}
          >
            {/* Floating pill badge above card */}
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={pillKey}
                  initial={{ opacity: 0, y: 12, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.9 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    background: "rgba(0,87,255,0.15)",
                    color: "#60a5fa",
                    borderRadius: 999,
                    padding: "6px 16px",
                    fontSize: 13,
                    fontWeight: 600,
                    border: "1px solid rgba(0,120,255,0.4)",
                    boxShadow: "0 4px 20px rgba(0,87,255,0.3), 0 0 30px rgba(0,120,255,0.15)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  {ch.pill}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* 3D Tilt Card Wrapper */}
            <div
              ref={cardTilt.ref}
              className="cc-3d-card cc-glow-border"
              onMouseMove={cardTilt.handleMove}
              onMouseLeave={cardTilt.handleLeave}
              style={{
                ...cardTilt.style,
                maxWidth: 480,
                margin: "0 auto",
                borderRadius: 20,
                position: "relative",
              }}
            >
              {/* Ambient glow behind card */}
              <div style={{
                position: "absolute",
                inset: -30,
                borderRadius: 40,
                background: "radial-gradient(ellipse at center, rgba(0,87,255,0.35) 0%, rgba(0,150,255,0.15) 40%, transparent 70%)",
                filter: "blur(30px)",
                zIndex: -1,
                pointerEvents: "none",
              }} />

              <div style={{
                background: "linear-gradient(145deg, rgba(12,20,40,0.98) 0%, rgba(8,14,30,0.99) 100%)",
                borderRadius: 20,
                overflow: "hidden",
                border: "1px solid rgba(0,120,255,0.25)",
                boxShadow: "0 24px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06), 0 0 30px rgba(0,87,255,0.1)",
                position: "relative",
                backdropFilter: "blur(20px)",
                zIndex: 1,
              }}>
                {/* Shine overlay */}
                <div className="cc-card-shine" />

                {/* Card image with parallax zoom */}
                <div style={{ position: "relative", height: 260, overflow: "hidden" }}>
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={active}
                      src={ch.image}
                      alt={ch.headline}
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transformOrigin: "center center",
                      }}
                    />
                  </AnimatePresence>
                  {/* Gradient overlay on image */}
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.15) 100%)",
                    pointerEvents: "none",
                  }} />
                  {/* Stat badge on image — 3D pop */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.4, ease: "easeOut" }}
                    style={{
                      position: "absolute",
                      bottom: 12,
                      right: 12,
                      background: "rgba(8,14,26,0.9)",
                      backdropFilter: "blur(16px)",
                      border: "1px solid rgba(0,87,255,0.5)",
                      borderRadius: 12,
                      padding: "10px 16px",
                      textAlign: "center",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,87,255,0.2)",
                      transform: "translateZ(30px)",
                    }}
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`stat-${active}`}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div style={{ fontSize: 22, fontWeight: 800, color: "#60a5fa", lineHeight: 1 }}>{ch.stat}</div>
                        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", marginTop: 3 }}>{ch.statLabel}</div>
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>
                </div>
                {/* Card body */}
                <div style={{ padding: "20px 24px 24px" }}>
                  <AnimatePresence mode="wait">
                    <motion.h3
                      key={`title-${active}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      style={{
                        fontSize: 18,
                        fontWeight: 700,
                        color: "#e2e8f0",
                        margin: "0 0 16px",
                        lineHeight: 1.3,
                      }}
                    >
                      {ch.headline}
                    </motion.h3>
                  </AnimatePresence>
                  <a
                    href={ch.href}
                    style={{
                      display: "block",
                      width: "100%",
                      textAlign: "center",
                      background: "linear-gradient(135deg, #0057FF, #0041CC)",
                      color: "#fff",
                      borderRadius: 10,
                      padding: "13px 24px",
                      fontSize: 15,
                      fontWeight: 700,
                      textDecoration: "none",
                      transition: "all 0.25s ease",
                      letterSpacing: "0.01em",
                      position: "relative",
                      overflow: "hidden",
                      boxShadow: "0 4px 16px rgba(0,87,255,0.3)",
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,87,255,0.5)";
                      e.currentTarget.style.transform = "translateY(-1px)";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,87,255,0.3)";
                      e.currentTarget.style.transform = "translateY(0)";
                    }}
                  >
                    {ch.ctaLabel}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: 3D floating info panel */}
          <motion.div
            className="cc-right-panel"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            style={{ flexShrink: 0, width: 280 }}
          >
            <div
              ref={panelTilt.ref}
              className="cc-3d-card cc-glow-border-panel"
              onMouseMove={panelTilt.handleMove}
              onMouseLeave={panelTilt.handleLeave}
              style={{ ...panelTilt.style, position: "relative" }}
            >
              {/* Panel ambient glow */}
              <div style={{
                position: "absolute",
                inset: -24,
                borderRadius: 32,
                background: "radial-gradient(ellipse at center, rgba(0,198,255,0.3) 0%, rgba(0,120,255,0.12) 40%, transparent 70%)",
                filter: "blur(24px)",
                zIndex: -1,
                pointerEvents: "none",
              }} />

              <AnimatePresence mode="wait">
                <motion.div
                  key={`panel-${active}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  style={{
                    background: "linear-gradient(145deg, rgba(12,20,40,0.98) 0%, rgba(8,14,30,0.99) 100%)",
                    borderRadius: 18,
                    overflow: "hidden",
                    border: "1px solid rgba(0,120,255,0.25)",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05), 0 0 24px rgba(0,87,255,0.08)",
                    padding: "20px 0",
                    backdropFilter: "blur(20px)",
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  <div style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#0057FF",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    padding: "0 20px 12px",
                    borderBottom: "1px solid rgba(0,120,255,0.2)",
                  }}>
                    {ch.panelTitle}
                  </div>
                  {ch.panelItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="cc-panel-item"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "12px 20px",
                        cursor: "default",
                      }}
                    >
                      <span style={{ fontSize: 13, color: "#cbd5e1", fontWeight: 500 }}>{item.label}</span>
                      <span style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: item.highlight ? "#60a5fa" : "#64748b",
                        background: item.highlight ? "rgba(0,120,255,0.15)" : "transparent",
                        borderRadius: 6,
                        padding: item.highlight ? "3px 10px" : "0",
                        border: item.highlight ? "1px solid rgba(0,120,255,0.3)" : "none",
                      }}>{item.meta}</span>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
          </div>{/* end cc-content-row */}
          </div>{/* end right column */}
        </div>{/* end cc-layout grid */}
      </div>
    </section>
  );
}
/* ── Shopify-Style Interactive Platform Steps ──────────────────── */
const PLATFORM_STEPS = [
  {
    num: "01",
    title: "Build your catalog",
    href: "/catalog-management",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/platform-step1-catalog-b2zqBngDRqSPEgaSUXTiLR.webp",
  },
  {
    num: "02",
    title: "Launch your storefront",
    href: "/ecommerce-solutions",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/platform-step2-storefront-7ibLNnXL9wghLEcQmqpGVg.webp",
  },
  {
    num: "03",
    title: "Accept payments",
    href: "/cart-and-checkout",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/platform-step3-payments-hiWF5TN7eRSQnRFkZHiqFU.webp",
  },
  {
    num: "04",
    title: "Ship your orders",
    href: "/order-management-system",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/platform-step4-shipping-ANBNY6MWeaYCxwbH65ycvz.webp",
  },
  {
    num: "05",
    title: "Grow with analytics",
    href: "/ai-for-commerce",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/platform-step5-analytics-kuro6q9nWMkUA967YQbAES.webp",
  },
];

function ShopifyPlatformSteps() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.unobserve(el); }
    }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  /* auto-advance every 5s */
  const pauseRef = useRef(false);
  useEffect(() => {
    const id = setInterval(() => {
      if (!pauseRef.current) setActive(p => (p + 1) % PLATFORM_STEPS.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const handleClick = (i: number) => {
    setActive(i);
    pauseRef.current = true;
    setTimeout(() => { pauseRef.current = false; }, 10000);
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden shopify-section-dark"
      style={{ background: "linear-gradient(180deg, #0a0a0f 0%, #111118 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-36">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-center font-light tracking-tight mb-4"
          style={{
            fontFamily: 'JioTypeW05, sans-serif',
            fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
            color: "#e5e5e5",
          }}
        >
          Go live in days, not months
        </motion.h2>

        {/* Subheader */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
          className="text-center mb-8 lg:mb-16 max-w-2xl mx-auto"
          style={{
            fontFamily: 'JioTypeW05, sans-serif',
            fontSize: "clamp(1rem, 1.8vw, 1.125rem)",
            color: "rgba(229,229,229,0.6)",
            lineHeight: 1.65,
          }}
        >
          JCP gives India's fastest-growing brands everything they need to launch, sell, and scale — from a unified catalog to Jio Pay checkout, all on one platform.
        </motion.p>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* LEFT — Image stack */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
            className="relative flex gap-4 justify-center items-end"
            style={{ minHeight: 'auto' }}
          >
            {/* Background card (prev) */}
            <AnimatePresence mode="popLayout">
              <motion.div
                key={`bg-${(active + 2) % PLATFORM_STEPS.length}`}
                initial={{ opacity: 0, scale: 0.85, x: -20 }}
                animate={{ opacity: 0.5, scale: 0.88, x: 0 }}
                exit={{ opacity: 0, scale: 0.8, x: -30 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="absolute left-0 bottom-4 w-[45%] rounded-2xl overflow-hidden shadow-2xl"
                style={{ zIndex: 1 }}
              >
                <img
                  src={PLATFORM_STEPS[(active + 2) % PLATFORM_STEPS.length].image}
                  alt=""
                  className="w-full h-auto object-cover"
                  style={{ aspectRatio: "3/4", filter: "brightness(0.6)" }}
                />
              </motion.div>
            </AnimatePresence>

            {/* Main card (active) */}
            <AnimatePresence mode="popLayout">
              <motion.div
                key={`main-${active}`}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="relative w-[60%] rounded-2xl overflow-hidden shadow-2xl cursor-pointer"
                style={{ zIndex: 2 }}
                onClick={() => handleClick((active + 1) % PLATFORM_STEPS.length)}
              >
                <img
                  src={PLATFORM_STEPS[active].image}
                  alt={PLATFORM_STEPS[active].title}
                  className="w-full h-auto object-cover"
                  style={{ aspectRatio: "3/4" }}
                />
                {/* Gradient overlay at bottom */}
                <div
                  className="absolute inset-x-0 bottom-0 h-1/3"
                  style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.6))" }}
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* RIGHT — Numbered steps */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
            className="flex flex-col gap-1"
          >
            {/* Interaction hint */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              marginBottom: 8,
              fontSize: 12,
              color: 'rgba(30,202,174,0.5)',
              fontFamily: "'JioTypeW05', sans-serif",
              userSelect: 'none',
              pointerEvents: 'none',
            }}>
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true"><path d="M4.5 2C4.5 1.17 5.17 0.5 6 0.5S7.5 1.17 7.5 2v3.75l1.25 1.25a1.25 1.25 0 0 1 0 1.77l-.75.75A1.25 1.25 0 0 1 7 9.5H5.5A2.5 2.5 0 0 1 3 7V4.5A1.5 1.5 0 0 1 4.5 3" stroke="rgba(30,202,174,0.5)" strokeWidth="1.1" strokeLinecap="round"/></svg>
              Click a step to explore
            </div>
            {PLATFORM_STEPS.map((step, i) => (
              <button
                key={step.num}
                onClick={() => handleClick(i)}
                className="group text-left w-full py-6 border-b transition-all duration-500 cursor-pointer"
                style={{
                  borderColor: i === active ? "rgba(30,202,174,0.5)" : "rgba(255,255,255,0.08)",
                }}
              >
                <div className="flex items-baseline gap-5">
                  <span
                    className="font-mono text-sm tracking-widest transition-colors duration-500"
                    style={{ color: i === active ? "#1ECAAE" : "rgba(255,255,255,0.25)" }}
                  >
                    {step.num}
                  </span>
                  <span
                    className="transition-all duration-500"
                    style={{
                      fontFamily: 'JioTypeW05, sans-serif',
                      fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                      fontWeight: 300,
                      letterSpacing: "-0.02em",
                      ...(i === active ? {
                        background: 'linear-gradient(135deg, #1ECAAE 0%, #7AE9D7 50%, #1ECAAE 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        backgroundSize: '200% 200%',
                        filter: 'drop-shadow(0 0 12px rgba(30,202,174,0.45))',
                      } : {
                        color: 'rgba(255,255,255,0.2)',
                      }),
                    }}
                  >
                    {step.title}
                  </span>
                </div>
                {/* Expand on active: show CTA */}
                <div style={{ minHeight: i === active ? 32 : 0, overflow: "hidden", transition: "min-height 0.3s ease" }}>
                  <AnimatePresence>
                    {i === active && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Link href={step.href}>
                          <span
                            className="inline-flex items-center gap-2 mt-4 ml-10 text-sm font-medium transition-colors hover:text-white"
                            style={{ color: "#1ECAAE" }}
                          >
                            Learn more <ArrowRight className="w-4 h-4" />
                          </span>
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </button>
            ))}

            {/* CTA button */}
            <div className="mt-8">
              <Link href="/contact-us">
                <Button
                  variant="outline"
                  className="rounded-full px-8 py-3 text-white border-white/20 hover:bg-white hover:text-black transition-all duration-300"
                  style={{ fontFamily: 'JioTypeW05, sans-serif' }}
                >
                  Start your journey
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   AGENTIC COMMERCE TEASER — Shopify-inspired dark section ("There's no better place")
   ══════════════════════════════════════════════════════════════════════════ */
function AgenticCommerceTeaser() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useFMInView(sectionRef, { once: true, amount: 0.2 });
  const [activeAgent, setActiveAgent] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const timer = setInterval(() => setActiveAgent(prev => (prev + 1) % 3), 3500);
    return () => clearInterval(timer);
  }, [isInView]);

  const AGENTS = [
    { name: 'ZIP', desc: 'Conversational shopping on AJIO', stat: '88%', statLabel: 'engagement', letter: 'Z', color: '#3B82F6' },
    { name: 'JIIA', desc: 'Visual search & discovery', stat: '40M+', statLabel: 'images enriched', letter: 'J', color: '#8B5CF6' },
    { name: 'Web Grounding', desc: 'Auto catalog enrichment', stat: '89%', statLabel: 'accuracy', letter: 'W', color: '#10B981' },
  ];

  const FEED = [
    { letter: 'Z', action: 'Resolved style query → added to cart', brand: 'AJIO', time: '2s ago', color: '#3B82F6' },
    { letter: 'J', action: 'Enriched 847 product images', brand: 'Tira', time: '5s ago', color: '#8B5CF6' },
    { letter: 'W', action: 'Auto-filled 12 product specs', brand: 'Reliance Digital', time: '8s ago', color: '#10B981' },
    { letter: 'Z', action: 'Cross-sold matching accessories', brand: 'AJIO', time: '12s ago', color: '#3B82F6' },
    { letter: 'J', action: 'Generated alt-text for 2.1K SKUs', brand: 'Netmeds', time: '15s ago', color: '#8B5CF6' },
  ];

  // Floating product images around edges (Shopify-style)
  const FLOATING_ITEMS = [
    { src: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-personalisation-d6VujnnPPCdFuUUgs8dySR.webp', top: '-30px', left: '-60px', size: 80, rotate: -6, delay: 0 },
    { src: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-catalog-VYMzopjKwqEapoNkerh2tf.webp', top: '-25px', right: '-50px', size: 75, rotate: 4, delay: 0.3 },
    { src: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ai-inventory-P7fXa9TJwEhWzmX6mQtuYZ.webp', bottom: '-25px', left: '-50px', size: 70, rotate: 3, delay: 0.6 },
    { src: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/channel-ecommerce-KzpvWYrpm55jwTkTyKHpZf.webp', bottom: '-30px', right: '-55px', size: 78, rotate: -4, delay: 0.9 },
  ];

  return (
    <section
      ref={sectionRef as React.Ref<HTMLElement>}
      className="shopify-section"
      style={{
        background: 'linear-gradient(180deg, #F8FAFF 0%, #EEF2FF 40%, #F5F0FF 100%)',
        padding: 'clamp(72px, 9vw, 120px) 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Soft decorative blobs */}
      <div style={{
        position: 'absolute', top: '-10%', right: '-5%', width: 600, height: 600,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-8%', left: '-3%', width: 500, height: 500,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(40px, 5vw, 64px)' }}
        >
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            marginBottom: 16, padding: '6px 16px', borderRadius: 999,
            fontSize: 12, fontWeight: 600, letterSpacing: '0.05em',
            color: '#6366F1', background: 'rgba(99,102,241,0.08)',
            border: '1px solid rgba(99,102,241,0.15)',
          }}>
            <Sparkles size={14} /> Agentic Commerce
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3.25rem)',
            fontWeight: 600, lineHeight: 1.15, letterSpacing: '-0.02em',
            color: '#111827', marginBottom: 16,
          }}>
            AI that doesn’t just recommend.{' '}
            <span style={{
              background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 50%, #10B981 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>It operates.</span>
          </h2>
          <p style={{
            fontSize: 'clamp(1rem, 1.6vw, 1.125rem)', lineHeight: 1.7,
            color: '#6B7280', maxWidth: 580, margin: '0 auto',
          }}>
            Three AI agents running live across 100+ brands — handling search, enrichment, and shopping at 700K+ orders/day.
          </p>
        </motion.div>

        {/* Main content: 2-column with floating images clustered around the graphic */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start" style={{ position: 'relative' }}>
          {/* Floating product images — clustered around the graphic */}
          {FLOATING_ITEMS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={isInView ? { opacity: 0.85, scale: 1, y: [0, -6, 0] } : {}}
              transition={{
                opacity: { duration: 0.6, delay: item.delay },
                scale: { duration: 0.6, delay: item.delay },
                y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: item.delay },
              }}
              className="hidden lg:block"
              style={{
                position: 'absolute',
                top: item.top, left: item.left, right: (item as any).right, bottom: (item as any).bottom,
                width: item.size, height: item.size,
                borderRadius: 14,
                overflow: 'hidden',
                boxShadow: '0 6px 24px rgba(0,0,0,0.1)',
                transform: `rotate(${item.rotate}deg)`,
                zIndex: 1,
              }}
            >
              <img src={item.src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </motion.div>
          ))}
          {/* LEFT: Agent cards */}
          <motion.div
            initial="hidden"
            animate={isInView ? 'show' : 'hidden'}
            variants={stagger}
            className="flex flex-col gap-4"
          >
            {AGENTS.map((agent, i) => (
              <motion.div
                key={agent.name}
                variants={fadeUp}
                onClick={() => setActiveAgent(i)}
                style={{
                  padding: '20px 24px',
                  borderRadius: 16,
                  background: activeAgent === i ? '#FFFFFF' : 'rgba(255,255,255,0.6)',
                  border: activeAgent === i ? `2px solid ${agent.color}25` : '1px solid rgba(0,0,0,0.05)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: activeAgent === i
                    ? `0 4px 20px ${agent.color}12, 0 8px 32px rgba(0,0,0,0.06)`
                    : '0 2px 8px rgba(0,0,0,0.03)',
                }}
                whileHover={{ scale: 1.02, boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                    background: `${agent.color}10`, border: `1.5px solid ${agent.color}25`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: agent.color, fontWeight: 700, fontSize: 16,
                  }}>
                    {agent.letter}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>{agent.name}</div>
                    <div style={{ fontSize: 13, color: '#6B7280', marginTop: 2 }}>{agent.desc}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 22, fontWeight: 700, color: agent.color, lineHeight: 1 }}>{agent.stat}</div>
                    <div style={{ fontSize: 11, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.03em' }}>{agent.statLabel}</div>
                  </div>
                </div>
                {activeAgent === i && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.4 }}
                    style={{ height: 3, borderRadius: 2, marginTop: 14, background: `linear-gradient(to right, ${agent.color}, ${agent.color}30)`, transformOrigin: 'left' }}
                  />
                )}
              </motion.div>
            ))}

            {/* CTA */}
            <motion.div variants={fadeUp} style={{ marginTop: 8 }}>
              <Link href="/platform/agentic-commerce">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    fontSize: 14, fontWeight: 600,
                    padding: '13px 28px', borderRadius: 12,
                    background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
                    color: '#FFFFFF', border: 'none',
                    cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8,
                    boxShadow: '0 4px 16px rgba(99,102,241,0.3)',
                  }}
                >
                  Explore Agentic Commerce <ArrowRight size={16} />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>

          {/* RIGHT: Live agent feed — floating white card */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{
              background: '#FFFFFF',
              borderRadius: 20,
              padding: 'clamp(20px, 3vw, 28px)',
              boxShadow: '0 4px 16px rgba(0,0,0,0.04), 0 16px 56px rgba(99,102,241,0.08), 0 0 0 1px rgba(0,0,0,0.03)',
            }}
          >
            {/* Feed header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18, paddingBottom: 14, borderBottom: '1px solid #F3F4F6' }}>
              <motion.div
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ width: 8, height: 8, borderRadius: '50%', background: '#10B981' }}
              />
              <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#10B981' }}>Live Agent Activity</span>
              <span style={{ marginLeft: 'auto', fontSize: 11, color: '#9CA3AF', fontWeight: 500 }}>Real-time</span>
            </div>

            {/* Feed items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {FEED.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 16 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '12px 14px', borderRadius: 12,
                    background: '#F9FAFB',
                    border: '1px solid #F3F4F6',
                    transition: 'background 0.2s',
                  }}
                  whileHover={{ backgroundColor: '#F3F4F6' }}
                >
                  <div style={{
                    width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                    background: `${item.color}10`, border: `1px solid ${item.color}20`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: item.color, fontSize: 13, fontWeight: 700,
                  }}>
                    {item.letter}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: '#111827', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.action}</div>
                    <div style={{ fontSize: 11, color: '#9CA3AF' }}>{item.brand} · {item.time}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom stats */}
            <div style={{
              marginTop: 18, paddingTop: 16,
              borderTop: '1px solid #F3F4F6',
              display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8,
            }}>
              {[
                { label: 'Decisions/sec', value: '2,400+', color: '#6366F1' },
                { label: 'Brands active', value: '100+', color: '#8B5CF6' },
                { label: 'Accuracy', value: '89%', color: '#10B981' },
              ].map(s => (
                <div key={s.label} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 'clamp(1.1rem, 2vw, 1.4rem)', fontWeight: 700, color: s.color, lineHeight: 1 }}>{s.value}</div>
                  <div style={{ fontSize: 10, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ── Enterprise Capabilities: Premium dark section ──────────────── */
function EnterpriseCapabilitiesSection() {  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.unobserve(el); }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const CAPS = [
    {
      icon: <Shield size={22} />,
      color: '#818CF8',
      bg: 'rgba(99,102,241,0.12)',
      border: 'rgba(99,102,241,0.25)',
      heroText: 'SOC 2',
      label: 'Enterprise Security',
      tags: ['PCI DSS Level 1', 'GDPR', 'End-to-End Encryption', 'Penetration Tested'],
    },
    {
      icon: <Zap size={22} />,
      color: '#60A5FA',
      bg: 'rgba(96,165,250,0.12)',
      border: 'rgba(96,165,250,0.25)',
      heroText: '1B+',
      label: 'Orders Processed',
      tags: ['Microservices', 'Horizontal Scaling', 'Auto-Scaling', 'Zero Downtime'],
    },
    {
      icon: <Layers size={22} />,
      color: '#A78BFA',
      bg: 'rgba(167,139,250,0.12)',
      border: 'rgba(167,139,250,0.25)',
      heroText: 'API-First',
      label: 'Composable Architecture',
      tags: ['Modular', 'Headless', 'Plug & Play', 'Custom Integrations'],
    },
    {
      icon: <Headphones size={22} />,
      color: '#F472B6',
      bg: 'rgba(244,114,182,0.12)',
      border: 'rgba(244,114,182,0.25)',
      heroText: '24/7',
      label: 'Expert Support',
      tags: ['Dedicated CSM', 'Priority SLA', 'Proactive Monitoring', 'Enterprise Tier'],
    },
    {
      icon: <TrendingUp size={22} />,
      color: '#34D399',
      bg: 'rgba(52,211,153,0.12)',
      border: 'rgba(52,211,153,0.25)',
      heroText: '150+',
      label: 'Features Shipped in 2025',
      tags: ['Quarterly Releases', 'Zero-Downtime Deploy', 'Continuous Delivery'],
    },
    {
      icon: <Globe size={22} />,
      color: '#FBBF24',
      bg: 'rgba(251,191,36,0.12)',
      border: 'rgba(251,191,36,0.25)',
      heroText: 'India-First',
      label: 'Built for Bharat',
      tags: ['UPI', 'COD', 'Regional Languages', 'Hyperlocal Delivery'],
    },
  ];

  const JIO = "'JioTypeW05', sans-serif";

  return (
    <section
      ref={ref as React.Ref<HTMLElement>}
      className="why-jcp-section shopify-section-dark"
      style={{
        padding: '96px 0',
        fontFamily: JIO,
      }}
    >
      {/* Aurora gradient layer */}
      <div className="why-jcp-aurora" />
      {/* Subtle grid */}
      <div className="why-jcp-grid" />
      {/* Shimmer sweep */}
      <div className="why-jcp-shimmer" />
      {/* Colored orb blobs */}
      <div className="why-jcp-orb-1" />
      <div className="why-jcp-orb-2" />
      <div className="why-jcp-orb-3" />
      {/* Top border */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1, zIndex: 2,
        background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.5), rgba(52,211,153,0.25), transparent)',
      }} />
      {/* Bottom border */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, zIndex: 2,
        background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.3), transparent)',
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className="text-center mb-12"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              marginBottom: 14,
              padding: '4px 14px',
              borderRadius: 999,
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase' as const,
              color: '#818CF8',
              background: 'rgba(99,102,241,0.12)',
              border: '1px solid rgba(99,102,241,0.25)',
              fontFamily: JIO,
            }}
          >
            Why JCP
          </span>
          <h2
            style={{
              fontFamily: JIO,
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 500,
              lineHeight: 1.15,
              letterSpacing: '-0.025em',
              color: '#FFFFFF',
              marginBottom: 16,
            }}
          >
            Built for enterprise commerce{' '}
            <span style={{
              background: 'linear-gradient(135deg, #818CF8, #34D399)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>at India scale</span>
          </h2>
          <p
            style={{
              fontFamily: JIO,
              fontSize: '1.0625rem',
              lineHeight: 1.65,
              color: 'rgba(255,255,255,0.5)',
              maxWidth: 560,
              margin: '0 auto',
            }}
          >
            The platform trusted by 100+ enterprise brands to handle billions of transactions with 99.9% uptime.
          </p>
        </div>

        {/* Interactive graphic */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(32px)',
            transition: 'opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s',
            marginBottom: 0,
          }}
        >
          <IsometricHeroScene />
        </div>

        {/* Feature cards — Shopify-style big text */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gap: 14,
            marginTop: 56,
          }}
          className="max-lg:!grid-cols-3 max-md:!grid-cols-2 max-sm:!grid-cols-1"
        >
          {CAPS.map((cap, i) => (
            <div
              key={cap.label}
              className="premium-card-3d"
              style={{
                padding: '20px 18px 18px',
                display: 'flex',
                flexDirection: 'column' as const,
                gap: 0,
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0) translateZ(0)' : 'translateY(24px) translateZ(0)',
                transition: `opacity 0.6s ease ${0.2 + i * 0.07}s, transform 0.6s ease ${0.2 + i * 0.07}s, box-shadow 0.35s ease, background 0.35s ease, border-color 0.35s ease`,
                cursor: 'default',
                position: 'relative' as const,
                overflow: 'hidden',
                zIndex: 1,
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.background = `linear-gradient(145deg, ${cap.bg} 0%, rgba(255,255,255,0.02) 100%)`;
                el.style.borderColor = cap.border;
                el.style.transform = 'translateY(-8px) translateZ(0)';
                el.style.boxShadow = `inset 0 1px 0 rgba(255,255,255,0.18), inset 1px 0 0 rgba(255,255,255,0.09), 0 8px 12px rgba(0,0,0,0.4), 0 20px 40px rgba(0,0,0,0.45), 0 40px 80px rgba(0,0,0,0.35), 0 0 80px ${cap.border.replace('0.3', '0.15')}`;
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.background = '';
                el.style.borderColor = '';
                el.style.transform = 'translateY(0) translateZ(0)';
                el.style.boxShadow = '';
              }}
            >
              {/* Big hero text */}
              <div
                style={{
                  fontFamily: JIO,
                  fontSize: 'clamp(1.4rem, 2.2vw, 1.75rem)',
                  fontWeight: 700,
                  color: cap.color,
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                  marginBottom: 4,
                }}
              >
                {cap.heroText}
              </div>

              {/* Label */}
              <div
                style={{
                  fontFamily: JIO,
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: '#FFFFFF',
                  letterSpacing: '-0.01em',
                  marginBottom: 10,
                }}
              >
                {cap.label}
              </div>

              {/* Terminology tags — show max 2 to keep card compact */}
              <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: 4 }}>
                {cap.tags.slice(0, 2).map(tag => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: JIO,
                      fontSize: '0.65rem',
                      fontWeight: 500,
                      color: 'rgba(255,255,255,0.55)',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: 999,
                      padding: '3px 8px',
                      whiteSpace: 'nowrap' as const,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Hero Line Reveal: iventions-style translateY(110%) reveal ────────────── */
function HeroLineReveal({ ready }: { ready: boolean }) {
  const LINES = [
    { text: "AI-native commerce", italic: false },
    { text: "that runs end-to-end.", italic: false },
  ];
  return (
    <h1 className="liquis-heading-hero mb-6" style={{ color: "#141414", lineHeight: 1.1 }}>
      {LINES.map((line, i) => (
        <span key={i} className="hero-line-clip">
          <span
            className={`hero-line-inner${ready ? ' revealed' : ''}${line.italic ? ' italic' : ''}`}
            style={{ transitionDelay: `${i * 160}ms` }}
          >
            {line.italic ? (
              <span className="liquis-gradient-text">{line.text}</span>
            ) : line.text}
          </span>
        </span>
      ))}
    </h1>
  );
}

/* ── Showreel Spin Wheel: rotating SVG text on circular path ──────────────── */
function ShowreelWheel({ ready }: { ready: boolean }) {
  const TEXT = "WATCH SHOWREEL · WATCH SHOWREEL · WATCH SHOWREEL · ";
  return (
    <motion.div
      className="showreel-container relative"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={ready ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.8, delay: 1.05, ease: EASE }}
      style={{ width: 140, height: 140 }}
    >
      {/* Outer ring */}
      <div
        className="absolute inset-0 rounded-full"
        style={{ border: '1px solid rgba(0,87,255,0.2)' }}
      />
      {/* Spinning SVG text */}
      <svg
        className="showreel-svg absolute inset-0"
        viewBox="0 0 140 140"
        style={{ width: 140, height: 140 }}
      >
        <defs>
          <path
            id="showreel-circle"
            d="M 70,70 m -54,0 a 54,54 0 1,1 108,0 a 54,54 0 1,1 -108,0"
          />
        </defs>
        <text
          style={{
            fontSize: '10.5px',
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            fill: '#0057FF',
          }}
        >
          <textPath href="#showreel-circle">{TEXT}</textPath>
        </text>
      </svg>
      {/* Center play icon */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="w-12 h-12 rounded-full flex items-center justify-center cursor-pointer"
          style={{ background: 'rgba(0,87,255,0.08)' }}
          whileHover={{ scale: 1.2, background: 'rgba(0,87,255,0.15)' }}
          whileTap={{ scale: 0.95 }}
        >
          <Play className="w-5 h-5 ml-0.5" style={{ color: '#0057FF' }} />
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ── Scroll Cue: animated vertical line with label ────────────────────────── */
function ScrollCue({ ready }: { ready: boolean }) {
  return (
    <motion.div
      className="flex flex-col items-center gap-3"
      initial={{ opacity: 0 }}
      animate={ready ? { opacity: 1 } : {}}
      transition={{ duration: 0.6, delay: 0.85 }}
    >
      <span
        className="text-[10px] font-semibold tracking-[0.2em] uppercase"
        style={{ color: 'rgba(255,255,255,0.6)', writingMode: 'vertical-lr' }}
      >
        Scroll
      </span>
      <div className="scroll-line-anim" />
    </motion.div>
  );
}

/* ── Stat Grid: count-up with hover inversion ─────────────────────────────── */
const HERO_STATS = [
  { value: 700, suffix: 'K+', label: 'Orders / Day', blurb: 'Live production load, FY26' },
  { value: 200, suffix: 'M+', label: 'Customers FY26', blurb: 'Across 78 channels' },
  { value: 30, suffix: 'K+', label: 'Stores Served', blurb: 'Online + in-store unified' },
  { value: 78, suffix: '', label: 'Channels Live', blurb: '68 live · 5 pilot · 5 build' },
];

function StatCountUp({ target, suffix, start }: { target: number; suffix: string; start: boolean }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTs: number | null = null;
    const dur = 2200;
    const step = (ts: number) => {
      if (!startTs) startTs = ts;
      const p = Math.min((ts - startTs) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 4); // quartic ease-out
      setVal(Math.floor(eased * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, start]);
  const display = val.toLocaleString();
  return <>{display}{suffix}</>;
}

function StatGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useFMInView(ref, { once: true, amount: 0.3 });
  return (
    <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 shopify-section" style={{ background: '#F1F3FE', borderTop: '1px solid rgba(0,0,0,0.06)', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
      {HERO_STATS.map((s, i) => (
        <motion.div
          key={s.label}
          className="stat-cell-hover py-8 md:py-10 px-4 md:px-6 text-center border-r even:border-r-0 md:even:border-r md:last:border-r-0"
          style={{ borderColor: 'rgba(255,255,255,0.4)' }}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="stat-val text-4xl md:text-5xl font-extrabold mb-1 tabular-nums" style={{ color: '#0057FF' }}>
            <AnimatedCounter value={`${s.value}${s.suffix}`} duration={2200} delay={150 + i * 120} />
          </div>
          <div className="stat-lbl text-sm font-semibold mb-1" style={{ color: '#141414' }}>{s.label}</div>
          <div className="stat-blurb text-xs" style={{ color: '#6B7280' }}>{s.blurb}</div>
        </motion.div>
      ))}
    </div>
  );
}

/* ── Legacy AnimatedHeadline kept for backward compat (unused) ────────────── */
function AnimatedHeadline() {
  return <HeroLineReveal ready={true} />;
}

/* ═══════════════════════════════════════════════════════════════════════════
   COMMERCE CYCLE ANIMATED GRAPHIC  (new design — sell_fulfil_optimise)
   ═══════════════════════════════════════════════════════════════════════════ */

// The orbit dot travels the full closed loop matching the exact connector arc paths:
//   Sell edge (235,118) → arc up → Fulfil edge (345,118) → arc up → Optimise edge (545,118) → arc down → back to Sell (235,142)
// This path exactly traces the three dashed connector arcs so the dot stays on the lines.
const ORBIT_PATH = "M 235 118 Q 295 68 345 118 Q 435 118 435 118 Q 495 68 545 118 Q 340 215 135 142 Q 185 130 235 118";

const CYCLE_CSS = `
  @keyframes jcp-dashflow { to{stroke-dashoffset:-24} }
  .jcp-conn-flow { animation: jcp-dashflow 0.7s linear infinite; }
  .jcp-conn-flow-rev { animation: jcp-dashflow 1.2s linear infinite reverse; }
`;

function CommerceCycleGraphic({ activeIdx }: { activeIdx: number }) {
  const [localActive, setLocalActive] = useState(activeIdx);
  const svgRef = useRef<SVGSVGElement>(null);

  // Keep in sync with scroll-driven activeIdx but allow manual override
  useEffect(() => { setLocalActive(activeIdx); }, [activeIdx]);

  // Inject animateMotion via direct DOM manipulation — React strips SVG animation elements
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const NS = 'http://www.w3.org/2000/svg';
    const XLINK = 'http://www.w3.org/1999/xlink';
    // The path that the dot must follow — matches the connector arcs exactly
    const pathD = ORBIT_PATH;
    // Create the hidden mpath reference path in defs
    const defs = svg.querySelector('defs') as SVGDefsElement;
    let track = svg.querySelector('#jcp-orbit-track') as SVGPathElement | null;
    if (!track) {
      track = document.createElementNS(NS, 'path') as SVGPathElement;
      track.setAttribute('id', 'jcp-orbit-track');
      track.setAttribute('d', pathD);
      track.setAttribute('fill', 'none');
      defs.appendChild(track);
    }
    // Helper: create a circle with animateMotion child
    function makeOrbitCircle(r: string, fill: string, opacity: string, filter?: string) {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', r);
      c.setAttribute('fill', fill);
      c.setAttribute('opacity', opacity);
      if (filter) c.setAttribute('filter', filter);
      const am = document.createElementNS(NS, 'animateMotion');
      am.setAttribute('dur', '3.2s');
      am.setAttribute('repeatCount', 'indefinite');
      const mp = document.createElementNS(NS, 'mpath');
      mp.setAttributeNS(XLINK, 'href', '#jcp-orbit-track');
      am.appendChild(mp);
      c.appendChild(am);
      return c;
    }
    // Remove old orbit circles if any
    svg.querySelectorAll('.jcp-orbit-injected').forEach(el => el.remove());
    // Create glow halo
    const halo = makeOrbitCircle('9', '#4B45C2', '0.22', 'url(#jcp-dot-glow)');
    halo.classList.add('jcp-orbit-injected');
    // Create core dot
    const core = makeOrbitCircle('5.5', 'url(#jcp-dot-grad)', '1', 'url(#jcp-dot-glow)');
    core.classList.add('jcp-orbit-injected');
    // Create pinpoint
    const pin = makeOrbitCircle('2', '#fff', '0.95');
    pin.classList.add('jcp-orbit-injected');
    svg.appendChild(halo);
    svg.appendChild(core);
    svg.appendChild(pin);
    return () => {
      halo.remove(); core.remove(); pin.remove();
    };
  }, []);

  const isActive = (i: number) => localActive === i;

  return (
    <div className="w-full relative" style={{ maxWidth: 720, margin: "0 auto" }}>
      {/* Inject keyframe CSS once */}
      <style dangerouslySetInnerHTML={{ __html: CYCLE_CSS }} />

      <svg ref={svgRef} width="100%" viewBox="0 0 680 260" style={{ display: "block", overflow: "visible" }}>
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
            fontFamily="JioTypeW05, sans-serif" letterSpacing="2" fontWeight="500">SELL</text>
          <text fontSize="13" fill={isActive(0) ? "#fff" : "#3d3b8e"} textAnchor="middle" x="140" y="184"
            fontFamily="JioTypeW05, sans-serif" fontWeight="500">Commerce</text>
          <text fontSize="11" fill={isActive(0) ? "#c8c6f0" : "#9895cc"} textAnchor="middle" x="140" y="199"
            fontFamily="JioTypeW05, sans-serif">Conversion</text>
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
            fontFamily="JioTypeW05, sans-serif" letterSpacing="2" fontWeight="500">FULFIL</text>
          <text fontSize="13" fill="#fff" textAnchor="middle" x="340" y="184"
            fontFamily="JioTypeW05, sans-serif" fontWeight="500">Operations</text>
          <text fontSize="11" fill="#c8c6f0" textAnchor="middle" x="340" y="199"
            fontFamily="JioTypeW05, sans-serif">On-time</text>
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
            fontFamily="JioTypeW05, sans-serif" letterSpacing="2" fontWeight="500">OPTIMISE</text>
          <text fontSize="13" fill={isActive(2) ? "#fff" : "#3d3b8e"} textAnchor="middle" x="540" y="184"
            fontFamily="JioTypeW05, sans-serif" fontWeight="500">Growth</text>
          <text fontSize="11" fill={isActive(2) ? "#c8c6f0" : "#9895cc"} textAnchor="middle" x="540" y="199"
            fontFamily="JioTypeW05, sans-serif">ROAS</text>
        </g>

        {/* ── Orbit dot defs — circles injected via useEffect DOM manipulation (React strips animateMotion) ── */}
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
    <div ref={containerRef} id="scroll-story" className="relative shopify-section" style={{ background: '#F1F3FE' }}>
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
              <motion.div className="h-full rounded-full" style={{ width: progressWidth, background: "linear-gradient(90deg, #0057FF, #8B5CF6)" }} />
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
  { id: "all", label: "All Updates", color: "#0057FF" },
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
    UPDATE_CATEGORIES.find((c) => c.id === catId)?.color ?? "#0057FF";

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
    <ScrollReveal id="editions" className="py-14 md:py-20 relative overflow-hidden shopify-section" style={{ background: '#F1F3FE' }}>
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
                className="absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full glass-btn flex items-center justify-center transition-all hover:bg-[#0057FF] hover:border-[#0057FF] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Previous updates"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => goTo(clampedIndex + 1)}
                disabled={clampedIndex >= totalPages - 1}
                className="absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full glass-btn flex items-center justify-center transition-all hover:bg-[#0057FF] hover:border-[#0057FF] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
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
            >
              {isLoading
                ? Array.from({ length: CARDS_PER_PAGE }).map((_, i) => (
                    <div key={i} className="liquis-card p-6 animate-pulse">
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
                        initial={{ opacity: 0, y: 40, scale: 0.8, rotate: i % 2 === 0 ? -2 : 2 }}
                        animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                        transition={{ duration: 0.6, delay: 0.08 + i * 0.1, ease: [0.34, 1.56, 0.64, 1] }}
                        className="h-full"
                      >
                        <TiltCard intensity={4} className="h-full">
                          <div
                            className="liquis-card glass-card glass-shimmer p-6 h-full flex flex-col gap-3"
                            style={{ borderTop: `3px solid ${catColor}` }}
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
                            <p className="text-sm text-gray-600 leading-relaxed flex-1">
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
                    background: i === clampedIndex ? "#0057FF" : "#D1D5DB",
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
              style={{ borderColor: "#0057FF", color: "#0057FF" }}
              whileHover={{ background: "#0057FF", color: "#fff", scale: 1.04 }}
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
   Q2 AMJ 2026 ROADMAP — 5 themes, lightweight preview
   ═══════════════════════════════════════════════════════════════════════════ */
const ROADMAP_THEMES = [
  { icon: Zap, name: 'Money Flows', features: 34, headline: 'Payments, settlements, discount engine, wallet', color: '#F59E0B' },
  { icon: Package, name: 'Operations Spine', features: 38, headline: 'OMS v3, WMS dark-store, 10 carrier integrations', color: '#3B82F6' },
  { icon: ShoppingCart, name: 'Storefront', features: 29, headline: 'Headless PWA, composable checkout, AI search', color: '#0057FF' },
  { icon: Layers, name: 'Foundation', features: 41, headline: 'Platform infra, observability, multi-tenancy', color: '#6366F1' },
  { icon: Shield, name: 'Trust & Identity', features: 21, headline: 'Auth, fraud, compliance, seller KYC', color: '#10B981' },
];
function RoadmapSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useFMInView(ref, { once: true, amount: 0.15 });
  const total = ROADMAP_THEMES.reduce((s, t) => s + t.features, 0);
  return (
    <section
      ref={ref as React.Ref<HTMLElement>}
      className="shopify-section"
      style={{
        background: 'linear-gradient(135deg, #0a1628 0%, #0d1f35 100%)',
        padding: 'clamp(64px, 8vw, 112px) 0',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="liquis-chapter-label block mb-3" style={{ color: 'rgba(255,255,255,0.5)' }}>Q2 AMJ 2026 Roadmap</span>
          <h2 className="liquis-heading-sm mb-4" style={{ color: '#FFFFFF' }}>
            {total} features.{' '}
            <span style={{
              background: 'linear-gradient(135deg, #3B82F6 0%, #1ECAAE 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>5 themes.</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>
            What's shipping next across the JCP platform — from money flows to trust infrastructure.
          </p>
        </motion.div>
        {/* Theme cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 'clamp(12px, 2vw, 20px)' }}>
          {ROADMAP_THEMES.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: EASE }}
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 14,
                padding: 'clamp(18px, 2.5vw, 28px)',
                display: 'flex', flexDirection: 'column' as const, gap: 14,
              }}
              whileHover={{ background: 'rgba(255,255,255,0.07)', borderColor: `${t.color}44` }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: `${t.color}20`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <t.icon size={20} style={{ color: t.color }} />
                </div>
                <span style={{
                  fontSize: 24, fontWeight: 800, color: t.color, lineHeight: 1,
                  fontVariantNumeric: 'tabular-nums',
                }}>{t.features}</span>
              </div>
              <div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFFFFF', marginBottom: 6 }}>{t.name}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', lineHeight: 1.5 }}>{t.headline}</div>
              </div>
              <div style={{ height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                <motion.div
                  style={{ height: '100%', background: t.color, borderRadius: 2 }}
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${(t.features / total) * 100}%` } : {}}
                  transition={{ duration: 1, delay: 0.4 + i * 0.1, ease: 'easeOut' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8, ease: EASE }}
          style={{ textAlign: 'center' as const, marginTop: 32, fontSize: 13, color: 'rgba(255,255,255,0.35)' }}
        >
          Roadmap reflects committed Q2 AMJ 2026 scope. Features subject to prioritisation changes.
        </motion.p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PLATFORM ARCHITECTURE — 8 products, one platform
   ═══════════════════════════════════════════════════════════════════════════ */
const PLATFORM_PRODUCTS = [
  { icon: ShoppingCart, name: 'E-Commerce', desc: 'Headless storefronts, AI search, one-click checkout', color: '#0057FF' },
  { icon: Package, name: 'OMS', desc: 'Intelligent order routing, SLA engine, returns', color: '#3B82F6' },
  { icon: Warehouse, name: 'WMS', desc: 'Dark stores, fulfilment centres, real-time slotting', color: '#6366F1' },
  { icon: Truck, name: 'TMS', desc: 'Carrier integrations, last-mile, 10 carriers FY26', color: '#8B5CF6' },
  { icon: Tag, name: 'Catalog', desc: 'Web Grounding, AI enrichment, 2.6M+ SKUs', color: '#A855F7' },
  { icon: Brain, name: 'AI Layer', desc: 'Vertex Search, ZIP, JIIA, demand forecasting', color: '#EC4899' },
  { icon: BarChart3, name: 'Analytics', desc: 'Real-time dashboards, cohort analysis, ROAS', color: '#F59E0B' },
  { icon: Store, name: 'Seller Hub', desc: 'Onboarding, commissions, payouts, 12.4K sellers', color: '#10B981' },
];
function PlatformArchitectureSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useFMInView(ref, { once: true, amount: 0.15 });
  return (
    <section
      ref={ref as React.Ref<HTMLElement>}
      className="shopify-section"
      style={{
        background: '#FFFFFF',
        padding: 'clamp(64px, 8vw, 112px) 0',
        borderTop: '1px solid rgba(0,0,0,0.06)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="liquis-chapter-label block mb-3">Platform Architecture</span>
          <h2 className="liquis-heading-sm mb-4" style={{ color: '#141414' }}>
            8 products.{' '}
            <span style={{
              background: 'linear-gradient(135deg, #0057FF 0%, #3B82F6 50%, #1ECAAE 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>One platform.</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--jio-color-body)' }}>
            Every JCP product shares the same data substrate, auth layer, and AI pipeline. Build on one, get all eight.
          </p>
        </motion.div>
        {/* Product grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 'clamp(12px, 2vw, 20px)' }}>
          {PLATFORM_PRODUCTS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.07, ease: EASE }}
              style={{
                background: '#F8F9FF',
                border: '1px solid rgba(0,0,0,0.07)',
                borderRadius: 14,
                padding: 'clamp(18px, 2.5vw, 28px)',
                display: 'flex', flexDirection: 'column' as const, gap: 12,
                transition: 'box-shadow 0.2s, transform 0.2s',
              }}
              whileHover={{ y: -4, boxShadow: `0 12px 32px ${p.color}22` }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: `${p.color}14`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <p.icon size={22} style={{ color: p.color }} />
              </div>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: '#141414', marginBottom: 4 }}>{p.name}</div>
                <div style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.5 }}>{p.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
        {/* Connecting bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7, ease: EASE }}
          style={{
            marginTop: 40,
            padding: 'clamp(16px, 2vw, 24px) clamp(20px, 3vw, 40px)',
            background: 'linear-gradient(135deg, #0057FF08 0%, #1ECAAE08 100%)',
            border: '1px solid rgba(0,87,255,0.1)',
            borderRadius: 14,
            textAlign: 'center' as const,
          }}
        >
          <p style={{ fontSize: 15, color: '#374151', margin: 0 }}>
            <strong style={{ color: '#0057FF' }}>Shared substrate:</strong> one auth layer · one event bus · one AI pipeline · one release train · 78 channels
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   ONE PLATFORM, 78 BRANDS — Narrative section
   ═══════════════════════════════════════════════════════════════════════════ */
function OnePlatform78BrandsSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useFMInView(ref, { once: true, amount: 0.2 });
  const BEFORE = [
    '78 codebases to keep alive',
    '78 release trains to coordinate',
    '78 catalogs to enrich',
    'Every AI capability built 78 times',
    'Brand teams blocked on shared ops',
  ];
  const AFTER = [
    'One codebase, one release train',
    'Each capability builds once · ships everywhere',
    'Vertex Search · 5 channels · 1 cutover',
    'Web Grounding · 3 brands · 1 pipeline',
    '200M+ customers on the same substrate',
  ];
  return (
    <section
      ref={ref as React.Ref<HTMLElement>}
      className="shopify-section"
      style={{
        background: '#F8F9FF',
        padding: 'clamp(64px, 8vw, 112px) 0',
        borderTop: '1px solid rgba(0,0,0,0.06)',
        borderBottom: '1px solid rgba(0,0,0,0.06)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="liquis-chapter-label block mb-3">The Platform Bet</span>
          <h2 className="liquis-heading-sm mb-4" style={{ color: '#141414' }}>
            78 stacks. Or{' '}
            <span style={{
              background: 'linear-gradient(135deg, #0057FF 0%, #3B82F6 50%, #1ECAAE 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>one.</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--jio-color-body)' }}>
            Reliance Retail runs 78 commerce channels. Built channel-by-channel, that’s 78 codebases, 78 release trains, 78 AI roadmaps. Every breakthrough re-built 78 times.
            <strong style={{ color: '#141414' }}> JCP is the bet that one stack does it instead.</strong>
          </p>
        </motion.div>
        {/* Before / After grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 'clamp(16px, 3vw, 40px)', alignItems: 'start' }}
          className="max-md:!grid-cols-1">
          {/* BEFORE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
            style={{
              background: '#FFF5F5', border: '1px solid rgba(239,68,68,0.2)',
              borderRadius: 16, padding: 'clamp(20px, 3vw, 32px)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <span style={{
                width: 28, height: 28, borderRadius: '50%', background: 'rgba(239,68,68,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 14, color: '#EF4444', fontWeight: 700, flexShrink: 0,
              }}>78</span>
              <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' as const, color: '#EF4444' }}>Before · The Tax</span>
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#141414', marginBottom: 16 }}>78 separate stacks.</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column' as const, gap: 10 }}>
              {BEFORE.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08, ease: EASE }}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, color: '#374151', lineHeight: 1.5 }}
                >
                  <span style={{ color: '#EF4444', fontWeight: 700, flexShrink: 0, marginTop: 1 }}>×</span>
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
          {/* Arrow divider */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.4, ease: EASE }}
            className="max-md:hidden"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 80 }}
          >
            <div style={{
              width: 48, height: 48, borderRadius: '50%',
              background: 'linear-gradient(135deg, #0057FF, #3B82F6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(0,87,255,0.25)',
            }}>
              <ArrowRight size={20} color="#fff" />
            </div>
          </motion.div>
          {/* AFTER */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
            style={{
              background: '#F0FDF4', border: '1px solid rgba(16,185,129,0.2)',
              borderRadius: 16, padding: 'clamp(20px, 3vw, 32px)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <span style={{
                width: 28, height: 28, borderRadius: '50%', background: 'rgba(16,185,129,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 14, color: '#10B981', fontWeight: 700, flexShrink: 0,
              }}>1</span>
              <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' as const, color: '#10B981' }}>After · One Stack</span>
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#141414', marginBottom: 16 }}>One stack. 78 brands.</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column' as const, gap: 10 }}>
              {AFTER.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08, ease: EASE }}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, color: '#374151', lineHeight: 1.5 }}
                >
                  <CheckCircle2 size={16} style={{ color: '#10B981', flexShrink: 0, marginTop: 2 }} />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
        {/* Bottom proof bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6, ease: EASE }}
          style={{
            marginTop: 40, padding: 'clamp(16px, 2vw, 24px) clamp(20px, 3vw, 40px)',
            background: 'linear-gradient(135deg, rgba(0,87,255,0.04) 0%, rgba(30,202,174,0.04) 100%)',
            border: '1px solid rgba(0,87,255,0.12)', borderRadius: 14,
            display: 'flex', flexWrap: 'wrap' as const, gap: 'clamp(16px, 3vw, 40px)',
            alignItems: 'center', justifyContent: 'center',
          }}
        >
          {[
            { val: '350K/hr', label: 'Peak tested · headroom held' },
            { val: '5 channels', label: 'Vertex Search · 1 cutover' },
            { val: '3 brands', label: 'Web Grounding · 1 pipeline' },
            { val: '200M+', label: 'Customers on same substrate' },
          ].map((item, i) => (
            <div key={i} style={{ textAlign: 'center' as const }}>
              <div style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 800, color: '#0057FF', lineHeight: 1.1 }}>{item.val}</div>
              <div style={{ fontSize: 12, color: '#6B7280', marginTop: 4, fontWeight: 500 }}>{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   MAIN HOME COMPONENT
   ═══════════════════════════════════════════════════════════════════════════ */
export default function Home() {
  const [activeTab, setActiveTab] = useState(0);
  const [activePlatformTab, setActivePlatformTab] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [blogIndex, setBlogIndex] = useState(0);
  /* loaderDone state removed — hero animates immediately */

  /* ── Hero video — single combined looping video (Tira → Swadesh → Jio → Diesel) ── */
  const HERO_VIDEO_DESKTOP = "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/hero-combined-desktop_8d5bf41a.mp4";
  const HERO_VIDEO_MOBILE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/hero-combined-mobile_dc1d89f3.mp4";

  const { data: brands = [] } = trpc.trustedBrands.list.useQuery();
  const { data: blogData } = trpc.content.getBlogPosts.useQuery({ page: 1, limit: 9 });
  const blogPosts = blogData?.posts ?? [];

  // ── SEO: title, description, keywords ──────────────────────────────────────
  useEffect(() => {
    // Title: 52 chars — within the 30–60 char target
    document.title = "Jio Commerce: Simplify Your E-commerce Journey with Next-generation Solutions";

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
      document.title = "Jio Commerce: Simplify Your E-commerce Journey with Next-generation Solutions";
    };
  }, []);

  return (
    <SiteLayout>
      {/* Page Loader removed for faster mobile load */}

      {/* Global kinetic polish */}
      <CursorGlow />
      <ScrollProgressBar />

      {/* ══════════════════════════════════════════════════════════════════════
          HERO — Full-bleed video background (jiocommerce.io style)
         ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden min-h-screen flex flex-col justify-center" style={{ background: '#0a0f28' }}>
        {/* Background video — single combined loop (Tira → Swadesh → Jio → Diesel) — desktop */}
        <video
          className="absolute inset-0 w-full h-full object-cover hidden md:block"
          src={HERO_VIDEO_DESKTOP}
          autoPlay muted loop playsInline
          style={{ opacity: 0.85 }}
          aria-hidden="true"
        />
        {/* Background video — single combined loop — mobile */}
        <video
          className="absolute inset-0 w-full h-full object-cover md:hidden"
          src={HERO_VIDEO_MOBILE}
          autoPlay muted loop playsInline
          style={{ opacity: 0.85 }}
          aria-hidden="true"
        />
        {/* Dark gradient overlay for text readability + depth */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(10,15,40,0.82) 0%, rgba(10,15,40,0.60) 40%, rgba(0,87,255,0.08) 70%, transparent 100%)' }}
          aria-hidden="true"
        />
        {/* Ambient blue glow — adds depth behind hero text */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 20% 50%, rgba(0,87,255,0.14) 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        {/* Bottom gradient — smooth section transition to lavender-blue logo strip */}
        <div
          className="absolute bottom-0 inset-x-0 h-24"
          style={{ background: 'linear-gradient(to bottom, transparent 0%, rgba(10,15,40,0.65) 40%, #EEF0FB 100%)' }}
          aria-hidden="true"
        />
        {/* Noise grain overlay for premium film texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ opacity: 0.025, backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grain)'/%3E%3C/svg%3E\")" }}
          aria-hidden="true"
        />

        <div className="container relative z-10 pt-20 md:pt-28 pb-16 md:pb-20 flex-1 flex flex-col">
          {/* Main hero content */}
          <div className="max-w-2xl flex-1 flex flex-col justify-center">
            {/* Eyebrow badge */}
            <a href="/editions/2026">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border cursor-pointer hover:opacity-80 transition-opacity"
                style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', borderColor: 'rgba(255,255,255,0.2)', color: '#FFFFFF', boxShadow: '0 2px 12px rgba(0,0,0,0.15)' }}
              >
                <motion.div animate={{ rotate: [0, 360] }} transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}>
                  <Sparkles className="w-4 h-4" />
                </motion.div>
                <span className="text-sm font-semibold">Introducing JCP 2026 Edition</span>
              </motion.div>
            </a>

            {/* Hero headline — white text for video bg */}
            <motion.h1
              className="liquis-heading-hero mb-6"
              style={{ color: '#FFFFFF', lineHeight: 1.1, fontSize: 'clamp(2.25rem, 5vw, 3.5rem)' }}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE }}
            >
              AI-native commerce{' '}
              <span style={{ fontWeight: 300, background: 'linear-gradient(135deg, #0057FF 0%, #3B82F6 50%, #00C6FF 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                that runs end-to-end.
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              className="text-lg max-w-lg mb-10"
              style={{ color: 'rgba(255,255,255,0.8)', fontFamily: 'JioTypeW05, sans-serif', lineHeight: 1.65 }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.38, ease: EASE }}
            >
              The unified commerce platform powering India's largest retail brands — from storefront to fulfilment, catalog to AI-driven growth.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
            >
              <MagneticButton strength={0.4}>
                <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}>
                  <JioButton
                    type="primary"
                    size="large"
                    label="Request a Demo"
                    href="/contact-us"
                    variant="icon-right"
                    rightIcon={<ChevronRight className="w-4 h-4" />}
                  />
                </motion.div>
              </MagneticButton>
              <MagneticButton strength={0.3}>
                <a href="/editions/2026"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border text-sm font-semibold transition-colors hover:bg-white/10"
                  style={{ borderColor: 'rgba(255,255,255,0.4)', color: '#FFFFFF' }}
                >
                  <span className="flex items-center gap-2">
                    <Play className="w-4 h-4" />
                    Explore Editions 2026
                  </span>
                </a>
              </MagneticButton>
            </motion.div>

            {/* Trust row */}
            <motion.div
              className="flex flex-wrap items-center gap-6 mt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.75 }}
            >
              {[
                { num: '100+', text: ' enterprise brands' },
                { num: '700K+', text: ' orders/day' },
                { num: '200M+', text: ' customers' },
              ].map((t, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: '#818CF8' }} />
                  <span className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.7)' }}>
                    <AnimatedCounter value={t.num} duration={2000} delay={800 + i * 200} className="font-bold" style={{ color: '#FFFFFF' }} />{t.text}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>


        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          POWERING COMMERCE ACROSS RELIANCE RETAIL — Lottie wheel diagram (LIGHT)
         ══════════════════════════════════════════════════════════════════════ */}
      <PoweringCommerceRelianceRetail />

      {/* ══════════════════════════════════════════════════════════════════════
          SHOPIFY-STYLE DARK CARD — AI Commerce Engine (DARK)
         ══════════════════════════════════════════════════════════════════════ */}
      <AICommerceDarkCard />

      {/* ══════════════════════════════════════════════════════════════════════
          STATS — Count-up with hover inversion (LIGHT)
         ══════════════════════════════════════════════════════════════════════ */}
            <StatGrid />
      {/* ══════════════════════════════════════════════════════════════════════
          SHOPIFY-STYLE DARK WORLD MAP — Commerce Channels (DARK)
         ══════════════════════════════════════════════════════════════════════ */}
      <CommerceChannelsSection />

      {/* ══════════════════════════════════════════════════════════════════════
          VIDEO — Platform intro video (LIGHT)
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="platform-video" className="py-14 md:py-24 relative overflow-hidden shopify-section" style={{ background: "#F1F3FE" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(0,87,255,0.06) 1px, transparent 0)", backgroundSize: "40px 40px" }} />
        <div className="container relative">
          <div className="text-center mb-12">
            <span className="liquis-chapter-label block mb-3">Platform Demo</span>
            <h2 className="liquis-heading-sm mb-4" style={{ color: "#141414" }}>See JCP in action</h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--jio-color-body)" }}>
              Watch how India's leading brands use JCP to unify commerce across every channel — from storefront to fulfilment.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="relative rounded-2xl overflow-hidden"
              style={{ boxShadow: "0 32px 80px rgba(0,87,255,0.18), 0 8px 24px rgba(0,0,0,0.10)" }}
            >
              <div className="flex items-center gap-2 px-4 py-3" style={{ background: "#1A1A2E" }}>
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ background: "#FF5F57" }} />
                  <div className="w-3 h-3 rounded-full" style={{ background: "#FEBC2E" }} />
                  <div className="w-3 h-3 rounded-full" style={{ background: "#28C840" }} />
                </div>
                <div className="flex-1 mx-4">
                  <div className="rounded-md px-3 py-1 text-xs text-center" style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)", fontFamily: "monospace" }}>
                    jiocommerce.io — Platform Overview
                  </div>
                </div>
                <motion.div
                  className="flex items-center gap-1.5 text-xs font-semibold"
                  style={{ color: "#4ADE80" }}
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#4ADE80" }} />
                  LIVE
                </motion.div>
              </div>
              <AutoPlayVideo src="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jiocommerce-intro_cb4a6e1d.mp4" />
            </motion.div>
            <div className="flex flex-wrap items-center justify-center gap-8 mt-8">
              {[
                { icon: "⚡", text: "5-minute platform walkthrough" },
                { icon: "🏬", text: "Real JioMart & Tira demos" },
                { icon: "🤖", text: "AI-powered commerce in action" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2 text-sm" style={{ color: "var(--jio-color-body)" }}>
                  <span>{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          SHOPIFY-STYLE — Interactive Platform Steps (DARK)
         ══════════════════════════════════════════════════════════════════════ */}
      <ShopifyPlatformSteps />

      {/* ══════════════════════════════════════════════════════════════════════
          AGENTIC COMMERCE TEASER — AI agents that operate (DARK)
         ══════════════════════════════════════════════════════════════════════ */}
      <AgenticCommerceTeaser />

      {/* ══════════════════════════════════════════════════════════════════════
          SOLUTIONS HUB — Isometric graphic with JCP at center (LIGHT)
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="solutions" className="py-8 md:py-14 shopify-section" style={{ background: "#F1F3FE" }}>
        <div className="container">
          <div className="text-center mb-6">
            <span className="liquis-chapter-label block mb-3">Solutions</span>
            <h2 className="liquis-heading-sm" style={{ color: '#141414' }}>Commerce solutions for every business model</h2>
            <p className="text-base text-gray-600 mt-4 max-w-2xl mx-auto">
              Whether you're scaling a D2C brand or running a multi-vendor marketplace, JCP has a solution built for your needs.
            </p>
          </div>
          <SolutionsHubGraphic />
          <div className="text-center mt-6">
            <Link href="/solutions">
              <Button variant="outline" className="border-indigo-500 text-indigo-600 hover:bg-indigo-50">
                View all solutions <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          PREMIUM DARK — Platform capabilities / Why JCP (DARK)
         ══════════════════════════════════════════════════════════════════════ */}
      <EnterpriseCapabilitiesSection />

      {/* ══════════════════════════════════════════════════════════════════════
          PLATFORM OVERVIEW — Shopify-inspired channel cards grid (LIGHT)
         ══════════════════════════════════════════════════════════════════════ */}
      <PlatformOverviewChannels />

      {/* ══════════════════════════════════════════════════════════════════════
          SHOPIFY-STYLE — Enterprise Ready (dark bg, bold stats + checkout mockup) (DARK)
         ══════════════════════════════════════════════════════════════════════ */}
      <EnterpriseReadyShopify />

      {/* ══════════════════════════════════════════════════════════════════════
          EXTENSION ECOSYSTEM — Shopify-style scrolling marquee grid (DARK)
         ══════════════════════════════════════════════════════════════════════ */}
      <ExtensionEcosystem />

      {/* ══════════════════════════════════════════════════════════════════════
          CASE STUDY & CUSTOMER STORIES — Combined dark section
         ══════════════════════════════════════════════════════════════════════ */}
      <CaseStudyAndSuccessStories
        label="Customer Success"
        title="Powering India's commerce leaders"
        subtext="See how enterprise brands use JCP to scale operations, improve margins, and delight customers."
        primaryButtonLabel=""
        cards={[
          {
            label: "JioMart",
            logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jiomart-logo-white_8c1be2da.png",
            logoHeight: 30,
            quote: "JCP scaled our operations to 200+ cities with unified commerce and AI-powered demand forecasting. The results were transformational for our supply chain.",
            metrics: [
              { value: "200+", label: "Cities covered" },
              { value: "3×", label: "Order growth", type: "profit" },
              { value: "99.9%", label: "Platform uptime" },
              { value: "40%", label: "Faster fulfilment", type: "profit" },
            ],
          },
          {
            label: "Tira Beauty",
            logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/tira-logo-white_dbc01e2f.png",
            logoHeight: 40,
            quote: "Vertex Search drove a 7.4% revenue-per-search lift on Tira in 71 days of A/B testing. Zero-result queries dropped 53% and click-through rate rose 23%.",
            metrics: [
              { value: "+7.4%", label: "Revenue per search", type: "profit" },
              { value: "2.5×", label: "AOV uplift", type: "profit" },
              { value: "−53%", label: "Zero-result queries", type: "profit" },
              { value: "97.7M", label: "Searches A/B tested" },
            ],
          },
          {
            label: "Ajio",
            logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ajio-logo-white_9d577ede.png",
            logoHeight: 30,
            quote: "ZIP, the AJIO Commerce Agent, delivers conversational AI shopping with 88% positive engagement across 100% of AJIO's 2.6M+ SKU catalog.",
            metrics: [
              { value: "12.4K", label: "Active sellers" },
              { value: "88%", label: "Agent engagement", type: "profit" },
              { value: "2.6M+", label: "SKUs covered" },
              { value: "100%", label: "Catalog coverage", type: "profit" },
            ],
          },
          {
            label: "Netmeds",
            logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/netmeds-logo-white_415fa4b2.png",
            logoHeight: 36,
            quote: "Vertex Search on Netmeds drove +10.7% revenue per search in 80 days of A/B testing. Zero-result queries dropped 75% and purchase rate rose 14.5%.",
            metrics: [
              { value: "+10.7%", label: "Revenue per search", type: "profit" },
              { value: "−75%", label: "Zero-result queries", type: "profit" },
              { value: "+14.5%", label: "Purchase rate", type: "profit" },
              { value: "3.8M", label: "Searches A/B tested" },
            ],
          },
          {
            label: "Reliance Digital",
            logo: "/manus-storage/reliance-digital-logo_c6ba9f3b.png",
            logoHeight: 36,
            quote: "Web Grounding cataloging on Reliance Digital delivered 35–40% faster enrichment, 75% first-pass auto-fill, and 50–64% throughput gain on the same team size.",
            metrics: [
              { value: "35–40%", label: "Faster enrichment", type: "profit" },
              { value: "75%", label: "First-pass auto-fill", type: "profit" },
              { value: "50–64%", label: "Throughput gain", type: "profit" },
              { value: "30K+", label: "Stores served" },
            ],
          },
          {
            label: "FreshPik",
            logo: "/manus-storage/freshpik-logo_de445ed1.jpg",
            logoHeight: 36,
            quote: "FreshPik runs fresh-food commerce on JCP with real-time inventory, dark-store fulfilment, and same-day delivery — all on the same unified platform as 77 other brands.",
            metrics: [
              { value: "700K+", label: "Platform orders/day" },
              { value: "1 stack", label: "For 78 channels", type: "profit" },
              { value: "200M+", label: "Customers FY26" },
              { value: "30K+", label: "Stores on platform" },
            ],
          },
        ]}
      />


      {/* ══════════════════════════════════════════════════════════════════════
          ACCORDION — Platform FAQ
         ══════════════════════════════════════════════════════════════════════ */}
      <Accordion
        label="Frequently Asked"
        title="Common questions about JCP"
        subtext="Everything you need to know about getting started with the Jio Commerce Platform."
        showButton={true}
        buttonCta={{ label: "Contact our team", href: "/contact-us" }}
        items={[
          {
            title: "How long does it take to go live with JCP?",
            body: "Most enterprise implementations go live within 8–12 weeks, depending on the scope of integrations and customisations. Our structured onboarding programme includes dedicated project management, pre-built connectors, and a sandbox environment for testing.",
          },
          {
            title: "Can JCP integrate with our existing ERP and CRM systems?",
            body: "Yes. JCP offers pre-built connectors for SAP, Oracle, Salesforce, Microsoft Dynamics, and 300+ other enterprise systems. Our API-first architecture also supports custom integrations for proprietary systems.",
          },
          {
            title: "How does JCP handle peak traffic like sale events?",
            body: "JCP's microservices architecture auto-scales horizontally to handle any traffic surge. We have successfully managed flash sales with 10× normal traffic for brands like JioMart and Ajio with zero downtime.",
          },
          {
            title: "What support is included for enterprise accounts?",
            body: "Enterprise accounts receive a named Customer Success Manager, 24/7 priority support with a 1-hour SLA for critical issues, quarterly business reviews, and access to our early-access programme for new features.",
          },
          {
            title: "Is JCP compliant with Indian data localisation requirements?",
            body: "Yes. JCP is fully compliant with India's data localisation requirements, DPDP Act, and RBI payment regulations. All customer data is stored in India-based data centres with SOC 2 Type II and ISO 27001 certifications.",
          },
        ]}
      />


      {/* ══════════════════════════════════════════════════════════════════════
          WHAT'S NEW — Category-tabbed product update log
         ══════════════════════════════════════════════════════════════════════ */}
      <WhatsNewSection />
      {/* ══════════════════════════════════════════════════════════════════════
          BLOG — Latest articles from the JCP team
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="blog" className="py-14 md:py-24 shopify-section" style={{ background: "#F1F3FE" }}>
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
                onClick={() => setBlogIndex(Math.min(Math.max(0, blogPosts.length - 3), blogIndex + 1))}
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
                initial={{ opacity: 0, y: 60, scale: 0.85, rotate: i % 2 === 0 ? -3 : 3 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link href={post.slug ? `/blog/${post.slug}` : "/blog"}>
                  <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
                    <Card className="group liquis-card overflow-hidden cursor-pointer h-full !p-0 !gap-0 !border-0 rounded-xl" style={{ background: "#FFFFFF", boxShadow: "none", transition: "box-shadow 0.3s ease, transform 0.3s ease" }}>
                      <div className="overflow-hidden relative w-full rounded-t-xl" style={{ height: "240px" }}>
                        {post.featuredImageUrl ? (
                          <img src={post.featuredImageUrl} alt={post.title} className="w-full h-full object-cover block transition-transform duration-700 ease-out group-hover:scale-105" />
                        ) : (
                          <div className="flex flex-col items-center justify-center gap-2 h-full" style={{ background: "linear-gradient(135deg, rgba(0,87,255,0.12), rgba(139,92,246,0.08))" }}>
                            <BarChart3 className="w-10 h-10" style={{ color: "#0057FF" }} />
                            <span className="text-xs font-medium uppercase tracking-widest" style={{ color: "#0057FF" }}>{post.category}</span>
                          </div>
                        )}
                        <div className="absolute bottom-0 inset-x-0 h-1" style={{ background: "linear-gradient(to right, #0057FF, #8B5CF6, transparent)" }} />
                      </div>
                      <CardContent className="p-5">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "rgba(0,87,255,0.08)", color: "#0057FF" }}>{post.category}</span>
                          <span className="text-xs text-gray-400">{post.date}</span>
                          {post.readTime && <span className="text-xs text-gray-400">{post.readTime} min read</span>}
                        </div>
                        <h3 className="font-bold mb-2 group-hover:text-[#0057FF] transition-colors line-clamp-2" style={{ color: "#141414" }}>{post.title}</h3>
                        <p className="text-sm text-gray-500 line-clamp-2">{post.excerpt}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
          {blogPosts.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p className="text-sm">Blog posts coming soon.</p>
            </div>
          )}
          <div className="text-center mt-8">
            <Link href="/blog">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="inline-flex">
                <Button variant="outline" className="h-11 px-7 rounded-xl font-semibold border-2" style={{ borderColor: "#0057FF", color: "#0057FF" }}>
                  View All Articles <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </motion.div>
            </Link>
          </div>
        </div>
      </ScrollReveal>
      {/* ══════════════════════════════════════════════════════════════════════
          CTA BANNER — Final conversion section
         ══════════════════════════════════════════════════════════════════════ */}
      <Banner
        heading="Ready to modernise your commerce with AI?"
        body="Join 100+ enterprise brands already scaling with JCP. Get a personalised demo tailored to your business — no credit card required."
        type="dark"
        textAlign="center"
        showImage={false}
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Talk to an Expert", href: "/contact-us" }}
      />

    </SiteLayout>
  );
}
