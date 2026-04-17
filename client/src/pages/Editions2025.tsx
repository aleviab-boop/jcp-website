import SiteLayout from "@/components/SiteLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight, Sparkles, TrendingUp, Palette, Truck, Code2,
  Brain, Globe, ShoppingCart, MessageSquare, Tag, Star,
  Zap, Search, BarChart3, Package, CreditCard, MapPin,
  Layers, Shield, Camera, Workflow, Image, ChevronRight
} from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

const pillars = [
  {
    id: "market-smarter",
    label: "Market Smarter",
    color: "bg-pink-50 border-pink-200",
    accent: "text-pink-600",
    badgeColor: "bg-pink-100 text-pink-700",
    icon: TrendingUp,
    subtitle: "Your complete marketing toolkit for intelligent strategies and customer interaction",
    features: [
      {
        icon: Search,
        title: "Google Shopping Ads",
        description: "Showcase products directly on Google platforms with auto-mapping, real-time catalog & inventory sync, selling location management, and comprehensive logs.",
        tags: ["Auto-mapping", "Real-time Sync", "Global Auth Token"],
      },
      {
        icon: Tag,
        title: "Audience Segmentation Campaigns",
        description: "Create targeted groups by region, purchase habits, order status, and transaction volume. Launch personalized campaigns with real-time or recurring schedules and controlled message frequency.",
        tags: ["Smart Segmentation", "Push Notifications", "Countdown Timers"],
      },
      {
        icon: MessageSquare,
        title: "WhatsApp Commerce",
        description: "Turn chats into checkout. Click-to-WhatsApp Ads, catalog & cart checkout, chat automation builder, abandoned cart recovery, COD confirmation, and customer review collection.",
        tags: ["Click-to-WhatsApp", "Cart Checkout", "Chat Automation"],
      },
      {
        icon: Tag,
        title: "Coupon Microsite Platform",
        description: "Dedicated digital coupon platform with customizable coupon allotment, auto expiry management, unique barcode generation, and in-store locator for brands like Netmeds, Diesel, Sephora, and TIRA.",
        tags: ["Barcode Generation", "Auto Expiry", "Store Locator"],
      },
      {
        icon: Zap,
        title: "Smart Discounts & Promotions",
        description: "Boost customer engagement with a suite of powerful promotional tools — discount timers, free gift promotions, promotions breakdown in cart, and zero-payment checkout options.",
        tags: ["Discount Timers", "Free Gifts", "Cart Promotions"],
      },
      {
        icon: Star,
        title: "Loyalty & Membership",
        description: "Enhance customer engagement with exclusive perks, quick point earning and redemption, personalized experiences, and an efficient points expiry system.",
        tags: ["Points System", "Exclusive Perks", "Personalized Rewards"],
      },
    ],
  },
  {
    id: "create-without-limits",
    label: "Create Without Limits",
    color: "bg-blue-50 border-blue-200",
    accent: "text-blue-600",
    badgeColor: "bg-blue-100 text-blue-700",
    icon: Palette,
    subtitle: "Explore limitless possibilities with powerful extensions designed to transform your storefront's functionality and customer experience",
    features: [
      {
        icon: Palette,
        title: "Themed Perfect",
        description: "Design your storefront with unique, adaptable themes. Instant live preview from the Theme Editor, improved design for better usability, role management, and zone/scheduler visibility.",
        tags: ["Live Preview", "Role Management", "Theme Editor"],
      },
      {
        icon: Layers,
        title: "Pages that Engage and Change",
        description: "Blog Detail page customization, pagination, automated page publishing, extensions as sections in Theme Editor, block-level extensions for React and Vue themes, and Header/Footer Flexibility.",
        tags: ["Block-level Extensions", "Auto Publishing", "React & Vue"],
      },
      {
        icon: Zap,
        title: "Faster Loads, Better Performance",
        description: "SDK size reduced ~50%, UI build size reduced from 750 KB to 75 KB, heavy libraries replaced with lightweight custom code, and Flick analytics decoupled from core SDK.",
        tags: ["50% Smaller SDK", "75 KB UI Build", "Lightweight Code"],
      },
      {
        icon: Code2,
        title: "200+ Extensions",
        description: "JCP is an ecosystem of integrations with top solutions. One-click installation, public and private extensions, and custom extension building for complete control over your storefront.",
        tags: ["One-click Install", "Public & Private", "Custom Extensions"],
      },
    ],
  },
  {
    id: "move-efficiently",
    label: "Move Efficiently",
    color: "bg-amber-50 border-amber-200",
    accent: "text-amber-600",
    badgeColor: "bg-amber-100 text-amber-700",
    icon: Truck,
    subtitle: "Streamline operations and fulfillment with smarter order management, logistics, and supply chain tools",
    features: [
      {
        icon: Package,
        title: "Advanced Order Management",
        description: "Manual order creation with customizable lanes, improved invoice management, upcoming orders scheduling, cross-border order details with currency and exchange rates, and conditional credit note generation.",
        tags: ["Manual Orders", "Cross-border", "Credit Notes"],
      },
      {
        icon: MapPin,
        title: "Retail Fulfilment Solutions",
        description: "BOPIS (Buy Online, Pick Up In Store), Dropshipping, Endless Aisle for out-of-stock ordering via kiosks, and Ship from Store for direct fulfillment from physical locations.",
        tags: ["BOPIS", "Endless Aisle", "Ship from Store"],
      },
      {
        icon: Shield,
        title: "Unified Order Handling",
        description: "Made-to-Order tagging, merged PDF printing for invoices and labels, B2B2C marketplace support, and improved order tracking with fraud risk controls.",
        tags: ["MTO Tag", "Merged PDF", "B2B2C Support"],
      },
      {
        icon: Truck,
        title: "Supply Chain Mastery",
        description: "Comprehensive logistics workflow builder, real-time inventory sync across all online and offline channels, and advanced warehouse management for efficient fulfillment.",
        tags: ["Logistics Builder", "Real-time Sync", "Warehouse Mgmt"],
      },
    ],
  },
  {
    id: "build-and-scale",
    label: "Build & Scale",
    color: "bg-purple-50 border-purple-200",
    accent: "text-purple-600",
    badgeColor: "bg-purple-100 text-purple-700",
    icon: Code2,
    subtitle: "Accelerating growth with smarter catalog management, discovery, and analytics",
    features: [
      {
        icon: Package,
        title: "Power Up Your Catalog",
        description: "Improved discoverability, deprioritize out-of-stock products, quick variant setup by duplicating products, size prioritization, automatic discount transfer, and character limit validation.",
        tags: ["Smart Listings", "Variant Duplication", "Size Prioritization"],
      },
      {
        icon: Search,
        title: "Advanced Search & Discovery",
        description: "Redefine customer discovery with smarter, faster, and visually engaging search experiences. AI-powered relevance ranking, visual search, and personalized results based on history and interests.",
        tags: ["AI Search", "Visual Search", "Personalized Results"],
      },
      {
        icon: BarChart3,
        title: "Analytics & Insights",
        description: "Real-time dashboards, predictive analytics, custom report builder, and currency-integrated reporting for data-driven decisions across all commerce channels.",
        tags: ["Real-time Dashboards", "Predictive Analytics", "Custom Reports"],
      },
      {
        icon: Code2,
        title: "Developer Tools & APIs",
        description: "Sandbox for isolated developer playgrounds, server-side logic customization with serverless code, comprehensive APIs & SDKs, and a community forum for knowledge sharing.",
        tags: ["Sandbox", "Serverless", "APIs & SDKs"],
      },
    ],
  },
  {
    id: "gen-ai",
    label: "Gen AI",
    color: "bg-violet-50 border-violet-200",
    accent: "text-violet-600",
    badgeColor: "bg-violet-100 text-violet-700",
    icon: Brain,
    subtitle: "Harness the power of generative AI to create stunning visuals, automate workflows, and deliver personalized experiences",
    features: [
      {
        icon: Camera,
        title: "AI Photoshoot",
        description: "Generate professional-quality product images without expensive photoshoots. Consistent lighting, backgrounds, and branding across the entire catalogue. Supports clothing, accessories, footwear, and lifestyle products.",
        tags: ["Auto Backgrounds", "Brand Consistency", "Catalogue Scale"],
      },
      {
        icon: Workflow,
        title: "AI-Powered Workflow & Automation",
        description: "Unified platform for all data and automation requirements. Seamlessly automate tasks from start to finish with a straightforward, maintenance-free solution using Boltic.",
        tags: ["Workflow Builder", "Serverless", "Pipes & Streams"],
      },
      {
        icon: Image,
        title: "Visual Transformation with AI",
        description: "Real-time image transformations, optimizations, and digital asset management. GlamAR for 3D/AR/VR shopping, AI Headshot generator, and Bharat Diffusion for India-specific image generation.",
        tags: ["GlamAR AR/VR", "AI Headshot", "Bharat Diffusion"],
      },
      {
        icon: Brain,
        title: "AI-Based Product Suggestions",
        description: "Using AI, JCP suggests products more likely to be bought based on customer interests, purchase history, and behavioral data for a highly personalized shopping experience.",
        tags: ["Behavioral AI", "Purchase History", "Personalization"],
      },
    ],
  },
  {
    id: "sell-everywhere",
    label: "Sell Everywhere",
    color: "bg-teal-50 border-teal-200",
    accent: "text-teal-600",
    badgeColor: "bg-teal-100 text-teal-700",
    icon: Globe,
    subtitle: "Build a unified shopping experience by bridging digital and physical platforms, delivering convenience at every touchpoint",
    features: [
      {
        icon: ShoppingCart,
        title: "Better Cart, Better Checkout",
        description: "Mini cart preview, address selection dropdown, mandatory coupon end dates, promotions breakdown in cart, zero payment checkout, free gift promotion support, and accurate delivery charge distribution.",
        tags: ["Mini Cart", "Zero Payment", "Free Gifts"],
      },
      {
        icon: Globe,
        title: "Global Expansion",
        description: "Dynamic address fields based on selected country, automatic currency settings, and consistent data management starting with UAE support for international commerce.",
        tags: ["UAE Support", "Dynamic Fields", "Auto Currency"],
      },
      {
        icon: CreditCard,
        title: "Global Currency Support",
        description: "Display prices in the user's chosen currency, unified payment sequencing across mobile and web, QR-code payments, wallet management, and currency migration to INR.",
        tags: ["Multi-currency", "QR Payments", "Wallet Management"],
      },
      {
        icon: MapPin,
        title: "Omnichannel Commerce",
        description: "Seamlessly connect online and offline channels. Video Commerce, Live Commerce, Smart TV Commerce, Embedded Commerce, and Hyperlocal Commerce for every customer touchpoint.",
        tags: ["Video Commerce", "Live Commerce", "Hyperlocal"],
      },
    ],
  },
];

