import JcpNavigation from "./JcpNavigation";
import JcpFooter from "./JcpFooter";
import type { ReactNode } from "react";
import { useLocation } from "wouter";
import RelatedPages from "./RelatedPages";
import type { RelatedContentContext } from "@shared/pageConnections";

interface SiteLayoutProps {
  children: ReactNode;
  className?: string;
  relatedContent?: RelatedContentContext;
}

export default function SiteLayout({
  children,
  className = "",
  relatedContent,
}: SiteLayoutProps) {
  const [location] = useLocation();
  const isHomepage = location === "/";

  return (
    <div
      className={`jcp-site-layout min-h-screen flex flex-col relative ${className}`}
    >
      <a
        className="jcp-skip-link"
        href="#jcp-main-content"
        onClick={() => document.getElementById("jcp-main-content")?.focus()}
      >
        Skip to main content
      </a>
      {/* Glassmorphism page-level gradient mesh — lowest layer */}
      <div className="glass-page-bg" aria-hidden="true" />

      {/* Orbs removed — flat lavender-white background (#EEEEF8) is now the page canvas */}

      <JcpNavigation />
      {/* Spacer to push content below the fixed navbar (h-16 = 64px)
          Hidden on homepage where the hero extends full-bleed behind the transparent navbar */}
      {!isHomepage && <div className="h-16 shrink-0" aria-hidden="true" />}
      {/* Main content — no z-index set to avoid creating a stacking context
          that would block backdrop-filter from seeing the orbs */}
      <main id="jcp-main-content" tabIndex={-1} className="flex-1 relative">
        {children}
        <RelatedPages path={location} content={relatedContent} />
      </main>
      <JcpFooter />
    </div>
  );
}
