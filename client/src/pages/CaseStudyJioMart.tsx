import CaseStudyDetailPage, { type CaseStudyData } from "@/components/CaseStudyDetailPage";
import { useRef, useState, useEffect, useMemo } from "react";
import { useSEO } from "@/hooks/useSEO";
import { motion, AnimatePresence } from "framer-motion";
import { ScanLine, FloatingParticles, GlowHalo } from "@/components/AnimatedOverlay";
import { ShoppingCart, MapPin, Globe, Activity } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function JioMartDashboard() {
  const [orderCount, setOrderCount] = useState(1_580_000);
  const [cityCount, setCityCount] = useState(987);
  const orders = useMemo(() => [
    { id: "#JM-8821", item: "Amul Butter 500g", city: "Mumbai", status: "Delivered", time: "8 min" },
    { id: "#JM-8822", item: "Tata Salt 1kg", city: "Delhi", status: "Out for Delivery", time: "12 min" },
    { id: "#JM-8823", item: "Aashirvaad Atta 5kg", city: "Bengaluru", status: "Packed", time: "18 min" },
    { id: "#JM-8824", item: "Surf Excel 2kg", city: "Hyderabad", status: "Picked", time: "22 min" },
    { id: "#JM-8825", item: "Maggi Noodles 12pk", city: "Chennai", status: "Delivered", time: "6 min" },
  ], []);
  const [visibleOrders, setVisibleOrders] = useState(orders.slice(0, 3));

  useEffect(() => {
    const t1 = setInterval(() => {
      setOrderCount(c => c + Math.floor(Math.random() * 18 + 8));
      setCityCount(c => c + (Math.random() > 0.85 ? 1 : 0));
    }, 1800);
    const t2 = setInterval(() => {
      setVisibleOrders(prev => {
        const lastIdx = orders.indexOf(prev[prev.length - 1]);
        return [...prev.slice(1), orders[(lastIdx + 1) % orders.length]];
      });
    }, 2500);
    return () => { clearInterval(t1); clearInterval(t2); };
  }, [orders]);

  const bars = [62, 74, 58, 81, 69, 88, 76, 95, 83, 100, 91, 98];

  return (
    <div className="relative w-full rounded-2xl overflow-hidden" style={{ background: "#0A0F1E", minHeight: 340 }}>
      <ScanLine color="#E8001D" opacity={0.08} speed={5} />
      <FloatingParticles color="#E8001D" count={8} />
      <GlowHalo color="#E8001D" opacity={0.06} x="80%" y="20%" />
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
          <span className="text-white/70 text-xs font-mono">jiomart.com / live-ops</span>
        </div>
        <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(232,0,29,0.2)", color: "#FF4D6D" }}>LIVE</span>
      </div>
      <div className="p-4 space-y-3">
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
        <div className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.04)" }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/60 text-[10px] font-medium">Monthly GMV Growth</span>
            <span className="text-[10px] font-bold" style={{ color: "#E8001D" }}>+360% YoY</span>
          </div>
          <div className="flex items-end gap-1 h-14">
            {bars.map((h, i) => (
              <motion.div key={i} className="flex-1 rounded-sm"
                style={{ background: i === bars.length - 1 ? "#E8001D" : "rgba(232,0,29,0.4)" }}
                initial={{ height: 0 }} animate={{ height: `${h}%` }}
                transition={{ duration: 0.8, delay: i * 0.05, ease: EASE }} />
            ))}
          </div>
        </div>
        <div className="rounded-xl overflow-hidden" style={{ background: "rgba(255,255,255,0.04)" }}>
          <div className="px-3 py-2 border-b border-white/10 flex items-center gap-2">
            <Activity className="w-3 h-3" style={{ color: "#E8001D" }} />
            <span className="text-white/60 text-[10px] font-medium">Live Order Feed</span>
          </div>
          <AnimatePresence mode="popLayout">
            {visibleOrders.map((o) => (
              <motion.div key={o.id}
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.35 }}
                className="flex items-center justify-between px-3 py-1.5 border-b border-white/5">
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

const data: CaseStudyData = {
  id: "jiomart",
  brand: "JioMart",
  logo: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jiomart-logo_2c175930.webp",
  logoWhite: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jiomart-white_5aa07fd2.webp",
  logoHeight: 32,
  industry: "Grocery & Quick Commerce",
  accent: { primary: "#E8001D", secondary: "#FF4D6D", bg: "rgba(232,0,29,0.05)", border: "rgba(232,0,29,0.18)" },
  tagline: "From zero to 1.6 million daily orders — India's fastest grocery scale-up",
  summary: "JioMart launched in 2020 with an audacious goal: become India's largest grocery commerce platform by unifying online ordering, kirana partnerships, and Reliance Retail's physical store network. Within four years, powered by JCP's unified commerce OS, it reached 1.6 million daily orders across 1,000+ cities — a 360% year-on-year growth rate that no incumbent could match.",
  tags: ["Quick Commerce", "O2O", "Demand Forecasting", "Scale"],
  challenges: [
    {
      title: "Fragmented O2O infrastructure",
      description: "JioMart's model required simultaneous orchestration of dark stores, kirana partner stores, and Reliance Retail's 18,000+ physical outlets — each running on different inventory and POS systems with no shared data layer.",
    },
    {
      title: "Competing with entrenched quick-commerce players",
      description: "Blinkit, Zepto, and Swiggy Instamart had multi-year head starts with established dark-store networks and consumer habits. JioMart needed to match sub-30-minute delivery SLAs from day one at national scale.",
    },
    {
      title: "Demand forecasting at kirana scale",
      description: "Predicting demand across 5,000+ pincodes with highly variable consumption patterns — from metro apartments to tier-3 towns — was impossible with traditional rule-based forecasting tools.",
    },
    {
      title: "Seller and partner onboarding velocity",
      description: "Scaling the kirana partner network from hundreds to thousands of stores required automated onboarding, real-time stock visibility, and settlement workflows that could handle millions of micro-transactions daily.",
    },
  ],
  solutions: [
    {
      title: "Unified O2O commerce layer",
      description: "JCP's single commerce OS connected JioMart's dark stores, kirana partners, and Reliance Retail outlets into one inventory mesh — giving every order-routing decision access to real-time stock across all fulfilment nodes.",
    },
    {
      title: "Intelligent order routing engine",
      description: "JCP's OMS evaluated distance, stock availability, delivery SLA, and partner capacity in real time to route each order to the optimal fulfilment node — consistently achieving sub-30-minute delivery in metro zones.",
    },
    {
      title: "AI demand forecasting",
      description: "Machine learning models trained on hyperlocal consumption signals, weather data, and festival calendars generated SKU-level demand forecasts for each pincode — reducing wastage by 18% and stockout rates by 34%.",
    },
    {
      title: "Automated partner onboarding & settlement",
      description: "JCP's marketplace OS automated kirana partner KYC, catalogue sync, and daily settlement — enabling JioMart to onboard 3,000+ partner stores in a single financial year with a lean operations team.",
    },
  ],
  metrics: [
    { label: "Daily Orders", value: "1.6M", source: "Economic Times, Dec 2025" },
    { label: "YoY Order Growth", value: "360%", source: "Economic Times, Dec 2025" },
    { label: "Cities Covered", value: "1,000+", source: "Inc42, 2025" },
    { label: "Pincodes Served", value: "5,000+", source: "Reliance Retail, 2025" },
    { label: "Partner Stores", value: "3,000+", source: "Reliance Retail, 2025" },
    { label: "Platform Uptime", value: "99.9%", source: "Internal SLA reports" },
  ],
  timeline: [
    { date: "May 2020", title: "JioMart Soft Launch", description: "WhatsApp-first grocery ordering pilot launched across 200 cities, processing orders through Reliance Smart stores. Initial daily order volume: ~5,000.", highlight: false },
    { date: "Q3 2021", title: "Dark Store Network Activated", description: "First wave of JioMart dark stores went live in Mumbai, Delhi, and Bengaluru, enabling 2-hour delivery windows. JCP's OMS connected dark stores and kirana partners on a single routing layer.", highlight: false },
    { date: "Q1 2022", title: "Kirana Partner Programme Scaled", description: "Automated partner onboarding via JCP's marketplace OS brought 1,000+ kirana stores onto the platform. Real-time inventory sync enabled same-day fulfilment from neighbourhood stores.", highlight: true },
    { date: "Q3 2022", title: "AI Demand Forecasting Deployed", description: "JCP's ML forecasting engine went live across 2,000+ pincodes, generating SKU-level demand signals 72 hours ahead. Wastage dropped 18% in the first quarter.", highlight: false },
    { date: "Q2 2023", title: "Quick Commerce Tier Launched", description: "JioMart Express — sub-30-minute delivery from dark stores — launched in 50 cities. JCP's routing engine achieved 94% on-time delivery in the first month.", highlight: true },
    { date: "Q4 2024", title: "1 Million Daily Orders Milestone", description: "JioMart crossed 1 million daily orders, making it India's second-largest quick-commerce platform by volume. Platform uptime held at 99.9% through peak Diwali traffic.", highlight: true },
    { date: "Dec 2025", title: "1.6M Daily Orders, 360% YoY Growth", description: "JioMart reached 1.6 million daily orders across 1,000+ cities and 5,000+ pincodes — a 360% year-on-year jump, cementing its position as a top-tier national quick-commerce player.", highlight: true },
  ],
  deepDiveNarrative: [
    "When JioMart launched in May 2020, the Indian grocery e-commerce market was already crowded. BigBasket had a decade of operational experience, and Blinkit (then Grofers) was racing to build a dark-store network. JioMart's advantage was Reliance Retail's physical footprint — 18,000+ stores across India — but turning that asset into a digital commerce engine required infrastructure that simply did not exist off the shelf.",
    "The core problem was orchestration. A customer in Pune placing a ₹800 grocery order needed the platform to decide, in milliseconds, whether to fulfil from a nearby dark store, a kirana partner three streets away, or a Reliance Smart store two kilometres out. Each node had different stock, different delivery capacity, and different SLA commitments. Without a unified inventory mesh, every routing decision was a guess.",
    "JCP's unified commerce OS solved this by treating all fulfilment nodes — dark stores, kirana partners, and Reliance Retail outlets — as a single logical inventory pool. The OMS evaluated real-time stock, delivery distance, partner capacity, and SLA commitments simultaneously, routing each order to the optimal node. The result was a consistent sub-30-minute delivery window in metro zones from the first day of the Express tier launch.",
    "Demand forecasting was the second major unlock. Traditional rule-based systems could not account for the hyperlocal consumption patterns that define Indian grocery — a neighbourhood in Jaipur might spike on ghee before Diwali while a locality in Bengaluru surges on filter coffee on Monday mornings. JCP's ML forecasting engine ingested hyperlocal sales history, weather signals, and festival calendars to generate SKU-level demand forecasts 72 hours ahead for each of JioMart's 5,000+ pincodes. In the first quarter after deployment, wastage dropped 18% and stockout rates fell 34%.",
    "Scaling the kirana partner network required a different kind of automation. Onboarding a small grocery store onto a national commerce platform involves KYC verification, catalogue mapping, stock sync, and daily settlement — processes that would take weeks manually. JCP's marketplace OS automated every step, enabling JioMart to onboard 3,000+ partner stores in a single financial year with a lean operations team. Each partner store gained real-time visibility into order queues, stock levels, and settlement status through a lightweight mobile app.",
    "By December 2025, JioMart was processing 1.6 million daily orders — a 360% year-on-year increase — across 1,000+ cities and 5,000+ pincodes. The platform maintained 99.9% uptime through peak Diwali traffic, handling order spikes that would have overwhelmed a less modular architecture. JioMart's journey from WhatsApp-first pilot to India's second-largest quick-commerce platform in five years stands as one of the most rapid commerce scale-ups in the country's retail history.",
  ],
  Dashboard: JioMartDashboard,
};

export default function CaseStudyJioMart() {
  useSEO({
    title: "JioMart Case Study — 1.6M Daily Orders with JCP",
    description: "How JioMart scaled from zero to 1.6 million daily orders across 1,000+ cities using JCP's unified commerce OS, AI demand forecasting, and intelligent order routing.",
    keywords: "JioMart case study, quick commerce India, grocery ecommerce scale, O2O commerce, demand forecasting AI, kirana partner network, JCP commerce platform",
  });
  return <CaseStudyDetailPage data={data} />;
}