export default function Editions2025() {
  const [activePillar, setActivePillar] = useState(pillars[0].id);
  const current = pillars.find((p) => p.id === activePillar)!;
  const Icon = current.icon;

  return (
    <SiteLayout>
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#0a0f28] text-white">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{ backgroundImage: `url(https://cdn.pixelbin.io/v2/falling-surf-7c8bb8/original/JCP/jcp_v2/editions/editions-2025-hero.jpg)` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f28] via-[#0a0f28]/90 to-transparent" />
        <div className="container relative py-24 md:py-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold bg-yellow-500/20 text-yellow-500 border border-yellow-400/30 mb-6">
              <Sparkles className="w-3 h-3 mr-1.5" /> JCP Edition
            </span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white leading-none mb-4">
              World's Most<br />
              <span className="bg-gradient-to-r from-[#6464FF] to-[#0057FF] bg-clip-text text-transparent">
                Advanced
              </span>{" "}
              Commerce<br />Platform
            </h1>
            <p className="text-xl text-white/60 font-light mb-2">2025</p>
            <p className="text-lg text-white/70 max-w-xl mb-8 leading-relaxed">
              Focused on AI-powered tools, dynamic catalogs, distributed OMS, AI Photoshoot, and smart assistants to simplify global commerce and operations.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact-us">
                <Button className="bg-yellow-500 hover:bg-yellow-500/90 text-black gap-2 shadow-lg h-12 px-6 font-semibold">
                  Request a Demo <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <a href="https://jiocommerce-v2.webflow.io/editions/2024" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent h-12 px-6">
                  View Editions 2024
                </Button>
              </a>
            </div>
          </div>
        </div>
        {/* Pillar bubbles teaser */}
        <div className="container relative pb-10">
          <div className="flex flex-wrap gap-3">
            {pillars.map((p) => {
              const PIcon = p.icon;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setActivePillar(p.id);
                    document.getElementById("pillars-section")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-sm text-white/80 hover:text-white transition-all"
                >
                  <PIcon className="w-3.5 h-3.5" /> {p.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 6 Pillars Navigation ──────────────────────────────────────── */}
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
            <div className={`w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center shrink-0`}>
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
                      <div className={`w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0 group-hover:shadow-md transition-all`}>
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
              Editions 2025
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
              Six Pillars of Innovation
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Every dimension of commerce, reimagined for the modern enterprise.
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
            Ready to Experience Editions 2025?
          </h2>
          <p className="text-white/70 mb-8 max-w-2xl mx-auto leading-relaxed">
            Get access to the world's most advanced commerce platform and transform your retail operations.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/contact-us">
              <Button className="bg-yellow-500 hover:bg-yellow-500/90 text-black gap-2 shadow-lg h-12 px-6 font-semibold">
                Request a Demo <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <a href="https://jiocommerce-v2.webflow.io/editions/2024" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent h-12 px-6">
                View Editions 2024
              </Button>
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
