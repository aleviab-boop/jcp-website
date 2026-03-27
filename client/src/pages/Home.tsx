import { useState, useEffect, useRef, useMemo } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import SiteLayout from "@/components/SiteLayout";
import { trpc } from "@/lib/trpc";
import {
  ArrowRight, Play, CheckCircle2, ChevronRight, Star,
  ShoppingCart, Store, Package, BarChart3, Truck, Tag, Brain,
  Globe, Layers, Zap, TrendingUp, Sparkles, ChevronDown,
  Quote, Code2, Puzzle, ChevronLeft, RefreshCw,
} from "lucide-react";

// ─── Animated counter hook ────────────────────────────────────────────────────
function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

// ─── Intersection observer hook ───────────────────────────────────────────────
function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Static data ──────────────────────────────────────────────────────────────
const FEATURES = [
  { icon: ShoppingCart, title: "Omnichannel Commerce", desc: "Unified online, in-store, and mobile selling from a single platform. Sync inventory, orders, and customers in real time.", color: "bg-green-50 text-green-700" },
  { icon: Brain, title: "AI-Powered Intelligence", desc: "Machine learning that personalises every touchpoint — product recommendations, dynamic pricing, demand forecasting.", color: "bg-blue-50 text-blue-700" },
  { icon: Package, title: "Smart Order Management", desc: "Intelligent routing, multi-warehouse fulfilment, and SLA compliance monitoring built for enterprise scale.", color: "bg-purple-50 text-purple-700" },
  { icon: Layers, title: "Catalog at Scale", desc: "Manage millions of SKUs with AI-assisted enrichment, variant management, and real-time sync across all channels.", color: "bg-amber-50 text-amber-700" },
  { icon: Tag, title: "Marketing & Promotions", desc: "Personalised campaigns, loyalty programmes, and coupon engines that drive repeat purchases and higher AOV.", color: "bg-rose-50 text-rose-700" },
  { icon: Globe, title: "Global Commerce", desc: "Multi-currency, multi-language storefronts with localised checkout, tax compliance, and cross-border logistics.", color: "bg-cyan-50 text-cyan-700" },
];

const PLATFORM_TABS = [
  {
    id: "ecommerce", label: "E-Commerce", icon: ShoppingCart,
    headline: "Build storefronts that convert",
    sub: "From headless PWAs to fully managed stores, JCP gives you the flexibility to build the exact experience your customers expect.",
    points: ["Headless & composable architecture", "One-click checkout optimisation", "AI-powered search & discovery", "Real-time inventory sync"],
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-ecommerce-saas-JqXCgzLUHvDCoHrgE5Qu8Y.webp",
    stat: { value: "3.2×", label: "avg. conversion lift" },
    href: "/ecommerce-solutions",
    gradient: "from-green-500 to-emerald-600",
  },
  {
    id: "instore", label: "In-Store", icon: Store,
    headline: "Bring digital intelligence to every store",
    sub: "Smart POS, BOPIS, queue-busting mobile checkout, and real-time inventory visibility — all connected to your central platform.",
    points: ["Smart POS with offline mode", "Buy Online, Pick Up In-Store", "Mobile-assisted selling", "Staff performance dashboards"],
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-instore-saas-Fa34XripRJMxFiEQN75amE.webp",
    stat: { value: "40%", label: "faster checkout" },
    href: "/in-store-commerce",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    id: "orders", label: "Order Management", icon: Package,
    headline: "Orchestrate orders at enterprise scale",
    sub: "Route orders intelligently across warehouses, dark stores, and third-party fulfilment centres — all with SLA guarantees.",
    points: ["Rule-based order routing", "Multi-warehouse fulfilment", "Real-time order tracking", "Automated returns processing"],
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-orders-saas-gYusH9sZ4xHJ5PSqp8nZsi.webp",
    stat: { value: "99.2%", label: "on-time delivery" },
    href: "/order-management",
    gradient: "from-purple-500 to-violet-600",
  },
  {
    id: "catalog", label: "Catalog", icon: Layers,
    headline: "Manage millions of products effortlessly",
    sub: "AI-assisted content enrichment, bulk editing, and real-time syndication to every channel — without the spreadsheet chaos.",
    points: ["AI-powered content enrichment", "Bulk import & export tools", "Multi-channel syndication", "Variant & bundle management"],
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-catalog-saas-BjGNnELrtXCs8wUvqxbPPH.webp",
    stat: { value: "10×", label: "faster time-to-shelf" },
    href: "/catalog-management",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    id: "marketing", label: "Marketing", icon: Tag,
    headline: "Acquire, engage, and retain customers",
    sub: "Personalised campaigns, loyalty programmes, and coupon engines powered by behavioural data from every touchpoint.",
    points: ["Personalised email & SMS", "Loyalty & rewards engine", "Coupon & discount management", "Customer segmentation AI"],
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-marketing-saas-7SnWiHGEtMpSRu66PAnSyF.webp",
    stat: { value: "2.8×", label: "ROAS improvement" },
    href: "/marketing-promotions",
    gradient: "from-rose-500 to-pink-600",
  },
];

