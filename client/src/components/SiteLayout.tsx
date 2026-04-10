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

      {/* Floating ambient orbs — JioCommerce brand palette only.
          Fixed behind all content; visible through backdrop-filter blur on glass cards. */}
      <div
        className="fixed inset-0 overflow-hidden pointer-events-none"
        style={{ zIndex: -1 }}
        aria-hidden="true"
      >
        {/* Primary royal blue — top left */}
        <div className="glass-orb glass-orb-1" />
        {/* Lighter interactive blue — top right */}
        <div className="glass-orb glass-orb-2" />
        {/* Cyan accent — bottom center-left */}
        <div className="glass-orb glass-orb-3" />
        {/* Deep blue — mid left */}
        <div
          className="glass-orb"
          style={{
            width: 500, height: 500,
            background: "radial-gradient(circle, rgba(0, 87, 255, 0.12), transparent 70%)",
            top: "48%", left: "3%",
            animationDelay: "-5s",
            animationDuration: "28s",
          }}
        />
        {/* Cyan glow — lower right */}
        <div
          className="glass-orb"
          style={{
            width: 460, height: 460,
            background: "radial-gradient(circle, rgba(0, 198, 255, 0.10), transparent 70%)",
            top: "62%", right: "4%",
            animationDelay: "-10s",
            animationDuration: "24s",
          }}
        />
        {/* Royal blue — bottom center */}
        <div
          className="glass-orb"
          style={{
            width: 420, height: 420,
            background: "radial-gradient(circle, rgba(0, 87, 255, 0.10), transparent 70%)",
            bottom: "3%", left: "45%",
            animationDelay: "-18s",
            animationDuration: "26s",
          }}
        />
        {/* Electric blue — mid right */}
        <div
          className="glass-orb"
          style={{
            width: 380, height: 380,
            background: "radial-gradient(circle, rgba(59, 130, 246, 0.10), transparent 70%)",
            top: "33%", right: "22%",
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
