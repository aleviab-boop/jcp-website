import { useState } from "react";
import { Link } from "wouter";
import {
  ShoppingCart, Store, Package, BarChart3, Truck, Tag, Brain, Globe, Layers, Cpu,
  RefreshCw, ShoppingBag, Infinity, Grid3X3, Code2, Puzzle, Radio, Calendar,
  Newspaper, Settings, Users, Briefcase, Activity, LayoutDashboard, LogIn,
  Zap, ArrowRight, TrendingUp, Warehouse, MapPin, Search,
} from "lucide-react";
import { Navigation } from "@/sections";
import type { NavItem } from "@/sections/types";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Button } from "@/components/ui/button";
import RequestDemoModal from "@/components/RequestDemoModal";

// ─── JCP Logo ────────────────────────────────────────────────────────────────
function JcpLogo() {
  return (
    <Link href="/" className="flex items-center gap-2 shrink-0">
      <svg className="h-9 w-auto" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#jcp-nav-clip)">
          <path d="M2.85303 15.4043V28.3589C2.85423 30.4277 3.95763 32.3393 5.74983 33.3737L9.91083 35.7761V19.4783" fill="#3635F1"/>
          <path d="M31.0824 15.4038L19.8636 8.92619C18.0714 7.89179 15.864 7.89179 14.0718 8.92619L2.85303 15.4044L9.91083 19.4784L16.9692 15.4038L24.0258 19.4772L31.0836 15.4032L31.0824 15.4038Z" fill="#6464FF"/>
          <path d="M38.0897 43.9256L24.0245 35.8046V27.6416L16.9673 23.5664V36.524C16.9673 38.5916 18.0689 40.502 19.8587 41.537L31.0325 47.9996L38.0903 43.925L38.0897 43.9256Z" fill="#F5A920"/>
          <path d="M31.0322 39.8498V48.0002L42.2516 41.5226C44.0432 40.4882 45.1472 38.5766 45.1472 36.5072V31.7012L31.0322 39.8498" fill="#FFD747"/>
          <path d="M38.09 11.3266V19.4764L31.0322 23.5504V31.6996L42.2516 25.222C44.0432 24.1876 45.1472 22.276 45.1472 20.2066V7.25195L38.0894 11.3266H38.09Z" fill="#1ECAAE"/>
          <path d="M38.0896 11.3274L23.9746 3.1788L28.1368 0.7758C29.9284 -0.2586 32.1358 -0.2586 33.928 0.7758L45.1474 7.2528L38.0896 11.3274Z" fill="#7AE9D7"/>
        </g>
        <defs>
          <clipPath id="jcp-nav-clip"><rect width="48" height="48" fill="white"/></clipPath>
        </defs>
      </svg>
      <span className="font-bold text-base text-gray-900 hidden sm:inline">
        Jio Commerce <span style={{ color: "#3635F1" }}>Platform</span>
      </span>
    </Link>
  );
}

