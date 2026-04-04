import { useRef, useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import SiteLayout from "@/components/SiteLayout";
import { motion, useInView, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowRight, Brain, Zap, TrendingUp, Target, BarChart3,
  ShoppingCart, Package, Star, Users, CheckCircle2, ChevronRight,
  Cpu, Database, Activity, Layers, RefreshCw, Eye, MessageSquare,
  DollarSign, Search, Sparkles, GitBranch, Shield,
} from "lucide-react";

/* ─── animation helpers ─────────────────────────────────────────────────── */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const A = "#3635F1";   // JCP indigo
const A2 = "#6C63FF";  // softer violet

const spiral = (i: number) => ({
  hidden: { opacity: 0, scale: 0.65, rotate: (i % 2 === 0 ? -1 : 1) * (14 + i * 7), x: (i % 3 === 0 ? -70 : i % 3 === 1 ? 0 : 70), y: 50 + i * 8 },
  show: { opacity: 1, scale: 1, rotate: 0, x: 0, y: 0, transition: { duration: 0.7, delay: i * 0.1, ease: EASE as any } },
});
const cascade = (i: number) => ({
  hidden: { opacity: 0, y: -40, scale: 0.9, rotateX: 30 },
  show: { opacity: 1, y: 0, scale: 1, rotateX: 0, transition: { duration: 0.6, delay: i * 0.09, ease: EASE as any } },
});
const fadeUp = { hidden: { opacity: 0, y: 36 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE as any } } };

/* ─── count-up ──────────────────────────────────────────────────────────── */
function CountUp({ target, suffix, prefix = "", label, index }: { target: number; suffix: string; prefix?: string; label: string; index: number }) {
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
      <div className="text-5xl font-extrabold mb-2 tabular-nums" style={{ color: A }}>{prefix}{count}{suffix}</div>
      <div className="text-gray-500 text-sm font-medium">{label}</div>
    </motion.div>
  );
}

