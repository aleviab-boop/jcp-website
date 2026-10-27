import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  isValidElement,
} from "react";
import { useLocation } from "wouter";
import type { NavigationProps, NavItem } from "../types";

const F = "JioTypeW05, sans-serif";

export function Navigation({
  device = "desktop",
  logo,
  darkLogo,
  navItems,
  items,
  sticky = true,
  transparentHero = false,
  cta,
  ctaSlot,
  menuCategories,
  menuItems,
}: NavigationProps) {
  const [location] = useLocation();
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const [activeDomain, setActiveDomain] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileOpenLabel, setMobileOpenLabel] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [canHoverReveal, setCanHoverReveal] = useState(false);

  // Refs for keyboard navigation
  const navButtonsRef = useRef<
    (HTMLButtonElement | HTMLAnchorElement | null)[]
  >([]);
  const megaMenuRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const mobilePanelRef = useRef<HTMLDivElement | null>(null);
  const mobileButtonRef = useRef<HTMLButtonElement | null>(null);

  // Dismiss disclosure panels outside the header; preserve normal link tab order.
  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpenLabel(null);
        setActiveDomain(null);
      }
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const resize = () => {
      setOpenLabel(null);
      setActiveDomain(null);
      setMobileOpen(false);
      setMobileOpenLabel(null);
    };
    media.addEventListener("change", resize);
    return () => media.removeEventListener("change", resize);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const background = Array.from(
      document.querySelectorAll<HTMLElement>("main, footer")
    );
    const previous = background.map(element => element.inert);
    background.forEach(element => {
      element.inert = true;
    });
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        setMobileOpenLabel(null);
        mobileButtonRef.current?.focus();
      }
      if (event.key === "Tab") {
        const elements = [
          ...Array.from(
            headerRef.current?.querySelectorAll<HTMLElement>(
              "a[href], button"
            ) ?? []
          ),
          ...Array.from(
            mobilePanelRef.current?.querySelectorAll<HTMLElement>(
              "a[href], button"
            ) ?? []
          ),
        ].filter(element => element.getClientRects().length > 0);
        const first = elements[0],
          last = elements[elements.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", keyboard);
    return () => {
      document.removeEventListener("keydown", keyboard);
      background.forEach((element, index) => {
        element.inert = previous[index];
      });
    };
  }, [mobileOpen]);

  const allItems: NavItem[] = items ?? navItems ?? [];

  // Hover-to-open: debounced close timer to prevent flickering
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const startCloseTimer = useCallback(() => {
    cancelCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      if (headerRef.current?.contains(document.activeElement)) return;
      setOpenLabel(null);
      setActiveDomain(null);
      closeTimerRef.current = null;
    }, 180);
  }, [cancelCloseTimer]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      cancelCloseTimer();
    };
  }, [cancelCloseTimer]);

  // Keyboard navigation handler for top-level nav buttons
  const handleNavKeyDown = useCallback(
    (e: React.KeyboardEvent, index: number, item: NavItem) => {
      const hasDrop = Boolean(item.renderPanel || item.children?.length);

      switch (e.key) {
        case "ArrowRight": {
          e.preventDefault();
          const nextIndex = (index + 1) % allItems.length;
          navButtonsRef.current[nextIndex]?.focus();
          break;
        }
        case "ArrowLeft": {
          e.preventDefault();
          const prevIndex = (index - 1 + allItems.length) % allItems.length;
          navButtonsRef.current[prevIndex]?.focus();
          break;
        }
        case "ArrowDown": {
          if (hasDrop) {
            e.preventDefault();
            cancelCloseTimer();
            setActiveDomain(null);
            setOpenLabel(item.label);
            // Focus first item in the mega-menu after it renders
            requestAnimationFrame(() => {
              const firstLink = megaMenuRef.current?.querySelector(
                "a, button:not([disabled])"
              ) as HTMLElement;
              firstLink?.focus();
            });
          }
          break;
        }
        case "Escape": {
          e.preventDefault();
          setOpenLabel(null);
          setActiveDomain(null);
          navButtonsRef.current[index]?.focus();
          break;
        }
      }
    },
    [allItems, cancelCloseTimer]
  );

  // Keyboard navigation handler for mega-menu panel
  const handleMegaMenuKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        const currentIndex = allItems.findIndex(i => i.label === openLabel);
        setOpenLabel(null);
        setActiveDomain(null);
        if (currentIndex >= 0) navButtonsRef.current[currentIndex]?.focus();
        return;
      }

      if (allItems.find(item => item.label === openLabel)?.renderPanel) return;

      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const focusable = megaMenuRef.current?.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])"
        );
        if (!focusable || focusable.length === 0) return;
        const items = Array.from(focusable);
        const currentFocusIndex = items.indexOf(
          document.activeElement as HTMLElement
        );
        let nextFocusIndex: number;
        if (e.key === "ArrowDown") {
          nextFocusIndex =
            currentFocusIndex < items.length - 1 ? currentFocusIndex + 1 : 0;
        } else {
          nextFocusIndex =
            currentFocusIndex > 0 ? currentFocusIndex - 1 : items.length - 1;
        }
        items[nextFocusIndex]?.focus();
      }

      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const currentIndex = allItems.findIndex(i => i.label === openLabel);
        const direction = e.key === "ArrowRight" ? 1 : -1;
        // Find next item with dropdown
        let nextIndex = currentIndex;
        for (let step = 0; step < allItems.length; step++) {
          nextIndex =
            (nextIndex + direction + allItems.length) % allItems.length;
          if (
            Boolean(
              allItems[nextIndex].renderPanel ||
                allItems[nextIndex].children?.length
            )
          )
            break;
        }
        setActiveDomain(null);
        setOpenLabel(allItems[nextIndex].label);
        navButtonsRef.current[nextIndex]?.focus();
      }
    },
    [allItems, openLabel]
  );

  // Keep touch and narrow layouts visible; only desktop pointers can reveal on hover.
  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine)"
    );
    const update = () => {
      setCanHoverReveal(media.matches);
      setHovered(false);
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const h = () => {
      const isNowScrolled = window.scrollY > 60;
      setScrolled(isNowScrolled);
      // When scrolling back into the hero zone, reset hover so navbar hides again
      if (!isNowScrolled && transparentHero) {
        setHovered(false);
      }
    };
    window.addEventListener("scroll", h, { passive: true });
    h(); // check initial state
    return () => window.removeEventListener("scroll", h);
  }, [transparentHero]);

  // Transparent hero mode: transparent bg + white text when at top, solid white bg + dark text when scrolled
  const isTransparent =
    transparentHero && !scrolled && !openLabel && !mobileOpen;
  // Hover reveal is desktop-only; body scroll locking must never hide an open menu.
  const isHidden =
    canHoverReveal &&
    transparentHero &&
    !scrolled &&
    !hovered &&
    !focusWithin &&
    !openLabel &&
    !mobileOpen;

  useEffect(() => {
    setOpenLabel(null);
    setMobileOpen(false);
    setMobileOpenLabel(null);
  }, [location]);

  // Lock body scroll when mobile menu is open (iOS Safari compatible)
  useEffect(() => {
    if (mobileOpen) {
      const savedScrollY = window.scrollY;
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
      document.body.style.top = `-${savedScrollY}px`;
    } else {
      const scrollY = document.body.style.top;
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.top = "";
      if (scrollY) {
        window.scrollTo({
          top: parseInt(scrollY || "0", 10) * -1,
          behavior: "instant",
        });
      }
    }
    return () => {
      const scrollY = document.body.style.top;
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.top = "";
      if (scrollY) {
        window.scrollTo({
          top: parseInt(scrollY || "0", 10) * -1,
          behavior: "instant",
        });
      }
    };
  }, [mobileOpen]);

  const lightLogoEl = isValidElement(logo) ? (
    logo
  ) : logo && typeof logo === "object" && "src" in (logo as object) ? (
    <img
      src={(logo as { src: string; alt: string }).src}
      alt={(logo as { src: string; alt: string }).alt}
      style={{ height: 28, width: "auto" }}
    />
  ) : null;

  // Use dark logo when navbar is in transparent mode (over hero), otherwise light logo
  const logoEl = isTransparent && darkLogo ? darkLogo : lightLogoEl;

  const isActive = (item: NavItem): boolean => {
    if (item.href && location === item.href) return true;
    if (item.children?.some(c => c.href && location === c.href)) return true;
    return false;
  };

  const openItem = openLabel ? allItems.find(i => i.label === openLabel) : null;
  const hasMegaMenuData =
    menuCategories &&
    menuCategories.length > 0 &&
    menuItems &&
    menuItems.length > 0;

  // Derive categories from children domain field when no explicit menuCategories
  const derivedCategories: { label: string; domain: string }[] = [];
  if (openItem?.children && !hasMegaMenuData) {
    const seen = new Set<string>();
    openItem.children.forEach(child => {
      const domain = (child as any).domain ?? "all";
      if (!seen.has(domain)) {
        seen.add(domain);
        derivedCategories.push({
          label: (child as any).domainLabel ?? domain,
          domain,
        });
      }
    });
  }

  const categories = hasMegaMenuData ? menuCategories! : derivedCategories;
  const showCategorySidebar = categories.length > 1;

  // Synchronously derive activeDomain: when a menu is open and no domain is selected yet,
  // default to the first category's domain. This avoids the blank-on-first-click bug
  // that occurred when the async useEffect hadn't fired yet during the initial render.
  const effectiveActiveDomain = (() => {
    if (openLabel && categories.length > 0) {
      return activeDomain ?? categories[0].domain;
    }
    return activeDomain;
  })();

  // Keep activeDomain state in sync for subsequent interactions
  useEffect(() => {
    if (openLabel && categories.length > 0 && activeDomain === null) {
      setActiveDomain(categories[0].domain);
    } else if (!openLabel && activeDomain !== null) {
      setActiveDomain(null);
    }
  }, [openLabel, categories, activeDomain]);

  // L3 items for right panel
  const visibleL3Items = hasMegaMenuData
    ? menuItems!.filter(
        m => !effectiveActiveDomain || m.domain === effectiveActiveDomain
      )
    : (openItem?.children ?? [])
        .map(child => ({
          icon: (child as any).icon,
          title: child.label,
          subtitle: (child as any).description ?? "",
          href: child.href ?? "#",
          domain: (child as any).domain ?? "all",
        }))
        .filter(
          item =>
            !effectiveActiveDomain ||
            categories.length <= 1 ||
            item.domain === effectiveActiveDomain
        );

  // Dynamic colors based on transparent state
  const navTextColor = isTransparent ? "rgba(255,255,255,0.9)" : "#374151";
  const navActiveTextColor = isTransparent
    ? "#ffffff"
    : "var(--jio-color-primary)";
  const navActiveBg = isTransparent
    ? "rgba(255,255,255,0.15)"
    : "var(--jio-color-primary-pale)";

  return (
    <>
      {openLabel && (
        <div
          aria-hidden="true"
          className="hidden lg:block fixed inset-0 top-16 z-40 bg-[#0b1029]/25 backdrop-blur-[2px]"
        />
      )}
      {/* Invisible hover trigger zone at top of page */}
      {canHoverReveal && transparentHero && !scrolled && !mobileOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            height: 80,
            zIndex: 49,
          }}
          onMouseEnter={() => setHovered(true)}
        />
      )}
      <header
        ref={headerRef}
        onFocusCapture={() => {
          setFocusWithin(true);
          setHovered(true);
        }}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget as Node)) {
            setFocusWithin(false);
            setOpenLabel(null);
            setActiveDomain(null);
          }
        }}
        data-transparent={isTransparent ? "true" : undefined}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          if (!openLabel) setHovered(false);
        }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          width: "100%",
          fontFamily: F,
          background: isHidden
            ? "transparent"
            : isTransparent
              ? "transparent"
              : "#ffffff",
          backdropFilter: "none",
          WebkitBackdropFilter: "none",
          borderBottom: isHidden
            ? "none"
            : isTransparent
              ? "none"
              : "1px solid rgba(229,231,235,0.8)",
          boxShadow: isHidden
            ? "none"
            : isTransparent
              ? "none"
              : scrolled
                ? "0 1px 12px rgba(0,87,255,0.06)"
                : "0 1px 4px rgba(0,0,0,0.04)",
          opacity: isHidden ? 0 : 1,
          transform: isHidden ? "translateY(-100%)" : "translateY(0)",
          transition:
            "opacity 0.4s ease, transform 0.4s ease, background 0.4s ease, box-shadow 0.4s ease, border-bottom 0.4s ease, backdrop-filter 0.4s ease, -webkit-backdrop-filter 0.4s ease",
          pointerEvents: isHidden ? "none" : "auto",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Logo */}
          <div
            className="flex-shrink-0"
            style={{ transition: "opacity 0.3s ease" }}
          >
            {logoEl}
          </div>

          {/* Desktop nav */}
          <nav
            className="hidden lg:flex items-center gap-1 flex-1 justify-center"
            aria-label="Main navigation"
          >
            {allItems.map((item, index) => {
              const active = isActive(item);
              const isOpen = openLabel === item.label;
              const hasDrop = Boolean(
                item.renderPanel || item.children?.length
              );
              if (!hasDrop && item.href)
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    ref={el => {
                      navButtonsRef.current[index] = el;
                    }}
                    aria-current={active ? "page" : undefined}
                    onKeyDown={e => handleNavKeyDown(e, index, item)}
                    className="flex items-center px-3 py-2 rounded-lg text-sm font-medium"
                    style={{
                      color: active ? navActiveTextColor : navTextColor,
                      background: active ? navActiveBg : "transparent",
                      textDecoration: "none",
                      fontFamily: F,
                    }}
                  >
                    {item.label}
                  </a>
                );
              return (
                <button
                  key={item.label}
                  ref={el => {
                    navButtonsRef.current[index] = el;
                  }}
                  type="button"
                  aria-controls={
                    hasDrop && isOpen
                      ? `navigation-${item.label.toLowerCase()}`
                      : undefined
                  }
                  aria-expanded={hasDrop ? isOpen : undefined}
                  onKeyDown={e => handleNavKeyDown(e, index, item)}
                  onMouseEnter={cancelCloseTimer}
                  onClick={() => {
                    if (!hasDrop) return;
                    if (isOpen) {
                      cancelCloseTimer();
                      setOpenLabel(null);
                      setActiveDomain(null);
                    } else {
                      cancelCloseTimer();
                      setActiveDomain(null);
                      setOpenLabel(item.label);
                    }
                  }}
                  className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium"
                  style={{
                    background: active || isOpen ? navActiveBg : "transparent",
                    color: active || isOpen ? navActiveTextColor : navTextColor,
                    border: "none",
                    cursor: hasDrop ? "pointer" : "default",
                    fontFamily: F,
                    transition: "color 0.35s ease, background 0.35s ease",
                  }}
                >
                  {item.label}
                  {hasDrop && (
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      style={{
                        transform: isOpen ? "rotate(180deg)" : "none",
                        transition: "transform 0.15s",
                      }}
                    >
                      <path
                        d="M2 4l4 4 4-4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
              );
            })}
          </nav>

          {/* CTA slot */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            {ctaSlot ??
              (cta && (
                <a
                  href={cta.href}
                  className="px-4 py-2 rounded-full text-sm font-semibold text-white"
                  style={{
                    background: isTransparent
                      ? "rgba(255,255,255,0.15)"
                      : "var(--jio-color-primary)",
                    backdropFilter: isTransparent ? "blur(8px)" : "none",
                    WebkitBackdropFilter: isTransparent ? "blur(8px)" : "none",
                    border: isTransparent
                      ? "1px solid rgba(255,255,255,0.3)"
                      : "none",
                    textDecoration: "none",
                    transition: "background 0.4s ease",
                  }}
                >
                  {cta.label}
                </a>
              ))}
          </div>

          {/* Mobile hamburger button */}
          <button
            type="button"
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg transition-colors"
            style={{
              color: isTransparent ? "#fff" : "#374151",
              background: "transparent",
              border: "none",
              cursor: "pointer",
            }}
            ref={mobileButtonRef}
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? "mobile-navigation" : undefined}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen(v => !v)}
          >
            {mobileOpen ? (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>

        {/* ── Mega-menu panel ── */}
        {openLabel && openItem && (
          <div
            ref={megaMenuRef}
            className="hidden lg:block border-t"
            id={`navigation-${openLabel.toLowerCase()}`}
            role="region"
            aria-label={`${openLabel} submenu`}
            style={{
              borderColor: "rgba(255,255,255,0.4)",
              background: "rgba(255,255,255,0.6)",
              backdropFilter: "blur(24px) saturate(1.5)",
              WebkitBackdropFilter: "blur(24px) saturate(1.5)",
              boxShadow:
                "0 16px 48px rgba(0,87,255,0.08), inset 0 1px 0 rgba(255,255,255,0.7)",
            }}
            onMouseEnter={() => {
              cancelCloseTimer();
            }}
            onMouseLeave={() => {
              startCloseTimer();
            }}
            onKeyDown={handleMegaMenuKeyDown}
          >
            {openItem.renderPanel ? (
              openItem.renderPanel({
                mobile: false,
                onNavigate: () => {
                  setOpenLabel(null);
                  setActiveDomain(null);
                },
              })
            ) : (
              <div
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex"
                style={{ minHeight: 280 }}
              >
                {/* Left sidebar — Foundation/Menu categories */}
                {showCategorySidebar && (
                  <div
                    className="flex-shrink-0 py-6 pr-6 border-r"
                    style={{
                      width: 200,
                      borderColor: "var(--jio-color-border)",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: F,
                        fontSize: "0.6875rem",
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "var(--jio-color-muted)",
                        margin: "0 0 12px",
                      }}
                    >
                      Categories
                    </p>
                    <div className="flex flex-col gap-1">
                      {categories.map(cat => {
                        const isCatActive =
                          effectiveActiveDomain === cat.domain;
                        return (
                          <button
                            key={cat.domain}
                            type="button"
                            aria-pressed={isCatActive}
                            aria-controls={`navigation-${openLabel.toLowerCase()}-links`}
                            onMouseEnter={() => setActiveDomain(cat.domain)}
                            onClick={() => setActiveDomain(cat.domain)}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              width: "100%",
                              padding: "8px 12px",
                              borderRadius: 8,
                              background: isCatActive
                                ? "var(--jio-color-primary-pale)"
                                : "transparent",
                              color: isCatActive
                                ? "var(--jio-color-primary)"
                                : "var(--jio-color-heading)",
                              fontFamily: F,
                              fontSize: "0.875rem",
                              fontWeight: isCatActive ? 600 : 500,
                              border: "none",
                              cursor: "pointer",
                              textAlign: "left",
                              transition: "all 0.15s",
                            }}
                          >
                            <span>{cat.label}</span>
                            {isCatActive && (
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 12 12"
                                fill="none"
                              >
                                <path
                                  d="M4 2l4 4-4 4"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Right panel — Foundation/L3 menu items */}
                <div
                  id={`navigation-${openLabel.toLowerCase()}-links`}
                  className="flex-1 py-6"
                  style={{ paddingLeft: showCategorySidebar ? 24 : 0 }}
                >
                  {showCategorySidebar && effectiveActiveDomain && (
                    <p
                      style={{
                        fontFamily: F,
                        fontSize: "0.6875rem",
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "var(--jio-color-muted)",
                        margin: "0 0 12px",
                      }}
                    >
                      {categories.find(c => c.domain === effectiveActiveDomain)
                        ?.label ?? effectiveActiveDomain}
                    </p>
                  )}
                  <div
                    className="grid gap-1"
                    style={{
                      gridTemplateColumns:
                        "repeat(auto-fill, minmax(240px, 1fr))",
                    }}
                  >
                    {visibleL3Items.map((item, i) => (
                      <a
                        key={i}
                        href={(item as any).href ?? "#"}
                        className="flex items-start gap-3 p-3 rounded-xl group"
                        style={{
                          textDecoration: "none",
                          background: "transparent",
                          transition: "background 0.15s",
                        }}
                        onMouseEnter={e =>
                          (e.currentTarget.style.background =
                            "var(--jio-color-primary-pale)")
                        }
                        onMouseLeave={e =>
                          (e.currentTarget.style.background = "transparent")
                        }
                        onClick={() => {
                          setOpenLabel(null);
                          setActiveDomain(null);
                        }}
                      >
                        {(item as any).icon && (
                          <div
                            className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
                            style={{
                              background: "var(--jio-color-bg-soft)",
                              color: "var(--jio-color-primary)",
                            }}
                          >
                            {(item as any).icon}
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              style={{
                                fontFamily: F,
                                fontSize: "0.875rem",
                                fontWeight: 600,
                                color: "var(--jio-color-heading)",
                                lineHeight: 1.4,
                              }}
                            >
                              {(item as any).title ?? (item as any).label}
                            </span>
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 12 12"
                              fill="none"
                              className="flex-shrink-0 opacity-0 group-hover:opacity-100"
                              style={{ transition: "opacity 0.15s" }}
                            >
                              <path
                                d="M2 6h8M7 3l3 3-3 3"
                                stroke="var(--jio-color-primary)"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                          {(item as any).subtitle && (
                            <span
                              style={{
                                fontFamily: F,
                                fontSize: "0.75rem",
                                color: "var(--jio-color-body)",
                                lineHeight: 1.5,
                                display: "block",
                                marginTop: 2,
                              }}
                            >
                              {(item as any).subtitle}
                            </span>
                          )}
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </header>

      {/* ── Mobile menu overlay ── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 lg:hidden"
          style={{ zIndex: 49, top: 64 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0"
            style={{
              background: "rgba(0,0,0,0.2)",
              backdropFilter: "blur(4px)",
              WebkitBackdropFilter: "blur(4px)",
            }}
            onClick={() => {
              setMobileOpen(false);
              setMobileOpenLabel(null);
            }}
          />
          {/* Panel */}
          <div
            ref={mobilePanelRef}
            id="mobile-navigation"
            role="navigation"
            aria-label="Mobile navigation"
            className="absolute top-0 left-0 right-0 bottom-0 overflow-y-auto"
            style={{
              background: "#ffffff",
              WebkitOverflowScrolling: "touch",
              overscrollBehavior: "contain",
            }}
          >
            <div style={{ padding: "16px 20px" }}>
              {allItems.map(item => {
                const hasDrop = Boolean(
                  item.renderPanel || item.children?.length
                );
                const isItemOpen = mobileOpenLabel === item.label;
                if (!hasDrop && item.href)
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      aria-current={location === item.href ? "page" : undefined}
                      onClick={() => {
                        setMobileOpen(false);
                        setMobileOpenLabel(null);
                      }}
                      style={{
                        display: "block",
                        padding: "14px 4px",
                        color: "#1f2937",
                        fontSize: 15,
                        fontWeight: 600,
                        textDecoration: "none",
                        borderBottom: "1px solid rgba(229,231,235,0.6)",
                      }}
                    >
                      {item.label}
                    </a>
                  );
                return (
                  <div
                    key={item.label}
                    style={{ borderBottom: "1px solid rgba(229,231,235,0.6)" }}
                  >
                    <button
                      type="button"
                      aria-expanded={hasDrop ? isItemOpen : undefined}
                      aria-controls={
                        hasDrop && isItemOpen
                          ? `mobile-navigation-${item.label.toLowerCase()}`
                          : undefined
                      }
                      onClick={() =>
                        hasDrop
                          ? setMobileOpenLabel(isItemOpen ? null : item.label)
                          : undefined
                      }
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        width: "100%",
                        padding: "14px 4px",
                        fontFamily: F,
                        fontSize: "15px",
                        fontWeight: 600,
                        color: "#1f2937",
                        background: "none",
                        border: "none",
                        cursor: hasDrop ? "pointer" : "default",
                        textAlign: "left",
                      }}
                    >
                      {item.label}
                      {hasDrop && (
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 12 12"
                          fill="none"
                          style={{
                            color: "#59677d",
                            transform: isItemOpen ? "rotate(180deg)" : "none",
                            transition: "transform 0.2s",
                          }}
                        >
                          <path
                            d="M2 4l4 4 4-4"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </button>
                    {isItemOpen && (
                      <div id={`mobile-navigation-${item.label.toLowerCase()}`}>
                        {isItemOpen && item.renderPanel
                          ? item.renderPanel({
                              mobile: true,
                              onNavigate: () => {
                                setMobileOpen(false);
                                setMobileOpenLabel(null);
                              },
                            })
                          : isItemOpen &&
                            item.children && (
                              <div style={{ paddingBottom: 12 }}>
                                {item.children.map((child, ci) => {
                                  const childIcon = (child as any).icon;
                                  const childDesc =
                                    (child as any).description ?? "";
                                  const isExternal = (child as any).external;
                                  const linkContent = (
                                    <div
                                      style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 12,
                                        padding: "10px 12px",
                                        borderRadius: 12,
                                        transition: "background 0.15s",
                                      }}
                                      className="hover:bg-blue-50/60"
                                    >
                                      {childIcon && (
                                        <div
                                          style={{
                                            width: 28,
                                            height: 28,
                                            borderRadius: 8,
                                            background: "rgba(0,87,255,0.08)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            flexShrink: 0,
                                            color: "var(--jio-color-primary)",
                                          }}
                                        >
                                          {childIcon}
                                        </div>
                                      )}
                                      <div style={{ minWidth: 0 }}>
                                        <div
                                          style={{
                                            fontFamily: F,
                                            fontSize: "14px",
                                            fontWeight: 500,
                                            color: "#374151",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                            whiteSpace: "nowrap",
                                          }}
                                        >
                                          {child.label}
                                        </div>
                                        {childDesc && (
                                          <div
                                            style={{
                                              fontFamily: F,
                                              fontSize: "11px",
                                              color: "#59677d",
                                              overflow: "hidden",
                                              textOverflow: "ellipsis",
                                              whiteSpace: "nowrap",
                                            }}
                                          >
                                            {childDesc}
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  );
                                  return isExternal ? (
                                    <a
                                      key={ci}
                                      href={child.href ?? "#"}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      style={{
                                        textDecoration: "none",
                                        display: "block",
                                      }}
                                      onClick={() => {
                                        setMobileOpen(false);
                                        setMobileOpenLabel(null);
                                      }}
                                    >
                                      {linkContent}
                                    </a>
                                  ) : (
                                    <a
                                      key={ci}
                                      href={child.href ?? "#"}
                                      style={{
                                        textDecoration: "none",
                                        display: "block",
                                      }}
                                      onClick={() => {
                                        setMobileOpen(false);
                                        setMobileOpenLabel(null);
                                      }}
                                    >
                                      {linkContent}
                                    </a>
                                  );
                                })}
                              </div>
                            )}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Mobile CTA */}
              <div
                onClick={() => {
                  setMobileOpen(false);
                  setMobileOpenLabel(null);
                }}
                style={{
                  marginTop: 24,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  paddingBottom: 32,
                }}
              >
                {ctaSlot}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