// ─── Nav items with domain grouping for mega-menu category sidebar ────────────
const NAV_ITEMS: NavItem[] = [
  {
    label: "Platform",
    children: [
      // domain: Commerce
      { label: "E-Commerce Solutions", href: "/ecommerce-solutions", description: "Full-featured online storefront platform", icon: <ShoppingCart className="w-4 h-4" />, domain: "commerce", domainLabel: "Commerce" } as any,
      { label: "In-Store Commerce", href: "/in-store-commerce", description: "Smart checkout & BOPIS capabilities", icon: <Store className="w-4 h-4" />, domain: "commerce", domainLabel: "Commerce" } as any,
      { label: "OmniPOS", href: "/omni-pos", description: "Unified point-of-sale across channels", icon: <Package className="w-4 h-4" />, domain: "commerce", domainLabel: "Commerce" } as any,
      { label: "Catalog Management", href: "/catalog-management", description: "AI-powered product catalog tools", icon: <Layers className="w-4 h-4" />, domain: "commerce", domainLabel: "Commerce" } as any,
      // domain: Fulfillment
      { label: "Order Management", href: "/order-management-system", description: "Intelligent order routing & fulfillment", icon: <BarChart3 className="w-4 h-4" />, domain: "fulfillment", domainLabel: "Fulfillment" } as any,
      { label: "Warehouse Management", href: "/warehouse-management", description: "End-to-end warehouse operations", icon: <Warehouse className="w-4 h-4" />, domain: "fulfillment", domainLabel: "Fulfillment" } as any,
      { label: "Transport Management", href: "/transport-management", description: "Logistics & delivery optimization", icon: <Truck className="w-4 h-4" />, domain: "fulfillment", domainLabel: "Fulfillment" } as any,
      { label: "Pick & Pack", href: "/pick-and-pack", description: "Warehouse picking & packing workflows", icon: <Package className="w-4 h-4" />, domain: "fulfillment", domainLabel: "Fulfillment" } as any,
      // domain: Growth
      { label: "Marketing & Promotions", href: "/marketing-and-promotions", description: "Campaigns, coupons & loyalty", icon: <Tag className="w-4 h-4" />, domain: "growth", domainLabel: "Growth" } as any,
      { label: "AI for Commerce", href: "/ai-for-commerce", description: "Embedded AI across the platform", icon: <Brain className="w-4 h-4" />, domain: "growth", domainLabel: "Growth" } as any,
      { label: "Commerce Co-Pilot", href: "/co-pilot", description: "AI assistant for commerce teams", icon: <Cpu className="w-4 h-4" />, domain: "growth", domainLabel: "Growth" } as any,
      { label: "Abandoned Cart Recovery", href: "/abandoned-cart", description: "Re-engage lost shoppers", icon: <ShoppingBag className="w-4 h-4" />, domain: "growth", domainLabel: "Growth" } as any,
    ],
  },
  {
    label: "Solutions",
    children: [
      // domain: Omnichannel
      { label: "Inventory Aggregation", href: "/inventory-aggregation", description: "Unified inventory across all channels", icon: <Layers className="w-4 h-4" />, domain: "omnichannel", domainLabel: "Omnichannel" } as any,
      { label: "Channels", href: "/channels", description: "Sell everywhere from one place", icon: <Radio className="w-4 h-4" />, domain: "omnichannel", domainLabel: "Omnichannel" } as any,
      { label: "Multi-Storefront", href: "/multi-storefront", description: "Manage multiple brands from one platform", icon: <Grid3X3 className="w-4 h-4" />, domain: "omnichannel", domainLabel: "Omnichannel" } as any,
      { label: "Endless Aisle", href: "/endless-aisle", description: "Never lose a sale to out-of-stock", icon: <Infinity className="w-4 h-4" />, domain: "omnichannel", domainLabel: "Omnichannel" } as any,
      // domain: Operations
      { label: "Supply Chain & Logistics", href: "/supply-chain-logistics", description: "End-to-end supply chain visibility", icon: <Truck className="w-4 h-4" />, domain: "operations", domainLabel: "Operations" } as any,
      { label: "Returns & Refunds", href: "/returns-and-refunds", description: "Automated returns management", icon: <RefreshCw className="w-4 h-4" />, domain: "operations", domainLabel: "Operations" } as any,
      { label: "Fulfillment Optimization", href: "/fulfillment-optimization", description: "Smart fulfillment routing", icon: <Package className="w-4 h-4" />, domain: "operations", domainLabel: "Operations" } as any,
      { label: "Cart & Checkout", href: "/cart-and-checkout", description: "Optimized conversion experiences", icon: <ShoppingCart className="w-4 h-4" />, domain: "operations", domainLabel: "Operations" } as any,
      // domain: Platform
      { label: "Global Commerce", href: "/global-commerce", description: "Enter new markets with localised commerce", icon: <Globe className="w-4 h-4" />, domain: "platform", domainLabel: "Platform" } as any,
      { label: "Modular API", href: "/modular-api", description: "Headless commerce APIs", icon: <Code2 className="w-4 h-4" />, domain: "platform", domainLabel: "Platform" } as any,
      { label: "Extension Ecosystem", href: "/extension-ecosystem", description: "500+ pre-built integrations", icon: <Puzzle className="w-4 h-4" />, domain: "platform", domainLabel: "Platform" } as any,
    ],
  },
  {
    label: "Resources",
    children: [
      // domain: Learn
      { label: "Blog", href: "/blog", description: "Commerce insights & best practices", icon: <Newspaper className="w-4 h-4" />, domain: "learn", domainLabel: "Learn" } as any,
      { label: "Case Studies", href: "/case-studies", description: "Real results from real brands", icon: <Briefcase className="w-4 h-4" />, domain: "learn", domainLabel: "Learn" } as any,
      { label: "Architecture", href: "/architecture", description: "Technical platform overview", icon: <Settings className="w-4 h-4" />, domain: "learn", domainLabel: "Learn" } as any,
      // domain: Product
      { label: "Update Log", href: "/update-log", description: "Latest product releases & changelog", icon: <Zap className="w-4 h-4" />, domain: "product", domainLabel: "Product" } as any,
      { label: "Status", href: "/status", description: "Platform uptime & incidents", icon: <Activity className="w-4 h-4" />, domain: "product", domainLabel: "Product" } as any,
      // domain: Services
      { label: "Professional Services", href: "/professional-services", description: "Expert implementation support", icon: <Users className="w-4 h-4" />, domain: "services", domainLabel: "Services" } as any,
    ],
  },
  {
    label: "Editions",
    children: [
      { label: "Editions 2026", href: "https://jiocommerce-v2.webflow.io/editions/playground", description: "Explore the 2026 edition playground", icon: <Calendar className="w-4 h-4" /> },
      { label: "Editions 2025", href: "https://www.jiocommerce.io/editions/2025", description: "Latest product updates & launches", icon: <Calendar className="w-4 h-4" /> },
      { label: "Editions 2024", href: "https://www.jiocommerce.io/editions/2024", description: "Previous year highlights", icon: <Calendar className="w-4 h-4" /> },
    ],
  },
  { label: "Pricing", href: "/pricing" },
];

