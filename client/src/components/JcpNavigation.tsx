import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import RequestDemoModal from "@/components/RequestDemoModal";

// ─── JCP Logo ────────────────────────────────────────────────────────────────
function JcpLogo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2 shrink-0">
      <svg className="h-9 w-auto" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#jcp-nav-clip)">
          <path d="M2.85303 15.4043V28.3589C2.85423 30.4277 3.95763 32.3393 5.74983 33.3737L9.91083 35.7761V19.4783" fill={light ? "#fff" : "#3635F1"} />
          <path d="M31.0824 15.4038L19.8636 8.92619C18.0714 7.89179 15.864 7.89179 14.0718 8.92619L2.85303 15.4044L9.91083 19.4784L16.9692 15.4038L24.0258 19.4772L31.0836 15.4032L31.0824 15.4038Z" fill={light ? "#E8FF5A" : "#6464FF"} />
          <path d="M38.0897 43.9256L24.0245 35.8046V27.6416L16.9673 23.5664V36.524C16.9673 38.5916 18.0689 40.502 19.8587 41.537L31.0325 47.9996L38.0903 43.925L38.0897 43.9256Z" fill={light ? "#fff" : "#F5A920"} />
          <path d="M31.0322 39.8498V48.0002L42.2516 41.5226C44.0432 40.4882 45.1472 38.5766 45.1472 36.5072V31.7012L31.0322 39.8498" fill={light ? "#E8FF5A" : "#FFD747"} />
          <path d="M38.09 11.3266V19.4764L31.0322 23.5504V31.6996L42.2516 25.222C44.0432 24.1876 45.1472 22.276 45.1472 20.2066V7.25195L38.0894 11.3266H38.09Z" fill={light ? "#fff" : "#1ECAAE"} />
          <path d="M38.0896 11.3274L23.9746 3.1788L28.1368 0.7758C29.9284 -0.2586 32.1358 -0.2586 33.928 0.7758L45.1474 7.2528L38.0896 11.3274Z" fill={light ? "#E8FF5A" : "#7AE9D7"} />
        </g>
        <defs>
          <clipPath id="jcp-nav-clip"><rect width="48" height="48" fill="white" /></clipPath>
        </defs>
      </svg>
      <span style={{ fontWeight: 700, fontSize: "1rem", color: light ? "#fff" : "#1A1A2E" }}>
        Jio Commerce <span style={{ color: light ? "#E8FF5A" : "#3635F1" }}>Platform</span>
      </span>
    </Link>
  );
}

