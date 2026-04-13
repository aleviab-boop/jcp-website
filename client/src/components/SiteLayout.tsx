import JcpNavigation from "./JcpNavigation";
import JcpFooter from "./JcpFooter";
import type { ReactNode } from "react";
import { useLocation } from "wouter";

interface SiteLayoutProps {
  children: ReactNode;
  className?: string;
}

export default function SiteLayout({ children, className = "" }: SiteLayoutProps) {
  const [location] = useLocation();
  const isHomepage = location === '/';

  return (
    <div className={`min-h-screen flex flex-col relative ${className}`}>
      {/* Glassmorphism page-level gradient mesh — lowest layer */}
      <div className="glass-page-bg" aria-hidden="true" />

      {/* Orbs removed — flat lavender-white background (#EEEEF8) is now the page canvas */}

      <JcpNavigation />
      {/* Spacer to push content below the fixed navbar (h-16 = 64px)
          Hidden on homepage where the hero extends full-bleed behind the transparent navbar */}
      {!isHomepage && <div className="h-16 shrink-0" aria-hidden="true" />}
      {/* Main content — no z-index set to avoid creating a stacking context
          that would block backdrop-filter from seeing the orbs */}
      <main className="flex-1 relative">{children}</main>
      <JcpFooter />
    </div>
  );
}
