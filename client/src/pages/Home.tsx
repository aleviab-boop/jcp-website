import { useState, useMemo } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SiteLayout from "@/components/SiteLayout";
import { trpc } from "@/lib/trpc";
import {
  ArrowRight,
  Play,
  ShoppingCart,
  Store,
  ClipboardList,
  BookOpen,
  Megaphone,
  Database,
  Users,
  Shield,
  Layers,
  Zap,
  Globe,
  BarChart3,
  Package,
  Truck,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

/* ─── Tab image map ────────────────────────────────────────────────── */
const TAB_IMAGES: Record<string, string> = {
  "eCommerce": "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-ecommerce-tab-Ph7BaBPGoErSCiXDNTwYCe.webp",
  "Brick & Mortar": "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-instore-tab-Bg9VRKX3ygd8A5c6NVZBsV.webp",
  "Order Management": "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-order-management-P4m5kArc9ZZsnMJhBD93yP.webp",
  "Catalog": "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-catalog-tab-QRQybiWzqR75bAkYrQSpaw.webp",
  "Marketing": "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-marketing-tab-o7RzEnUxZAU9sb3xVKCWn3.webp",
};

const HERO_DASHBOARD = "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-hero-dashboard-93gjJgq5HnoBWmNaCRizWt.webp";
const METRICS_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-metrics-bg-5P3GnidGCdtL5vDtdwB4gM.webp";
const AI_COMMERCE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-ai-commerce-YfeqQHFBDZmRVCNWHQnmym.webp";

/* ─── Icon Map for dynamic content ────────────────────────────────── */
const iconMap: Record<string, any> = {
  ShoppingCart, Store, ClipboardList, BookOpen, Megaphone,
  Database, Users, Shield, Layers, Zap, Globe, BarChart3,
  Package, Truck, "shopping-cart": ShoppingCart, "store": Store,
  "clipboard": ClipboardList, "book": BookOpen, "megaphone": Megaphone,
  "database": Database, "users": Users, "shield": Shield,
  "layers": Layers, "zap": Zap, "globe": Globe, "chart": BarChart3,
  "package": Package, "truck": Truck,
};

/* ─── Fallback Static Data ────────────────────────────────────────── */
const fallbackHero: Record<string, any> = {
  title: "The Commerce Platform for",
  highlight: "Enterprise Scale",
  subtitle: "Power your retail transformation with AI-driven commerce solutions. From online storefronts to in-store experiences, manage everything from a single unified platform.",
  badge: "Editions 2025 Now Live",
  stats: [
    { value: "100+", label: "Brands Powered" },
    { value: "150+", label: "Integrations" },
    { value: "99.9%", label: "Uptime SLA" },
    { value: "24/7", label: "Expert Support" },
  ],
};

const fallbackProductTabs: Record<string, any>[] = [
  { name: "eCommerce", title: "End-to-End eCommerce Solutions", description: "Launch and scale your online store with a unified commerce platform.", features: ["Multi-storefront management", "AI-powered recommendations", "Seamless payment integrations", "Mobile-first storefronts", "Real-time inventory sync"], link: "/ecommerce-solutions" },
  { name: "Brick & Mortar", title: "Transform In-Store Experiences", description: "Bridge the gap between online and offline retail.", features: ["Smart checkout with mobile POS", "Buy Online, Pick Up In Store", "Virtual try-ons and endless aisle", "Store-to-door fulfillment", "Real-time store analytics"], link: "/in-store-commerce" },
  { name: "Order Management", title: "Intelligent Order Orchestration", description: "Streamline order workflows from placement to delivery.", features: ["Rule-based order routing", "Multi-warehouse fulfillment", "Real-time order tracking", "Automated returns processing", "SLA compliance monitoring"], link: "/order-management-system" },
  { name: "Catalog", title: "Master Your Product Catalog", description: "Manage millions of SKUs effortlessly with AI.", features: ["AI-powered categorization", "Bulk import/export", "Rich media management", "Multi-language support", "Product lifecycle management"], link: "/catalog-management" },
  { name: "Marketing", title: "Drive Growth with Smart Marketing", description: "Create targeted campaigns and recover abandoned carts.", features: ["Campaign management with A/B testing", "Dynamic pricing engine", "Abandoned cart recovery", "Customer segmentation", "Performance analytics"], link: "/marketing-and-promotions" },
];

const fallbackServices: Record<string, any>[] = [
  { name: "Master Data Hub", description: "Centralized data management across all channels.", icon: "Database", link: "/ai-for-commerce" },
  { name: "Unified Customer Data", description: "360-degree customer profiles combining online and offline.", icon: "Users", link: "/ai-for-commerce" },
  { name: "Seller Central", description: "Comprehensive seller management portal.", icon: "Shield", link: "/ecommerce-solutions" },
  { name: "Extension Ecosystem", description: "100+ pre-built integrations and developer APIs.", icon: "Layers", link: "/ecommerce-solutions" },
  { name: "AI Commerce Engine", description: "ML models powering search, recommendations, pricing.", icon: "Zap", link: "/ai-for-commerce" },
  { name: "Global Commerce", description: "Multi-currency, multi-language cross-border capabilities.", icon: "Globe", link: "/global-commerce" },
];

const brandNames = [
  "JioMart", "Tira", "Urban Ladder", "7-Eleven", "Azorte", "Swadesh",
  "FreshPik", "ONDC", "Reliance Digital", "Netmeds", "Ajio", "Zivame",
  "Clovia", "Bewakoof", "Lenskart", "Nykaa", "Pepperfry", "FirstCry",
  "Myntra", "Flipkart", "BigBasket", "Dunzo", "PharmEasy", "Croma",
];

/* ─── Home Page Component ─────────────────────────────────────────── */
export default function Home() {
  const [activeTab, setActiveTab] = useState(0);
  const [blogIndex, setBlogIndex] = useState(0);

  const { data: sections } = trpc.content.getHomepageSections.useQuery();
  const { data: blogData } = trpc.content.getBlogPosts.useQuery({ page: 1, limit: 6 });
  const { data: trustedBrandsData } = trpc.trustedBrands.list.useQuery();

  const hero = useMemo((): Record<string, any> => {
    const s = sections?.find((s: any) => s.sectionKey === "hero");
    return (s?.contentJson as Record<string, any>) || fallbackHero;
  }, [sections]);

  const productTabs = useMemo(() => {
    const s = sections?.find((s: any) => s.sectionKey === "product_tabs");
    const data = s?.contentJson;
    return Array.isArray(data) && data.length > 0 ? data : fallbackProductTabs;
  }, [sections]);

  const services = useMemo(() => {
    const s = sections?.find((s: any) => s.sectionKey === "services");
    const data = s?.contentJson;
    return Array.isArray(data) && data.length > 0 ? data : fallbackServices;
  }, [sections]);

  const extensions = useMemo((): Record<string, any> => {
    const s = sections?.find((s: any) => s.sectionKey === "extensions");
    return (s?.contentJson as Record<string, any>) || { title: "100+ Brands Empowered", subtitle: "Join the growing ecosystem of leading brands.", count: "100+", categories: [] };
  }, [sections]);

  const cta = useMemo((): Record<string, any> => {
    const s = sections?.find((s: any) => s.sectionKey === "cta");
    return (s?.contentJson as Record<string, any>) || { title: "Ready to Transform Your Commerce?", subtitle: "Join 100+ enterprise brands that trust Jio Commerce.", primaryButton: "Request a Demo", secondaryButton: "View Pricing" };
  }, [sections]);

  const blogPosts = useMemo(() => {
    if (blogData?.posts && blogData.posts.length > 0) {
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
      { title: "The Future of Unified Commerce in 2025", category: "Industry Trends", date: "Mar 20, 2025", excerpt: "How AI and omnichannel strategies are reshaping the retail landscape.", slug: "" },
      { title: "How BOPIS is Transforming Retail Fulfillment", category: "Fulfillment", date: "Mar 18, 2025", excerpt: "Buy Online, Pick Up In Store is becoming the preferred fulfillment method.", slug: "" },
      { title: "AI-Powered Catalog Management: A Deep Dive", category: "Technology", date: "Mar 15, 2025", excerpt: "Leveraging machine learning to automate product categorization.", slug: "" },
      { title: "Building Resilient Supply Chains", category: "Supply Chain", date: "Mar 12, 2025", excerpt: "How real-time inventory visibility prevents stockouts and overstock.", slug: "" },
      { title: "The Rise of Composable Commerce", category: "Architecture", date: "Mar 10, 2025", excerpt: "Why leading brands are adopting modular, API-first commerce platforms.", slug: "" },
    ];
  }, [blogData]);

  const activeProduct = productTabs[activeTab] || productTabs[0];
  const activeTabImage = TAB_IMAGES[activeProduct.name] || TAB_IMAGES["eCommerce"];

  return (
    <SiteLayout>
      {/* ── Hero Section ─────────────────────────────────────────────── */}
      <section className="jio-gradient-hero text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(79,70,229,0.3)_0%,_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(20,184,166,0.15)_0%,_transparent_50%)]" />
        <div className="container relative py-20 md:py-28 lg:py-36">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/10 border border-white/20 mb-6">
                <Sparkles className="w-3 h-3 mr-1.5" /> {hero.badge}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
                {hero.title}{" "}
                <span className="bg-gradient-to-r from-jio-teal to-jio-blue bg-clip-text text-transparent">
                  {hero.highlight}
                </span>
              </h1>
              <p className="text-lg text-white/70 mb-8 max-w-xl leading-relaxed">
                {hero.subtitle}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact-us">
                  <Button size="lg" className="bg-jio-blue hover:bg-jio-blue/90 text-white gap-2 shadow-lg shadow-jio-blue/30 h-12 px-6">
                    Get Started <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent gap-2 h-12 px-6">
                  <Play className="w-4 h-4" /> Watch Demo
                </Button>
              </div>
            </div>
            {/* Hero graphic — branded JCP dashboard illustration */}
            <div className="hidden lg:block">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                <img
                  src={HERO_DASHBOARD}
                  alt="Jio Commerce Platform Dashboard"
                  className="w-full h-auto object-cover"
                  loading="eager"
                />
                {/* Overlay gradient to blend bottom edge into section */}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0a0f28] to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Hero Video ───────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-jio-blue/10 text-jio-blue mb-4">
              Platform Overview
            </span>
            <h2 className="jio-heading-lg text-foreground mb-4">
              See Jio Commerce Platform in Action
            </h2>
            <p className="jio-body text-muted-foreground">
              Watch how leading enterprises use JCP to unify their commerce operations across every channel.
            </p>
          </div>
          <div className="relative mx-auto max-w-4xl rounded-2xl overflow-hidden shadow-2xl ring-1 ring-border/50">
            <div className="aspect-video">
              <iframe
                src="https://www.youtube.com/embed/WWkdeqrfQFU?rel=0&modestbranding=1&color=white"
                title="Jio Commerce Platform — Overview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Trusted By ───────────────────────────────────────────────── */}
      <section className="py-10 border-b border-border/50 bg-secondary/30 overflow-hidden">
        <div className="container">
          <p className="text-center text-xs font-medium text-muted-foreground uppercase tracking-wider mb-8">
            Trusted by leading brands worldwide
          </p>
        </div>
        {(() => {
          const brands = trustedBrandsData && trustedBrandsData.length > 0
            ? trustedBrandsData
            : brandNames.map(n => ({ name: n, logoUrl: null, websiteUrl: null, id: n }));
          const BrandCard = ({ brand, suffix }: { brand: any; suffix: string }) => (
            <a
              key={`${brand.id}-${suffix}`}
              href={brand.websiteUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-12 px-5 rounded-lg bg-background border border-border/50 hover:border-jio-blue/30 hover:shadow-sm transition-all duration-200 shrink-0"
              aria-hidden={suffix === 'clone' ? 'true' : undefined}
            >
              {brand.logoUrl ? (
                <img
                  src={brand.logoUrl}
                  alt={brand.name}
                  className="h-7 w-auto max-w-[100px] object-contain"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden'); }}
                />
              ) : null}
              <span className={`text-xs font-semibold text-muted-foreground ${brand.logoUrl ? 'hidden' : ''}`}>{brand.name}</span>
            </a>
          );
          return (
            <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
              <div className="flex gap-6 animate-marquee">
                {brands.map((brand: any) => <BrandCard key={`${brand.id}-orig`} brand={brand} suffix="orig" />)}
                {brands.map((brand: any) => <BrandCard key={`${brand.id}-clone`} brand={brand} suffix="clone" />)}
              </div>
            </div>
          );
        })()}
      </section>

      {/* ── Product Tabs ─────────────────────────────────────────────── */}
      <section className="jio-section bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-jio-blue/10 text-jio-blue mb-4">
              Platform
            </span>
            <h2 className="jio-heading-lg text-foreground mb-4">
              One Platform, Every Commerce Need
            </h2>
            <p className="jio-body text-muted-foreground">
              From online storefronts to physical retail, manage your entire commerce ecosystem from a single unified platform.
            </p>
          </div>

          <div className="flex overflow-x-auto gap-1 mb-8 p-1 bg-secondary/50 rounded-xl max-w-fit mx-auto">
            {productTabs.map((tab: any, idx: number) => {
              const Icon = iconMap[tab.icon] || iconMap[tab.name] || ShoppingCart;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                    activeTab === idx
                      ? "bg-jio-blue text-white shadow-md"
                      : "text-muted-foreground hover:text-foreground hover:bg-background"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.name}
                </button>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="jio-heading-md text-foreground mb-4">{activeProduct.title}</h3>
              <p className="jio-body text-muted-foreground mb-6">{activeProduct.description}</p>
              <ul className="space-y-3 mb-8">
                {(activeProduct.features || []).map((f: string) => (
                  <li key={f} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-jio-teal shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <Link href={activeProduct.link || activeProduct.href || "#"}>
                <Button className="bg-jio-blue hover:bg-jio-blue/90 text-white gap-2">
                  Explore {activeProduct.name} <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            {/* Branded tab illustration */}
            <div className="relative rounded-2xl overflow-hidden shadow-xl ring-1 ring-border/50 bg-[#0a0f28]">
              <img
                key={activeProduct.name}
                src={activeTabImage}
                alt={`${activeProduct.name} platform illustration`}
                className="w-full h-auto object-cover transition-opacity duration-300"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── AI Commerce Engine Feature ───────────────────────────────── */}
      <section className="jio-section bg-secondary/30 overflow-hidden">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Branded AI illustration */}
            <div className="relative rounded-2xl overflow-hidden shadow-xl ring-1 ring-border/50 order-2 lg:order-1">
              <img
                src={AI_COMMERCE}
                alt="AI Commerce Engine — neural network visualization"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
            <div className="order-1 lg:order-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-jio-teal/10 text-jio-teal mb-4">
                AI-Powered Commerce
              </span>
              <h2 className="jio-heading-lg text-foreground mb-4">
                Intelligence at Every Touchpoint
              </h2>
              <p className="jio-body text-muted-foreground mb-6">
                JCP's AI Commerce Engine continuously learns from billions of interactions to deliver hyper-personalized experiences, smarter pricing, and predictive fulfillment.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { label: "Recommendation Accuracy", value: "94%" },
                  { label: "Conversion Lift", value: "2×" },
                  { label: "Fraud Detection Rate", value: "99.2%" },
                  { label: "Demand Forecast Accuracy", value: "91%" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-background rounded-xl p-4 border border-border/50 shadow-sm">
                    <p className="text-2xl font-extrabold text-jio-blue mb-1">{stat.value}</p>
                    <p className="text-xs text-muted-foreground leading-snug">{stat.label}</p>
                  </div>
                ))}
              </div>
              <Link href="/ai-for-commerce">
                <Button className="bg-jio-teal hover:bg-jio-teal/90 text-white gap-2">
                  Explore AI Commerce <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Central Services ─────────────────────────────────────────── */}
      <section className="jio-section bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-jio-teal/10 text-jio-teal mb-4">
              Core Services
            </span>
            <h2 className="jio-heading-lg text-foreground mb-4">
              Central Services That Power Everything
            </h2>
            <p className="jio-body text-muted-foreground">
              A robust foundation of shared services that connect every part of your commerce ecosystem.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service: any) => {
              const Icon = iconMap[service.icon] || Database;
              return (
                <Card key={service.name} className="group hover:shadow-lg transition-all duration-300 border-border/50 bg-background overflow-hidden">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-jio-blue/10 flex items-center justify-center mb-4 group-hover:bg-jio-blue group-hover:text-white transition-all duration-300">
                      <Icon className="w-6 h-6 text-jio-blue group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{service.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{service.description}</p>
                    <Link href={service.link || "#"} className="inline-flex items-center text-sm font-medium text-jio-blue hover:underline gap-1">
                      Explore <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Extensions Gallery ───────────────────────────────────────── */}
      <section className="jio-section bg-secondary/30 overflow-hidden">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-jio-gold/10 text-jio-gold mb-4">
              Ecosystem
            </span>
            <h2 className="jio-heading-lg text-foreground mb-4">
              {extensions.title || "100+ Brands Empowered"}
            </h2>
            <p className="jio-body text-muted-foreground">
              {extensions.subtitle || "Join the growing ecosystem of leading brands."}
            </p>
          </div>
        </div>
        {(() => {
          const brands = trustedBrandsData && trustedBrandsData.length > 0
            ? trustedBrandsData
            : brandNames.map(n => ({ name: n, logoUrl: null, websiteUrl: null, id: n }));
          const half = Math.ceil(brands.length / 2);
          const row1 = brands.slice(0, half);
          const row2 = brands.slice(half);
          const BrandTile = ({ brand, suffix }: { brand: any; suffix: string }) => (
            <a
              key={`${brand.id}-${suffix}`}
              href={brand.websiteUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-col items-center justify-center gap-1.5 w-28 h-20 rounded-xl bg-background border border-border/50 hover:border-jio-blue/30 hover:shadow-md transition-all duration-200 shrink-0 p-3"
            >
              {brand.logoUrl ? (
                <img
                  src={brand.logoUrl}
                  alt={brand.name}
                  className="h-7 w-auto max-w-[80px] object-contain"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden'); }}
                />
              ) : null}
              <span className={`text-xs font-semibold text-muted-foreground text-center leading-tight ${brand.logoUrl ? 'hidden' : ''}`}>{brand.name}</span>
            </a>
          );
          return (
            <div className="space-y-4">
              <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                <div className="flex gap-4 animate-marquee">
                  {row1.map((b: any) => <BrandTile key={`${b.id}-r1`} brand={b} suffix="r1" />)}
                  {row1.map((b: any) => <BrandTile key={`${b.id}-r1c`} brand={b} suffix="r1c" />)}
                </div>
              </div>
              <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                <div className="flex gap-4 animate-marquee-reverse">
                  {row2.map((b: any) => <BrandTile key={`${b.id}-r2`} brand={b} suffix="r2" />)}
                  {row2.map((b: any) => <BrandTile key={`${b.id}-r2c`} brand={b} suffix="r2c" />)}
                </div>
              </div>
            </div>
          );
        })()}
      </section>

      {/* ── Metrics ──────────────────────────────────────────────────── */}
      <section
        className="jio-section text-white relative overflow-hidden"
        style={{ backgroundImage: `url(${METRICS_BG})`, backgroundSize: "cover", backgroundPosition: "center" }}
      >
        {/* Dark overlay to ensure text readability */}
        <div className="absolute inset-0 bg-[#0a0f28]/75" />
        <div className="container relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "100+", label: "Enterprise Brands", color: "text-jio-teal" },
              { value: "150+", label: "Integrations", color: "text-jio-gold" },
              { value: "1B+", label: "Orders Processed", color: "text-jio-blue" },
              { value: "99.9%", label: "Platform Uptime", color: "text-white" },
            ].map((m) => (
              <div key={m.label} className="group">
                <p className={`text-4xl md:text-5xl font-extrabold mb-2 ${m.color}`}>{m.value}</p>
                <p className="text-sm text-white/60">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Blog Carousel ────────────────────────────────────────────── */}
      <section className="jio-section bg-background">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-jio-blue/10 text-jio-blue mb-4">
                Insights
              </span>
              <h2 className="jio-heading-lg text-foreground">Latest from Our Blog</h2>
            </div>
            <div className="hidden md:flex gap-2">
              <button
                onClick={() => setBlogIndex(Math.max(0, blogIndex - 1))}
                disabled={blogIndex === 0}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-accent disabled:opacity-30 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setBlogIndex(Math.min(blogPosts.length - 3, blogIndex + 1))}
                disabled={blogIndex >= blogPosts.length - 3}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-accent disabled:opacity-30 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.slice(blogIndex, blogIndex + 3).map((post: any, i: number) => {
              // Cycle through branded gradient patterns for posts without featured images
              const gradients = [
                "from-jio-blue/20 via-jio-navy/40 to-jio-teal/20",
                "from-jio-teal/20 via-jio-navy/40 to-jio-blue/20",
                "from-jio-gold/10 via-jio-navy/40 to-jio-blue/20",
              ];
              return (
                <Link key={post.title} href={post.slug ? `/blog/${post.slug}` : "/blog"}>
                  <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 overflow-hidden cursor-pointer h-full">
                    <div className={`h-44 bg-gradient-to-br ${gradients[i % 3]} flex items-center justify-center overflow-hidden relative`}>
                      {post.featuredImageUrl ? (
                        <img src={post.featuredImageUrl} alt={post.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="flex flex-col items-center gap-2 opacity-40">
                          <BarChart3 className="w-10 h-10 text-jio-blue" />
                          <span className="text-xs font-medium text-jio-blue uppercase tracking-widest">{post.category}</span>
                        </div>
                      )}
                      {/* Subtle brand accent line at bottom */}
                      <div className="absolute bottom-0 inset-x-0 h-0.5 bg-gradient-to-r from-jio-blue via-jio-teal to-transparent" />
                    </div>
                    <CardContent className="p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs font-medium text-jio-blue bg-jio-blue/10 px-2 py-0.5 rounded-full">
                          {post.category}
                        </span>
                        <span className="text-xs text-muted-foreground">{post.date}</span>
                        {post.readTime && (
                          <span className="text-xs text-muted-foreground">{post.readTime} min read</span>
                        )}
                      </div>
                      <h3 className="font-semibold text-foreground mb-2 group-hover:text-jio-blue transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Link href="/blog">
              <Button variant="outline" className="gap-2">
                View All Articles <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA Section ──────────────────────────────────────────────── */}
      <section className="jio-section jio-gradient-blue text-white">
        <div className="container text-center">
          <h2 className="jio-heading-lg text-white mb-4">{cta.title}</h2>
          <p className="jio-body text-white/70 mb-8 max-w-2xl mx-auto">{cta.subtitle}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/contact-us">
              <Button size="lg" className="bg-white text-jio-blue hover:bg-white/90 gap-2 shadow-lg h-12 px-6">
                {cta.primaryButton} <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent h-12 px-6">
                {cta.secondaryButton}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