/* ─── animated SVG flow diagram ─────────────────────────────────────────── */
function AIFlowDiagram() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref as any, { once: true, amount: 0.3 });
  const [step, setStep] = useState(-1);

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const id = setInterval(() => {
      setStep(i);
      i++;
      if (i > 5) clearInterval(id);
    }, 500);
    return () => clearInterval(id);
  }, [inView]);

  // Pulse animation for data packets travelling along paths
  const [pulse, setPulse] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setPulse(p => (p + 1) % 100), 40);
    return () => clearInterval(id);
  }, []);

  // W = node box width (140px), H = node box height (60px)
  // Layout columns: C0=30, C1=220, C2=420, C3=610, C4=800
  const W = 140, H = 60;
  const nodes = [
    { id: 0, x: 30,  y: 185, label: "Data Ingestion",    sub: "Events · Catalog · Orders", icon: "📥", color: "#6366F1" },
    { id: 1, x: 220, y: 85,  label: "Feature Store",     sub: "Real-time · Batch",          icon: "🗄️", color: "#8B5CF6" },
    { id: 2, x: 220, y: 285, label: "Signal Processor",  sub: "Clicks · Dwell · Cart",      icon: "📡", color: "#7C3AED" },
    { id: 3, x: 420, y: 185, label: "Model Ensemble",    sub: "Ranking · NLP · CV",         icon: "🧠", color: A },
    { id: 4, x: 610, y: 85,  label: "Decision Engine",   sub: "Rules · Policies · A/B",     icon: "⚡", color: "#2563EB" },
    { id: 5, x: 610, y: 285, label: "Feedback Loop",     sub: "Metrics · Retraining",       icon: "🔄", color: "#0891B2" },
    { id: 6, x: 800, y: 185, label: "Commerce Output",   sub: "Recs · Prices · Search",     icon: "🛍️", color: "#059669" },
  ];

  const edges = [
    { from: 0, to: 1 }, { from: 0, to: 2 },
    { from: 1, to: 3 }, { from: 2, to: 3 },
    { from: 3, to: 4 }, { from: 3, to: 5 },
    { from: 4, to: 6 }, { from: 5, to: 6 },
    { from: 6, to: 5 }, // feedback back
  ];

  const getNode = (id: number) => nodes.find(n => n.id === id)!;

  return (
    <div className="w-full overflow-x-auto">
      <svg ref={ref} viewBox="0 0 1090 430" className="w-full" style={{ minWidth: 680, maxHeight: 380 }}>
        <defs>
          <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill={`${A}80`} />
          </marker>
          <marker id="arrowhead-green" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#05966980" />
          </marker>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={A} stopOpacity="0.3" />
            <stop offset="100%" stopColor={A2} stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {/* Edges */}
        {edges.map((e, i) => {
          const from = getNode(e.from);
          const to = getNode(e.to);
          const isBack = e.from === 6 && e.to === 5;
          return (
            <g key={i}>
              {isBack ? (
                <motion.path
                  d={`M ${from.x + W / 2} ${from.y + H} Q ${(from.x + to.x) / 2 + W / 2} ${from.y + H + 60} ${to.x + W / 2} ${to.y + H}`}
                  fill="none"
                  stroke="#05966960"
                  strokeWidth={1.5}
                  strokeDasharray="6 4"
                  markerEnd="url(#arrowhead-green)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                />
              ) : (
                <motion.line
                  x1={from.x + W} y1={from.y + H / 2}
                  x2={to.x}       y2={to.y + H / 2}
                  stroke="url(#edgeGrad)"
                  strokeWidth={2}
                  markerEnd="url(#arrowhead)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                />
              )}
              {/* Travelling data packet */}
              {!isBack && (
                <motion.circle r="4" fill={A} filter="url(#glow)"
                  animate={{
                    cx: [from.x + W, to.x],
                    cy: [from.y + H / 2, to.y + H / 2],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{ duration: 2.5, delay: 1 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map((n, i) => (
          <motion.g key={n.id}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 + i * 0.12, ease: EASE }}>
            {/* Node box */}
            <rect x={n.x} y={n.y} width={W} height={H} rx={12}
              fill={step >= i ? `${n.color}15` : "#F7F8FA"}
              stroke={step >= i ? n.color : "#E5E7EB"}
              strokeWidth={step >= i ? 2 : 1}
              style={{ filter: step >= i ? `drop-shadow(0 4px 12px ${n.color}30)` : "none", transition: "all 0.4s" }}
            />
            {/* Icon */}
            <text x={n.x + 12} y={n.y + 24} fontSize="13">{n.icon}</text>
            {/* Label */}
            <text x={n.x + 30} y={n.y + 24} fontSize="9" fontWeight="700" fill={step >= i ? n.color : "#6B7280"}>
              {n.label}
            </text>
            {/* Sub */}
            <text x={n.x + 30} y={n.y + 38} fontSize="7" fill="#9CA3AF">{n.sub}</text>
            {/* Active pulse ring */}
            {step >= i && (
              <motion.rect x={n.x - 3} y={n.y - 3} width={W + 6} height={H + 6} rx={14}
                fill="none" stroke={n.color} strokeWidth={1.5}
                animate={{ opacity: [0.6, 0, 0.6], scale: [1, 1.04, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
          </motion.g>
        ))}

        {/* Legend */}
        <g>
          <line x1={20} y1={400} x2={50} y2={400} stroke="url(#edgeGrad)" strokeWidth={2} markerEnd="url(#arrowhead)" />
          <text x={56} y={404} fontSize="8" fill="#9CA3AF">Data flow</text>
          <line x1={140} y1={400} x2={170} y2={400} stroke="#05966960" strokeWidth={1.5} strokeDasharray="6 4" markerEnd="url(#arrowhead-green)" />
          <text x={176} y={404} fontSize="8" fill="#9CA3AF">Feedback loop</text>
          <circle cx={280} cy={400} r={4} fill={A} filter="url(#glow)" />
          <text x={290} y={404} fontSize="8" fill="#9CA3AF">Live data packet</text>
        </g>
      </svg>
    </div>
  );
}

/* ─── animated inference card ───────────────────────────────────────────── */
function RecommendationStream() {
  const products = [
    { name: "Running Shoes Pro X", score: 0.97, tag: "Trending" },
    { name: "Compression Tights", score: 0.91, tag: "Frequently paired" },
    { name: "Sports Water Bottle", score: 0.88, tag: "Also viewed" },
    { name: "Wireless Earbuds", score: 0.84, tag: "Cross-sell" },
    { name: "Gym Bag Elite", score: 0.79, tag: "Trending" },
  ];
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive(a => (a + 1) % products.length), 1800);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="rounded-2xl border p-5 h-full" style={{ background: "#FAFAFA", borderColor: `${A}15` }}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${A}15` }}>
          <Brain className="w-4 h-4" style={{ color: A }} />
        </div>
        <div>
          <div className="text-xs font-bold" style={{ color: "#141414" }}>Live Recommendation Engine</div>
          <div className="text-[10px] text-gray-400">Updating every 1.8s · User #4829</div>
        </div>
        <div className="ml-auto flex items-center gap-1">
          <motion.div className="w-2 h-2 rounded-full bg-green-500"
            animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }} transition={{ duration: 1.2, repeat: Infinity }} />
          <span className="text-[10px] text-green-600 font-semibold">LIVE</span>
        </div>
      </div>
      <div className="space-y-2">
        {products.map((p, i) => (
          <motion.div key={p.name}
            className="flex items-center gap-3 p-2.5 rounded-xl border transition-all"
            style={{
              background: active === i ? `${A}08` : "#FFFFFF",
              borderColor: active === i ? A : "#E5E7EB",
            }}
            animate={{ x: active === i ? 4 : 0 }}
            transition={{ duration: 0.3 }}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: active === i ? `${A}15` : "#F3F4F6" }}>
              <ShoppingCart className="w-4 h-4" style={{ color: active === i ? A : "#9CA3AF" }} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold truncate" style={{ color: "#141414" }}>{p.name}</div>
              <div className="text-[10px]" style={{ color: A }}>{p.tag}</div>
            </div>
            <div className="flex items-center gap-1">
              <div className="h-1.5 w-14 rounded-full bg-gray-100 overflow-hidden">
                <motion.div className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${A}, ${A2})` }}
                  animate={{ width: `${p.score * 100}%` }} transition={{ duration: 0.6, delay: i * 0.05 }} />
              </div>
              <span className="text-[10px] font-bold tabular-nums" style={{ color: A }}>{(p.score * 100).toFixed(0)}%</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function DynamicPricingCard() {
  const [prices, setPrices] = useState([
    { sku: "SKU-4821", base: 2499, current: 2499, demand: 72 },
    { sku: "SKU-7203", base: 1899, current: 1899, demand: 91 },
    { sku: "SKU-3317", base: 3299, current: 3299, demand: 45 },
    { sku: "SKU-9104", base: 899,  current: 899,  demand: 88 },
  ]);
  useEffect(() => {
    const id = setInterval(() => {
      setPrices(prev => prev.map(p => {
        const delta = (Math.random() - 0.48) * 60;
        const newPrice = Math.max(p.base * 0.85, Math.min(p.base * 1.18, p.current + delta));
        const newDemand = Math.max(20, Math.min(99, p.demand + (Math.random() - 0.5) * 12));
        return { ...p, current: Math.round(newPrice), demand: Math.round(newDemand) };
      }));
    }, 1400);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="rounded-2xl border p-5 h-full" style={{ background: "#FAFAFA", borderColor: `${A}15` }}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#10B98115" }}>
          <DollarSign className="w-4 h-4 text-emerald-600" />
        </div>
        <div>
          <div className="text-xs font-bold" style={{ color: "#141414" }}>Dynamic Pricing Engine</div>
          <div className="text-[10px] text-gray-400">Demand-responsive · Real-time</div>
        </div>
        <motion.div className="ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full"
          style={{ background: "#10B98115", color: "#059669" }}
          animate={{ opacity: [1, 0.6, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
          ADJUSTING
        </motion.div>
      </div>
      <div className="space-y-2.5">
        {prices.map((p) => {
          const pct = ((p.current - p.base) / p.base) * 100;
          const up = pct >= 0;
          return (
            <div key={p.sku} className="flex items-center gap-3 p-2.5 rounded-xl border" style={{ background: "#FFFFFF", borderColor: "#E5E7EB" }}>
              <div className="text-[10px] font-mono text-gray-400 w-16">{p.sku}</div>
              <div className="flex-1">
                <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
                  <motion.div className="h-full rounded-full" style={{ background: p.demand > 75 ? "#10B981" : p.demand > 50 ? "#F59E0B" : "#EF4444" }}
                    animate={{ width: `${p.demand}%` }} transition={{ duration: 0.5 }} />
                </div>
                <div className="text-[9px] text-gray-400 mt-0.5">Demand: {p.demand}%</div>
              </div>
              <div className="text-right">
                <motion.div className="text-xs font-bold tabular-nums" style={{ color: "#141414" }}
                  key={p.current} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.3 }}>
                  ₹{p.current.toLocaleString()}
                </motion.div>
                <div className={`text-[9px] font-semibold ${up ? "text-emerald-600" : "text-red-500"}`}>
                  {up ? "▲" : "▼"} {Math.abs(pct).toFixed(1)}%
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DemandForecastCard() {
  const [bars, setBars] = useState([62, 71, 58, 84, 91, 76, 88, 95, 79, 87, 93, 100]);
  useEffect(() => {
    const id = setInterval(() => {
      setBars(prev => {
        const next = [...prev.slice(1), Math.round(60 + Math.random() * 38)];
        return next;
      });
    }, 900);
    return () => clearInterval(id);
  }, []);
  const categories = ["Fashion", "Electronics", "Beauty", "Home", "Sports", "Grocery"];
  const [catVals, setCatVals] = useState([88, 72, 91, 65, 79, 84]);
  useEffect(() => {
    const id2 = setInterval(() => {
      setCatVals(prev => prev.map(v => Math.max(30, Math.min(99, Math.round(v + (Math.random() - 0.5) * 8)))));
    }, 2200);
    return () => clearInterval(id2);
  }, []);
  return (
    <div className="rounded-2xl border p-5 h-full" style={{ background: "#FAFAFA", borderColor: `${A}15` }}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#F59E0B15" }}>
          <TrendingUp className="w-4 h-4 text-amber-500" />
        </div>
        <div>
          <div className="text-xs font-bold" style={{ color: "#141414" }}>Demand Forecast</div>
          <div className="text-[10px] text-gray-400">14-day rolling · 94.2% accuracy</div>
        </div>
      </div>
      {/* Bar chart */}
      <div className="flex items-end gap-1 h-20 mb-3">
        {bars.map((v, i) => (
          <motion.div key={i} className="flex-1 rounded-t-sm"
            style={{ background: i === bars.length - 1 ? "#F59E0B" : `${A}${Math.round(40 + i * 5).toString(16)}` }}
            animate={{ height: `${v}%` }} transition={{ duration: 0.4, ease: "easeOut" }} />
        ))}
      </div>
      <div className="text-[9px] text-gray-400 mb-3">Last 12 intervals (rolling)</div>
      {/* Category breakdown */}
      <div className="space-y-1.5">
        {categories.map((c, i) => (
          <div key={c} className="flex items-center gap-2">
            <div className="text-[10px] text-gray-500 w-20">{c}</div>
            <div className="flex-1 h-1.5 rounded-full bg-gray-100 overflow-hidden">
              <motion.div className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${A}, ${A2})` }}
                animate={{ width: `${catVals[i]}%` }}
                transition={{ duration: 0.7, ease: "easeInOut" }} />
            </div>
            <div className="text-[10px] font-bold tabular-nums w-6 text-right" style={{ color: A }}>{catVals[i]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SearchIntelCard() {
  const queries = [
    { q: "blue running shoes", intent: "Purchase", confidence: 0.96, results: 847 },
    { q: "wireless earbuds under 2000", intent: "Comparison", confidence: 0.91, results: 234 },
    { q: "gift for mom birthday", intent: "Discovery", confidence: 0.88, results: 1203 },
    { q: "office chair ergonomic", intent: "Research", confidence: 0.94, results: 512 },
  ];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx(i => (i + 1) % queries.length), 2200);
    return () => clearInterval(id);
  }, []);
  const q = queries[idx];
  return (
    <div className="rounded-2xl border p-5 h-full" style={{ background: "#FAFAFA", borderColor: `${A}15` }}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#8B5CF615" }}>
          <Search className="w-4 h-4 text-violet-600" />
        </div>
        <div>
          <div className="text-xs font-bold" style={{ color: "#141414" }}>Semantic Search Intelligence</div>
          <div className="text-[10px] text-gray-400">Intent detection · NLP ranking</div>
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={idx} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
          <div className="rounded-xl border p-3 mb-3" style={{ background: "#FFFFFF", borderColor: "#E5E7EB" }}>
            <div className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-xs font-medium" style={{ color: "#141414" }}>"{q.q}"</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 mb-3">
            <div className="p-2 rounded-lg text-center" style={{ background: `${A}08` }}>
              <div className="text-[10px] text-gray-400 mb-0.5">Intent</div>
              <div className="text-xs font-bold" style={{ color: A }}>{q.intent}</div>
            </div>
            <div className="p-2 rounded-lg text-center" style={{ background: "#10B98108" }}>
              <div className="text-[10px] text-gray-400 mb-0.5">Confidence</div>
              <div className="text-xs font-bold text-emerald-600">{(q.confidence * 100).toFixed(0)}%</div>
            </div>
            <div className="p-2 rounded-lg text-center" style={{ background: "#F59E0B08" }}>
              <div className="text-[10px] text-gray-400 mb-0.5">Results</div>
              <div className="text-xs font-bold text-amber-600">{q.results.toLocaleString()}</div>
            </div>
          </div>
          <div className="text-[10px] text-gray-400 mb-1.5">Top ranked signals</div>
          {["Semantic similarity", "Purchase history", "Trending in category", "Price affinity"].map((s, i) => (
            <div key={s} className="flex items-center gap-2 mb-1">
              <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: A }} />
              <div className="text-[10px] text-gray-600">{s}</div>
              <div className="flex-1 h-1 rounded-full bg-gray-100 overflow-hidden ml-auto" style={{ maxWidth: 60 }}>
                <motion.div className="h-full rounded-full" style={{ background: A }}
                  initial={{ width: 0 }} animate={{ width: `${85 - i * 15}%` }} transition={{ duration: 0.5, delay: i * 0.08 }} />
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ─── features data ─────────────────────────────────────────────────────── */
const FEATURES = [
  { icon: Brain, title: "Personalisation Engine", desc: "Delivers hyper-personalised product rankings, homepage layouts, and email content for every shopper using collaborative filtering, session signals, and long-term preference modelling.", color: A },
  { icon: DollarSign, title: "Dynamic Pricing", desc: "Adjusts prices in real-time based on demand elasticity, competitor signals, inventory levels, and margin targets — without manual intervention.", color: "#059669" },
  { icon: Search, title: "Semantic Search", desc: "Understands natural language, typos, synonyms, and purchase intent. Delivers ranked results that convert, not just keyword matches.", color: "#7C3AED" },
  { icon: TrendingUp, title: "Demand Forecasting", desc: "Predicts category and SKU-level demand 14 days ahead with 94%+ accuracy. Feeds directly into replenishment, pricing, and promotion planning.", color: "#D97706" },
  { icon: Target, title: "Campaign Intelligence", desc: "Optimises promotion targeting, discount depth, and audience segmentation using uplift modelling and multi-armed bandit experiments.", color: "#DC2626" },
  { icon: RefreshCw, title: "Returns Prediction", desc: "Scores every order for return probability at checkout. Enables proactive interventions — better size guidance, fit alerts, and targeted retention offers.", color: "#0891B2" },
];

const CAPABILITIES = [
  { icon: Layers, title: "Model Ensemble Architecture", desc: "Multiple specialised models (collaborative filtering, content-based, session-based) are blended at inference time for maximum accuracy across user cohorts." },
  { icon: Database, title: "Real-Time Feature Store", desc: "Sub-10ms feature retrieval for live inference. Batch and streaming pipelines keep features fresh without cold-start latency." },
  { icon: GitBranch, title: "A/B & Multi-Armed Bandit Testing", desc: "Built-in experimentation framework. Run hundreds of concurrent tests with automatic traffic allocation and statistical significance detection." },
  { icon: Shield, title: "Explainable AI", desc: "Every recommendation and price decision comes with an explanation trace. Audit why any product was ranked, priced, or promoted." },
  { icon: Activity, title: "Continuous Learning", desc: "Models retrain automatically on new signals. Concept drift detection triggers retraining before accuracy degrades." },
  { icon: Eye, title: "Bias & Fairness Monitoring", desc: "Automated fairness audits detect demographic bias in recommendations and search results. Configurable fairness constraints per market." },
];

const METRICS = [
  { value: 34, suffix: "%", prefix: "+", label: "Average conversion lift" },
  { value: 28, suffix: "%", prefix: "+", label: "Revenue per visitor increase" },
  { value: 10, suffix: "ms", prefix: "<", label: "Inference latency" },
  { value: 94, suffix: "%", prefix: "", label: "Demand forecast accuracy" },
];

const HOW_IT_WORKS = [
  { icon: Database, step: "01", title: "Ingest all commerce signals", desc: "JCP AI captures every click, scroll, add-to-cart, purchase, return, and search query in real-time. Catalog attributes, inventory levels, and pricing history are continuously synced into the feature store." },
  { icon: Brain, step: "02", title: "Train and serve model ensembles", desc: "Specialised models for ranking, pricing, demand, and search are trained on your data. At inference time, an ensemble layer blends their outputs for the highest-accuracy prediction." },
  { icon: Zap, step: "03", title: "Apply decisions at every touchpoint", desc: "AI decisions are injected into every customer touchpoint — homepage, search results, PDPs, cart, email, and push — with sub-10ms latency." },
  { icon: RefreshCw, step: "04", title: "Measure, learn, and improve", desc: "Every decision is logged with its outcome. The feedback loop continuously retrains models on fresh data, improving accuracy week over week." },
];

const TESTIMONIALS = [
  { quote: "JCP's AI engine delivered a 41% lift in recommendation CTR within 8 weeks of go-live. The dynamic pricing module alone recovered ₹3.2Cr in margin that we were leaving on the table.", name: "Priya Sharma", role: "Chief Digital Officer, Tira Beauty", stars: 5 },
  { quote: "The semantic search is genuinely impressive — it handles 'gift ideas for dad' and returns exactly the right products. Our zero-result rate dropped from 12% to under 2% in the first month.", name: "Arjun Mehta", role: "Head of Product, Ajio", stars: 5 },
];

const FAQS = [
  { q: "How long does it take for the AI to start delivering results?", a: "Most brands see measurable improvements within 2–4 weeks. The recommendation engine starts personalising from the first session; pricing and demand models typically need 4–6 weeks of data to reach full accuracy." },
  { q: "Does JCP AI work for catalogues with millions of SKUs?", a: "Yes. JCP AI is designed for large-catalogue retailers. The feature store and model serving infrastructure scales horizontally and has been tested on catalogues with 50M+ SKUs." },
  { q: "Can we bring our own models?", a: "Yes. JCP AI supports BYOM (Bring Your Own Model) via a model serving API. You can deploy custom TensorFlow, PyTorch, or scikit-learn models and have them receive the same real-time feature inputs as JCP's native models." },
  { q: "How does the AI handle new products with no purchase history?", a: "JCP uses content-based cold-start models that leverage catalog attributes, category signals, and visual embeddings to rank new products appropriately until behavioural data accumulates." },
  { q: "Is the AI explainable and auditable?", a: "Every AI decision includes a full explanation trace — which features drove the ranking, what the confidence score was, and which model produced the output. This is available via the JCP admin console and API." },
];

/* ─── main component ────────────────────────────────────────────────────── */
export default function AICommerceEngine() {
  return (
    <SiteLayout>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden pt-24 pb-20"
        style={{ background: "linear-gradient(135deg, #F5F3FF 0%, #FFFFFF 55%, #EEF2FF 100%)" }}>
        {/* Animated blobs */}
        <motion.div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, ${A}12 0%, transparent 70%)`, transform: "translate(35%, -35%)" }}
          animate={{ scale: [1, 1.12, 1], rotate: [0, 15, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, ${A2}10 0%, transparent 70%)`, transform: "translate(-35%, 35%)" }}
          animate={{ scale: [1, 1.18, 1] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 3 }} />

        {/* Neural network dots background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div key={i} className="absolute w-1.5 h-1.5 rounded-full"
              style={{ background: `${A}${i % 2 === 0 ? "30" : "18"}`, left: `${5 + i * 4.7}%`, top: `${10 + (i * 17) % 80}%` }}
              animate={{ y: [0, -20, 0], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }} />
          ))}
        </div>

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                  style={{ background: `${A}10`, color: A }}>
                  <Sparkles className="w-4 h-4" /> AI Commerce Engine
                </span>
              </motion.div>
              <motion.h1 className="font-serif text-5xl lg:text-6xl font-black leading-[1.05] mb-6" style={{ color: "#141414" }}
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: EASE }}>
                Commerce that{" "}
                <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  thinks for itself
                </span>
              </motion.h1>
              <motion.p className="text-xl text-gray-500 leading-relaxed mb-8 max-w-lg"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease: EASE }}>
                JCP's AI Engine is a purpose-built commerce intelligence layer — personalising every shopper experience, optimising every price, and forecasting every demand signal in real time.
              </motion.p>
              <motion.div className="flex flex-wrap gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3, ease: EASE }}>
                <Link href="/contact-us">
                  <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Button className="h-13 px-8 rounded-xl font-bold text-base shadow-lg" style={{ background: A, color: "#fff" }}>
                      Request a Demo <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </motion.div>
                </Link>
                <Link href="/ai-for-commerce">
                  <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Button variant="outline" className="h-13 px-8 rounded-xl font-semibold text-base border-2" style={{ borderColor: A, color: A }}>
                      See AI Features
                    </Button>
                  </motion.div>
                </Link>
              </motion.div>
              <motion.div className="flex flex-wrap gap-6 mt-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                {["+34% Conversion", "<10ms Latency", "94% Forecast Accuracy", "BYOM Support"].map((b) => (
                  <div key={b} className="flex items-center gap-2 text-sm font-medium text-gray-500">
                    <CheckCircle2 className="w-4 h-4" style={{ color: A }} /> {b}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Hero right — live inference cards stack */}
            <motion.div className="grid grid-cols-2 gap-3" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2, ease: EASE }}>
              <div className="col-span-2"><RecommendationStream /></div>
              <DynamicPricingCard />
              <DemandForecastCard />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── METRICS ── */}
      <section className="py-20" style={{ background: "#F7F8FA" }}>
        <div className="container">
          <motion.div className="text-center mb-12" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Proven Impact</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Numbers that{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>speak for themselves</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {METRICS.map((m, i) => <CountUp key={m.label} target={m.value} suffix={m.suffix} prefix={m.prefix} label={m.label} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── FLOW DIAGRAM ── */}
      <section className="py-24" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Architecture</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              How the{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>AI pipeline works</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto mt-4">
              From raw commerce events to real-time decisions — every layer of the JCP AI pipeline is purpose-built for commerce scale.
            </p>
          </motion.div>
          <div className="rounded-3xl border p-8 shadow-lg" style={{ background: "#FAFBFF", borderColor: `${A}15` }}>
            <AIFlowDiagram />
            {/* Pipeline stage labels */}
            <div className="grid grid-cols-4 gap-4 mt-8 pt-6 border-t" style={{ borderColor: `${A}10` }}>
              {[
                { label: "Ingestion Layer", desc: "All commerce events captured in real-time via SDK and webhooks", color: "#6366F1" },
                { label: "Feature & Signal Layer", desc: "Raw events transformed into ML-ready features in <50ms", color: "#8B5CF6" },
                { label: "Model & Decision Layer", desc: "Ensemble models produce ranked decisions with confidence scores", color: A },
                { label: "Output & Feedback Layer", desc: "Decisions served to all touchpoints; outcomes feed back for retraining", color: "#059669" },
              ].map((s, i) => (
                <motion.div key={s.label} initial={cascade(i).hidden} whileInView={cascade(i).show} viewport={{ once: true, amount: 0.2 }}
                  className="text-center">
                  <div className="w-3 h-3 rounded-full mx-auto mb-2" style={{ background: s.color }} />
                  <div className="text-xs font-bold mb-1" style={{ color: "#141414" }}>{s.label}</div>
                  <div className="text-[11px] text-gray-400 leading-relaxed">{s.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── LIVE INFERENCE DEMOS ── */}
      <section className="py-24" style={{ background: "#F7F8FA" }}>
        <div className="container">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Live in Action</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Watch the AI{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>decide in real time</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto mt-4">
              These are live simulations of JCP AI making decisions — the same logic runs on your storefront.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div initial={spiral(0).hidden} whileInView={spiral(0).show} viewport={{ once: true, amount: 0.2 }}>
              <RecommendationStream />
            </motion.div>
            <motion.div initial={spiral(1).hidden} whileInView={spiral(1).show} viewport={{ once: true, amount: 0.2 }}>
              <DynamicPricingCard />
            </motion.div>
            <motion.div initial={spiral(2).hidden} whileInView={spiral(2).show} viewport={{ once: true, amount: 0.2 }}>
              <DemandForecastCard />
            </motion.div>
            <motion.div initial={spiral(3).hidden} whileInView={spiral(3).show} viewport={{ once: true, amount: 0.2 }}>
              <SearchIntelCard />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-24" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">AI Capabilities</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Six AI modules,{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>one platform</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <motion.div key={feat.title} initial={spiral(i).hidden} whileInView={spiral(i).show} viewport={{ once: true, amount: 0.2 }}
                  className="p-7 rounded-2xl border group"
                  style={{ background: "#FAFAFA", borderColor: `${feat.color}15` }}
                  whileHover={{ y: -10, scale: 1.02, boxShadow: `0 24px 60px ${feat.color}18`, borderColor: feat.color }}>
                  <motion.div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: `${feat.color}12` }}
                    whileHover={{ scale: 1.2, rotate: 12, background: `${feat.color}22` }}>
                    <Icon className="w-6 h-6" style={{ color: feat.color }} />
                  </motion.div>
                  <h3 className="font-bold text-base mb-2" style={{ color: "#141414" }}>{feat.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{feat.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24" style={{ background: "#F7F8FA" }}>
        <div className="container">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">How It Works</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              From signal to{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>decision in milliseconds</span>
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
                  {/* Connector line */}
                  {i < HOW_IT_WORKS.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5" style={{ background: `${A}30` }} />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── TECHNICAL CAPABILITIES ── */}
      <section className="py-24" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Under the Hood</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Enterprise-grade{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>AI infrastructure</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <motion.div key={cap.title} initial={cascade(i).hidden} whileInView={cascade(i).show} viewport={{ once: true, amount: 0.2 }}
                  className="flex gap-4 p-6 rounded-2xl border"
                  style={{ background: "#FAFAFA", borderColor: `${A}10` }}
                  whileHover={{ borderColor: A, background: `${A}04`, x: 4 }}>
                  <motion.div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${A}10` }}
                    whileHover={{ scale: 1.2, rotate: 8 }}>
                    <Icon className="w-5 h-5" style={{ color: A }} />
                  </motion.div>
                  <div>
                    <h3 className="font-bold text-sm mb-1.5" style={{ color: "#141414" }}>{cap.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{cap.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24" style={{ background: "#F7F8FA" }}>
        <div className="container">
          <motion.div className="text-center mb-12" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Customer Stories</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>Results from the field</h2>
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
      </section>

      {/* ── FAQ ── */}
      <section className="py-24" style={{ background: "#FFFFFF" }}>
        <div className="container max-w-3xl">
          <motion.div className="text-center mb-12" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">FAQ</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>Common questions about JCP AI</h2>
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
      </section>

      {/* ── CTA ── */}
      <section className="py-24 relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 50%, #1D4ED8 100%)` }}>
        <motion.div className="absolute inset-0 pointer-events-none"
          animate={{ background: [`linear-gradient(135deg, ${A} 0%, ${A2} 50%, #1D4ED8 100%)`, `linear-gradient(225deg, #1D4ED8 0%, ${A} 50%, ${A2} 100%)`, `linear-gradient(135deg, ${A} 0%, ${A2} 50%, #1D4ED8 100%)`] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
        {/* Floating neural dots */}
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div key={i} className="absolute w-1.5 h-1.5 rounded-full bg-white/20 pointer-events-none"
            style={{ left: `${8 + i * 7.5}%`, top: `${15 + (i * 23) % 70}%` }}
            animate={{ y: [0, -18, 0], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 3 + (i % 3), repeat: Infinity, delay: i * 0.4 }} />
        ))}
        <div className="container relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 text-white/80 border border-white/20">
              <Brain className="w-4 h-4" /> Ready to deploy AI?
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              Your AI-powered storefront<br />starts here
            </h2>
            <p className="text-white/70 text-xl max-w-xl mx-auto mb-10">
              Join India's leading brands using JCP AI to personalise, optimise, and grow — without a data science team.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact-us">
                <motion.div whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scale: 0.96 }}>
                  <Button className="bg-white font-bold px-10 h-14 rounded-xl shadow-xl text-base" style={{ color: A }}>
                    Request a Demo <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
              </Link>
              <Link href="/ai-for-commerce">
                <motion.div whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scale: 0.96 }}>
                  <Button variant="outline" className="border-white/40 text-white hover:bg-white/10 font-semibold px-10 h-14 rounded-xl text-base">
                    Explore AI Features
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
