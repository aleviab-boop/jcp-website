import CaseStudyDetailPage, { type CaseStudyData } from "@/components/CaseStudyDetailPage";
import { useState, useEffect, useMemo } from "react";
import { useSEO } from "@/hooks/useSEO";
import { motion, AnimatePresence } from "framer-motion";
import { RippleCircle, ScanLine, GlowHalo } from "@/components/AnimatedOverlay";
import { Activity } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
      return [...prev.slice(1), prescriptions[(lastIdx + 1) % prescriptions.length]];
    });
  }, [orderTick, prescriptions]);

  const fulfillmentCenters = [
    { city: "Mumbai", load: 87 }, { city: "Delhi", load: 92 }, { city: "Bengaluru", load: 78 },
    { city: "Hyderabad", load: 83 }, { city: "Chennai", load: 71 },
  ];

  return (
    <div className="relative w-full rounded-2xl overflow-hidden" style={{ background: "#051A08", minHeight: 340 }}>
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
        <div className="rounded-xl overflow-hidden" style={{ background: "rgba(255,255,255,0.04)" }}>
          <div className="px-3 py-2 border-b border-white/10 flex items-center gap-2">
            <Activity className="w-3 h-3" style={{ color: "#43A047" }} />
            <span className="text-white/60 text-[10px] font-medium">Live Prescription Orders</span>
          </div>
          <AnimatePresence mode="popLayout">
            {visibleOrders.map((o) => (
              <motion.div key={o.id}
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.35 }}
                className="flex items-center justify-between px-3 py-1.5 border-b border-white/5">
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

const data: CaseStudyData = {
  id: "netmeds",
  brand: "Netmeds",
  logo: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/netmeds-logo_d2c2eb34.webp",
  logoWhite: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/netmeds-white_fa4bed58.webp",
  logoHeight: 36,
  industry: "Online Pharmacy & Healthcare",
  accent: { primary: "#2E7D32", secondary: "#43A047", bg: "rgba(46,125,50,0.05)", border: "rgba(46,125,50,0.18)" },
  tagline: "Building India's most trusted online pharmacy — 24M users, 95% fill rate, 30-minute delivery",
  summary: "Netmeds was acquired by Reliance Retail in 2020 and tasked with becoming the definitive online pharmacy for India — a country where 70% of the population still relies on neighbourhood chemists and prescription compliance is a persistent public health challenge. By deploying JCP's hyperlocal commerce engine across 26 fulfilment centres and 1,000+ partner pharmacies, Netmeds reached 24 million registered users across 850+ cities while maintaining a 95% prescription fill rate.",
  tags: ["Hyperlocal", "Healthcare", "Inventory Sync", "Quick Delivery"],
  challenges: [
    {
      title: "Prescription compliance at scale",
      description: "Online pharmacy in India requires prescription verification for Schedule H and H1 drugs — a regulatory requirement that, if handled manually, creates friction that drives customers back to offline chemists. Automating verification without compromising compliance was a non-negotiable requirement.",
    },
    {
      title: "Real-time inventory across 1,000+ partner pharmacies",
      description: "Unlike fashion or grocery, pharmacy inventory is life-critical. A stockout on a chronic medication — metformin, amlodipine, atorvastatin — is not an inconvenience; it is a health risk. Maintaining real-time stock visibility across 1,000+ partner stores and 26 fulfilment centres required a level of inventory mesh reliability that most commerce platforms cannot provide.",
    },
    {
      title: "30-minute delivery in hyperlocal zones",
      description: "Competing with neighbourhood chemists on convenience required sub-30-minute delivery in metro zones — a promise that could only be kept if the nearest partner pharmacy with the required stock could be identified and dispatched within seconds of order placement.",
    },
    {
      title: "Cold chain and temperature-sensitive logistics",
      description: "A significant portion of Netmeds' catalogue — insulin, certain vaccines, biologics — requires cold-chain storage and delivery. Integrating temperature-sensitive logistics into the same routing and fulfilment layer as ambient products required careful operational design.",
    },
  ],
  solutions: [
    {
      title: "Automated prescription verification",
      description: "JCP's document AI automatically verified uploaded prescriptions against drug schedules, flagging Schedule H/H1 items for pharmacist review while allowing OTC items to proceed immediately — reducing prescription processing time from 4 hours to under 8 minutes.",
    },
    {
      title: "Real-time inventory mesh",
      description: "JCP's inventory layer connected all 26 Netmeds fulfilment centres and 1,000+ partner pharmacies into a live stock pool, updating availability in real time as orders were placed and stock was received. Critical medication stockout rates dropped to under 2%.",
    },
    {
      title: "Hyperlocal order routing engine",
      description: "JCP's OMS evaluated proximity, stock availability, delivery capacity, and cold-chain capability for each order, routing to the nearest compliant fulfilment node within seconds. Sub-30-minute delivery was achieved in 12 metro cities within the first year.",
    },
    {
      title: "Cold-chain logistics integration",
      description: "JCP's fulfilment layer was extended with temperature-zone tagging for SKUs and fulfilment nodes, ensuring cold-chain products were automatically routed to cold-capable partners and flagged for specialist handling throughout the delivery journey.",
    },
  ],
  metrics: [
    { label: "Registered Users", value: "24M+", source: "Tracxn / Growjo, 2023" },
    { label: "Cities Served", value: "850+", source: "Netmeds.com, 2023" },
    { label: "Prescription Fill Rate", value: "95%", source: "Internal" },
    { label: "Partner Stores", value: "1,000+", source: "Reliance Retail" },
    { label: "Fulfillment Centres", value: "26", source: "Express Computer, 2022" },
    { label: "Est. Annual Revenue", value: "$345M", source: "Growjo, 2023" },
  ],
  timeline: [
    { date: "Aug 2020", title: "Reliance Retail Acquires Netmeds", description: "Reliance Retail acquired Netmeds for ₹620 crore, bringing it into the JioMart ecosystem. JCP's infrastructure was immediately deployed to replace Netmeds' legacy order management system.", highlight: false },
    { date: "Q1 2021", title: "Partner Pharmacy Network Activated", description: "JCP's inventory mesh connected the first 200 partner pharmacies across Mumbai, Delhi, and Bengaluru. Real-time stock visibility enabled same-day fulfilment from neighbourhood stores for the first time.", highlight: false },
    { date: "Q3 2021", title: "Automated Prescription Verification Live", description: "JCP's document AI went live for prescription verification, reducing processing time from 4 hours to under 8 minutes. Prescription order conversion rates improved 28% in the first quarter.", highlight: true },
    { date: "Q2 2022", title: "30-Minute Delivery Launched in 5 Cities", description: "Netmeds Express — sub-30-minute delivery from partner pharmacies — launched in Mumbai, Delhi, Bengaluru, Hyderabad, and Chennai. JCP's hyperlocal routing engine achieved 91% on-time delivery in the first month.", highlight: true },
    { date: "Q4 2022", title: "Cold Chain Integration Completed", description: "JCP's fulfilment layer was extended with temperature-zone tagging, enabling cold-chain products (insulin, biologics) to be routed to cold-capable partners automatically. Cold-chain order error rate dropped to under 0.3%.", highlight: false },
    { date: "2023", title: "24M Users, 850+ Cities", description: "Netmeds reached 24 million registered users across 850+ cities, with 1,000+ partner pharmacies connected on the live inventory mesh. Prescription fill rate held at 95%.", highlight: true },
    { date: "2025", title: "$345M Estimated Annual Revenue", description: "Netmeds' estimated annual revenue reached $345M, driven by chronic medication subscriptions, OTC growth, and the expansion of the Express delivery tier to 30+ cities.", highlight: false },
  ],
  deepDiveNarrative: [
    "When Reliance Retail acquired Netmeds in August 2020, the Indian online pharmacy market was at an inflection point. The COVID-19 pandemic had accelerated digital health adoption, but most online pharmacies were still struggling with the same fundamental problem: prescription compliance friction. Customers who needed Schedule H medications — the majority of chronic disease patients — faced multi-hour verification delays that made offline chemists a more convenient option despite the higher prices.",
    "JCP's document AI addressed this directly. The system automatically parsed uploaded prescription images, identified drug names and dosages, cross-referenced them against drug schedules, and flagged only Schedule H1 items for pharmacist review — allowing OTC and Schedule H items to proceed immediately. Prescription processing time dropped from an average of 4 hours to under 8 minutes. The impact on conversion was immediate: prescription order conversion rates improved 28% in the first quarter after deployment.",
    "The inventory challenge was more complex. Unlike grocery or fashion, pharmacy inventory is life-critical — a stockout on a chronic medication is not an inconvenience but a health risk. JCP's inventory mesh connected all 26 Netmeds fulfilment centres and 1,000+ partner pharmacies into a live stock pool, updating availability in real time as orders were placed and stock was received. The system also maintained a predictive reorder layer, using prescription refill patterns to forecast demand for chronic medications 14 days ahead and trigger automatic replenishment orders to partner pharmacies before stockouts occurred. Critical medication stockout rates dropped to under 2%.",
    "The hyperlocal routing engine was the operational centrepiece of Netmeds Express. When a customer in South Mumbai placed an order for metformin at 11:47 PM, the OMS evaluated every partner pharmacy within a 3-kilometre radius in real time — checking stock availability, delivery capacity, and cold-chain capability if relevant — and dispatched the order to the optimal node within seconds. The result was sub-30-minute delivery across 12 metro cities, achieved within the first year of the Express tier launch.",
    "Cold-chain logistics required a separate layer of operational design. Insulin, certain vaccines, and biologics must be maintained at 2–8°C throughout storage and delivery — a requirement that most hyperlocal delivery networks cannot meet. JCP's fulfilment layer was extended with temperature-zone tagging for both SKUs and fulfilment nodes, ensuring cold-chain products were automatically routed to cold-capable partners and flagged for specialist handling. Cold-chain order error rates dropped to under 0.3%, a figure that compares favourably with hospital pharmacy standards.",
    "By 2023, Netmeds had reached 24 million registered users across 850+ cities — making it one of India's largest online pharmacy platforms by registered user count. The 95% prescription fill rate, maintained across a catalogue of hundreds of thousands of SKUs and 1,000+ partner pharmacies, is a testament to the reliability of the inventory mesh and the predictive reorder system. In a category where trust is the primary purchase driver, Netmeds' operational consistency has become its most durable competitive advantage.",
  ],
  Dashboard: NetmedsDashboard,
};

export default function CaseStudyNetmeds() {
  useSEO({
    title: "Netmeds Case Study — 24M Users, 95% Fill Rate with JCP",
    description: "How Netmeds enabled hyperlocal pharmacy delivery across 850+ cities with real-time inventory sync across 1,000+ partner stores, achieving 95% prescription fill rate.",
    keywords: "Netmeds case study, online pharmacy India, hyperlocal medicine delivery, prescription fulfilment, pharmacy inventory sync, JCP commerce platform, Reliance Netmeds",
  });
  return <CaseStudyDetailPage data={data} />;
}
