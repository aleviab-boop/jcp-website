import SiteLayout from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight, Sparkles, Palette, Package, Globe, ShoppingCart,
  Zap, BarChart3, Code2, Truck, Image, Star, ChevronRight,
  Search, Shield, CreditCard, Layers, MapPin, RefreshCw
} from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

const pillars = [
  {
    id: "create",
    label: "Create Without Limits",
    color: "bg-blue-50 border-blue-200",
    accent: "text-blue-600",
    badgeColor: "bg-blue-100 text-blue-700",
    icon: Palette,
    subtitle: "Set up your online store in minutes with our easy-to-use e-commerce website builder — secure, SEO-friendly, and easy to establish a strong online identity",
    features: [
      {
        icon: Palette,
        title: "Dream it, Theme it!",
        description: "Build your dream online store easily, no coding needed. Choose from a curated collection of theme templates. Themes for every style, customizable storefront, responsive website, and user-friendly navigation.",
        tags: ["No-code Themes", "Responsive Design", "Fast & Secure Checkout"],
      },
      {
        icon: Layers,
        title: "Versatile Page Builder",
        description: "Upgrade your website's appearance across devices with a sleek, React-based page builder. Build any page, live click-to-build interface, global components, interactive buying guide, and built-in add-ons.",
        tags: ["Live Builder", "Global Components", "Buying Guide"],
      },
      {
        icon: Code2,
        title: "Advanced E-Commerce",
        description: "Headless API suites for easy integrations with ERP, POS, storefront, and any channel like Instagram and WhatsApp. Video Commerce with shoppable product cards. Commerce Gamification with mini-games.",
        tags: ["Headless APIs", "Video Commerce", "Gamification"],
      },
      {
        icon: Code2,
        title: "Developers Hub",
        description: "Sandbox for isolated developer playgrounds, server-side logic customization with serverless code, comprehensive APIs & SDKs, and a community forum for knowledge sharing.",
        tags: ["Sandbox", "Serverless", "APIs & SDKs"],
      },
      {
        icon: Search,
        title: "Search Engine Optimisation",
        description: "Boost your website's SEO with strategic meta tags, XML sitemaps, Schema listings, and self-canonical tags for optimal visibility and ranking in search engines.",
        tags: ["Meta Tags", "XML Sitemap", "Schema Listing"],
      },
      {
        icon: Zap,
        title: "Extension Marketplace",
        description: "Build custom extensions for complete control over your website's functionality. Access both public and private extensions for flexibility and security in theme enhancements.",
        tags: ["Custom Extensions", "Public & Private", "Theme Enhancements"],
      },
    ],
  },
  {
    id: "catalog",
    label: "Product & Catalog",
    color: "bg-purple-50 border-purple-200",
    accent: "text-purple-600",
    badgeColor: "bg-purple-100 text-purple-700",
    icon: Package,
    subtitle: "Showcase products at their best with customization and eye-catching details to grab shopper's attention",
    features: [
      {
        icon: Package,
        title: "Dynamic Catalog Enhancement",
        description: "Product Bundles, Combos, real-time stock status, Made to Order, Compare Products, and Product Tags. Optimize content presentation for improved user engagement.",
        tags: ["Product Bundles", "Made to Order", "Compare Products"],
      },
      {
        icon: Layers,
        title: "Diverse Variant Choices",
        description: "Hex support and Color Picker for richer product display. Up to 80 variants per product. Strategic Virtual Bundles. Multi-variant support with color swatch tiles on the storefront.",
        tags: ["80 Variants", "Color Swatches", "Virtual Bundles"],
      },
      {
        icon: RefreshCw,
        title: "Inventory Pro",
        description: "Real-time integrations with Unicommerce, Vinculum, Ginesys, Browntape, and more. Quantity rules, discount timers, expirable inventory settings, and location buffers.",
        tags: ["Real-time Sync", "Discount Timers", "Expirable Inventory"],
      },
      {
        icon: Image,
        title: "Digital Asset Management",
        description: "Bulk image transformations, smart automation with ML/AI, global CDN for lightning-fast delivery, and API workflows for image optimization and uniformity.",
        tags: ["Bulk Transform", "Smart Automation", "Global CDN"],
      },
      {
        icon: Star,
        title: "AR/VR Product Visualization",
        description: "Virtual Try-On with AR face-tracking, 3D Catalog Experience with interactive viewer, Match My Makeup shade finder, and Video Consultation with Beauty Advisors.",
        tags: ["Virtual Try-On", "3D Catalog", "Video Consultation"],
      },
    ],
  },
  {
    id: "checkout",
    label: "Checkout & Payments",
    color: "bg-green-50 border-green-200",
    accent: "text-green-600",
    badgeColor: "bg-green-100 text-green-700",
    icon: ShoppingCart,
    subtitle: "Simplify your buying process with advanced optimized checkout features for a stress-free purchasing journey",
    features: [
      {
        icon: ShoppingCart,
        title: "Optimized Checkout",
        description: "Skip-the-cart express checkout, Guest Checkout without account required, Gifts & Promo selection, Product Gift Wrapping, Gift with Purchase, and Free Shipping thresholds.",
        tags: ["Express Checkout", "Guest Checkout", "Gift Wrapping"],
      },
      {
        icon: CreditCard,
        title: "BuyBox & Pricing",
        description: "BuyBox ensures reliable stock availability with dynamic pricing for real-time competition. Attracts more sellers and enhances customer satisfaction and market competitiveness.",
        tags: ["Dynamic Pricing", "BuyBox", "Multi-seller"],
      },
      {
        icon: Shield,
        title: "Returns & Fraud Control",
        description: "COD/Convenience Fees, Disable Return Option, Restrict Cancellation, Manual Refund Approval, and block COD for users based on purchase history analysis.",
        tags: ["COD Controls", "Return Flags", "Manual Approval"],
      },
    ],
  },
  {
    id: "fulfillment",
    label: "Fulfillment & Logistics",
    color: "bg-amber-50 border-amber-200",
    accent: "text-amber-600",
    badgeColor: "bg-amber-100 text-amber-700",
    icon: Truck,
    subtitle: "Efficiently manage the flow of goods with logistics solutions that optimize supply chain processes for timely and reliable deliveries",
    features: [
      {
        icon: Package,
        title: "Bulk Fulfilment",
        description: "Bulk Invoices and Labels (PDF for Invoices, labels, Delivery Challan, Credit Note), Bulk Processing via Excel/CSV, and Cross-Selling Shipments management.",
        tags: ["Bulk PDF", "Excel/CSV", "Cross-selling"],
      },
      {
        icon: Truck,
        title: "Supply Chain OS",
        description: "Complete visibility over all stages from order management and inventory planning to warehousing, fulfillment, and logistics. Distributed OMS, Supply Chain Workflow Builder, and Transportation Dynamics.",
        tags: ["Distributed OMS", "Workflow Builder", "Transport Mgmt"],
      },
      {
        icon: MapPin,
        title: "Last Mile Logistics",
        description: "Manage multiple carriers, automate assignments, 13 pre-onboarded partners, and customize courier rules. Live Updates from delivery partners, Self-Ship, and Heavy Shipments handling.",
        tags: ["13 Carriers", "Live Tracking", "Self-Ship"],
      },
      {
        icon: Globe,
        title: "Delivery Customization",
        description: "Precise store locator for delivery executives, Zonal Control for cities/pin codes/states, personalized discounts, Split Shipments, and Custom Invoice PDF generation.",
        tags: ["Zone Control", "Split Shipments", "Custom PDFs"],
      },
    ],
  },
  {
    id: "marketing",
    label: "Marketing & Growth",
    color: "bg-pink-50 border-pink-200",
    accent: "text-pink-600",
    badgeColor: "bg-pink-100 text-pink-700",
    icon: BarChart3,
    subtitle: "Drive growth with powerful marketing tools, loyalty programs, and data-driven insights",
    features: [
      {
        icon: Star,
        title: "Loyalty & Rewards",
        description: "Enhance customer engagement and loyalty by offering exclusive perks, quick point earning and redemption, personalized experiences, and an efficient points expiry system.",
        tags: ["Points System", "Exclusive Perks", "Personalization"],
      },
      {
        icon: Zap,
        title: "Promotions Engine",
        description: "Powerful promotional tools including smart discounts, coupon management, free gift promotions, and segment-specific campaigns to boost customer engagement and revenue.",
        tags: ["Smart Discounts", "Coupons", "Free Gifts"],
      },
      {
        icon: BarChart3,
        title: "Analytics & Insights",
        description: "Real-time dashboards, predictive analytics, custom report builder, and data-driven decision support across all commerce channels and customer touchpoints.",
        tags: ["Real-time Dashboards", "Predictive AI", "Custom Reports"],
      },
    ],
  },
];