// ─── Nav link groups for the overlay menu ─────────────────────────────────────
const MENU_GROUPS = [
  {
    heading: "Platform",
    links: [
      { label: "E-Commerce Solutions", href: "/ecommerce-solutions" },
      { label: "In-Store Commerce", href: "/in-store-commerce" },
      { label: "Order Management", href: "/order-management-system" },
      { label: "Warehouse Management", href: "/warehouse-management" },
      { label: "AI for Commerce", href: "/ai-for-commerce" },
      { label: "Catalog Management", href: "/catalog-management" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "Omnichannel", href: "/inventory-aggregation" },
      { label: "Multi-Storefront", href: "/multi-storefront" },
      { label: "Supply Chain", href: "/supply-chain-logistics" },
      { label: "Global Commerce", href: "/global-commerce" },
      { label: "Cart & Checkout", href: "/cart-and-checkout" },
      { label: "Returns & Refunds", href: "/returns-and-refunds" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Case Studies", href: "/case-studies" },
      { label: "Blog", href: "/blog" },
      { label: "Architecture", href: "/architecture" },
      { label: "Update Log", href: "/update-log" },
      { label: "Status", href: "/status" },
    ],
  },
  {
    heading: "Editions",
    links: [
      { label: "Editions 2026", href: "https://jiocommerce-v2.webflow.io/editions/playground" },
      { label: "Editions 2025", href: "https://www.jiocommerce.io/editions/2025" },
      { label: "Editions 2024", href: "https://www.jiocommerce.io/editions/2024" },
    ],
  },
];

// ─── Full-screen overlay menu ─────────────────────────────────────────────────
function OverlayMenu({ open, onClose, onDemoOpen }: { open: boolean; onClose: () => void; onDemoOpen: () => void }) {
  const [, navigate] = useLocation();

  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const handleLink = (href: string) => {
    onClose();
    if (href.startsWith("http")) {
      window.open(href, "_blank", "noopener noreferrer");
    } else {
      navigate(href);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 200,
            background: "#D4FF4B",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* Top bar inside overlay */}
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 40px",
            height: 72,
            flexShrink: 0,
          }}>
            <JcpLogo light={false} />
            <button
              onClick={onClose}
              style={{
                background: "none",
                border: "2px solid rgba(0,0,0,0.2)",
                borderRadius: 100,
                padding: "8px 20px",
                fontSize: "0.875rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                cursor: "pointer",
                color: "#1A1A1A",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              CLOSE
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 1l12 12M1 13L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Main content */}
          <div style={{
            flex: 1,
            display: "flex",
            alignItems: "stretch",
            padding: "0 40px 40px",
            gap: 0,
            overflow: "hidden",
          }}>
            {/* Left: large nav items */}
            <div style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 0,
            }}>
              {MENU_GROUPS.map((group, gi) => (
                <motion.div
                  key={group.heading}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 60 }}
                  transition={{ duration: 0.4, delay: gi * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  style={{ borderBottom: gi < MENU_GROUPS.length - 1 ? "1px solid rgba(0,0,0,0.12)" : "none", padding: "16px 0" }}
                >
                  <div style={{ display: "flex", alignItems: "baseline", gap: 32, flexWrap: "wrap" }}>
                    <span style={{
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "rgba(0,0,0,0.45)",
                      minWidth: 110,
                      flexShrink: 0,
                    }}>
                      {group.heading}
                    </span>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px" }}>
                      {group.links.map((link, li) => (
                        <motion.button
                          key={link.label}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 16 }}
                          transition={{ duration: 0.35, delay: gi * 0.06 + li * 0.03 + 0.1, ease: [0.22, 1, 0.36, 1] }}
                          onClick={() => handleLink(link.href)}
                          style={{
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            fontSize: "clamp(1rem, 1.6vw, 1.4rem)",
                            fontWeight: 700,
                            color: "#1A1A1A",
                            padding: "4px 0",
                            letterSpacing: "-0.01em",
                            textAlign: "left",
                            transition: "opacity 0.15s",
                            lineHeight: 1.3,
                          }}
                          onMouseEnter={e => (e.currentTarget.style.opacity = "0.5")}
                          onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
                        >
                          {link.label}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right: CTA column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: 240,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                gap: 12,
                paddingLeft: 40,
                borderLeft: "1px solid rgba(0,0,0,0.12)",
                flexShrink: 0,
              }}
            >
              <button
                onClick={() => { onClose(); onDemoOpen(); }}
                style={{
                  background: "#1A1A1A",
                  color: "#D4FF4B",
                  border: "none",
                  borderRadius: 100,
                  padding: "14px 28px",
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  letterSpacing: "0.02em",
                  textAlign: "center",
                }}
              >
                Request a Demo →
              </button>
              <button
                onClick={() => handleLink("/case-studies")}
                style={{
                  background: "transparent",
                  color: "#1A1A1A",
                  border: "2px solid rgba(0,0,0,0.25)",
                  borderRadius: 100,
                  padding: "14px 28px",
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  letterSpacing: "0.02em",
                  textAlign: "center",
                }}
              >
                Case Studies
              </button>
              <a
                href="https://www.jiocommerce.io/editions/2025"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "transparent",
                  color: "#1A1A1A",
                  border: "2px solid rgba(0,0,0,0.25)",
                  borderRadius: 100,
                  padding: "14px 28px",
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  letterSpacing: "0.02em",
                  textAlign: "center",
                  textDecoration: "none",
                  display: "block",
                }}
              >
                Editions 2025 ↗
              </a>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Main export ─────────────────────────────────────────────────────────────
export default function JcpNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [location]);

  return (
    <>
      <header style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: scrolled ? "rgba(255,255,255,0.96)" : "#fff",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #E5E7EB" : "1px solid transparent",
        transition: "all 0.2s",
      }}>
        <div style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 40px",
          height: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}>
          {/* Logo */}
          <JcpLogo />

          {/* Right side: admin/sign-in + MENU button */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {user?.role === "admin" && (
              <Link href="/admin">
                <button style={{
                  background: "none",
                  border: "1px solid rgba(54,53,241,0.3)",
                  borderRadius: 100,
                  padding: "7px 16px",
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  color: "#3635F1",
                  cursor: "pointer",
                  letterSpacing: "0.04em",
                }}>
                  ADMIN
                </button>
              </Link>
            )}
            {!user && (
              <a href={getLoginUrl()} style={{
                background: "none",
                border: "1px solid rgba(0,0,0,0.15)",
                borderRadius: 100,
                padding: "7px 16px",
                fontSize: "0.8rem",
                fontWeight: 700,
                color: "#374151",
                cursor: "pointer",
                letterSpacing: "0.04em",
                textDecoration: "none",
              }}>
                SIGN IN
              </a>
            )}
            <button
              onClick={() => setMenuOpen(true)}
              style={{
                background: "#1A1A1A",
                border: "none",
                borderRadius: 100,
                padding: "9px 22px",
                fontSize: "0.8rem",
                fontWeight: 700,
                color: "#fff",
                cursor: "pointer",
                letterSpacing: "0.08em",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              MENU
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <path d="M0 1h14M0 5h14M0 9h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <OverlayMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onDemoOpen={() => setDemoOpen(true)}
      />

      <RequestDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </>
  );
}