const TESTIMONIALS = [
  { quote: "JCP transformed how we manage our 500+ store network. The unified inventory and real-time analytics have been game-changers for our operations team.", name: "Ankit Sharma", title: "CTO, Reliance Retail", rating: 5 },
  { quote: "We went from 3-day order processing to same-day fulfilment within 6 months of deploying JCP's OMS. The ROI was visible within the first quarter.", name: "Priya Nair", title: "VP Operations, Nykaa", rating: 5 },
  { quote: "The AI-powered recommendations alone drove a 34% increase in average order value. JCP's platform is genuinely enterprise-grade.", name: "Rahul Mehta", title: "Head of Digital, JioMart", rating: 5 },
];

const INTEGRATIONS = [
  { name: "Razorpay", category: "Payments" },
  { name: "Shiprocket", category: "Logistics" },
  { name: "Salesforce", category: "CRM" },
  { name: "SAP", category: "ERP" },
  { name: "Google Analytics", category: "Analytics" },
  { name: "WhatsApp Business", category: "Messaging" },
  { name: "Delhivery", category: "Logistics" },
  { name: "PayU", category: "Payments" },
  { name: "Clevertap", category: "Marketing" },
  { name: "Unicommerce", category: "Inventory" },
  { name: "ONDC", category: "Network" },
  { name: "Meta Ads", category: "Advertising" },
];