const stats = [
  { value: "100+", label: "Brands Powered" },
  { value: "150+", label: "Integrations" },
  { value: "99.9%", label: "Platform Uptime" },
  { value: "200+", label: "Extensions" },
];

export default function Editions2024() {
  const [activePillar, setActivePillar] = useState(pillars[0].id);
  const current = pillars.find((p) => p.id === activePillar)!;
  const Icon = current.icon;

  return (
    <SiteLayout>
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#0a0f28] text-white">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25"
          style={{ backgroundImage: `url(https://cdn.pixelbin.io/v2/falling-surf-7c8bb8/original/JCP/jcp_v2/editions/editions-2024-hero.jpg)` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f28] via-[#0a0f28]/90 to-transparent" />
        <div className="container relative py-24 md:py-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold bg-white/10 border border-white/20 mb-6">
              <Sparkles className="w-3 h-3 mr-1.5" /> JCP Edition
            </span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white leading-none mb-4">
              World's Most<br />
              <span className="bg-gradient-to-r from-[#6464FF] to-[#0057FF] bg-clip-text text-transparent">
                Advanced
              </span>{" "}
              Commerce<br />Platform
            </h1>
            <p className="text-xl text-white/60 font-light mb-2">2024</p>
            <p className="text-lg text-white/70 max-w-xl mb-8 leading-relaxed">
              Unlock the full potential of your business. Step into the future and transform your retail journey with Jio Commerce Platform's remarkable expansion.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="https://jiocommerce-v2.webflow.io/editions/2025" target="_blank" rel="noopener noreferrer">
                <Button className="bg-yellow-500 hover:bg-yellow-500/90 text-black gap-2 shadow-lg h-12 px-6 font-semibold">
                  See Editions 2025 <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
              <Link href="/contact-us">
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent h-12 px-6">
                  Contact Sales
                </Button>
              </Link>
            </div>
          </div>
        </div>
        {/* Stats bar */}
        <div className="container relative pb-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-extrabold text-yellow-500">{s.value}</p>
                <p className="text-sm text-white/60">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pillar Navigation ─────────────────────────────────────────── */}
      <section id="pillars-section" className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b border-border shadow-sm">
        <div className="container">
          <div className="flex overflow-x-auto gap-0 scrollbar-hide">
            {pillars.map((p) => {
              const PIcon = p.icon;
              const isActive = activePillar === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setActivePillar(p.id)}
                  className={`flex items-center gap-2 px-5 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
                    isActive
                      ? "border-[#0057FF] text-[#0057FF]"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                  }`}
                >
                  <PIcon className="w-4 h-4" /> {p.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Active Pillar Detail ──────────────────────────────────────── */}
      <section className={`py-16 md:py-24 border-b border-border/50 ${current.color}`}>
        <div className="container">
          <div className="flex items-start gap-4 mb-12">
            <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center shrink-0">
              <Icon className={`w-7 h-7 ${current.accent}`} />
            </div>
            <div>
              <Badge className={`mb-2 ${current.badgeColor} border-0`}>{current.label}</Badge>
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground leading-tight max-w-2xl">
                {current.label}
              </h2>
              <p className="text-muted-foreground mt-2 max-w-2xl leading-relaxed">{current.subtitle}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {current.features.map((feat) => {
              const FIcon = feat.icon;
              return (
                <Card key={feat.title} className="bg-white/80 backdrop-blur border-white shadow-sm hover:shadow-md transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0 group-hover:shadow-md transition-all">
                        <FIcon className={`w-5 h-5 ${current.accent}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-semibold text-foreground mb-2">{feat.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-3">{feat.description}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {feat.tags.map((tag) => (
                            <span key={tag} className={`text-xs px-2 py-0.5 rounded-full ${current.badgeColor} font-medium`}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          {/* Navigate to next pillar */}
          <div className="mt-10 flex justify-end">
            {pillars.findIndex((p) => p.id === activePillar) < pillars.length - 1 && (
              <button
                onClick={() => {
                  const idx = pillars.findIndex((p) => p.id === activePillar);
                  setActivePillar(pillars[idx + 1].id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`flex items-center gap-2 text-sm font-medium ${current.accent} hover:opacity-80 transition-opacity`}
              >
                Next: {pillars[pillars.findIndex((p) => p.id === activePillar) + 1].label}
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── All Pillars Overview ──────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#0057FF]/10 text-[#0057FF] mb-4">
              Editions 2024
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
              Everything We Shipped in 2024
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              A year of transformation — from storefront creation to supply chain mastery.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((p) => {
              const PIcon = p.icon;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setActivePillar(p.id);
                    document.getElementById("pillars-section")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`text-left p-6 rounded-2xl border-2 transition-all hover:shadow-lg ${p.color} group`}
                >
                  <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4 group-hover:shadow-md transition-all">
                    <PIcon className={`w-6 h-6 ${p.accent}`} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{p.label}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{p.subtitle}</p>
                  <div className={`flex items-center gap-1 mt-4 text-sm font-medium ${p.accent}`}>
                    Explore <ChevronRight className="w-4 h-4" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 relative bg-[#F1F3FE]">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Ready for What's Next?
          </h2>
          <p className="text-white/70 mb-8 max-w-2xl mx-auto leading-relaxed">
            See what we've built in 2025 — even more AI, global expansion, and commerce innovation.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="https://jiocommerce-v2.webflow.io/editions/2025" target="_blank" rel="noopener noreferrer">
              <Button className="bg-yellow-500 hover:bg-yellow-500/90 text-black gap-2 shadow-lg h-12 px-6 font-semibold">
                Editions 2025 <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
            <Link href="/contact-us">
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent h-12 px-6">
                Contact Sales
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
