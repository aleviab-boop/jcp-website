import CaseStudyDetailPage, { type CaseStudyData } from "@/components/CaseStudyDetailPage";
import { useState, useEffect, useMemo } from "react";
import { useSEO } from "@/hooks/useSEO";
import { motion, AnimatePresence } from "framer-motion";
import { DataStream, GlowHalo, CornerBrackets } from "@/components/AnimatedOverlay";
import { Package } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
    <div className="relative w-full rounded-2xl overflow-hidden" style={{ background: "#060D1A", minHeight: 340 }}>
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
        <div className="rounded-xl overflow-hidden" style={{ background: "rgba(255,255,255,0.04)" }}>
          <div className="px-3 py-2 border-b border-white/10 flex items-center gap-2">
            <Package className="w-3 h-3" style={{ color: "#4A6FA5" }} />
            <span className="text-white/60 text-[10px] font-medium">Live Catalog Updates</span>
          </div>
          {catalogItems.map((item, idx) => (
            <motion.div key={item.sku}
              initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center justify-between px-3 py-1.5 border-b border-white/5">
              <div>
                <div className="text-white text-[10px] font-medium">{item.name}</div>
                <div className="text-white/40 text-[9px]">{item.brand} · {item.sku}</div>
              </div>
              <div className="flex items-center gap-1.5">
                {item.ai && <span className="text-[8px] px-1 py-0.5 rounded" style={{ background: "rgba(74,111,165,0.3)", color: "#A8C4E0" }}>AI</span>}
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

const data: CaseStudyData = {
  id: "ajio",
  brand: "Ajio",
  logo: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ajio-logo_b4465741.webp",
  logoWhite: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ajio-white_c02f1ed6.png",
  logoHeight: 28,
  industry: "Fashion E-Commerce Marketplace",
  accent: { primary: "#1B2A4A", secondary: "#4A6FA5", bg: "rgba(27,42,74,0.05)", border: "rgba(27,42,74,0.18)" },
  tagline: "$3.3B GMV marketplace — how Ajio captured 9% of India's digital fashion market",
  summary: "Ajio began as a curated fashion destination within the Reliance ecosystem and evolved into India's third-largest fashion marketplace with $3.3B in annual GMV and a 9% market share. The transformation from curated retailer to open marketplace required a complete re-architecture of its seller management, catalog operations, and order fulfilment systems — all delivered through JCP's marketplace OS.",
  tags: ["Marketplace", "Fashion", "Catalog AI", "Seller Management"],
  challenges: [
    {
      title: "Scaling from curated retail to open marketplace",
      description: "Ajio's original model relied on a small team of buyers selecting and managing inventory. Opening the platform to thousands of third-party sellers required automated onboarding, catalogue quality control, and seller performance management at a scale the existing team could not handle manually.",
    },
    {
      title: "Catalog quality at marketplace scale",
      description: "Fashion catalog quality is notoriously difficult to maintain at scale — inconsistent product titles, missing size guides, poor photography, and incorrect category tagging all damage conversion rates. With thousands of sellers uploading products independently, maintaining quality required AI-powered enrichment rather than manual review.",
    },
    {
      title: "Seller SLA compliance",
      description: "Fashion customers are highly sensitive to delivery promises. A marketplace where sellers miss SLAs damages the platform's reputation, not just the individual seller's. Ajio needed an order routing system that could predict SLA risk and reroute orders before a breach occurred.",
    },
    {
      title: "Competing with Myntra's brand depth",
      description: "Myntra had exclusive brand partnerships and a strong private-label business. Ajio needed to differentiate on platform experience and seller economics rather than catalogue exclusivity — which required a faster, cheaper seller onboarding process than any competitor offered.",
    },
  ],
  solutions: [
    {
      title: "Automated marketplace OS",
      description: "JCP's marketplace OS automated seller KYC, catalogue onboarding, and daily settlement — reducing seller onboarding time from 2 weeks to 48 hours and enabling Ajio to scale its seller base without proportional headcount growth.",
    },
    {
      title: "AI catalog enrichment",
      description: "JCP's catalog AI automatically enriched seller-uploaded products with standardised titles, size guides, attribute tags, and category mappings — reducing manual review workload by 80% and improving product discoverability by 45%.",
    },
    {
      title: "Predictive SLA management",
      description: "JCP's OMS monitored seller performance in real time and predicted SLA breach risk 6 hours in advance, automatically rerouting at-risk orders to alternative fulfilment nodes. Seller SLA compliance improved to 99.2%.",
    },
    {
      title: "Modular API platform for seller tools",
      description: "JCP's extension ecosystem allowed Ajio to offer sellers a marketplace of third-party tools — inventory management, pricing intelligence, photography services — without building them in-house, improving seller retention and GMV per seller.",
    },
  ],
  metrics: [
    { label: "Annual GMV", value: "$3.3B", source: "ECDB, 2025" },
    { label: "Market Share", value: "9%", source: "ECDB, 2025" },
    { label: "Seller SLA", value: "99.2%", source: "Internal" },
    { label: "Cost Reduction", value: "25%", source: "Internal" },
    { label: "Listing Speed", value: "60% faster", source: "Internal" },
    { label: "User Growth", value: "+18% YoY", source: "ECDB, 2026" },
  ],
  timeline: [
    { date: "2016", title: "Ajio Launches as Curated Fashion", description: "Ajio launched as a curated fashion destination, with Reliance Retail's buying team selecting and managing all inventory. Initial focus on premium and international brands.", highlight: false },
    { date: "Q2 2019", title: "Marketplace Model Initiated", description: "Ajio began opening the platform to third-party sellers. JCP's marketplace OS was deployed to automate seller onboarding and catalogue management, replacing a manual process that could not scale.", highlight: false },
    { date: "Q1 2021", title: "AI Catalog Enrichment Deployed", description: "JCP's catalog AI went live, automatically enriching seller-uploaded products with standardised attributes, size guides, and category tags. Manual review workload dropped 80% in the first quarter.", highlight: true },
    { date: "Q3 2021", title: "Predictive SLA Engine Live", description: "JCP's OMS predictive SLA module was deployed, monitoring seller performance in real time and rerouting at-risk orders 6 hours before a predicted breach. SLA compliance reached 99.2%.", highlight: false },
    { date: "Q4 2022", title: "$1B GMV Milestone", description: "Ajio crossed $1B in annual GMV, driven by the expanded seller base and improved catalog quality. Seller count exceeded 5,000 for the first time.", highlight: true },
    { date: "2024", title: "$3.3B GMV, 9% Market Share", description: "Ajio reached $3.3B in annual GMV and a 9% share of India's digital fashion market — making it the third-largest fashion e-commerce platform in the country.", highlight: true },
    { date: "2025", title: "18% YoY User Growth", description: "Ajio's active user base grew 18% year-on-year, driven by improved product discovery, faster delivery, and a loyalty programme powered by JCP's customer data platform.", highlight: false },
  ],
  deepDiveNarrative: [
    "Ajio's evolution from a curated fashion boutique to a $3.3B marketplace is one of the more instructive case studies in Indian e-commerce. The original model — a small buying team selecting premium inventory — produced excellent curation but could not scale. Opening the platform to thousands of independent sellers would unlock catalogue breadth and GMV growth, but it also introduced the classic marketplace quality problem: how do you maintain the experience that customers trust when you no longer control every product on the platform?",
    "The catalog challenge was the most immediate. Fashion product data is notoriously inconsistent when uploaded by sellers without standardisation — a kurta might be listed as 'kurti', 'kurta set', or 'ethnic wear' depending on the seller's convention, making it invisible to customers searching with different terms. JCP's catalog AI solved this by automatically normalising product titles, mapping categories, generating size guides from raw measurements, and tagging attributes — all without human review. The result was a 60% reduction in time-to-live for new product listings and a 45% improvement in product discoverability.",
    "Seller SLA compliance was the second critical challenge. In fashion e-commerce, a missed delivery promise is not just a logistics failure — it is a brand failure. Customers who receive a 'delivered by Friday' promise and get their order on Monday are unlikely to return. JCP's OMS addressed this by monitoring each seller's real-time performance against their committed SLAs and predicting breach risk 6 hours in advance. When a seller's fulfilment velocity dropped below the threshold needed to meet an SLA, the system automatically rerouted affected orders to alternative fulfilment nodes — either other sellers with the same SKU or Ajio's own warehouse stock. Seller SLA compliance improved from 91% to 99.2% within two quarters of deployment.",
    "The economics of marketplace growth depend on seller retention as much as seller acquisition. Ajio's modular API platform — built on JCP's extension ecosystem — allowed third-party tool providers to integrate directly with the marketplace, offering sellers access to inventory management software, pricing intelligence tools, and professional photography services without Ajio needing to build or maintain them. This created a flywheel: better tools led to better seller performance, which led to better customer experience, which led to higher GMV per seller.",
    "By 2025, Ajio had reached $3.3B in annual GMV and a 9% share of India's digital fashion market — a position achieved through operational excellence rather than catalogue exclusivity. The 25% reduction in operational costs, driven by automation across onboarding, catalogue management, and SLA monitoring, allowed Ajio to offer seller economics that attracted brands who might otherwise have chosen Myntra or Amazon. In a market where the top three platforms collectively hold over 80% of digital fashion GMV, Ajio's 9% share represents a genuine competitive position built on platform quality rather than marketing spend.",
  ],
  Dashboard: AjioDashboard,
};

export default function CaseStudyAjio() {
  useSEO({
    title: "Ajio Case Study — $3.3B GMV Marketplace with JCP",
    description: "How Ajio scaled to a $3.3B GMV fashion marketplace with 10,000+ sellers, 99.2% SLA compliance, and 25% fulfilment cost reduction using JCP's marketplace OS.",
    keywords: "Ajio case study, fashion marketplace India, marketplace seller management, order routing, catalogue management, JCP commerce platform, Reliance Ajio",
  });
  return <CaseStudyDetailPage data={data} />;
}
