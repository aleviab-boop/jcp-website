import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SiteLayout from "@/components/SiteLayout";
import { ChapterNav } from "@/components/ChapterNav";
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
  MapPin, ShoppingBag, Clock, Award,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════════════
   ANIMATION CONSTANTS & HELPERS
   ═══════════════════════════════════════════════════════════════════════════ */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } };
const fadeUp = { hidden: { opacity: 0, y: 50 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE as any } } };
const fadeRight = { hidden: { opacity: 0, x: -60 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE as any } } };
const fadeLeft = { hidden: { opacity: 0, x: 60 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE as any } } };
const scaleIn = { hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: EASE as any } } };

/* Scroll-linked reveal */
function ScrollReveal({ children, className = "", id, ...rest }: { children: React.ReactNode; className?: string; id?: string; [k: string]: any }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.3"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  return (
    <motion.section ref={ref} id={id} className={className} style={{ opacity, y, scale }} {...rest}>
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
function TiltCard({ children, className = "", intensity = 12, ...rest }: { children: React.ReactNode; className?: string; intensity?: number; [k: string]: any }) {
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
    <motion.div ref={ref} className={className} style={{ perspective: 800, rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }} onMouseMove={handleMouse} onMouseLeave={handleLeave} {...rest}>
      {children}
    </motion.div>
  );
}

/* Animated count-up */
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

