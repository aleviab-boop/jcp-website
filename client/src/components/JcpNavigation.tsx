import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  Calendar,
  Newspaper,
  Settings,
  Users,
  Briefcase,
  Activity,
  Zap,
  ArrowRight,
} from "lucide-react";
import { Navigation } from "@/sections";
import type { NavItem } from "@/sections/types";
import PortfolioMegaMenu from "./PortfolioMegaMenu";
import {
  productNavigation,
  solutionNavigation,
} from "@/content/navigationMenus";

import { Button } from "@/components/ui/button";
import RequestDemoModal from "@/components/RequestDemoModal";

// ─── JCP Logo ────────────────────────────────────────────────────────────────
function JcpLogo() {
  return (
    <Link href="/" className="flex items-center shrink-0">
      <img
        src="https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-logo-full_1a609c48.webp"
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
        src="https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-logo-full-dark_7247525e.webp"
        alt="Jio Commerce Platform"
        className="h-9 w-auto"
      />
    </Link>
  );
}

// ─── Nav items with domain grouping for mega-menu category sidebar ────────────
const NAV_ITEMS: NavItem[] = [
  ...[productNavigation, solutionNavigation].map(content => ({
    label: content.id === "products" ? "Products" : "Solutions",
    children: [
      content.overview,
      content.secondary,
      ...content.groups.flatMap(group => [
        {
          label: group.label,
          href: group.href,
          description: group.description,
        },
        ...group.links,
      ]),
    ],
    renderPanel: ({
      mobile,
      onNavigate,
    }: {
      mobile: boolean;
      onNavigate: () => void;
    }) => (
      <PortfolioMegaMenu
        content={content}
        mobile={mobile}
        onNavigate={onNavigate}
      />
    ),
  })),
  {
    label: "Resources",
    children: [
      {
        label: "Buyer Guides & Industries",
        href: "/resources",
        description: "Evaluate, migrate and connect your commerce platform",
        icon: <Newspaper className="w-4 h-4" />,
        domain: "learn",
        domainLabel: "Learn",
      } as any,
      {
        label: "Blog",
        href: "/blog",
        description: "Commerce insights & best practices",
        icon: <Newspaper className="w-4 h-4" />,
        domain: "learn",
        domainLabel: "Learn",
      } as any,
      {
        label: "Case Studies",
        href: "/case-studies",
        description: "Real results from real brands",
        icon: <Briefcase className="w-4 h-4" />,
        domain: "learn",
        domainLabel: "Learn",
      } as any,
      {
        label: "Architecture",
        href: "/architecture",
        description: "Technical platform overview",
        icon: <Settings className="w-4 h-4" />,
        domain: "learn",
        domainLabel: "Learn",
      } as any,
      {
        label: "Update Log",
        href: "/update-log",
        description: "Latest product releases & changelog",
        icon: <Zap className="w-4 h-4" />,
        domain: "product",
        domainLabel: "Product",
      } as any,
      {
        label: "Status",
        href: "/status",
        description: "Platform uptime & incidents",
        icon: <Activity className="w-4 h-4" />,
        domain: "product",
        domainLabel: "Product",
      } as any,
      {
        label: "Professional Services",
        href: "/professional-services",
        description: "Expert implementation support",
        icon: <Users className="w-4 h-4" />,
        domain: "services",
        domainLabel: "Services",
      } as any,
    ],
  },
  {
    label: "Editions",
    children: [
      {
        label: "Editions 2027",
        href: "/editions/2027",
        description: "Explore the 2027 edition",
        icon: <Calendar className="w-4 h-4" />,
      },
      {
        label: "Editions 2026",
        href: "/editions/2026",
        description: "Explore the 2026 edition playground",
        icon: <Calendar className="w-4 h-4" />,
      },
      {
        label: "Editions 2025",
        href: "/editions/2025",
        description: "Latest product updates & launches",
        icon: <Calendar className="w-4 h-4" />,
      },
      {
        label: "Editions 2024",
        href: "/editions/2024",
        description: "Previous year highlights",
        icon: <Calendar className="w-4 h-4" />,
      },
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
  const isHomepage = location === "/";

  return (
    <>
      <Navigation
        logo={<JcpLogo />}
        darkLogo={<JcpLogoDark />}
        items={NAV_ITEMS}
        sticky
        transparentHero={isHomepage}
        ctaSlot={<AuthCtaSlot onDemoOpen={() => setDemoOpen(true)} />}
      />
      <RequestDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </>
  );
}
