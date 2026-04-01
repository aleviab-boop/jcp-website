import JcpNavigation from "./JcpNavigation";
import JcpFooter from "./JcpFooter";
import type { ReactNode } from "react";

interface SiteLayoutProps {
  children: ReactNode;
  className?: string;
}

export default function SiteLayout({ children, className = "" }: SiteLayoutProps) {
  return (
    <div className={`min-h-screen flex flex-col bg-background ${className}`}>
      <JcpNavigation />
      <main className="flex-1">{children}</main>
      <JcpFooter />
    </div>
  );
}