function MetricCard({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useFMInView(ref, { once: true, amount: 0.5 });
  const count = useCountUp(value, 2000, inView);
  return (
    <motion.div ref={ref} className="text-center p-8" whileHover={{ scale: 1.05 }}>
      <motion.div className="text-5xl md:text-6xl font-extrabold text-white mb-2 tabular-nums" animate={inView ? { scale: [1, 1.1, 1] } : {}} transition={{ duration: 0.6, delay: 0.3 }}>
        {count.toLocaleString()}{suffix}
      </motion.div>
      <div className="text-[#F5F7FF]/50 text-base font-medium">{label}</div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   CHAPTER NAV CONFIG
   ═══════════════════════════════════════════════════════════════════════════ */

const CHAPTERS = [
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
  { id: "editions", label: "Editions" },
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

const PLATFORM_TABS = [
  { id: "ecommerce", label: "E-Commerce", icon: ShoppingCart, headline: "Build storefronts that convert", sub: "From headless PWAs to fully managed stores, JCP gives you the flexibility to build the exact experience your customers expect.", points: ["Headless & composable architecture", "One-click checkout optimisation", "AI-powered search & discovery", "Real-time inventory sync"], image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-ecommerce-saas-JqXCgzLUHvDCoHrgE5Qu8Y.webp", stat: { value: "3.2×", label: "avg. conversion lift" }, href: "/ecommerce-solutions" },
  { id: "instore", label: "In-Store", icon: Store, headline: "Bring digital intelligence to every store", sub: "Smart POS, BOPIS, queue-busting mobile checkout, and real-time inventory visibility — all connected to your central platform.", points: ["Smart POS with offline mode", "Buy Online, Pick Up In-Store", "Mobile-assisted selling", "Staff performance dashboards"], image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-instore-saas-Fa34XripRJMxFiEQN75amE.webp", stat: { value: "40%", label: "faster checkout" }, href: "/in-store-commerce" },
  { id: "orders", label: "Order Management", icon: Package, headline: "Orchestrate orders at enterprise scale", sub: "Route orders intelligently across warehouses, dark stores, and third-party fulfilment centres — all with SLA guarantees.", points: ["Rule-based order routing", "Multi-warehouse fulfilment", "Real-time order tracking", "Automated returns processing"], image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-orders-saas-gYusH9sZ4xHJ5PSqp8nZsi.webp", stat: { value: "99.2%", label: "on-time delivery" }, href: "/order-management-system" },
  { id: "catalog", label: "Catalog", icon: Layers, headline: "Manage millions of products effortlessly", sub: "AI-assisted content enrichment, bulk editing, and real-time syndication to every channel — without the spreadsheet chaos.", points: ["AI-powered content enrichment", "Bulk import & export tools", "Multi-channel syndication", "Variant & bundle management"], image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-catalog-saas-BjGNnELrtXCs8wUvqxbPPH.webp", stat: { value: "10×", label: "faster time-to-shelf" }, href: "/catalog-management" },
];

const TESTIMONIALS = [
  { quote: "JCP transformed how we manage our 500+ store network. The unified inventory and real-time analytics have been game-changers for our operations team.", name: "Ankit Sharma", title: "CTO, Reliance Retail", rating: 5 },
  { quote: "We went from 3-day order processing to same-day fulfilment within 6 months of deploying JCP's OMS. The ROI was visible within the first quarter.", name: "Priya Nair", title: "VP Operations, Nykaa", rating: 5 },
  { quote: "The AI-powered recommendations alone drove a 34% increase in average order value. JCP's platform is genuinely enterprise-grade.", name: "Rahul Mehta", title: "Head of Digital, JioMart", rating: 5 },
];

const INTEGRATIONS = [
  { name: "Razorpay", category: "Payments" }, { name: "Shiprocket", category: "Logistics" },
  { name: "Salesforce", category: "CRM" }, { name: "SAP", category: "ERP" },
  { name: "Google Analytics", category: "Analytics" }, { name: "WhatsApp Business", category: "Messaging" },
  { name: "Delhivery", category: "Logistics" }, { name: "PayU", category: "Payments" },
  { name: "Clevertap", category: "Marketing" }, { name: "Unicommerce", category: "Inventory" },
  { name: "ONDC", category: "Network" }, { name: "Meta Ads", category: "Advertising" },
];

const AI_VALUE_ITEMS = [
  { icon: TrendingUp, title: "Predict & optimise inventory", desc: "Predict demand and optimise inventory automatically — reduce stockouts by up to 40%." },
  { icon: Truck, title: "Auto-route for SLA at lowest cost", desc: "Auto-route orders to hit SLA at the lowest cost — saving 15–25% on logistics spend." },
  { icon: Sparkles, title: "Generate catalog content at scale", desc: "Generate and enrich catalog content at scale — 10× faster time-to-shelf with AI copywriting." },
  { icon: Target, title: "Personalise journeys in real time", desc: "Personalise journeys and offers in real time — driving 2× higher conversion with contextual recommendations." },
];

const SCROLL_STORY_CARDS = [
  { icon: ShoppingBag, title: "Commerce", subtitle: "Sell", desc: "Storefronts + checkout that converts. Build beautiful, high-performance storefronts with one-click checkout, AI search, and real-time inventory across every channel.", color: "#3B2CF5", metrics: ["3.2× conversion lift", "Sub-second page loads"] },
  { icon: Package, title: "Operations", subtitle: "Fulfil", desc: "Orders, inventory, warehouse, transport, and returns in one control plane. Orchestrate your entire supply chain with intelligent routing and SLA guarantees.", color: "#00D5FF", metrics: ["99.2% on-time delivery", "40% faster fulfilment"] },
  { icon: BarChart3, title: "Growth", subtitle: "Optimise", desc: "Insights + automation that continuously improve revenue and efficiency. AI-driven analytics, personalised marketing, and dynamic pricing that learn and adapt.", color: "#8B5CF6", metrics: ["2.8× ROAS improvement", "34% higher AOV"] },
];

const USE_CASES = [
  { icon: Store, title: "Omnichannel Retail", desc: "Unify online and offline channels into a seamless customer experience. Sync inventory, orders, and loyalty across every touchpoint.", link: "/solutions/omnichannel-retail" },
  { icon: Globe, title: "Marketplace Scale", desc: "Power multi-vendor marketplaces with seller management, commission engines, and automated payouts at any scale.", link: "/solutions/marketplace" },
  { icon: Clock, title: "Hyperlocal / Quick Commerce", desc: "Enable 10-minute delivery with dark store management, real-time rider allocation, and hyperlocal inventory optimisation.", link: "/solutions/quick-commerce" },
  { icon: MapPin, title: "Global Expansion", desc: "Launch in new markets with multi-currency checkout, localised storefronts, cross-border logistics, and tax compliance built in.", link: "/solutions/global-expansion" },
];

const CASE_STUDIES = [
  { brand: "JioMart", outcome: "Scaled to 200+ cities with unified commerce operations and AI-powered demand forecasting.", metrics: ["200+ cities", "3× order growth", "99.9% uptime"] },
  { brand: "Tira Beauty", outcome: "Launched omnichannel beauty retail with personalised recommendations driving 40% repeat purchases.", metrics: ["40% repeat rate", "2.5× AOV lift", "50+ stores"] },
  { brand: "Ajio", outcome: "Transformed marketplace operations with intelligent order routing and automated seller management.", metrics: ["10K+ sellers", "99.2% SLA", "25% cost reduction"] },
  { brand: "Netmeds", outcome: "Enabled hyperlocal pharmacy delivery with real-time inventory sync across 1,000+ partner stores.", metrics: ["1,000+ stores", "30-min delivery", "95% fill rate"] },
];

const ENTERPRISE_TRUST = [
  { icon: Server, title: "99.9% Uptime SLA", desc: "Enterprise-grade infrastructure with multi-region redundancy, auto-scaling, and zero-downtime deployments." },
  { icon: Shield, title: "Security & Compliance", desc: "SOC 2 Type II, PCI DSS Level 1, GDPR compliant. End-to-end encryption with regular penetration testing." },
  { icon: Layers, title: "Scalable Architecture", desc: "Microservices-based platform handling 1B+ orders. Horizontally scalable to meet any traffic surge." },
  { icon: Headphones, title: "24/7 Expert Support", desc: "Dedicated success managers, priority SLA response, and proactive monitoring for enterprise accounts." },
];

/* ═══════════════════════════════════════════════════════════════════════════
   HERO TEXT ANIMATION (word-by-word reveal)
   ═══════════════════════════════════════════════════════════════════════════ */
function AnimatedHeadline() {
  const line1 = ["AI-native", "commerce", "that", "runs"];
  const line2 = ["your", "business"];
  return (
    <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-[#F5F7FF] mb-6">
      {line1.map((word, i) => (
        <motion.span key={i} className="inline-block mr-[0.3em]" initial={{ opacity: 0, y: 40, rotateX: -40 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease: EASE }}>{word}</motion.span>
      ))}
      <br />
      {line2.map((word, i) => (
        <motion.span key={`l2-${i}`} className="inline-block mr-[0.3em]" initial={{ opacity: 0, y: 40, rotateX: -40 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 0.6, delay: 0.55 + i * 0.1, ease: EASE }}>{word}</motion.span>
      ))}
      <motion.span className="inline-block bg-gradient-to-r from-[#3B2CF5] via-[#8B5CF6] to-[#00D5FF] bg-clip-text text-transparent" initial={{ opacity: 0, y: 40, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.8, delay: 0.8, ease: EASE }}>
        end-to-end.
      </motion.span>
    </h1>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   STICKY SCROLL STORY COMPONENT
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
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 1.1]);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} id="scroll-story" className="relative" style={{ height: "300vh" }}>
      <div className="sticky top-0 h-screen flex items-center overflow-hidden" style={{ background: "#070A14" }}>
        {/* Parallax background */}
        <motion.div className="absolute inset-0 pointer-events-none" style={{ y: bgY, scale: bgScale }}>
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl" style={{ background: "rgba(59,44,245,0.12)" }} />
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl" style={{ background: "rgba(0,213,255,0.08)" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-2xl" style={{ background: "rgba(139,92,246,0.06)" }} />
        </motion.div>

        <div className="container relative">
          <div className="text-center mb-12">
            <h2 className="editions-heading-xl mb-4">One platform. Every commerce motion.</h2>
            <p className="editions-body max-w-xl mx-auto">Three pillars that cover the entire commerce lifecycle — from storefront to fulfilment to growth.</p>
          </div>

          {/* Progress bar */}
          <div className="max-w-md mx-auto mb-10">
            <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
              <motion.div className="h-full rounded-full" style={{ width: progressWidth, background: SCROLL_STORY_CARDS[activeIdx].color }} />
            </div>
            <div className="flex justify-between mt-3">
              {SCROLL_STORY_CARDS.map((card, i) => (
                <motion.span key={i} className="text-xs font-semibold uppercase tracking-wider" animate={{ color: activeIdx === i ? card.color : "rgba(245,247,255,0.35)", scale: activeIdx === i ? 1.1 : 1 }} transition={{ duration: 0.3 }}>
                  {card.subtitle}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Card display */}
          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              {SCROLL_STORY_CARDS.map((card, i) => {
                if (i !== activeIdx) return null;
                const Icon = card.icon;
                return (
                  <motion.div key={card.title} initial={{ opacity: 0, y: 60, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -40, scale: 0.95 }} transition={{ duration: 0.6, ease: EASE }}>
                    <TiltCard intensity={6}>
                      <div className="editions-card p-10 md:p-14">
                        <div className="grid md:grid-cols-2 gap-10 items-center">
                          <div>
                            <motion.div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ background: `${card.color}20` }} animate={{ rotate: [0, 5, -5, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}>
                              <Icon className="w-8 h-8" style={{ color: card.color }} />
                            </motion.div>
                            <span className="editions-chapter-label mb-2 block" style={{ color: card.color }}>{card.subtitle}</span>
                            <h3 className="text-3xl md:text-4xl font-extrabold text-[#F5F7FF] mb-4">{card.title}</h3>
                            <p className="editions-body">{card.desc}</p>
                          </div>
                          <div className="space-y-4">
                            {card.metrics.map((m, mi) => (
                              <motion.div key={mi} className="flex items-center gap-3 editions-card-subtle p-5" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + mi * 0.15 }} whileHover={{ x: 6, borderColor: "rgba(245,247,255,0.25)" }}>
                                <motion.div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${card.color}20` }} animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2, delay: mi * 0.5 }}>
                                  <CheckCircle2 className="w-5 h-5" style={{ color: card.color }} />
                                </motion.div>
                                <span className="font-bold text-[#F5F7FF] text-lg">{m}</span>
                              </motion.div>
                            ))}
                            <motion.div className="pt-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                              <motion.button className="flex items-center gap-2 font-semibold text-sm group" style={{ color: card.color }} whileHover={{ x: 4 }}>
                                Learn more <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                              </motion.button>
                            </motion.div>
                          </div>
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   HORIZONTAL SCROLL SECTION (Use Cases)
   ═══════════════════════════════════════════════════════════════════════════ */
function HorizontalScrollSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["20%", "-40%"]);

  return (
    <div ref={containerRef} id="use-cases" className="py-24 overflow-hidden editions-gradient-section">
      <div className="container mb-12">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border" style={{ background: "rgba(59,44,245,0.15)", color: "#8B5CF6", borderColor: "rgba(139,92,246,0.3)" }}>
            <Rocket className="w-3.5 h-3.5" /> Use Cases
          </span>
          <h2 className="editions-heading-xl mb-4">Built for how you sell</h2>
          <p className="editions-body max-w-xl">Whether you're scaling a marketplace or launching quick commerce, JCP adapts to your model.</p>
        </motion.div>
      </div>

      <motion.div className="flex gap-8 px-8" style={{ x }}>
        {USE_CASES.map((uc, i) => {
          const Icon = uc.icon;
          return (
            <motion.div key={i} className="shrink-0 w-[380px]" whileHover={{ y: -12, scale: 1.03 }} transition={{ type: "spring", stiffness: 200, damping: 20 }}>
              <Link href={uc.link}>
                <TiltCard intensity={8}>
                  <div className="editions-card p-8 h-full group cursor-pointer">
                    <motion.div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6" style={{ background: "rgba(59,44,245,0.15)" }} whileHover={{ rotate: 12, scale: 1.1 }} transition={{ type: "spring" }}>
                      <Icon className="w-7 h-7 text-[#8B5CF6]" />
                    </motion.div>
                    <h3 className="text-2xl font-extrabold text-[#F5F7FF] mb-3 group-hover:text-[#8B5CF6] transition-colors">{uc.title}</h3>
                    <p className="editions-body mb-6">{uc.desc}</p>
                    <div className="flex items-center gap-2 font-semibold text-sm text-[#8B5CF6]">
                      Explore <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </TiltCard>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}


/* ═══════════════════════════════════════════════════════════════════════════
   MAIN HOME COMPONENT
   ═══════════════════════════════════════════════════════════════════════════ */
export default function Home() {
  const { data: brandsData } = trpc.trustedBrands.list.useQuery();
  const brands = brandsData ?? [];
  const { data: blogData } = trpc.content.getBlogPosts.useQuery({ limit: 9 });
  const blogPosts = blogData?.posts ?? [];

  const [activeTab, setActiveTab] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);
  const [blogIndex, setBlogIndex] = useState(0);

  const tab = PLATFORM_TABS[activeTab];
  const videoRef = useRef<HTMLDivElement>(null);

  /* Mouse parallax for hero */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springMouseX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springMouseY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    mouseX.set((clientX - left - width / 2) * 0.04);
    mouseY.set((clientY - top - height / 2) * 0.04);
  }, [mouseX, mouseY]);

  /* Auto-rotate tabs & testimonials */
  useEffect(() => { const t = setInterval(() => setActiveTab(p => (p + 1) % PLATFORM_TABS.length), 6000); return () => clearInterval(t); }, []);
  useEffect(() => { const t = setInterval(() => setActiveTestimonial(p => (p + 1) % TESTIMONIALS.length), 7000); return () => clearInterval(t); }, []);

  return (
    <SiteLayout>
      <ChapterNav chapters={CHAPTERS} />

      {/* ══════════════════════════════════════════════════════════════════════
          HERO — full-bleed dark gradient with animated orbs
         ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: "#070A14" }} onMouseMove={handleMouseMove}>
        {/* Animated gradient orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px]" style={{ background: "rgba(59,44,245,0.25)" }} animate={{ x: [0, 60, -30, 0], y: [0, -40, 20, 0], scale: [1, 1.15, 0.95, 1] }} transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }} />
          <motion.div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[100px]" style={{ background: "rgba(0,213,255,0.15)" }} animate={{ x: [0, -50, 30, 0], y: [0, 30, -20, 0], scale: [1, 1.1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }} />
          <motion.div className="absolute top-1/2 right-1/3 w-[300px] h-[300px] rounded-full blur-[80px]" style={{ background: "rgba(139,92,246,0.12)" }} animate={{ x: [0, 40, -20, 0], y: [0, -30, 40, 0] }} transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }} />
          {/* Dot grid */}
          <motion.div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(245,247,255,0.5) 1px, transparent 0)", backgroundSize: "40px 40px" }} animate={{ backgroundPosition: ["0px 0px", "40px 40px"] }} transition={{ repeat: Infinity, duration: 25, ease: "linear" }} />
        </div>

        <div className="container relative pt-32 pb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-2xl">
              <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-8 editions-card-subtle" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
                <motion.div animate={{ rotate: [0, 360] }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }}>
                  <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
                </motion.div>
                <span className="text-[#F5F7FF]/70">Editions 2025 — 150+ new features</span>
                <Link href="/editions-2025">
                  <span className="text-[#8B5CF6] hover:text-[#00D5FF] transition-colors cursor-pointer flex items-center gap-1">
                    Explore <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              </motion.div>

              <AnimatedHeadline />

              <motion.p className="editions-body text-lg mb-10 max-w-lg" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.9, ease: EASE }}>
                From storefront to fulfilment, JCP is the AI-native commerce platform built for India's largest enterprises. Sell everywhere, fulfil anywhere, grow faster.
              </motion.p>

              <motion.div className="flex flex-wrap gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.1, ease: EASE }}>
                <Link href="/contact-us">
                  <motion.div whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scale: 0.97 }}>
                    <Button size="lg" className="text-white font-bold px-8 h-14 rounded-xl text-base editions-btn-primary">
                      Request a Demo <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </motion.div>
                </Link>
                <Link href="/contact-us">
                  <motion.div whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scale: 0.97 }}>
                    <Button size="lg" variant="outline" className="border-[#F5F7FF]/20 text-[#F5F7FF] hover:bg-[#F5F7FF]/5 font-semibold px-8 h-14 rounded-xl text-base">
                      Talk to an Expert
                    </Button>
                  </motion.div>
                </Link>
              </motion.div>
            </div>

            {/* Hero image with floating cards */}
            <motion.div className="relative hidden lg:block" initial={{ opacity: 0, x: 80, rotateY: -12 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} transition={{ duration: 1, delay: 0.5, ease: EASE }}>
              <motion.div style={{ x: springMouseX, y: springMouseY }}>
                <TiltCard intensity={8}>
                  <div className="relative rounded-2xl overflow-hidden editions-card" style={{ boxShadow: "0 32px 80px rgba(59,44,245,0.2)" }}>
                    <motion.img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-hero-optimized_08614329.jpg" alt="JCP Platform Dashboard" className="w-full h-auto" whileHover={{ scale: 1.03 }} transition={{ duration: 0.5 }} />
                    <motion.div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(105deg, transparent 40%, rgba(59,44,245,0.08) 50%, transparent 60%)" }} animate={{ x: ["-100%", "200%"] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", repeatDelay: 3 }} />
                  </div>
                </TiltCard>
              </motion.div>

              {/* Floating stat cards */}
              <motion.div className="absolute -left-6 top-1/3 editions-card-subtle px-4 py-3 z-10" style={{ x: springMouseX }} animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }} initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} whileHover={{ scale: 1.08 }}>
                <div className="text-xs text-[#F5F7FF]/40 mb-0.5">Active Brands</div>
                <div className="text-xl font-extrabold text-[#3B2CF5]">100+</div>
              </motion.div>
              <motion.div className="absolute -right-4 bottom-1/4 editions-card-subtle px-4 py-3 z-10" style={{ x: springMouseY }} animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }} initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} whileHover={{ scale: 1.08 }}>
                <div className="text-xs text-[#F5F7FF]/40 mb-0.5">Platform Uptime</div>
                <div className="text-xl font-extrabold text-[#00D5FF]">99.9%</div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#F5F7FF]/30" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          TRUSTED BRANDS MARQUEE
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="brands" className="py-14 overflow-hidden editions-gradient-section" style={{ borderTop: "1px solid rgba(245,247,255,0.06)", borderBottom: "1px solid rgba(245,247,255,0.06)" }}>
        <div className="container mb-6">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-[#F5F7FF]/35">Trusted by India's leading brands</p>
        </div>
        <div className="relative overflow-hidden">
          <div className="flex gap-6 animate-marquee" style={{ width: "max-content" }}>
            {[...brands, ...brands].map((brand: any, i: number) => (
              <motion.div key={`${brand.id}-${i}`} className="flex items-center justify-center h-14 px-6 rounded-xl shrink-0 min-w-[120px] editions-card-subtle" whileHover={{ scale: 1.12, y: -4, borderColor: "rgba(245,247,255,0.2)" }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                {brand.logoUrl ? (
                  <img src={brand.logoUrl} alt={brand.name} className="h-8 w-auto max-w-[140px] object-contain opacity-60 hover:opacity-100 transition-all duration-500" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; (e.target as HTMLImageElement).nextElementSibling && ((e.target as HTMLImageElement).nextElementSibling as HTMLElement).style.removeProperty('display'); }} />
                ) : null}
                <span className="text-sm font-semibold text-[#F5F7FF]/50 hover:text-[#F5F7FF]/80 transition-colors" style={brand.logoUrl ? { display: 'none' } : undefined}>{brand.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          METRICS — scroll-linked count-up
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="metrics" className="py-20" style={{ background: "#070A14" }}>
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#F5F7FF]/10">
            <MetricCard value={100} suffix="+" label="Enterprise brands" />
            <MetricCard value={1000} suffix="M+" label="Orders processed" />
            <MetricCard value={150} suffix="+" label="Integrations" />
            <MetricCard value={99} suffix=".9%" label="Uptime SLA" />
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          AI VALUE — staggered card reveal
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="ai-value" className="py-24 editions-gradient-section">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border" style={{ background: "rgba(139,92,246,0.15)", color: "#8B5CF6", borderColor: "rgba(139,92,246,0.3)" }}>
              <motion.div animate={{ rotate: [0, 360] }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }}>
                <Brain className="w-3.5 h-3.5" />
              </motion.div>
              AI-First Platform
            </span>
            <h2 className="editions-heading-xl mb-4">Built-in AI tools for speed, accuracy, and scale.</h2>
            <p className="editions-body text-lg">Every AI capability is native to the platform — no plugins, no third-party add-ons, no extra cost.</p>
          </div>

          <StaggerReveal className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {AI_VALUE_ITEMS.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div key={i} variants={fadeUp} whileHover={{ y: -10, scale: 1.03 }} className="editions-card p-6 cursor-pointer group">
                  <motion.div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: "rgba(139,92,246,0.15)" }} whileHover={{ rotate: 360, scale: 1.15 }} transition={{ duration: 0.6, type: "spring" }}>
                    <Icon className="w-6 h-6 text-[#8B5CF6]" />
                  </motion.div>
                  <h3 className="text-lg font-bold text-[#F5F7FF] mb-2 group-hover:text-[#8B5CF6] transition-colors">{item.title}</h3>
                  <p className="editions-body text-sm">{item.desc}</p>
                </motion.div>
              );
            })}
          </StaggerReveal>

          <div className="text-center mt-12">
            <Link href="/ai-for-commerce">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Button className="text-white rounded-xl px-8 h-12 font-semibold group editions-btn-primary">
                  Explore AI Capabilities <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            </Link>
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          STICKY SCROLL STORY — Platform Pillars
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollStorySection />

      {/* ══════════════════════════════════════════════════════════════════════
          FEATURES GRID — staggered entrance
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="features" className="py-24 editions-gradient-section">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border" style={{ background: "rgba(59,44,245,0.15)", color: "#3B2CF5", borderColor: "rgba(59,44,245,0.3)" }}>
              Platform Capabilities
            </span>
            <h2 className="editions-heading-xl mb-4">Everything you need to sell at scale</h2>
            <p className="editions-body text-lg">One unified platform replacing dozens of point solutions. Built for the complexity of Indian retail.</p>
          </div>
          <StaggerReveal className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div key={i} variants={fadeUp} whileHover={{ y: -10, scale: 1.02 }} className="editions-card p-7 group cursor-pointer">
                  <motion.div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: "rgba(59,44,245,0.15)" }} whileHover={{ rotate: 360, scale: 1.15 }} transition={{ duration: 0.6, type: "spring" }}>
                    <Icon className="w-6 h-6 text-[#3B2CF5]" />
                  </motion.div>
                  <h3 className="text-lg font-bold text-[#F5F7FF] mb-2 group-hover:text-[#8B5CF6] transition-colors">{f.title}</h3>
                  <p className="editions-body text-sm">{f.desc}</p>
                  <div className="mt-4 flex items-center text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 text-[#8B5CF6]">
                    Learn more <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </motion.div>
              );
            })}
          </StaggerReveal>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          HORIZONTAL SCROLL — Use Cases
         ══════════════════════════════════════════════════════════════════════ */}
      <HorizontalScrollSection />

      {/* ══════════════════════════════════════════════════════════════════════
          PLATFORM TABS — auto-rotate with AnimatePresence
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="platform-tabs" className="py-24 overflow-hidden" style={{ background: "#070A14" }}>
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="editions-heading-xl mb-4">One platform, every channel</h2>
            <p className="editions-body text-lg">Whether you're selling online, in-store, or on a marketplace — JCP keeps it all in sync.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {PLATFORM_TABS.map((t, i) => {
              const Icon = t.icon;
              return (
                <motion.button key={t.id} onClick={() => setActiveTab(i)} className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all" style={activeTab === i ? { background: "#3B2CF5", color: "#F5F7FF" } : { background: "rgba(245,247,255,0.05)", color: "rgba(245,247,255,0.5)", border: "1px solid rgba(245,247,255,0.1)" }} whileHover={{ scale: 1.08, y: -2 }} whileTap={{ scale: 0.95 }}>
                  <Icon className="w-4 h-4" /> {t.label}
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={tab.id} className="grid lg:grid-cols-2 gap-12 items-center" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease: EASE }}>
              <div className="order-2 lg:order-1">
                <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6" style={{ background: "rgba(59,44,245,0.2)", color: "#8B5CF6" }} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                  {tab.label}
                </motion.div>
                <h3 className="text-3xl md:text-4xl font-extrabold text-[#F5F7FF] mb-4 tracking-tight">{tab.headline}</h3>
                <p className="editions-body text-lg mb-8">{tab.sub}</p>
                <ul className="space-y-3 mb-8">
                  {tab.points.map((p, pi) => (
                    <motion.li key={p} className="flex items-center gap-3 text-[#F5F7FF]/80" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + pi * 0.08 }}>
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.15 + pi * 0.08 }}>
                        <CheckCircle2 className="w-5 h-5 shrink-0 text-[#3B2CF5]" />
                      </motion.div>
                      <span className="font-medium">{p}</span>
                    </motion.li>
                  ))}
                </ul>
                <div className="flex items-center gap-6">
                  <motion.div className="editions-card-subtle px-6 py-4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} whileHover={{ scale: 1.05 }}>
                    <div className="text-3xl font-extrabold text-[#F5F7FF]">{tab.stat.value}</div>
                    <div className="text-sm text-[#F5F7FF]/40">{tab.stat.label}</div>
                  </motion.div>
                  <Link href={tab.href}>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                      <Button className="text-white rounded-xl px-6 h-11 group editions-btn-primary">
                        Explore {tab.label} <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </motion.div>
                  </Link>
                </div>
              </div>

              <motion.div className="order-1 lg:order-2 relative" initial={{ opacity: 0, scale: 0.88, rotateY: -8 }} animate={{ opacity: 1, scale: 1, rotateY: 0 }} transition={{ duration: 0.7, ease: EASE }}>
                <TiltCard className="relative" intensity={10}>
                  <div className="rounded-2xl overflow-hidden editions-card" style={{ boxShadow: "0 24px 64px rgba(59,44,245,0.15)" }}>
                    <motion.img src={tab.image} alt={tab.headline} className="w-full h-auto" whileHover={{ scale: 1.04 }} transition={{ duration: 0.5 }} />
                    <motion.div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(105deg, transparent 40%, rgba(59,44,245,0.08) 50%, transparent 60%)" }} animate={{ x: ["-100%", "200%"] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", repeatDelay: 4 }} />
                  </div>
                  <motion.div className="absolute -inset-4 -z-10 rounded-3xl blur-2xl opacity-20" style={{ background: "linear-gradient(135deg, #3B2CF5, transparent)" }} animate={{ scale: [1, 1.05, 1], opacity: [0.15, 0.25, 0.15] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} />
                </TiltCard>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-2 mt-10">
            {PLATFORM_TABS.map((_, i) => (
              <motion.button key={i} onClick={() => setActiveTab(i)} className="h-1.5 rounded-full" animate={{ width: activeTab === i ? "2rem" : "0.375rem", background: activeTab === i ? "#3B2CF5" : "rgba(245,247,255,0.15)" }} whileHover={{ scale: 1.3 }} transition={{ duration: 0.3 }} />
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          VIDEO SECTION
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="video" className="py-24 relative overflow-hidden editions-gradient-section">
        <motion.div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(245,247,255,0.5) 1px, transparent 0)", backgroundSize: "40px 40px" }} />
        <div className="container relative text-center" ref={videoRef}>
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 border" style={{ background: "rgba(245,247,255,0.05)", color: "#F5F7FF", borderColor: "rgba(245,247,255,0.1)" }}>
            Platform Overview
          </span>
          <h2 className="editions-heading-xl mb-4">See JCP in action</h2>
          <p className="editions-body text-lg mb-10 max-w-xl mx-auto">Watch how India's leading brands use JCP to unify their commerce operations and accelerate growth.</p>
          <motion.div className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden editions-card" style={{ boxShadow: "0 24px 64px rgba(59,44,245,0.15)" }} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            {videoOpen ? (
              <iframe className="w-full aspect-video" src="https://www.youtube.com/embed/WWkdeqrfQFU?autoplay=1&rel=0" title="JCP Platform Overview" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            ) : (
              <motion.div className="relative aspect-video flex items-center justify-center cursor-pointer group overflow-hidden" style={{ background: "#0D1117" }} onClick={() => setVideoOpen(true)} whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
                <motion.img src="https://img.youtube.com/vi/WWkdeqrfQFU/maxresdefault.jpg" alt="JCP Demo Video" className="absolute inset-0 w-full h-full object-cover opacity-40" animate={{ scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }} />
                <motion.div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(105deg, transparent 35%, rgba(59,44,245,0.1) 50%, transparent 65%)" }} animate={{ x: ["-100%", "200%"] }} transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", repeatDelay: 2 }} />
                <div className="relative z-10">
                  <motion.div className="absolute inset-0 rounded-full" style={{ background: "rgba(59,44,245,0.3)", width: 80, height: 80 }} animate={{ scale: [1, 1.8, 1.8], opacity: [0.4, 0, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }} />
                  <motion.div className="relative w-20 h-20 rounded-full flex items-center justify-center shadow-2xl" style={{ background: "rgba(245,247,255,0.9)" }} whileHover={{ scale: 1.15, backgroundColor: "rgba(245,247,255,1)" }}>
                    <Play className="w-8 h-8 text-[#070A14] fill-current ml-1" />
                  </motion.div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          AI SECTION — parallax image + stats
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="ai-section" className="py-24" style={{ background: "#070A14" }}>
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 border" style={{ background: "rgba(139,92,246,0.15)", color: "#8B5CF6", borderColor: "rgba(139,92,246,0.3)" }}>
                <motion.div animate={{ rotate: [0, 360] }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }}>
                  <Brain className="w-3.5 h-3.5" />
                </motion.div>
                AI-Powered Commerce
              </span>
              <h2 className="editions-heading-xl mb-6">Intelligence at every touchpoint</h2>
              <p className="editions-body text-lg mb-8">JCP's AI Commerce Engine continuously learns from billions of interactions to deliver hyper-personalised experiences, smarter pricing, and predictive fulfilment.</p>
              <StaggerReveal className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { value: "94%", label: "Recommendation Accuracy" },
                  { value: "2×", label: "Conversion Lift" },
                  { value: "99.2%", label: "Fraud Detection Rate" },
                  { value: "91%", label: "Demand Forecast Accuracy" },
                ].map((s, i) => (
                  <motion.div key={s.label} variants={fadeUp} whileHover={{ y: -6, scale: 1.03 }} className="editions-card-subtle p-5 cursor-pointer">
                    <motion.div className="text-3xl font-extrabold text-[#F5F7FF] mb-1" initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", delay: 0.1 * i }}>
                      {s.value}
                    </motion.div>
                    <div className="text-sm text-[#F5F7FF]/40">{s.label}</div>
                  </motion.div>
                ))}
              </StaggerReveal>
              <Link href="/ai-for-commerce">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                  <Button className="text-white rounded-xl px-6 h-11 group editions-btn-primary">
                    Explore AI Commerce <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>
              </Link>
            </div>

            <motion.div className="relative" initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}>
                <TiltCard className="relative" intensity={10}>
                  <div className="rounded-2xl overflow-hidden editions-card" style={{ boxShadow: "0 24px 64px rgba(139,92,246,0.15)" }}>
                    <motion.img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-ai-optimized_88a54b25.jpg" alt="AI Commerce Engine" className="w-full h-auto" whileHover={{ scale: 1.04 }} transition={{ duration: 0.5 }} />
                    <motion.div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(105deg, transparent 40%, rgba(139,92,246,0.08) 50%, transparent 60%)" }} animate={{ x: ["-100%", "200%"] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", repeatDelay: 3 }} />
                  </div>
                  <motion.div className="absolute -inset-4 -z-10 rounded-3xl blur-2xl" style={{ background: "linear-gradient(135deg, #8B5CF6, transparent)" }} animate={{ scale: [1, 1.05, 1], opacity: [0.1, 0.2, 0.1] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} />
                </TiltCard>
              </motion.div>
              <motion.div className="absolute -right-4 -top-4 editions-card-subtle px-4 py-2 z-10" animate={{ y: [0, -6, 0], rotate: [0, 2, -2, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} whileHover={{ scale: 1.1 }}>
                <span className="text-xs font-bold text-[#8B5CF6]">Gen AI Ready</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          SOCIAL PROOF — Case Studies
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="case-studies" className="py-24 editions-gradient-section">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border" style={{ background: "rgba(59,44,245,0.15)", color: "#3B2CF5", borderColor: "rgba(59,44,245,0.3)" }}>
              <Award className="w-3.5 h-3.5" /> Customer Success
            </span>
            <h2 className="editions-heading-xl mb-4">Trusted by India's biggest brands</h2>
            <p className="editions-body text-lg">See how leading enterprises use JCP to transform their commerce operations.</p>
          </div>
          <StaggerReveal className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CASE_STUDIES.map((cs, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ y: -10, scale: 1.03 }} className="editions-card p-6 cursor-pointer group">
                <div className="flex items-center gap-3 mb-4">
                  <motion.div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm" style={{ background: "linear-gradient(135deg, #3B2CF5, #8B5CF6)" }} whileHover={{ rotate: 12 }} transition={{ type: "spring" }}>
                    {cs.brand.charAt(0)}
                  </motion.div>
                  <h3 className="font-bold text-[#F5F7FF] text-lg group-hover:text-[#8B5CF6] transition-colors">{cs.brand}</h3>
                </div>
                <p className="editions-body text-sm mb-5">{cs.outcome}</p>
                <div className="flex flex-wrap gap-2">
                  {cs.metrics.map((m, mi) => (
                    <motion.span key={mi} className="text-xs font-semibold px-2.5 py-1 rounded-full text-[#F5F7FF]/60" style={{ background: "rgba(245,247,255,0.05)", border: "1px solid rgba(245,247,255,0.1)" }} whileHover={{ scale: 1.1, backgroundColor: "rgba(59,44,245,0.15)", color: "#8B5CF6" }} transition={{ duration: 0.2 }}>
                      {m}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </StaggerReveal>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          TESTIMONIALS — auto-rotate carousel
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="testimonials" className="py-24" style={{ background: "#070A14" }}>
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="editions-heading-xl mb-4">What our customers say</h2>
            <p className="editions-body text-lg">Hear from the teams building the future of commerce with JCP.</p>
          </div>
          <div className="max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div key={activeTestimonial} className="editions-card p-10 relative overflow-hidden" initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.97 }} transition={{ duration: 0.5, ease: EASE }}>
                <motion.div className="absolute top-0 right-0 w-32 h-32 rounded-bl-full opacity-10" style={{ background: "linear-gradient(135deg, #3B2CF5, transparent)" }} animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} />
                <Quote className="w-10 h-10 text-[#3B2CF5]/20 absolute top-8 left-8" />
                <div className="relative z-10">
                  <p className="text-xl text-[#F5F7FF]/80 leading-relaxed mb-8 italic">"{TESTIMONIALS[activeTestimonial].quote}"</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold text-[#F5F7FF]">{TESTIMONIALS[activeTestimonial].name}</div>
                      <div className="text-sm text-[#F5F7FF]/40">{TESTIMONIALS[activeTestimonial].title}</div>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(TESTIMONIALS[activeTestimonial].rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="flex justify-center gap-2 mt-6">
              {TESTIMONIALS.map((_, i) => (
                <motion.button key={i} onClick={() => setActiveTestimonial(i)} className="h-2 rounded-full" animate={{ width: activeTestimonial === i ? "2rem" : "0.5rem", background: activeTestimonial === i ? "#3B2CF5" : "rgba(245,247,255,0.15)" }} whileHover={{ scale: 1.5 }} transition={{ duration: 0.3 }} />
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          ENTERPRISE TRUST
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="enterprise" className="py-24 relative overflow-hidden editions-gradient-section">
        <motion.div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(245,247,255,0.5) 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="container relative">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border" style={{ background: "rgba(59,44,245,0.15)", color: "#3B2CF5", borderColor: "rgba(59,44,245,0.3)" }}>
              <Lock className="w-3.5 h-3.5" /> Enterprise Grade
            </span>
            <h2 className="editions-heading-xl mb-4">Enterprise reliability, without enterprise drag.</h2>
            <p className="editions-body text-lg">Built for scale, security, and speed — so you can focus on growth, not infrastructure.</p>
          </div>

          <StaggerReveal className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ENTERPRISE_TRUST.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div key={i} variants={fadeUp}>
                  <TiltCard className="h-full" intensity={6}>
                    <motion.div className="editions-card p-7 h-full group cursor-pointer" whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
                      <motion.div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: "rgba(59,44,245,0.15)" }} whileHover={{ rotate: 360, scale: 1.15 }} transition={{ duration: 0.6, type: "spring" }}>
                        <Icon className="w-6 h-6 text-[#3B2CF5]" />
                      </motion.div>
                      <h3 className="text-lg font-bold text-[#F5F7FF] mb-2">{item.title}</h3>
                      <p className="editions-body text-sm">{item.desc}</p>
                    </motion.div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </StaggerReveal>

          <div className="mt-12 pt-8" style={{ borderTop: "1px solid rgba(245,247,255,0.08)" }}>
            <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F7FF]/30 mb-6">Compliant & Certified</p>
            <div className="flex justify-center gap-8 flex-wrap">
              {["SOC 2 Type II", "PCI DSS L1", "GDPR", "ISO 27001", "HIPAA Ready"].map((cert, i) => (
                <motion.div key={cert} className="flex items-center gap-2 text-[#F5F7FF]/40 text-sm" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 * i }} whileHover={{ color: "#8B5CF6", scale: 1.05 }}>
                  <Shield className="w-4 h-4" />
                  <span className="font-medium">{cert}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          INTEGRATIONS
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="integrations" className="py-24" style={{ background: "#070A14" }}>
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border" style={{ background: "rgba(0,213,255,0.15)", color: "#00D5FF", borderColor: "rgba(0,213,255,0.3)" }}>
              <Puzzle className="w-3.5 h-3.5" /> 500+ Integrations
            </span>
            <h2 className="editions-heading-xl mb-4">Connects with your entire stack</h2>
            <p className="editions-body text-lg">Pre-built connectors for payments, logistics, ERP, CRM, and marketing — ready to plug in on day one.</p>
          </div>
          <StaggerReveal className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {INTEGRATIONS.map((intg, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ y: -8, scale: 1.08 }} className="flex flex-col items-center justify-center p-4 rounded-2xl editions-card-subtle cursor-pointer">
                <motion.div className="w-10 h-10 rounded-xl flex items-center justify-center mb-2" style={{ background: "rgba(245,247,255,0.05)", border: "1px solid rgba(245,247,255,0.08)" }} whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                  <Code2 className="w-5 h-5 text-[#F5F7FF]/40" />
                </motion.div>
                <span className="text-xs font-semibold text-[#F5F7FF]/70 text-center leading-tight">{intg.name}</span>
                <span className="text-[10px] text-[#F5F7FF]/30 mt-0.5">{intg.category}</span>
              </motion.div>
            ))}
          </StaggerReveal>
          <div className="text-center mt-8">
            <Link href="/extension-ecosystem">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Button variant="outline" className="border-[#F5F7FF]/15 text-[#F5F7FF]/60 rounded-xl px-6 hover:border-[#8B5CF6] hover:text-[#8B5CF6] transition-colors">
                  View all integrations <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </motion.div>
            </Link>
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          EDITIONS BANNER
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="editions" className="py-20 relative overflow-hidden editions-gradient-section">
        <div className="absolute inset-0 pointer-events-none">
          <motion.div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: "rgba(59,44,245,0.1)" }} animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }} />
          <motion.div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: "rgba(0,213,255,0.08)" }} animate={{ x: [0, -40, 0], y: [0, 30, 0], scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }} />
        </div>
        <div className="container relative">
          <div className="text-center mb-12">
            <h2 className="editions-heading-xl mb-4">What's new in JCP</h2>
            <p className="editions-body text-lg max-w-xl mx-auto">Explore the latest product launches and feature updates across our platform.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { year: "2025", tag: "Latest", desc: "150+ new features including Gen AI, Sell Everywhere, and advanced analytics.", href: "/editions-2025", color: "#3B2CF5" },
              { year: "2024", tag: "Previous", desc: "Foundational upgrades to catalog, checkout, fulfilment, and marketing.", href: "/editions-2024", color: "#00D5FF" },
            ].map((ed, i) => (
              <motion.div key={ed.year} initial={{ opacity: 0, x: i === 0 ? -40 : 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE, delay: i * 0.15 }}>
                <Link href={ed.href}>
                  <TiltCard className="group relative" intensity={6}>
                    <motion.div className="editions-card p-8 cursor-pointer" whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
                      <motion.span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-4 text-white" style={{ background: ed.color }} whileHover={{ scale: 1.1 }}>
                        <motion.div animate={{ rotate: [0, 360] }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }}>
                          <Sparkles className="w-3 h-3" />
                        </motion.div>
                        Editions {ed.year} — {ed.tag}
                      </motion.span>
                      <h3 className="text-2xl font-extrabold text-[#F5F7FF] mb-3">What's new in {ed.year}</h3>
                      <p className="editions-body mb-6">{ed.desc}</p>
                      <div className="flex items-center gap-2 text-[#F5F7FF] font-semibold group-hover:gap-3 transition-all">
                        Explore Editions {ed.year} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </motion.div>
                  </TiltCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          BLOG
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="blog" className="py-24" style={{ background: "#070A14" }}>
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border" style={{ background: "rgba(59,44,245,0.15)", color: "#3B2CF5", borderColor: "rgba(59,44,245,0.3)" }}>
                Insights
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#F5F7FF] tracking-tight">Latest from our blog</h2>
            </div>
            <div className="hidden md:flex gap-2">
              <motion.button onClick={() => setBlogIndex(Math.max(0, blogIndex - 1))} disabled={blogIndex === 0} className="w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-30 transition-colors" style={{ border: "1px solid rgba(245,247,255,0.15)" }} whileHover={{ scale: 1.1, backgroundColor: "rgba(245,247,255,0.05)" }} whileTap={{ scale: 0.9 }}>
                <ChevronLeft className="w-4 h-4 text-[#F5F7FF]/60" />
              </motion.button>
              <motion.button onClick={() => setBlogIndex(Math.min(blogPosts.length - 3, blogIndex + 1))} disabled={blogIndex >= blogPosts.length - 3} className="w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-30 transition-colors" style={{ border: "1px solid rgba(245,247,255,0.15)" }} whileHover={{ scale: 1.1, backgroundColor: "rgba(245,247,255,0.05)" }} whileTap={{ scale: 0.9 }}>
                <ChevronRight className="w-4 h-4 text-[#F5F7FF]/60" />
              </motion.button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.slice(blogIndex, blogIndex + 3).map((post: any, i: number) => (
              <motion.div key={post.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6, ease: EASE }}>
                <Link href={post.slug ? `/blog/${post.slug}` : "/blog"}>
                  <motion.div whileHover={{ y: -10 }} transition={{ duration: 0.3 }}>
                    <Card className="group editions-card overflow-hidden cursor-pointer h-full border-0">
                      <div className="h-44 flex items-center justify-center overflow-hidden relative" style={{ background: "linear-gradient(135deg, rgba(59,44,245,0.2), rgba(139,92,246,0.1))" }}>
                        {post.featuredImageUrl ? (
                          <motion.img src={post.featuredImageUrl} alt={post.title} className="w-full h-full object-cover" whileHover={{ scale: 1.1 }} transition={{ duration: 0.6 }} />
                        ) : (
                          <motion.div className="flex flex-col items-center gap-2 opacity-40" whileHover={{ scale: 1.1, opacity: 0.6 }} transition={{ duration: 0.3 }}>
                            <BarChart3 className="w-10 h-10 text-[#F5F7FF]/40" />
                            <span className="text-xs font-medium text-[#F5F7FF]/40 uppercase tracking-widest">{post.category}</span>
                          </motion.div>
                        )}
                        <motion.div className="absolute bottom-0 inset-x-0 h-1" style={{ background: "linear-gradient(to right, #3B2CF5, #8B5CF6, transparent)" }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }} />
                      </div>
                      <CardContent className="p-5">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "rgba(59,44,245,0.15)", color: "#8B5CF6" }}>{post.category}</span>
                          <span className="text-xs text-[#F5F7FF]/30">{post.date}</span>
                          {post.readTime && <span className="text-xs text-[#F5F7FF]/30">{post.readTime} min read</span>}
                        </div>
                        <h3 className="font-bold text-[#F5F7FF] mb-2 group-hover:text-[#8B5CF6] transition-colors line-clamp-2">{post.title}</h3>
                        <p className="text-sm text-[#F5F7FF]/50 line-clamp-2">{post.excerpt}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/blog">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Button variant="outline" className="border-[#F5F7FF]/15 text-[#F5F7FF]/60 rounded-xl px-6 hover:border-[#8B5CF6] hover:text-[#8B5CF6] transition-colors">
                  View All Articles <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </motion.div>
            </Link>
          </div>
        </div>
      </ScrollReveal>

      {/* ══════════════════════════════════════════════════════════════════════
          FINAL CTA
         ══════════════════════════════════════════════════════════════════════ */}
      <ScrollReveal id="cta" className="py-28 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #3B2CF5, #8B5CF6)" }}>
          <motion.div className="absolute -top-20 -right-20 w-80 h-80 rounded-full blur-3xl" style={{ background: "rgba(255,255,255,0.1)" }} animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.25, 0.1], x: [0, 30, 0], y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }} />
          <motion.div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full blur-3xl" style={{ background: "rgba(0,213,255,0.15)" }} animate={{ scale: [1, 1.4, 1], opacity: [0.1, 0.2, 0.1], x: [0, -20, 0], y: [0, 30, 0] }} transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }} />
          <motion.div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} animate={{ backgroundPosition: ["0px 0px", "32px 32px"] }} transition={{ repeat: Infinity, duration: 15, ease: "linear" }} />
        </div>
        <div className="container relative text-center">
          <motion.h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            Ready to modernise your commerce with AI?
          </motion.h2>
          <motion.p className="text-white/80 text-xl mb-10 max-w-xl mx-auto" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1, ease: EASE }}>
            Join 100+ enterprise brands already scaling with JCP. Get a personalised demo tailored to your business.
          </motion.p>
          <motion.div className="flex flex-wrap justify-center gap-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2, ease: EASE }}>
            <Link href="/contact-us">
              <motion.div whileHover={{ scale: 1.08, y: -3 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="bg-white font-bold px-10 h-14 rounded-xl shadow-xl text-base" style={{ color: "#3B2CF5" }}>
                  Request a Demo <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            </Link>
            <Link href="/contact-us">
              <motion.div whileHover={{ scale: 1.08, y: -3 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 font-semibold px-10 h-14 rounded-xl text-base">
                  Talk to an Expert
                </Button>
              </motion.div>
            </Link>
          </motion.div>
          <motion.p className="text-white/50 text-sm mt-6" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
            No credit card required · Dedicated onboarding support · Go live in weeks
          </motion.p>
        </div>
      </ScrollReveal>
    </SiteLayout>
  );
}