// ─── Auth-aware CTA slot ──────────────────────────────────────────────────────
function AuthCtaSlot({ onDemoOpen }: { onDemoOpen: () => void }) {
  const { user } = useAuth();
  return (
    <div className="flex items-center gap-2">
      {user?.role === "admin" ? (
        <Link href="/admin">
          <Button variant="outline" size="sm" className="gap-1.5 border-[#3635F1]/30 text-[#3635F1] hover:bg-[#3635F1]/5">
            <LayoutDashboard className="w-3.5 h-3.5" /> Admin
          </Button>
        </Link>
      ) : !user ? (
        <a href={getLoginUrl()}>
          <Button variant="ghost" size="sm" className="gap-1.5 text-gray-600 hover:text-[#3635F1] hover:bg-[#3635F1]/5">
            <LogIn className="w-3.5 h-3.5" /> Sign In
          </Button>
        </a>
      ) : null}
      <Button
        size="sm"
        onClick={onDemoOpen}
        className="gap-1.5 text-white shadow-sm rounded-lg cursor-pointer"
        style={{ background: "#3635F1" }}
        onMouseEnter={e => (e.currentTarget.style.background = "#2A29C0")}
        onMouseLeave={e => (e.currentTarget.style.background = "#3635F1")}
      >
        Request a Demo <ArrowRight className="w-3.5 h-3.5" />
      </Button>
    </div>
  );
}

// ─── Main export ─────────────────────────────────────────────────────────────
export default function JcpNavigation() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <>
      <Navigation
        logo={<JcpLogo />}
        items={NAV_ITEMS}
        sticky
        ctaSlot={<AuthCtaSlot onDemoOpen={() => setDemoOpen(true)} />}
      />
      <RequestDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </>
  );
}
