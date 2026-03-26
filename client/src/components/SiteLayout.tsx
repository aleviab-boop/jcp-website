import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import type { ReactNode } from "react";

interface SiteLayoutProps {
  children: ReactNode;
  className?: string;
}

export default function SiteLayout({ children, className = "" }: SiteLayoutProps) {
  return (
    <div className={`min-h-screen flex flex-col bg-background ${className}`}>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
