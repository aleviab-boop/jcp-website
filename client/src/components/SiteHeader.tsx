import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X, ArrowRight, ShoppingCart, Store, Package, BarChart3, Truck, Tag, Brain, Globe, Layers, Cpu, RefreshCw, ShoppingBag, Infinity, Grid3X3, Code2, Puzzle, Radio, BookOpen, Calendar, Newspaper, Settings, Users, Briefcase, Activity, LayoutDashboard, LogIn } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

const NAV_ITEMS = {
  Platform: {
    icon: Grid3X3,
    items: [
      { label: "E-Commerce Solutions", href: "/ecommerce-solutions", icon: ShoppingCart, desc: "Full-featured online storefront platform" },
      { label: "In-Store Commerce", href: "/in-store-commerce", icon: Store, desc: "Smart checkout & BOPIS capabilities" },
      { label: "OmniPOS", href: "/omni-pos", icon: Package, desc: "Unified point-of-sale across channels" },
      { label: "Order Management", href: "/order-management", icon: BarChart3, desc: "Intelligent order routing & fulfillment" },
      { label: "Catalog Management", href: "/catalog-management", icon: Layers, desc: "AI-powered product catalog tools" },
      { label: "Warehouse Management", href: "/warehouse-management", icon: Package, desc: "End-to-end warehouse operations" },
      { label: "Transport Management", href: "/transport-management", icon: Truck, desc: "Logistics & delivery optimization" },
      { label: "Marketing & Promotions", href: "/marketing-promotions", icon: Tag, desc: "Campaigns, coupons & loyalty" },
    ],
  },
  Solutions: {
    icon: Brain,
    items: [
      { label: "AI for Commerce", href: "/ai-for-commerce", icon: Brain, desc: "ML-powered intelligence at every touchpoint" },
      { label: "Inventory Aggregation", href: "/inventory-aggregation", icon: Layers, desc: "Unified inventory across all channels" },
      { label: "Global Commerce", href: "/global-commerce", icon: Globe, desc: "Multi-currency, multi-language storefronts" },
      { label: "Supply Chain & Logistics", href: "/supply-chain-logistics", icon: Truck, desc: "End-to-end supply chain visibility" },
      { label: "Cart & Checkout", href: "/cart-checkout", icon: ShoppingCart, desc: "Optimized conversion experiences" },
      { label: "Returns & Refunds", href: "/return-refund", icon: RefreshCw, desc: "Automated returns management" },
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
      { label: "Architecture", href: "/architecture", icon: Settings, desc: "Technical platform overview" },
      { label: "Professional Services", href: "/professional-services", icon: Users, desc: "Expert implementation support" },
      { label: "Status", href: "/status", icon: Activity, desc: "Platform uptime & incidents" },
    ],
  },
  Editions: {
    icon: Calendar,
    items: [
      { label: "Editions 2025", href: "/editions-2025", icon: Calendar, desc: "Latest product updates & launches" },
      { label: "Editions 2024", href: "/editions-2024", icon: Calendar, desc: "Previous year highlights" },
      { label: "Update Log", href: "/update-log", icon: Newspaper, desc: "Detailed changelog" },
    ],
  },
};

interface DropdownProps {
  label: string;
  items: { label: string; href: string; icon: React.ElementType; desc: string }[];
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
        className="flex items-center gap-1 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors py-2 px-1"
      >
        {label}
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[520px] bg-background border border-border rounded-2xl shadow-2xl shadow-black/10 p-4 z-50">
          <div className={`grid ${items.length > 6 ? "grid-cols-2" : "grid-cols-1"} gap-1`}>
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} onClick={onClose}>
                  <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-secondary transition-colors cursor-pointer group">
                    <div className="w-8 h-8 rounded-lg bg-jio-blue/10 flex items-center justify-center shrink-0 group-hover:bg-jio-blue/20 transition-colors mt-0.5">
                      <Icon className="w-4 h-4 text-jio-blue" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{item.label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  const toggle = (label: string) => setOpenMenu(prev => prev === label ? null : label);
  const close = () => setOpenMenu(null);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/50 shadow-sm">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-jio-blue flex items-center justify-center">
              <span className="text-white font-bold text-sm">JC</span>
            </div>
            <span className="font-bold text-base">
              <span className="text-foreground">Jio</span>
              <span className="text-jio-blue"> Commerce</span>
            </span>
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
            <Link href="/pricing">
              <button className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors py-2 px-1">
                Pricing
              </button>
            </Link>
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {user?.role === "admin" ? (
              <Link href="/admin">
                <Button variant="outline" className="gap-1.5 border-jio-blue/40 text-jio-blue hover:bg-jio-blue/10" size="sm">
                  <LayoutDashboard className="w-3.5 h-3.5" /> Admin
                </Button>
              </Link>
            ) : !user ? (
              <a href={getLoginUrl()}>
                <Button variant="ghost" className="gap-1.5 text-foreground/70 hover:text-foreground" size="sm">
                  <LogIn className="w-3.5 h-3.5" /> Sign In
                </Button>
              </a>
            ) : null}
            <Link href="/contact-us">
              <Button className="bg-jio-blue hover:bg-jio-blue/90 text-white gap-1.5 shadow-sm">
                Request a Demo <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-background max-h-[80vh] overflow-y-auto">
          <div className="container py-4 space-y-1">
            {Object.entries(NAV_ITEMS).map(([label, { items }]) => (
              <div key={label}>
                <button
                  onClick={() => toggle(label)}
                  className="flex items-center justify-between w-full px-3 py-2.5 text-sm font-medium text-foreground rounded-lg hover:bg-secondary"
                >
                  {label}
                  <ChevronDown className={`w-4 h-4 transition-transform ${openMenu === label ? "rotate-180" : ""}`} />
                </button>
                {openMenu === label && (
                  <div className="pl-4 space-y-1 mt-1">
                    {items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link key={item.href} href={item.href} onClick={() => { setMobileOpen(false); close(); }}>
                          <div className="flex items-center gap-2.5 px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary cursor-pointer">
                            <Icon className="w-4 h-4 text-jio-blue shrink-0" />
                            {item.label}
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
            <Link href="/pricing" onClick={() => setMobileOpen(false)}>
              <div className="px-3 py-2.5 text-sm font-medium text-foreground rounded-lg hover:bg-secondary">Pricing</div>
            </Link>
            <div className="pt-3 border-t border-border space-y-2">
              {user?.role === "admin" && (
                <Link href="/admin" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" className="w-full gap-2 border-jio-blue/40 text-jio-blue">
                    <LayoutDashboard className="w-4 h-4" /> Admin Dashboard
                  </Button>
                </Link>
              )}
              {!user && (
                <a href={getLoginUrl()} className="block">
                  <Button variant="outline" className="w-full gap-2">
                    <LogIn className="w-4 h-4" /> Sign In
                  </Button>
                </a>
              )}
              <Link href="/contact-us" onClick={() => setMobileOpen(false)}>
                <Button className="w-full bg-jio-blue hover:bg-jio-blue/90 text-white">Request a Demo</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
