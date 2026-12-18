import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronDown, ArrowRight, ShoppingCart, Store, Package, BarChart3, Truck, Tag, Brain, Globe, Layers, Cpu, RefreshCw, ShoppingBag, Infinity, Grid3X3, Code2, Puzzle, Radio, BookOpen, Calendar, Newspaper, Settings, Users, Briefcase, Activity, LayoutDashboard, LogIn, MapPin, Zap, Sparkles, Menu, X } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import RequestDemoModal from "@/components/RequestDemoModal";

const NAV_ITEMS = {
  Products: {
    icon: Grid3X3,
    items: [
      { label: "E-Commerce Solutions", href: "/ecommerce-solutions", icon: ShoppingCart, desc: "Full-featured online storefront platform" },
      { label: "In-Store Commerce", href: "/in-store-commerce", icon: Store, desc: "Smart checkout & BOPIS capabilities" },
      { label: "OmniPOS", href: "/omni-pos", icon: Package, desc: "Unified point-of-sale across channels" },
      { label: "Order Management", href: "/order-management-system", icon: BarChart3, desc: "Intelligent order routing & fulfillment" },
      { label: "Catalog Management", href: "/catalog-management", icon: Layers, desc: "AI-powered product catalog tools" },
      { label: "Warehouse Management", href: "/warehouse-management", icon: Package, desc: "End-to-end warehouse operations" },
      { label: "Transport Management", href: "/transport-management", icon: Truck, desc: "Logistics & delivery optimization" },
      { label: "Marketing & Promotions", href: "/marketing-and-promotions", icon: Tag, desc: "Campaigns, coupons & loyalty" },
    ],
  },
  Solutions: {
    icon: Brain,
    items: [
      { label: "Omnichannel Retail", href: "/solutions/omnichannel-retail", icon: Store, desc: "Unified commerce across every channel" },
      { label: "Marketplace Scale", href: "/solutions/marketplace", icon: Grid3X3, desc: "Launch & grow multi-seller marketplaces" },
      { label: "Hyperlocal Commerce", href: "/solutions/quick-commerce", icon: MapPin, desc: "10-minute delivery & dark store ops" },
      { label: "Global Expansion", href: "/solutions/global-expansion", icon: Globe, desc: "Enter new markets with localised commerce" },
      { label: "AI Commerce Engine", href: "/ai-commerce-engine", icon: Sparkles, desc: "ML-powered intelligence at every touchpoint" },
      { label: "AI for Commerce", href: "/ai-for-commerce", icon: Brain, desc: "Embedded AI across the platform" },
      { label: "Inventory Aggregation", href: "/inventory-aggregation", icon: Layers, desc: "Unified inventory across all channels" },
      { label: "Supply Chain & Logistics", href: "/supply-chain-logistics", icon: Truck, desc: "End-to-end supply chain visibility" },
      { label: "Cart & Checkout", href: "/cart-and-checkout", icon: ShoppingCart, desc: "Optimized conversion experiences" },
      { label: "Returns & Refunds", href: "/returns-and-refunds", icon: RefreshCw, desc: "Automated returns management" },
      { label: "Fulfillment Optimization", href: "/fulfillment-optimization", icon: Package, desc: "Smart fulfillment routing" },
      { label: "Endless Aisle", href: "/endless-aisle", icon: Infinity, desc: "Never lose a sale to out-of-stock" },
      { label: "Abandoned Cart Recovery", href: "/abandoned-cart", icon: ShoppingBag, desc: "Re-engage lost shoppers" },
      { label: "Multi-Storefront", href: "/multi-storefront", icon: Grid3X3, desc: "Manage multiple brands from one platform" },
      { label: "Modular API", href: "/modular-api", icon: Code2, desc: "Headless commerce APIs" },
      { label: "Extension Ecosystem", href: "/extension-ecosystem", icon: Puzzle, desc: "500+ pre-built integrations" },
      { label: "Channels", href: "/channels", icon: Radio, desc: "Sell everywhere from one place" },
      { label: "Commerce Co-Pilot", href: "/co-pilot", icon: Cpu, desc: "AI assistant for commerce teams" },
    ],
  },
  Resources: {
    icon: BookOpen,
    items: [
      { label: "Blog", href: "/blog", icon: Newspaper, desc: "Commerce insights & best practices" },
      { label: "Case Studies", href: "/case-studies", icon: Briefcase, desc: "Real results from real brands" },
      { label: "Update Log", href: "/update-log", icon: Zap, desc: "Latest product releases & changelog" },
      { label: "Architecture", href: "/architecture", icon: Settings, desc: "Technical platform overview" },
      { label: "Professional Services", href: "/professional-services", icon: Users, desc: "Expert implementation support" },
      { label: "Status", href: "/status", icon: Activity, desc: "Platform uptime & incidents" },
    ],
  },
  Editions: {
    icon: Calendar,
    items: [
      { label: "Editions 2027", href: "/editions/2027", icon: Calendar, desc: "Explore the 2027 edition" },
      { label: "Editions 2026", href: "/editions/2026", icon: Calendar, desc: "Explore the 2026 edition playground" },
      { label: "Editions 2025", href: "/editions/2025", icon: Calendar, desc: "Latest product updates & launches" },
      { label: "Editions 2024", href: "/editions/2024", icon: Calendar, desc: "Previous year highlights" },
    ],
  },
};