// ─── Metric card ──────────────────────────────────────────────────────────────
function MetricCard({ value, suffix, label, delay }: { value: number; suffix: string; label: string; delay: number }) {
  const { ref, inView } = useInView();
  const count = useCountUp(value, 2000, inView);
  return (
    <div ref={ref} className="text-center p-8" style={{ animation: inView ? `fadeInUp 0.7s ease-out ${delay}ms both` : "none" }}>
      <div className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-2 tabular-nums">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-gray-500 text-base font-medium">{label}</div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function Home() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);
  const [blogIndex, setBlogIndex] = useState(0);
  const videoRef = useRef<HTMLDivElement>(null);

  const { data: trustedBrandsData } = trpc.trustedBrands.list.useQuery();
  const { data: blogData } = trpc.content.getBlogPosts.useQuery({ page: 1, limit: 6 });

  const brands = useMemo(() => trustedBrandsData ?? [], [trustedBrandsData]);

  const blogPosts = useMemo(() => {
    if (blogData?.posts?.length) {
      return blogData.posts.map((p: any) => ({
        title: p.title,
        category: p.category || "Insights",
        date: p.publishedAt ? new Date(p.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "",
        excerpt: p.excerpt || "",
        slug: p.slug,
        featuredImageUrl: p.featuredImageUrl,
        readTime: p.readTimeMinutes,
      }));
    }
    return [
      { title: "The Future of Unified Commerce in 2025", category: "Industry Trends", date: "Mar 20, 2025", excerpt: "How AI and omnichannel strategies are reshaping the retail landscape.", slug: "", featuredImageUrl: null, readTime: 5 },
      { title: "How BOPIS is Transforming Retail Fulfillment", category: "Fulfillment", date: "Mar 18, 2025", excerpt: "Buy Online, Pick Up In Store is becoming the preferred fulfillment method.", slug: "", featuredImageUrl: null, readTime: 4 },
      { title: "AI-Powered Catalog Management: A Deep Dive", category: "Technology", date: "Mar 15, 2025", excerpt: "Leveraging machine learning to automate product categorization.", slug: "", featuredImageUrl: null, readTime: 6 },
      { title: "Building Resilient Supply Chains", category: "Supply Chain", date: "Mar 12, 2025", excerpt: "How real-time inventory visibility prevents stockouts and overstock.", slug: "", featuredImageUrl: null, readTime: 5 },
      { title: "The Rise of Composable Commerce", category: "Architecture", date: "Mar 10, 2025", excerpt: "Why leading brands are adopting modular, API-first commerce platforms.", slug: "", featuredImageUrl: null, readTime: 7 },
    ];
  }, [blogData]);

  // Auto-rotate testimonials
  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);

  // Auto-rotate platform tabs
  useEffect(() => {
    const t = setInterval(() => setActiveTab(p => (p + 1) % PLATFORM_TABS.length), 6000);
    return () => clearInterval(t);
  }, []);

  const scrollToVideo = () => {
    videoRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => setVideoOpen(true), 600);
  };

  const tab = PLATFORM_TABS[activeTab];

  return (
    <SiteLayout>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-24px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .fade-in-up { animation: fadeInUp 0.7s ease-out both; }
        .fade-in-up-1 { animation: fadeInUp 0.7s ease-out 0.1s both; }
        .fade-in-up-2 { animation: fadeInUp 0.7s ease-out 0.2s both; }
        .fade-in-up-3 { animation: fadeInUp 0.7s ease-out 0.3s both; }
        .slide-in-left { animation: slideInLeft 0.6s ease-out 0.4s both; }
        .slide-in-left-2 { animation: slideInLeft 0.6s ease-out 0.6s both; }
      `}</style>

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white pt-20 pb-16 md:pt-28 md:pb-24">
        {/* Green blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full" style={{ background: "radial-gradient(circle, #95BF4720 0%, transparent 70%)" }} />
          <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full" style={{ background: "radial-gradient(circle, #95BF4715 0%, transparent 70%)" }} />
        </div>
        <div className="container relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div className="fade-in-up">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 border"
                style={{ background: "#95BF4710", color: "#5E8E3E", borderColor: "#95BF4730" }}>
                <Sparkles className="w-3.5 h-3.5" />
                Editions 2025 — 150+ New Features
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-gray-900 mb-6">
                The commerce platform for{" "}
                <span style={{ color: "#95BF47" }}>enterprise scale</span>
              </h1>
              <p className="text-xl text-gray-500 leading-relaxed mb-8 max-w-lg">
                Power your retail transformation with AI-driven commerce. Manage online stores, physical outlets, and everything in between — from a single unified platform.
              </p>
              <div className="flex flex-wrap gap-4 mb-10">
                <Link href="/contact-us">
                  <Button size="lg" className="font-semibold px-8 h-12 rounded-xl text-white"
                    style={{ background: "#95BF47", boxShadow: "0 8px 24px #95BF4730" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "#5E8E3E")}
                    onMouseLeave={e => (e.currentTarget.style.background = "#95BF47")}>
                    Request a Demo <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" onClick={scrollToVideo}
                  className="border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50 font-semibold px-8 h-12 rounded-xl">
                  <Play className="mr-2 w-4 h-4 fill-current" /> Watch Demo
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400">
                {["100+ Enterprise Brands", "1B+ Orders Processed", "99.9% Uptime SLA"].map(t => (
                  <div key={t} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: "#95BF47" }} />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: hero image */}
            <div className="relative fade-in-up-1">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-gray-200 border border-gray-100">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-hero-saas-HmgHLRKyELcdwMjGFnnb9i.webp"
                  alt="JCP Platform Dashboard"
                  className="w-full h-auto"
                />
              </div>
              {/* Floating stat cards */}
              <div className="absolute -left-6 top-1/4 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 flex items-center gap-3 slide-in-left">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#95BF4715" }}>
                  <TrendingUp className="w-5 h-5" style={{ color: "#5E8E3E" }} />
                </div>
                <div>
                  <div className="text-lg font-bold text-gray-900">+34%</div>
                  <div className="text-xs text-gray-400">Avg. Order Value</div>
                </div>
              </div>
              <div className="absolute -right-4 bottom-1/4 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 flex items-center gap-3 slide-in-left-2">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-lg font-bold text-gray-900">99.9%</div>
                  <div className="text-xs text-gray-400">Platform Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="flex justify-center mt-16">
          <button onClick={() => document.getElementById("brands")?.scrollIntoView({ behavior: "smooth" })}
            className="flex flex-col items-center gap-2 text-gray-300 hover:text-gray-400 transition-colors">
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </button>
        </div>
      </section>

      {/* ── TRUSTED BRANDS MARQUEE ───────────────────────────────────────────── */}
      <section id="brands" className="py-14 border-y border-gray-100 overflow-hidden" style={{ background: "#FAFAFA" }}>
        <div className="container mb-6">
          <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest">
            Trusted by India's leading brands
          </p>
        </div>
        <div className="relative overflow-hidden">
          <div className="flex gap-6 animate-marquee" style={{ width: "max-content" }}>
            {[...brands, ...brands].map((brand: any, i: number) => (
              <div key={`${brand.id}-${i}`}
                className="flex items-center justify-center h-14 px-6 bg-white rounded-xl border border-gray-100 shadow-sm shrink-0 min-w-[120px]">
                {brand.logoUrl ? (
                  <img src={brand.logoUrl} alt={brand.name} className="h-7 w-auto object-contain grayscale hover:grayscale-0 transition-all" />
                ) : (
                  <span className="text-sm font-semibold text-gray-400">{brand.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── METRICS ──────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
            <MetricCard value={100} suffix="+" label="Enterprise brands" delay={0} />
            <MetricCard value={1000} suffix="M+" label="Orders processed" delay={100} />
            <MetricCard value={150} suffix="+" label="Integrations" delay={200} />
            <MetricCard value={99} suffix=".9%" label="Uptime SLA" delay={300} />
          </div>
        </div>
      </section>

      {/* ── FEATURES GRID ────────────────────────────────────────────────────── */}
      <section className="py-24" style={{ background: "#F5F5F5" }}>
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border"
              style={{ background: "#95BF4710", color: "#5E8E3E", borderColor: "#95BF4730" }}>
              Platform Capabilities
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Everything you need to sell at scale
            </h2>
            <p className="text-lg text-gray-500">
              One unified platform replacing dozens of point solutions. Built for the complexity of Indian retail.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i}
                  className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
                  <div className={`w-12 h-12 rounded-xl ${f.color} flex items-center justify-center mb-5`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:transition-colors" style={{ transition: "color 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#95BF47")}
                    onMouseLeave={e => (e.currentTarget.style.color = "")}>
                    {f.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                  <div className="mt-4 flex items-center text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "#95BF47" }}>
                    Learn more <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── PLATFORM TABS ────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
              One platform, every channel
            </h2>
            <p className="text-lg text-gray-500">
              Whether you're selling online, in-store, or on a marketplace — JCP keeps it all in sync.
            </p>
          </div>

          {/* Tab pills */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {PLATFORM_TABS.map((t, i) => {
              const Icon = t.icon;
              return (
                <button key={t.id} onClick={() => setActiveTab(i)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all"
                  style={activeTab === i
                    ? { background: "#1a1a1a", color: "#fff" }
                    : { background: "#F5F5F5", color: "#555" }}>
                  <Icon className="w-4 h-4" />
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* Tab content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1" key={`content-${tab.id}`}>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${tab.gradient} text-white text-sm font-semibold mb-6`}>
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">{tab.headline}</h3>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">{tab.sub}</p>
              <ul className="space-y-3 mb-8">
                {tab.points.map(p => (
                  <li key={p} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle2 className="w-5 h-5 shrink-0" style={{ color: "#95BF47" }} />
                    <span className="font-medium">{p}</span>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-6">
                <div className="bg-gray-50 rounded-2xl px-6 py-4 border border-gray-100">
                  <div className="text-3xl font-extrabold text-gray-900">{tab.stat.value}</div>
                  <div className="text-sm text-gray-400">{tab.stat.label}</div>
                </div>
                <Link href={tab.href}>
                  <Button className="text-white rounded-xl px-6 h-11"
                    style={{ background: "#95BF47" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "#5E8E3E")}
                    onMouseLeave={e => (e.currentTarget.style.background = "#95BF47")}>
                    Explore {tab.label} <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="order-1 lg:order-2 relative" key={`img-${tab.id}`}>
              <div className="rounded-2xl overflow-hidden shadow-2xl shadow-gray-100 border border-gray-100">
                <img src={tab.image} alt={tab.headline} className="w-full h-auto" />
              </div>
            </div>
          </div>

          {/* Progress dots */}
          <div className="flex justify-center gap-2 mt-10">
            {PLATFORM_TABS.map((_, i) => (
              <button key={i} onClick={() => setActiveTab(i)}
                className="h-1.5 rounded-full transition-all"
                style={{ width: activeTab === i ? "2rem" : "0.375rem", background: activeTab === i ? "#95BF47" : "#E5E7EB" }} />
            ))}
          </div>
        </div>
      </section>

      {/* ── VIDEO SECTION ────────────────────────────────────────────────────── */}
      <section ref={videoRef} className="py-24 bg-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "40px 40px" }} />
        <div className="container relative text-center">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 border"
            style={{ background: "rgba(255,255,255,0.1)", color: "#fff", borderColor: "rgba(255,255,255,0.2)" }}>
            Platform Overview
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            See JCP in action
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
            Watch how India's leading brands use JCP to unify their commerce operations and accelerate growth.
          </p>
          <div className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            {videoOpen ? (
              <iframe
                className="w-full aspect-video"
                src="https://www.youtube.com/embed/WWkdeqrfQFU?autoplay=1&rel=0"
                title="JCP Platform Overview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="relative aspect-video bg-gray-800 flex items-center justify-center cursor-pointer group" onClick={() => setVideoOpen(true)}>
                <img
                  src="https://img.youtube.com/vi/WWkdeqrfQFU/maxresdefault.jpg"
                  alt="JCP Demo Video"
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                />
                <div className="relative z-10 w-20 h-20 rounded-full bg-white/90 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 text-gray-900 fill-current ml-1" />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── AI SECTION ───────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 border bg-purple-50 text-purple-700 border-purple-200">
                <Brain className="w-3.5 h-3.5" /> AI-Powered Commerce
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
                Intelligence at every touchpoint
              </h2>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                JCP's AI Commerce Engine continuously learns from billions of interactions to deliver hyper-personalised experiences, smarter pricing, and predictive fulfilment.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { value: "94%", label: "Recommendation Accuracy" },
                  { value: "2×", label: "Conversion Lift" },
                  { value: "99.2%", label: "Fraud Detection Rate" },
                  { value: "91%", label: "Demand Forecast Accuracy" },
                ].map(s => (
                  <div key={s.label} className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                    <div className="text-3xl font-extrabold text-gray-900 mb-1">{s.value}</div>
                    <div className="text-sm text-gray-400">{s.label}</div>
                  </div>
                ))}
              </div>
              <Link href="/ai-for-commerce">
                <Button className="text-white rounded-xl px-6 h-11"
                  style={{ background: "#95BF47" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "#5E8E3E")}
                  onMouseLeave={e => (e.currentTarget.style.background = "#95BF47")}>
                  Explore AI Commerce <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-ai-saas-UgibBgbaJb3KMJFYqmwynF.webp"
                  alt="AI Commerce Engine"
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -top-4 -right-4 bg-purple-600 text-white rounded-2xl px-4 py-3 shadow-xl">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm font-bold">Gen AI Ready</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────────── */}
      <section className="py-24" style={{ background: "#F5F5F5" }}>
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border"
              style={{ background: "#95BF4710", color: "#5E8E3E", borderColor: "#95BF4730" }}>
              Customer Stories
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Trusted by teams that move fast
            </h2>
            <div className="flex items-center justify-center gap-1 mt-3">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
              <span className="ml-2 text-gray-500 text-sm">4.9/5 from 200+ reviews</span>
            </div>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100 relative">
              <Quote className="w-10 h-10 text-green-100 absolute top-8 left-8" />
              <div className="relative z-10">
                <p className="text-xl text-gray-700 leading-relaxed mb-8 italic">
                  "{TESTIMONIALS[activeTestimonial].quote}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-gray-900">{TESTIMONIALS[activeTestimonial].name}</div>
                    <div className="text-sm text-gray-400">{TESTIMONIALS[activeTestimonial].title}</div>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(TESTIMONIALS[activeTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-center gap-2 mt-6">
              {TESTIMONIALS.map((_, i) => (
                <button key={i} onClick={() => setActiveTestimonial(i)}
                  className="h-2 rounded-full transition-all"
                  style={{ width: activeTestimonial === i ? "2rem" : "0.5rem", background: activeTestimonial === i ? "#95BF47" : "#E5E7EB" }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── INTEGRATIONS ─────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border bg-blue-50 text-blue-700 border-blue-200">
              <Puzzle className="w-3.5 h-3.5" /> 500+ Integrations
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Connects with your entire stack
            </h2>
            <p className="text-gray-500 text-lg">
              Pre-built connectors for payments, logistics, ERP, CRM, and marketing — ready to plug in on day one.
            </p>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {INTEGRATIONS.map((intg, i) => (
              <div key={i}
                className="flex flex-col items-center justify-center p-4 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center mb-2 shadow-sm">
                  <Code2 className="w-5 h-5 text-gray-400" />
                </div>
                <span className="text-xs font-semibold text-gray-700 text-center leading-tight">{intg.name}</span>
                <span className="text-[10px] text-gray-400 mt-0.5">{intg.category}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/extension-ecosystem">
              <Button variant="outline" className="border-gray-200 text-gray-600 rounded-xl px-6"
                style={{ transition: "border-color 0.2s, color 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#95BF47"; e.currentTarget.style.color = "#5E8E3E"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = ""; e.currentTarget.style.color = ""; }}>
                View all integrations <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── EDITIONS BANNER ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: "rgba(149,191,71,0.08)" }} />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: "rgba(71,156,207,0.08)" }} />
        </div>
        <div className="container relative">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">What's new in JCP</h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">Explore the latest product launches and feature updates across our platform.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { year: "2025", tag: "Latest", desc: "150+ new features including Gen AI, Sell Everywhere, and advanced analytics.", href: "/editions-2025", color: "#95BF47" },
              { year: "2024", tag: "Previous", desc: "Foundational upgrades to catalog, checkout, fulfilment, and marketing.", href: "/editions-2024", color: "#479CCF" },
            ].map(ed => (
              <Link key={ed.year} href={ed.href}>
                <div className="group relative bg-white/5 hover:bg-white/10 border border-white/10 rounded-3xl p-8 transition-all cursor-pointer hover:-translate-y-1">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-4 text-white"
                    style={{ background: ed.color }}>
                    <Sparkles className="w-3 h-3" /> Editions {ed.year} — {ed.tag}
                  </span>
                  <h3 className="text-2xl font-extrabold text-white mb-3">What's new in {ed.year}</h3>
                  <p className="text-gray-400 mb-6">{ed.desc}</p>
                  <div className="flex items-center gap-2 text-white font-semibold group-hover:gap-3 transition-all">
                    Explore Editions {ed.year} <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── BLOG ─────────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border"
                style={{ background: "#95BF4710", color: "#5E8E3E", borderColor: "#95BF4730" }}>
                Insights
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Latest from our blog</h2>
            </div>
            <div className="hidden md:flex gap-2">
              <button onClick={() => setBlogIndex(Math.max(0, blogIndex - 1))} disabled={blogIndex === 0}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button onClick={() => setBlogIndex(Math.min(blogPosts.length - 3, blogIndex + 1))} disabled={blogIndex >= blogPosts.length - 3}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.slice(blogIndex, blogIndex + 3).map((post: any, i: number) => {
              const gradients = ["from-green-50 to-emerald-100", "from-blue-50 to-indigo-100", "from-amber-50 to-orange-100"];
              return (
                <Link key={post.title} href={post.slug ? `/blog/${post.slug}` : "/blog"}>
                  <Card className="group hover:shadow-lg transition-all duration-300 border-gray-100 overflow-hidden cursor-pointer h-full">
                    <div className={`h-44 bg-gradient-to-br ${gradients[i % 3]} flex items-center justify-center overflow-hidden relative`}>
                      {post.featuredImageUrl ? (
                        <img src={post.featuredImageUrl} alt={post.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="flex flex-col items-center gap-2 opacity-40">
                          <BarChart3 className="w-10 h-10 text-gray-500" />
                          <span className="text-xs font-medium text-gray-500 uppercase tracking-widest">{post.category}</span>
                        </div>
                      )}
                      <div className="absolute bottom-0 inset-x-0 h-0.5" style={{ background: "linear-gradient(to right, #95BF47, #479CCF, transparent)" }} />
                    </div>
                    <CardContent className="p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "#95BF4715", color: "#5E8E3E" }}>
                          {post.category}
                        </span>
                        <span className="text-xs text-gray-400">{post.date}</span>
                        {post.readTime && <span className="text-xs text-gray-400">{post.readTime} min read</span>}
                      </div>
                      <h3 className="font-bold text-gray-900 mb-2 group-hover:transition-colors line-clamp-2"
                        style={{ transition: "color 0.2s" }}
                        onMouseEnter={e => (e.currentTarget.style.color = "#5E8E3E")}
                        onMouseLeave={e => (e.currentTarget.style.color = "")}>
                        {post.title}
                      </h3>
                      <p className="text-sm text-gray-500 line-clamp-2">{post.excerpt}</p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Link href="/blog">
              <Button variant="outline" className="border-gray-200 text-gray-600 rounded-xl px-6">
                View All Articles <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────────── */}
      <section className="py-28 relative overflow-hidden" style={{ background: "#95BF47" }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
        </div>
        <div className="container relative text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Ready to transform your commerce?
          </h2>
          <p className="text-white/80 text-xl mb-10 max-w-xl mx-auto">
            Join 100+ enterprise brands already scaling with JCP. Get a personalised demo tailored to your business.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact-us">
              <Button size="lg" className="bg-white font-bold px-10 h-14 rounded-xl shadow-xl text-base"
                style={{ color: "#5E8E3E" }}>
                Request a Demo <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/contact-us">
              <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 font-semibold px-10 h-14 rounded-xl text-base">
                Talk to Sales
              </Button>
            </Link>
          </div>
          <p className="text-white/50 text-sm mt-6">No credit card required · Dedicated onboarding support</p>
        </div>
      </section>
    </SiteLayout>
  );
}
