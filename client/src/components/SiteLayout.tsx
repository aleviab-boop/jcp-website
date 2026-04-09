import JcpNavigation from "./JcpNavigation";
import JcpFooter from "./JcpFooter";
import type { ReactNode } from "react";

interface SiteLayoutProps {
  children: ReactNode;
  className?: string;
}

export default function SiteLayout({ children, className = "" }: SiteLayoutProps) {
  return (
    <div className={`min-h-screen flex flex-col relative ${className}`}>
      {/* Glassmorphism page-level gradient mesh — lowest layer */}
      <div className="glass-page-bg" aria-hidden="true" />

      {/* Floating color orbs — these sit BEHIND content but ABOVE the gradient mesh.
          Using fixed positioning with z-[-1] so they're behind all content
          but visible through backdrop-filter blur on glass cards. */}
      <div
        className="fixed inset-0 overflow-hidden pointer-events-none"
        style={{ zIndex: -1 }}
        aria-hidden="true"
      >
        {/* Primary brand blue — top left */}
        <div className="glass-orb glass-orb-1" />
        {/* Violet — top right */}
        <div className="glass-orb glass-orb-2" />
        {/* Cyan — bottom center-left */}
        <div className="glass-orb glass-orb-3" />
        {/* Gold — mid left */}
        <div
          className="glass-orb"
          style={{
            width: 480, height: 480,
            background: "radial-gradient(circle, rgba(245, 169, 32, 0.3), transparent 70%)",
            top: "50%", left: "5%",
            animationDelay: "-5s",
            animationDuration: "28s",
          }}
        />
        {/* Coral — lower right */}
        <div
          className="glass-orb"
          style={{
            width: 520, height: 520,
            background: "radial-gradient(circle, rgba(255, 107, 107, 0.25), transparent 70%)",
            top: "65%", right: "5%",
            animationDelay: "-10s",
            animationDuration: "24s",
          }}
        />
        {/* Deep blue — bottom center */}
        <div
          className="glass-orb"
          style={{
            width: 420, height: 420,
            background: "radial-gradient(circle, rgba(54, 53, 241, 0.25), transparent 70%)",
            bottom: "3%", left: "45%",
            animationDelay: "-18s",
            animationDuration: "26s",
          }}
        />
        {/* Teal — mid right */}
        <div
          className="glass-orb"
          style={{
            width: 380, height: 380,
            background: "radial-gradient(circle, rgba(0, 213, 255, 0.2), transparent 70%)",
            top: "35%", right: "25%",
            animationDelay: "-12s",
            animationDuration: "30s",
          }}
        />
      </div>

      <JcpNavigation />
      {/* Spacer to push content below the fixed navbar (h-16 = 64px) */}
      <div className="h-16 shrink-0" aria-hidden="true" />
      {/* Main content — no z-index set to avoid creating a stacking context
          that would block backdrop-filter from seeing the orbs */}
      <main className="flex-1 relative">{children}</main>
      <JcpFooter />
    </div>
  );
}