interface DropdownProps {
  label: string;
  items: { label: string; href: string; icon: React.ElementType; desc: string; external?: boolean }[];
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

function NavDropdown({ label, items, isOpen, onToggle, onClose }: DropdownProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    }
    if (isOpen) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen, onClose]);

  return (
    <div ref={ref} className="relative">
        <button
        onClick={onToggle}
        className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-[#0057FF] transition-colors py-2 px-1"
      >
        {label}
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[520px] bg-[#F1F3FE] backdrop-blur-xl border border-gray-100 rounded-2xl shadow-2xl shadow-gray-200/60 p-4 z-50">
          <div className={`grid ${items.length > 6 ? "grid-cols-2" : "grid-cols-1"} gap-1`}>
            {items.map((item) => {
              const Icon = item.icon;
              const inner = (
                <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#F7F8FA] transition-colors cursor-pointer group">
                  <div className="w-8 h-8 rounded-lg bg-[#0057FF]/10 flex items-center justify-center shrink-0 group-hover:bg-[#0057FF]/20 transition-colors mt-0.5">
                    <Icon className="w-4 h-4 text-[#0057FF]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{item.label}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              );
              return item.external ? (
                <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" onClick={onClose}>{inner}</a>
              ) : (
                <Link key={item.href} href={item.href} onClick={onClose}>{inner}</Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Mobile accordion section ─── */
interface MobileAccordionProps {
  label: string;
  items: { label: string; href: string; icon: React.ElementType; desc: string; external?: boolean }[];
  isOpen: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}

function MobileAccordion({ label, items, isOpen, onToggle, onNavigate }: MobileAccordionProps) {
  return (
    <div className="border-b border-gray-200/60">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full py-3.5 px-1 text-[15px] font-semibold text-gray-800"
      >
        {label}
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && (
        <div className="pb-3 space-y-0.5">
          {items.map((item) => {
            const Icon = item.icon;
            const inner = (
              <div className="flex items-center gap-3 py-2.5 px-3 rounded-xl hover:bg-[#0057FF]/5 transition-colors">
                <div className="w-7 h-7 rounded-lg bg-[#0057FF]/10 flex items-center justify-center shrink-0">
                  <Icon className="w-3.5 h-3.5 text-[#0057FF]" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-700 truncate">{item.label}</p>
                  <p className="text-[11px] text-gray-400 truncate">{item.desc}</p>
                </div>
              </div>
            );
            return item.external ? (
              <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" onClick={onNavigate}>
                {inner}
              </a>
            ) : (
              <Link key={item.href} href={item.href} onClick={onNavigate}>
                {inner}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);

  const [demoOpen, setDemoOpen] = useState(false);
  const { user } = useAuth();
  const [location] = useLocation();

  const toggle = (label: string) => setOpenMenu(prev => prev === label ? null : label);
  const close = () => setOpenMenu(null);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setMobileAccordion(null);
  }, [location]);

  // Lock body scroll when mobile menu is open (iOS Safari compatible)
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
      document.body.style.top = `-${window.scrollY}px`;
    } else {
      const scrollY = document.body.style.top;
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.top = "";
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0', 10) * -1);
      }
    }
    return () => {
      const scrollY = document.body.style.top;
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.top = "";
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0', 10) * -1);
      }
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileAccordion(null);
  };

  return (
    <>
    <header className="sticky top-0 z-50 bg-[#F1F3FE]/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <svg className="h-9 w-auto" viewBox="0 0 1215.2 370" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <style>{`.jl0{fill:#3635f1}.jl1{fill:#f5a920}.jl2{fill:#6464ff}.jl3{fill:#141414}.jl4{fill:#7ae9d7}.jl5{fill:#fff}.jl6{fill:#ffd747}.jl7{fill:#1ecaae}`}</style>
              </defs>
              <g>
                <g>
                  <path className="jl0" d="M0,118.7v99.9c0,15.9,8.5,30.7,22.3,38.7l32.1,18.5v-125.6"/>
                  <path className="jl2" d="M217.6,118.7l-86.5-49.9c-13.8-8-30.8-8-44.6,0L0,118.7l54.4,31.4,54.4-31.4,54.4,31.4,54.4-31.4Z"/>
                </g>
                <path className="jl1" d="M271.6,338.6l-108.4-62.6v-62.9s-54.4-31.4-54.4-31.4v99.9c0,15.9,8.5,30.7,22.3,38.6l86.1,49.8,54.4-31.4Z"/>
                <path className="jl6" d="M217.2,307.2v62.8l86.5-49.9c13.8-8,22.3-22.7,22.3-38.7v-37l-108.8,62.8"/>
                <path className="jl7" d="M271.6,87.3v62.8l-54.4,31.4v62.8l86.5-49.9c13.8-8,22.3-22.7,22.3-38.7V55.9l-54.4,31.4Z"/>
                <path className="jl4" d="M271.6,87.3l-108.8-62.8,32.1-18.5c13.8-8,30.8-8,44.6,0l86.5,49.9-54.4,31.4"/>
              </g>
              <g>
                <rect className="jl2" x="406.1" y="193.9" width="400" height="120" rx="12.9" ry="12.9"/>
                <g>
                  <path className="jl5" d="M490.9,228.1c2.7,1.4,4.7,3.4,6.1,6,1.4,2.6,2.1,5.5,2.1,8.8s-.7,6.4-2.1,9c-1.4,2.6-3.5,4.5-6.2,5.9-2.7,1.4-5.9,2.1-9.6,2.1h-14.9v20.7h-9.9v-54.6h24.8c3.7,0,7,.7,9.6,2.1ZM486.8,249.8c1.8-1.4,2.8-3.7,2.8-6.8,0-6.1-3.6-9.1-10.8-9.1h-12.4v18.1h12.3c3.6,0,6.3-.7,8.1-2.2Z"/>
                  <path className="jl5" d="M516.3,224.2v56.4h-9v-56.4h9Z"/>
                  <path className="jl5" d="M551.3,253.7c0-2.9-.6-5.1-1.8-6.6s-3.3-2.3-6.2-2.3c-5.1,0-7.9,1.8-8.4,5.5h-8.9c.2-2.5,1.1-4.6,2.5-6.4,1.5-1.8,3.5-3.1,6.1-4.1,2.6-.9,5.6-1.4,9.1-1.4,5.6,0,9.7,1.3,12.4,3.8,2.7,2.5,4.1,6.5,4.1,11.8v26.5h-8l-.6-5.6h-.2c-.9,1.9-2.5,3.5-4.7,4.8-2.2,1.3-4.9,1.9-8.1,1.9s-5.3-.5-7.4-1.5c-2.1-1-3.7-2.4-4.9-4.3-1.2-1.9-1.7-4.2-1.7-7,0-4.6,1.8-7.9,5.3-10,3.5-2.1,8.5-3.1,15.1-3.1h6.3v-2.1ZM546.3,261.4c-4.2,0-7.3.5-9.4,1.6-2.1,1.1-3.2,2.9-3.2,5.5s.7,3.8,2,4.9c1.3,1.1,3.1,1.6,5.4,1.6s3.7-.4,5.3-1.2,2.8-2,3.7-3.6c.9-1.6,1.3-3.5,1.3-5.6v-3h-5.1Z"/>
                  <path className="jl5" d="M582.1,239.7h8.1v6.3h-8.1v20.7c0,1.9.2,3.4.6,4.4.4,1,.9,1.8,1.7,2.2.7.4,1.7.6,3,.6s2-.1,3.2-.4v7c-1.5.5-3.2.7-4.9.7-4.1,0-7.1-1-9.3-3.1-2.1-2.1-3.2-5.5-3.2-10.3v-21.7h-6.6v-6.3h6.6v-12.2h9v12.2Z"/>
                  <path className="jl5" d="M599.8,246.1h-6.6v-6.3h6.6v-2.1c0-2.8.6-5.3,1.7-7.4,1.2-2.1,2.8-3.7,4.9-4.8,2.1-1.1,4.5-1.7,7.3-1.7s2.7.2,4,.5v6.9c-.1,0-.4,0-.9-.2-.5-.1-1.2-.2-2-.2-2.1,0-3.6.6-4.5,1.9-1,1.2-1.5,3.1-1.5,5.6v1.4h7.7v6.3h-7.6v34.5h-9v-34.5Z"/>
                  <path className="jl5" d="M658.5,271.4c-1.6,3.2-4,5.8-7,7.6-3,1.8-6.5,2.7-10.5,2.7s-7.6-.9-10.6-2.8c-3-1.8-5.3-4.4-7-7.6-1.6-3.2-2.4-6.9-2.4-11.1s.8-8,2.4-11.2c1.6-3.3,4-5.8,7-7.6,3-1.8,6.5-2.7,10.6-2.7s7.6.9,10.6,2.8,5.3,4.4,6.9,7.7c1.6,3.3,2.4,7,2.4,11.1s-.8,7.9-2.4,11.2ZM647,272.9c1.6-1.2,2.9-3,3.7-5.2.8-2.2,1.3-4.7,1.3-7.5s-.4-5-1.1-7.2c-.8-2.2-2-4-3.6-5.4-1.7-1.4-3.8-2.1-6.3-2.1s-4.2.6-5.8,1.9c-1.6,1.2-2.9,3-3.8,5.1-.9,2.2-1.3,4.7-1.3,7.6s.4,5.4,1.3,7.6c.8,2.2,2.1,3.9,3.8,5.1,1.7,1.2,3.6,1.8,6,1.8s4.4-.6,6-1.9Z"/>
                  <path className="jl5" d="M693.1,247.3c-.9-.2-2-.3-3.2-.3-3.8,0-6.7,1.2-8.6,3.6-1.9,2.4-2.9,5.6-2.9,9.6v20.3h-8.9v-40.8h8.6v7.3h.2c.9-2.6,2.4-4.6,4.5-6.2,2.1-1.5,4.5-2.3,7.3-2.3s2.1.1,3.1.3v8.4Z"/>
                  <path className="jl5" d="M736.7,240.5c2.1-1.2,4.5-1.9,7.3-1.9,4.5,0,7.9,1.3,10.3,4,2.4,2.6,3.6,6.4,3.6,11.2v26.8h-9v-23.5c0-3.9-.6-6.8-1.9-8.6-1.3-1.8-3.2-2.7-5.8-2.7-5.5,0-8.2,3.8-8.2,11.3v23.5h-9v-23.5c0-3.9-.6-6.8-1.9-8.6-1.2-1.8-3.2-2.7-5.8-2.7-5.5,0-8.2,3.8-8.2,11.3v23.5h-9v-40.8h8.5v5.8h.2c1.3-2.2,3-3.9,5-5.1,2-1.2,4.3-1.8,6.9-1.8,6.1,0,10.1,2.4,11.9,7.2,1.3-2.3,3-4.1,5.1-5.3Z"/>
                </g>
              </g>
              <g>
                <path className="jl3" d="M459.6,129.8c0,8.9-2.2,15.7-6.7,20.3-4.5,4.6-11.2,7-20.1,7s-10.3-1-14.3-3.1c-4.1-2-7.2-4.9-9.3-8.7-2.2-3.8-3.2-8.1-3.2-13.2v-2.1h16.5c0,4.1.8,7.1,2.4,9,1.6,1.9,4,2.8,7.4,2.8s4.6-.6,6-1.7c1.4-1.1,2.2-2.5,2.7-4.2.4-1.7.6-3.8.6-6.1v-54.8h18.2v54.8Z"/>
                <path className="jl3" d="M492.5,82.3c-.8,1.4-2,2.5-3.4,3.3-1.5.8-3.1,1.2-5,1.2s-3.5-.4-5-1.2c-1.5-.8-2.6-1.9-3.4-3.3s-1.2-3-1.2-4.8.4-3.4,1.2-4.8,2-2.5,3.4-3.3c1.5-.8,3.1-1.2,5-1.2s3.5.4,5,1.2c1.5.8,2.6,1.9,3.4,3.3s1.2,3,1.2,4.8-.4,3.4-1.2,4.8ZM492.3,95.3v60h-16.5v-60h16.5Z"/>
                <path className="jl3" d="M561.8,141.9c-2.6,4.8-6.1,8.4-10.7,11-4.6,2.6-9.8,3.9-15.8,3.9s-11.4-1.3-16-3.9c-4.6-2.6-8.1-6.3-10.6-11.1-2.5-4.8-3.7-10.3-3.7-16.5s1.2-11.9,3.7-16.6c2.5-4.8,6-8.4,10.6-11.1,4.6-2.6,9.9-3.9,16-3.9s11.4,1.3,16,3.9c4.6,2.6,8.1,6.3,10.6,11.1,2.5,4.8,3.7,10.3,3.7,16.6s-1.3,11.9-3.8,16.6ZM545.6,139.3c2.4-3.3,3.5-8,3.5-14s-1.1-10.1-3.2-13.7c-2.2-3.6-5.7-5.4-10.7-5.4s-7.7,1.7-10.1,5c-2.4,3.3-3.6,8-3.6,14.2s1.2,10.8,3.5,14.1c2.4,3.3,5.8,4.9,10.3,4.9s7.9-1.7,10.3-5Z"/>
                <path className="jl3" d="M666.5,100c-.4-2.2-1.4-4.1-2.9-5.9-1.5-1.7-3.5-3.1-6-4.1-2.4-1-5.1-1.5-8.1-1.5-4.6,0-8.6,1.1-11.8,3.4-3.2,2.2-5.6,5.4-7.2,9.4-1.6,4-2.4,8.7-2.4,14.2s.8,9.6,2.4,13.6c1.6,3.9,4,7.1,7.2,9.3,3.2,2.3,7.2,3.4,11.9,3.4s8.9-1.3,11.8-3.8c2.9-2.5,4.8-6.2,5.6-11h17.6c-.5,6-2.4,11.3-5.5,15.8-3.1,4.5-7.2,8-12.4,10.5-5.1,2.5-11,3.7-17.6,3.7s-15.1-1.8-21.1-5.4c-5.9-3.6-10.5-8.5-13.6-14.8-3.2-6.3-4.8-13.4-4.8-21.4s1.6-15.2,4.8-21.6c3.2-6.4,7.7-11.5,13.7-15.1,6-3.7,13-5.5,21-5.5s11.7,1.1,16.7,3.2c5,2.1,9.1,5.2,12.3,9.3,3.2,4.1,5.1,8.8,5.7,14.3h-17.6Z"/>
                <path className="jl3" d="M752.2,141.9c-2.6,4.8-6.1,8.4-10.7,11-4.6,2.6-9.8,3.9-15.8,3.9s-11.4-1.3-16-3.9c-4.6-2.6-8.1-6.3-10.6-11.1-2.5-4.8-3.7-10.3-3.7-16.5s1.2-11.9,3.7-16.6c2.5-4.8,6-8.4,10.6-11.1,4.6-2.6,9.9-3.9,16-3.9s11.4,1.3,16,3.9c4.6,2.6,8.1,6.3,10.6,11.1,2.5,4.8,3.7,10.3,3.7,16.6s-1.3,11.9-3.8,16.6ZM736,139.3c2.4-3.3,3.5-8,3.5-14s-1.1-10.1-3.2-13.7c-2.2-3.6-5.7-5.4-10.7-5.4s-7.7,1.7-10.1,5c-2.4,3.3-3.6,8-3.6,14.2s1.2,10.8,3.5,14.1c2.4,3.3,5.8,4.9,10.3,4.9s7.9-1.7,10.3-5Z"/>
                <path className="jl3" d="M827.2,96.2c3.1-1.7,6.6-2.6,10.4-2.6,6.6,0,11.8,1.9,15.3,5.6,3.6,3.8,5.3,9,5.3,15.7v40.3h-16.5v-32.9c0-5.6-.8-9.6-2.4-11.9-1.6-2.4-4-3.6-7.2-3.6s-6,1.2-7.8,3.7c-1.8,2.4-2.7,6.4-2.7,11.9v32.9h-16.5v-32.9c0-5.6-.8-9.6-2.4-11.9-1.6-2.4-4-3.6-7.2-3.6s-6,1.2-7.8,3.7c-1.8,2.4-2.7,6.4-2.7,11.9v32.9h-16.5v-60h15.5v8.1h.2c4.4-6.5,10.4-9.7,17.9-9.7s7.7.9,10.6,2.6c2.9,1.7,5,4.2,6.4,7.4,2.2-3.2,4.8-5.7,7.9-7.4Z"/>
                <path className="jl3" d="M931.4,96.2c3.1-1.7,6.6-2.6,10.4-2.6,6.6,0,11.8,1.9,15.3,5.6,3.6,3.8,5.3,9,5.3,15.7v40.3h-16.5v-32.9c0-5.6-.8-9.6-2.4-11.9-1.6-2.4-4-3.6-7.2-3.6s-6,1.2-7.8,3.7c-1.8,2.4-2.7,6.4-2.7,11.9v32.9h-16.5v-32.9c0-5.6-.8-9.6-2.4-11.9-1.6-2.4-4-3.6-7.2-3.6s-6,1.2-7.8,3.7c-1.8,2.4-2.7,6.4-2.7,11.9v32.9h-16.5v-60h15.5v8.1h.2c4.4-6.5,10.4-9.7,17.9-9.7s7.7.9,10.6,2.6c2.9,1.7,5,4.2,6.4,7.4,2.2-3.2,4.8-5.7,7.9-7.4Z"/>
                <path className="jl3" d="M1032.3,129.2h-42.1c.2,5.1,1.6,8.9,4.1,11.4,2.5,2.5,6,3.8,10.7,3.8s5.8-.6,7.9-1.9c2.1-1.2,3.4-2.8,3.8-4.8h14.6c-1.6,6.2-4.8,10.9-9.5,14.2-4.7,3.2-10.6,4.9-17.7,4.9s-11.6-1.3-16.1-3.9c-4.6-2.6-8.1-6.3-10.5-11-2.4-4.8-3.7-10.3-3.7-16.6s1.3-11.3,3.8-16.2c2.5-4.8,6-8.6,10.6-11.4,4.5-2.7,9.7-4.1,15.5-4.1s11.4,1.4,15.7,4.2c4.3,2.8,7.5,6.7,9.7,11.7,2.2,5,3.3,10.6,3.3,16.8v2.9ZM1015.9,118.8c-.8-8.5-5-12.8-12.5-12.8s-6.8,1.1-9.1,3.4c-2.3,2.2-3.7,5.4-4.1,9.4h25.8Z"/>
                <path className="jl3" d="M1081.8,109.6c-.5-.2-1.2-.3-2.1-.4-.9-.1-1.9-.2-3-.2-5.5,0-9.6,1.7-12.4,5.2-2.7,3.5-4.1,8.1-4.1,13.9v27h-16.5v-60h15.7v11.1h.2c1.4-3.9,3.6-7,6.7-9.3,3.1-2.3,6.6-3.5,10.6-3.5s3.5.2,4.9.6v15.4Z"/>
                <path className="jl3" d="M1127.6,114.5c-.3-2.8-1.4-4.9-3.2-6.3-1.8-1.4-4.3-2.1-7.5-2.1-4.5,0-8,1.7-10.5,5-2.5,3.3-3.8,7.9-3.8,13.7s1.2,10.8,3.5,14.3c2.4,3.5,5.8,5.2,10.4,5.2s5.9-.8,7.8-2.4c2-1.6,3.1-4.1,3.5-7.3h15.9c-.5,4.7-2,8.7-4.5,12.1-2.5,3.3-5.7,5.9-9.7,7.6-4,1.7-8.7,2.6-13.9,2.6s-11.4-1.3-15.8-4c-4.4-2.7-7.8-6.4-10.1-11.1-2.3-4.7-3.5-10.1-3.5-16s1.3-12.2,3.9-17c2.6-4.8,6.3-8.6,11-11.2,4.7-2.6,10-3.9,16.1-3.9s9.5.9,13.3,2.6c3.9,1.7,6.9,4.1,9.2,7.2,2.3,3.1,3.5,6.8,3.8,11.1h-15.9Z"/>
                <path className="jl3" d="M1210.8,129.2h-42.1c.2,5.1,1.6,8.9,4.1,11.4,2.5,2.5,6,3.8,10.7,3.8s5.8-.6,7.9-1.9c2.1-1.2,3.4-2.8,3.8-4.8h14.6c-1.6,6.2-4.8,10.9-9.5,14.2-4.7,3.2-10.6,4.9-17.7,4.9s-11.6-1.3-16.1-3.9c-4.6-2.6-8.1-6.3-10.5-11-2.4-4.8-3.7-10.3-3.7-16.6s1.3-11.3,3.8-16.2c2.5-4.8,6-8.6,10.6-11.4,4.5-2.7,9.7-4.1,15.5-4.1s11.4,1.4,15.7,4.2c4.3,2.8,7.5,6.7,9.7,11.7,2.2,5,3.3,10.6,3.3,16.8v2.9ZM1194.5,118.8c-.8-8.5-5-12.8-12.5-12.8s-6.8,1.1-9.1,3.4c-2.3,2.2-3.7,5.4-4.1,9.4h25.8Z"/>
              </g>
            </svg>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {Object.entries(NAV_ITEMS).map(([label, { items }]) => (
              <NavDropdown
                key={label}
                label={label}
                items={items}
                isOpen={openMenu === label}
                onToggle={() => toggle(label)}
                onClose={close}
              />
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {user?.role === "admin" ? (
              <Link href="/admin">
                <Button variant="outline" className="gap-1.5 border-[#0057FF]/30 text-[#0057FF] hover:bg-[#0057FF]/5" size="sm">
                  <LayoutDashboard className="w-3.5 h-3.5" /> Admin
                </Button>
              </Link>
            ) : !user ? (
              <a href={getLoginUrl()}>
                    <Button variant="ghost" className="gap-1.5 text-gray-600 hover:text-[#0057FF] hover:bg-[#0057FF]/5" size="sm">
                  <LogIn className="w-3.5 h-3.5" /> Sign In
                </Button>
              </a>
            ) : null}
            <Button
              onClick={() => setDemoOpen(true)}
              className="text-white gap-1.5 shadow-sm rounded-lg cursor-pointer"
              style={{ background: "#0057FF" }}
              onMouseEnter={e => (e.currentTarget.style.background = "#0041CC")}
              onMouseLeave={e => (e.currentTarget.style.background = "#0057FF")}>
              Request a Demo <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileOpen(prev => !prev)}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-gray-700 hover:bg-gray-200/60 transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>

    {/* Mobile Menu Overlay */}
    {mobileOpen && (
      <div className="fixed inset-0 z-40 lg:hidden" style={{ top: '64px' }}>
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={closeMobile} />

        {/* Panel */}
        <div className="absolute top-0 left-0 right-0 bottom-0 bg-[#F1F3FE] overflow-y-auto" style={{ WebkitOverflowScrolling: 'touch', overscrollBehavior: 'contain' }}>
          <div className="px-5 py-4">
            {/* Nav Sections */}
            {Object.entries(NAV_ITEMS).map(([label, { items }]) => (
              <MobileAccordion
                key={label}
                label={label}
                items={items}
                isOpen={mobileAccordion === label}
                onToggle={() => setMobileAccordion(prev => prev === label ? null : label)}
                onNavigate={closeMobile}
              />
            ))}

            {/* CTA Section */}
            <div className="mt-6 space-y-3 pb-8">
              <Button
                onClick={() => { closeMobile(); setDemoOpen(true); }}
                className="w-full text-white gap-1.5 shadow-sm rounded-lg cursor-pointer h-12 text-[15px]"
                style={{ background: "#0057FF" }}
              >
                Request a Demo <ArrowRight className="w-4 h-4" />
              </Button>

              {user?.role === "admin" ? (
                <Link href="/admin" onClick={closeMobile}>
                  <Button variant="outline" className="w-full gap-1.5 border-[#0057FF]/30 text-[#0057FF] hover:bg-[#0057FF]/5 h-12 text-[15px]">
                    <LayoutDashboard className="w-4 h-4" /> Admin Dashboard
                  </Button>
                </Link>
              ) : !user ? (
                <a href={getLoginUrl()}>
                  <Button variant="outline" className="w-full gap-1.5 border-gray-300 text-gray-700 hover:bg-gray-100 h-12 text-[15px]">
                    <LogIn className="w-4 h-4" /> Sign In
                  </Button>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    )}

    {/* Request Demo Modal (shared between desktop & mobile) */}
    <RequestDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </>
  );
}
