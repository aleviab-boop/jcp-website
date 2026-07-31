import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  ShoppingCart, Store, Package, BarChart3, Truck, Tag, Brain, Globe, Layers, Cpu,
  RefreshCw, ShoppingBag, Infinity, Grid3X3, Code2, Puzzle, Radio, Calendar,
  Newspaper, Settings, Users, Briefcase, Activity,
  Zap, ArrowRight, Warehouse, Bot, Blocks, Building2,
} from "lucide-react";
import { Navigation } from "@/sections";
import type { NavItem } from "@/sections/types";

import { Button } from "@/components/ui/button";
import RequestDemoModal from "@/components/RequestDemoModal";

// ─── JCP Logo ────────────────────────────────────────────────────────────────
function JcpLogo() {
  return (
    <Link href="/" className="flex items-center shrink-0">
      <img
        src="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-logo-full_1a609c48.webp"
        alt="Jio Commerce Platform"
        className="h-9 w-auto"
      />
    </Link>
  );
}

function JcpLogoDark() {
  return (
    <Link href="/" className="flex items-center shrink-0">
      <img
        src="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-logo-full-dark_7247525e.webp"
        alt="Jio Commerce Platform"
        className="h-9 w-auto"
      />
    </Link>
  );
}

// ─── Nav items with domain grouping for mega-menu category sidebar ────────────
const NAV_ITEMS: NavItem[] = [
  {
    label: "Products",
    children: [
      { label: "E-Commerce Solutions", href: "/ecommerce-solutions", description: "Full-featured online storefront platform", icon: <ShoppingCart className="w-4 h-4" />, domain: "commerce", domainLabel: "Commerce" } as any,
      { label: "In-Store Commerce", href: "/in-store-commerce", description: "Smart checkout & BOPIS capabilities", icon: <Store className="w-4 h-4" />, domain: "commerce", domainLabel: "Commerce" } as any,
      { label: "OmniPOS", href: "/omni-pos", description: "Unified point-of-sale across channels", icon: <Package className="w-4 h-4" />, domain: "commerce", domainLabel: "Commerce" } as any,
      { label: "Catalog Management", href: "/catalog-management", description: "AI-powered product catalog tools", icon: <Layers className="w-4 h-4" />, domain: "commerce", domainLabel: "Commerce" } as any,
      { label: "Order Management", href: "/order-management-system", description: "Intelligent order routing & fulfillment", icon: <BarChart3 className="w-4 h-4" />, domain: "fulfillment", domainLabel: "Fulfillment" } as any,
      { label: "Warehouse Management", href: "/warehouse-management", description: "End-to-end warehouse operations", icon: <Warehouse className="w-4 h-4" />, domain: "fulfillment", domainLabel: "Fulfillment" } as any,
      { label: "Transport Management", href: "/transport-management", description: "Logistics & delivery optimization", icon: <Truck className="w-4 h-4" />, domain: "fulfillment", domainLabel: "Fulfillment" } as any,
      { label: "Pick & Pack", href: "/pick-and-pack", description: "Warehouse picking & packing workflows", icon: <Package className="w-4 h-4" />, domain: "fulfillment", domainLabel: "Fulfillment" } as any,
      { label: "Marketing & Promotions", href: "/marketing-and-promotions", description: "Campaigns, coupons & loyalty", icon: <Tag className="w-4 h-4" />, domain: "growth", domainLabel: "Growth" } as any,
      { label: "AI for Commerce", href: "/ai-for-commerce", description: "Embedded AI across the platform", icon: <Brain className="w-4 h-4" />, domain: "growth", domainLabel: "Growth" } as any,
      { label: "Agentic Commerce", href: "/platform/agentic-commerce", description: "Autonomous AI agents in production", icon: <Bot className="w-4 h-4" />, domain: "growth", domainLabel: "Growth" } as any,
      { label: "Commerce Co-Pilot", href: "/co-pilot", description: "AI assistant for commerce teams", icon: <Cpu className="w-4 h-4" />, domain: "growth", domainLabel: "Growth" } as any,
      { label: "Abandoned Cart Recovery", href: "/abandoned-cart", description: "Re-engage lost shoppers", icon: <ShoppingBag className="w-4 h-4" />, domain: "growth", domainLabel: "Growth" } as any,
      { label: "Influencer Intel", href: "/influencer-intel", description: "Discover, predict & manage influencer campaigns", icon: <Users className="w-4 h-4" />, domain: "growth", domainLabel: "Growth" } as any,
    ],
  },
  {
    label: "Solutions",
    children: [
      { label: "Inventory Aggregation", href: "/inventory-aggregation", description: "Unified inventory across all channels", icon: <Layers className="w-4 h-4" />, domain: "omnichannel", domainLabel: "Omnichannel" } as any,
      { label: "Channels", href: "/channels", description: "Sell everywhere from one place", icon: <Radio className="w-4 h-4" />, domain: "omnichannel", domainLabel: "Omnichannel" } as any,
      { label: "Multi-Storefront", href: "/multi-storefront", description: "Manage multiple brands from one platform", icon: <Grid3X3 className="w-4 h-4" />, domain: "omnichannel", domainLabel: "Omnichannel" } as any,
      { label: "Endless Aisle", href: "/endless-aisle", description: "Never lose a sale to out-of-stock", icon: <Infinity className="w-4 h-4" />, domain: "omnichannel", domainLabel: "Omnichannel" } as any,
      { label: "Supply Chain & Logistics", href: "/supply-chain-logistics", description: "End-to-end supply chain visibility", icon: <Truck className="w-4 h-4" />, domain: "operations", domainLabel: "Operations" } as any,
      { label: "Returns & Refunds", href: "/returns-and-refunds", description: "Automated returns management", icon: <RefreshCw className="w-4 h-4" />, domain: "operations", domainLabel: "Operations" } as any,
      { label: "Fulfillment Optimization", href: "/fulfillment-optimization", description: "Smart fulfillment routing", icon: <Package className="w-4 h-4" />, domain: "operations", domainLabel: "Operations" } as any,
      { label: "Cart & Checkout", href: "/cart-and-checkout", description: "Optimized conversion experiences", icon: <ShoppingCart className="w-4 h-4" />, domain: "operations", domainLabel: "Operations" } as any,
      { label: "Global Commerce", href: "/global-commerce", description: "Enter new markets with localised commerce", icon: <Globe className="w-4 h-4" />, domain: "platform", domainLabel: "Platform" } as any,
      { label: "Modular API", href: "/modular-api", description: "Headless commerce APIs", icon: <Code2 className="w-4 h-4" />, domain: "platform", domainLabel: "Platform" } as any,
      { label: "Extension Ecosystem", href: "/extension-ecosystem", description: "500+ pre-built integrations", icon: <Puzzle className="w-4 h-4" />, domain: "platform", domainLabel: "Platform" } as any,
      { label: "Composable Commerce", href: "/platform/composable-commerce", description: "Best-of-breed modular architecture", icon: <Blocks className="w-4 h-4" />, domain: "platform", domainLabel: "Platform" } as any,
      { label: "B2B Commerce", href: "/solutions/b2b-commerce", description: "Enterprise wholesale & bulk operations", icon: <Building2 className="w-4 h-4" />, domain: "platform", domainLabel: "Platform" } as any,
    ],
  },
  {
    label: "Resources",
    children: [
      { label: "Blog", href: "/blog", description: "Commerce insights & best practices", icon: <Newspaper className="w-4 h-4" />, domain: "learn", domainLabel: "Learn" } as any,
      { label: "Case Studies", href: "/case-studies", description: "Real results from real brands", icon: <Briefcase className="w-4 h-4" />, domain: "learn", domainLabel: "Learn" } as any,
      { label: "Architecture", href: "/architecture", description: "Technical platform overview", icon: <Settings className="w-4 h-4" />, domain: "learn", domainLabel: "Learn" } as any,
      { label: "Update Log", href: "/update-log", description: "Latest product releases & changelog", icon: <Zap className="w-4 h-4" />, domain: "product", domainLabel: "Product" } as any,
      { label: "Status", href: "/status", description: "Platform uptime & incidents", icon: <Activity className="w-4 h-4" />, domain: "product", domainLabel: "Product" } as any,
      { label: "Professional Services", href: "/professional-services", description: "Expert implementation support", icon: <Users className="w-4 h-4" />, domain: "services", domainLabel: "Services" } as any,
    ],
  },
  {
    label: "Editions",
    children: [
      { label: "Editions 2026", href: "/editions/2026", description: "Explore the 2026 edition playground", icon: <Calendar className="w-4 h-4" /> },
      { label: "Editions 2025", href: "/editions/2025", description: "Latest product updates & launches", icon: <Calendar className="w-4 h-4" /> },
      { label: "Editions 2024", href: "/editions/2024", description: "Previous year highlights", icon: <Calendar className="w-4 h-4" /> },
    ],
  },
];

// ─── Auth-aware CTA slot ──────────────────────────────────────────────────────
function AuthCtaSlot({ onDemoOpen }: { onDemoOpen: () => void }) {
  return (
    <div className="flex items-center gap-2 jcp-nav-cta-slot">
      <Button
        size="sm"
        onClick={onDemoOpen}
        className="gap-1.5 text-white shadow-sm rounded-lg cursor-pointer jcp-nav-demo-btn"
      >
        Request a Demo <ArrowRight className="w-3.5 h-3.5" />
      </Button>
    </div>
  );
}

// ─── Main export ─────────────────────────────────────────────────────────────
export default function JcpNavigation() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [location] = useLocation();

  // Only enable transparent hero mode on the homepage
  const isHomepage = location === '/';

  return (
    <>
      <Navigation
        logo={<JcpLogo />}
        darkLogo={<JcpLogo />}
        items={NAV_ITEMS}
        sticky
        transparentHero={isHomepage}
        ctaSlot={<AuthCtaSlot onDemoOpen={() => setDemoOpen(true)} />}
      />
      <RequestDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </>
  );
}
