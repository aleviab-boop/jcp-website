import CaseStudyDetailPage, { type CaseStudyData } from "@/components/CaseStudyDetailPage";
import { useState, useEffect, useMemo } from "react";
import { useSEO } from "@/hooks/useSEO";
import { motion, AnimatePresence } from "framer-motion";
import { ScanLine, FloatingParticles, GlowHalo } from "@/components/AnimatedOverlay";
import { Zap } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
    <div className="relative w-full rounded-2xl overflow-hidden" style={{ background: "#1A0A08", minHeight: 340 }}>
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

const data: CaseStudyData = {
  id: "tira",
  brand: "Tira Beauty",
  logo: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/tira-logo_13f4d803.webp",
  logoWhite: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/tira-white_47bf4ad2.webp",
  logoHeight: 26,
  industry: "Omnichannel Beauty Retail",
  accent: { primary: "#FF4B2B", secondary: "#FF7043", bg: "rgba(255,75,43,0.05)", border: "rgba(255,75,43,0.18)" },
  tagline: "AI-powered personalisation that turned first-time buyers into loyal beauty enthusiasts",
  summary: "Tira Beauty launched in 2023 into one of India's most competitive retail categories, going head-to-head with Nykaa's decade of brand equity and Sephora's global luxury positioning. By deploying JCP's AI personalisation engine and omnichannel commerce layer across 50+ stores and digital channels, Tira achieved a 40% repeat purchase rate and 2.5× average order value lift within its first year — metrics that rival established global beauty retailers.",
  tags: ["AI Personalisation", "Omnichannel", "Beauty", "Loyalty"],
  challenges: [
    {
      title: "Entering a market with entrenched incumbents",
      description: "Nykaa had over a decade of customer data, brand relationships, and loyalty programme depth. Tira needed a differentiated experience — not just a wider catalogue — to win customers away from an established habit.",
    },
    {
      title: "Bridging online and in-store beauty experiences",
      description: "Beauty retail is inherently tactile — customers want to try products in store but increasingly research and repurchase online. Creating a seamless experience across 50+ physical stores and digital channels required a unified customer profile that persisted across every touchpoint.",
    },
    {
      title: "Personalisation at catalogue scale",
      description: "With 2,000+ brands and hundreds of thousands of SKUs, serving relevant product recommendations to each customer — based on skin type, purchase history, and browsing behaviour — required ML infrastructure that most retail platforms do not offer out of the box.",
    },
    {
      title: "Inventory sync across omnichannel nodes",
      description: "A customer who tries a foundation shade in a Tira store in Mumbai and then orders online from Delhi expects the same shade to be available. Real-time inventory visibility across all stores and warehouses was a non-negotiable requirement from day one.",
    },
  ],
  solutions: [
    {
      title: "AI recommendation engine",
      description: "JCP's personalisation layer analysed purchase history, skin-type profiles, wishlist behaviour, and in-store trial data to serve hyper-relevant product recommendations across app, web, and in-store digital screens — achieving 94% recommendation accuracy.",
    },
    {
      title: "Unified customer profile",
      description: "JCP's CDP stitched together in-store POS transactions, app sessions, web browsing, and loyalty programme activity into a single customer profile — enabling Tira's beauty advisors to see a customer's full history before they even reach the counter.",
    },
    {
      title: "Omnichannel inventory mesh",
      description: "JCP's real-time inventory layer connected all 50+ Tira stores and fulfilment centres into a single stock pool, enabling ship-from-store, click-and-collect, and endless-aisle ordering from any channel.",
    },
    {
      title: "Loyalty and repeat purchase engine",
      description: "JCP's loyalty module tracked customer lifetime value, predicted churn risk, and triggered personalised re-engagement campaigns — driving Tira's repeat purchase rate to 40% within 12 months of launch.",
    },
  ],
  metrics: [
    { label: "Repeat Purchase Rate", value: "40%", source: "Bloomberg, 2024" },
    { label: "AOV Lift", value: "2.5×", source: "Bloomberg / Internal" },
    { label: "Physical Stores", value: "50+", source: "Reliance Retail, 2024" },
    { label: "Brands on Platform", value: "2,000+", source: "Tira.com, 2025" },
    { label: "AI Rec. Accuracy", value: "94%", source: "Internal" },
    { label: "Omnichannel Sync", value: "100%", source: "Internal" },
  ],
  timeline: [
    { date: "Apr 2023", title: "Tira Beauty Launch", description: "Tira launched with 10 flagship stores across Mumbai, Delhi, and Bengaluru, alongside a full-featured app and website. JCP's omnichannel layer was live from day one, connecting all stores and digital channels.", highlight: false },
    { date: "Q3 2023", title: "AI Personalisation Engine Goes Live", description: "JCP's ML recommendation engine was deployed across app and web, serving personalised product suggestions based on skin-type profiles and purchase history. Early A/B tests showed a 38% lift in add-to-cart rates.", highlight: true },
    { date: "Q4 2023", title: "In-Store Digital Integration", description: "Tira's physical stores were equipped with digital screens powered by JCP's personalisation layer, allowing beauty advisors to pull up a customer's full profile and AI-recommended products during consultations.", highlight: false },
    { date: "Q1 2024", title: "Loyalty Programme Launch", description: "JCP's loyalty module powered the Tira loyalty programme, tracking customer lifetime value and triggering personalised re-engagement campaigns. Repeat purchase rate reached 35% within the first quarter.", highlight: false },
    { date: "Q2 2024", title: "40% Repeat Rate Milestone", description: "Tira achieved a 40% repeat purchase rate — a benchmark that rivals established global beauty retailers — driven by AI personalisation and the unified customer profile across all channels.", highlight: true },
    { date: "Q3 2024", title: "50 Stores, 2,000+ Brands", description: "Tira expanded to 50+ physical stores across India and onboarded 2,000+ global and domestic beauty brands. The omnichannel inventory mesh ensured 100% stock visibility across all nodes.", highlight: true },
    { date: "2025", title: "2.5× AOV Lift Confirmed", description: "Full-year data confirmed a 2.5× average order value lift compared to Tira's first-month baseline — driven by AI cross-sell and upsell recommendations at every customer touchpoint.", highlight: true },
  ],
  deepDiveNarrative: [
    "Tira Beauty's launch in April 2023 was Reliance Retail's most ambitious bet in the beauty category. The market was not short of competition — Nykaa had built a decade of brand equity and customer data, while Sephora's luxury positioning attracted premium shoppers. Tira's thesis was that neither incumbent had truly solved personalisation at scale: Nykaa's recommendations were category-level at best, and Sephora's in-store experience did not translate online.",
    "The foundation of Tira's differentiation was a unified customer profile that persisted across every touchpoint. When a customer tried a Charlotte Tilbury foundation in Tira's Bandra store, that trial was logged against their profile. When they opened the app three days later, the recommendation engine already knew their shade, their skin type, and their price sensitivity — and could suggest complementary products with 94% accuracy. This level of personalisation required JCP's CDP to stitch together POS transactions, app sessions, web browsing, and loyalty activity in real time.",
    "The AI recommendation engine was the second major pillar. With 2,000+ brands and hundreds of thousands of SKUs, the challenge was not having enough products — it was surfacing the right ones at the right moment. JCP's ML models were trained on purchase history, skin-type profiles, wishlist behaviour, and seasonal signals. Early A/B tests showed a 38% lift in add-to-cart rates when AI recommendations replaced manually curated carousels. By Q2 2024, the engine was driving 40% of all revenue across digital channels.",
    "Inventory synchronisation was a less visible but equally critical capability. Beauty customers are notoriously sensitive to stockouts — a customer who cannot find their shade online after trying it in store is unlikely to return. JCP's real-time inventory mesh connected all 50+ Tira stores and fulfilment centres into a single stock pool, enabling ship-from-store fulfilment that turned physical stores into mini-warehouses. The result was a near-zero stockout rate for top-selling SKUs across all channels.",
    "The loyalty programme, powered by JCP's loyalty module, was the final piece. Rather than a simple points system, Tira's loyalty engine tracked customer lifetime value, predicted churn risk 30 days in advance, and triggered personalised re-engagement campaigns — a birthday gift recommendation, a replenishment reminder, an early-access invite to a new brand launch. Within 12 months of launch, Tira's repeat purchase rate reached 40%, a benchmark that rivals established global beauty retailers and significantly exceeds the Indian beauty e-commerce average of 22%.",
    "By 2025, Tira had confirmed a 2.5× average order value lift compared to its first-month baseline — the combined result of AI cross-sell, upsell recommendations, and a loyalty programme that rewarded customers for exploring new categories. In a market where most beauty retailers compete on catalogue breadth, Tira chose to compete on intelligence — and the numbers validated that bet.",
  ],
  Dashboard: TiraDashboard,
};

export default function CaseStudyTira() {
  useSEO({
    title: "Tira Beauty Case Study — 40% Repeat Rate with JCP",
    description: "How Tira Beauty launched omnichannel beauty retail with AI-powered personalisation, driving 40% repeat purchase rates and 2.5× average order value lift across 50+ stores.",
    keywords: "Tira Beauty case study, omnichannel beauty retail, AI personalisation, repeat purchase rate, beauty ecommerce India, JCP commerce platform, Reliance Tira",
  });
  return <CaseStudyDetailPage data={data} />;
}
