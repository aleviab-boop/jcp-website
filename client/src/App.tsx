import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch, useLocation } from "wouter";
import { useEffect, useRef, lazy, Suspense } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

// ─── Eagerly loaded (critical path — visible on first paint) ───────────────
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

// ─── Lazy-loaded pages (loaded only when navigated to) ────────────────────
// Core
const AboutUs = lazy(() => import("./pages/AboutUs"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const Demo = lazy(() => import("./pages/Demo"));
const Editions = lazy(() => import("./pages/Editions"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogDetail = lazy(() => import("./pages/BlogDetail"));
const CaseStudies = lazy(() => import("./pages/CaseStudies"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Solutions = lazy(() => import("./pages/Solutions"));
const Products = lazy(() => import("./pages/Products"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Status = lazy(() => import("./pages/Status"));
const UpdateLog = lazy(() => import("./pages/UpdateLog"));
const DesignSystem = lazy(() => import("./pages/DesignSystem"));
const SectionShowcase = lazy(() => import("./pages/SectionShowcase"));

// Platform
const EcommerceSolutions = lazy(() => import("./pages/EcommerceSolutions"));
const InStoreCommerce = lazy(() => import("./pages/InStoreCommerce"));
const OmniPOS = lazy(() => import("./pages/OmniPOS"));
const OrderManagement = lazy(() => import("./pages/OrderManagement"));
const OrderRouting = lazy(() => import("./pages/OrderRouting"));
const PickAndPack = lazy(() => import("./pages/PickAndPack"));
const CatalogManagement = lazy(() => import("./pages/CatalogManagement"));
const WarehouseManagement = lazy(() => import("./pages/WarehouseManagement"));
const TransportManagement = lazy(() => import("./pages/TransportManagement"));
const MarketingPromotions = lazy(() => import("./pages/MarketingPromotions"));
const MultiStorefront = lazy(() => import("./pages/MultiStorefront"));
const ModularAPI = lazy(() => import("./pages/ModularAPI"));
const ExtensionEcosystem = lazy(() => import("./pages/ExtensionEcosystem"));
const Architecture = lazy(() => import("./pages/Architecture"));
const Channels = lazy(() => import("./pages/Channels"));

// Solutions
const AIForCommerce = lazy(() => import("./pages/AIForCommerce"));
const InventoryAggregation = lazy(() => import("./pages/InventoryAggregation"));
const GlobalCommerce = lazy(() => import("./pages/GlobalCommerce"));
const SupplyChainLogistics = lazy(() => import("./pages/SupplyChainLogistics"));
const CartCheckout = lazy(() => import("./pages/CartCheckout"));
const ReturnRefund = lazy(() => import("./pages/ReturnRefund"));
const FulfillmentOptimization = lazy(() => import("./pages/FulfillmentOptimization"));
const AbandonedCart = lazy(() => import("./pages/AbandonedCart"));
const EndlessAisle = lazy(() => import("./pages/EndlessAisle"));
const CoPilot = lazy(() => import("./pages/CoPilot"));

// Resources
const Portfolio = lazy(() => import("./pages/Portfolio"));
const PortfolioSection = lazy(() => import("./pages/PortfolioSection"));
const CommerceResource = lazy(() => import("./pages/CommerceResource"));
const Editions2027Access = lazy(() => import("./pages/Editions2027Access"));
const Editions2026 = lazy(() => import("./pages/Editions2026"));
const Editions2025 = lazy(() => import("./pages/Editions2025"));
const Editions2024 = lazy(() => import("./pages/Editions2024"));
const Editions2025Subpage = lazy(() => import("./pages/Editions2025Subpage"));
const Editions2024Subpage = lazy(() => import("./pages/Editions2024Subpage"));
const ProfessionalServices = lazy(() => import("./pages/ProfessionalServices"));

// AI Engine
const AICommerceEngine = lazy(() => import("./pages/AICommerceEngine"));
const AgenticCommerce = lazy(() => import("./pages/AgenticCommerce"));

// New landing pages
const B2BCommerce = lazy(() => import("./pages/B2BCommerce"));
const ComposableCommerce = lazy(() => import("./pages/ComposableCommerce"));

// Use-case landing pages
const OmnichannelRetail = lazy(() => import("./pages/OmnichannelRetail"));
const MarketplaceScale = lazy(() => import("./pages/MarketplaceScale"));
const HyperlocalCommerce = lazy(() => import("./pages/HyperlocalCommerce"));
const GlobalExpansion = lazy(() => import("./pages/GlobalExpansion"));

// Case study deep-dives
const CaseStudyJioMart = lazy(() => import("./pages/CaseStudyJioMart"));
const CaseStudyTira = lazy(() => import("./pages/CaseStudyTira"));
const CaseStudyAjio = lazy(() => import("./pages/CaseStudyAjio"));
const CaseStudyNetmeds = lazy(() => import("./pages/CaseStudyNetmeds"));

// Influencer Intel
const InfluencerIntel = lazy(() => import("./pages/InfluencerIntel"));

// Legal
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsAndConditions = lazy(() => import("./pages/TermsAndConditions"));

// Dynamic & Admin (heaviest — lazy loaded last)
const DynamicLandingPage = lazy(() => import("./pages/DynamicLandingPage"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const ApprovalWorkflow = lazy(() => import("./pages/ApprovalWorkflow"));
const Unsubscribe = lazy(() => import("./pages/Unsubscribe"));

// ─── Page loading fallback ─────────────────────────────────────────────────
function PageLoader() {
  return (
    <div
      style={{
        minHeight: "100dvh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#fff",
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: "3px solid #E5E7EB",
          borderTopColor: "#0057FF",
          animation: "spin 0.7s linear infinite",
        }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// Module-level flag — survives component unmount/remount and React re-renders
let __isPopNavigation = false;
let __popListenerAttached = false;

if (typeof window !== "undefined" && !__popListenerAttached) {
  window.addEventListener("popstate", () => {
    __isPopNavigation = true;
  });
  __popListenerAttached = true;
}

/**
 * Smart scroll management:
 * - Saves scroll position per route on every scroll (debounced)
 * - Restores scroll position on back/forward navigation (popstate)
 * - Scrolls to top on fresh forward navigations (pushState link clicks)
 */
function ScrollToTop() {
  const [location] = useLocation();
  const prevLocation = useRef(location);
  const restoringScroll = useRef(false);

  // Continuously save scroll position for the current route (debounced)
  useEffect(() => {
    let ticking = false;
    const saveScroll = () => {
      if (!restoringScroll.current) {
        try {
          sessionStorage.setItem(`scrollPos:${location}`, String(window.scrollY));
        } catch (_) {}
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(saveScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location]);

  // Disable browser's automatic scroll restoration
  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
  }, []);

  // Handle route changes
  useEffect(() => {
    if (prevLocation.current === location) return;
    prevLocation.current = location;

    const isPop = __isPopNavigation;
    // Reset the flag for next navigation
    __isPopNavigation = false;
    if (isPop) {
      // Back/forward navigation — restore saved scroll position
      const saved = sessionStorage.getItem(`scrollPos:${location}`);
      if (saved) {
        const y = parseInt(saved, 10);
        restoringScroll.current = true;

        // Temporarily disable smooth scrolling for instant restoration
        const html = document.documentElement;
        const origBehavior = html.style.scrollBehavior;
        html.style.scrollBehavior = "auto";

        // Aggressively restore scroll position over ~2.5 seconds
        // The homepage has framer-motion animations that expand DOM height gradually
        let attempts = 0;
        const maxAttempts = 30;
        const interval = setInterval(() => {
          window.scrollTo(0, y);
          attempts++;
          if (attempts >= maxAttempts || Math.abs(window.scrollY - y) < 5) {
            clearInterval(interval);
            html.style.scrollBehavior = origBehavior;
            restoringScroll.current = false;
          }
        }, 80);

        // Also do an immediate scroll
        window.scrollTo(0, y);
      }
    } else {
      // Fresh forward navigation — scroll to top
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [location]);

  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Switch>
          {/* Core — Home is eager, rest are lazy */}
          <Route path="/" component={Home} />
          <Route path="/about-us" component={AboutUs} />
          <Route path="/about" component={AboutUs} />
          <Route path="/contact-us" component={ContactUs} />
          <Route path="/contact" component={ContactUs} />
          <Route path="/demo" component={Demo} />
          <Route path="/editions" component={Editions} />
          <Route path="/blog" component={Blog} />
          <Route path="/blog/:slug" component={BlogDetail} />
          <Route path="/case-studies" component={CaseStudies} />
          <Route path="/pricing" component={Pricing} />
          <Route path="/solutions" component={Solutions} />
          <Route path="/products" component={Products} />
          <Route path="/products/:slug" component={ProductDetail} />
          <Route path="/status" component={Status} />
          <Route path="/update-log" component={UpdateLog} />
          <Route path="/design-system" component={DesignSystem} />

          {/* Platform */}
          <Route path="/ecommerce-solutions" component={EcommerceSolutions} />
          <Route path="/in-store-commerce" component={InStoreCommerce} />
          <Route path="/omni-pos" component={OmniPOS} />
          <Route path="/order-management-system" component={OrderManagement} />
          <Route path="/order-routing" component={OrderRouting} />
          <Route path="/pick-and-pack" component={PickAndPack} />
          <Route path="/catalog-management" component={CatalogManagement} />
          <Route path="/warehouse-management" component={WarehouseManagement} />
          <Route path="/transport-management" component={TransportManagement} />
          <Route path="/marketing-and-promotions" component={MarketingPromotions} />
          <Route path="/multi-storefront" component={MultiStorefront} />
          <Route path="/modular-api" component={ModularAPI} />
          <Route path="/extension-ecosystem" component={ExtensionEcosystem} />
          <Route path="/architecture" component={Architecture} />
          <Route path="/channels" component={Channels} />

          {/* Solutions */}
          <Route path="/ai-for-commerce" component={AIForCommerce} />
          <Route path="/inventory-aggregation" component={InventoryAggregation} />
          <Route path="/global-commerce" component={GlobalCommerce} />
          <Route path="/supply-chain-logistics" component={SupplyChainLogistics} />
          <Route path="/cart-and-checkout" component={CartCheckout} />
          <Route path="/returns-and-refunds" component={ReturnRefund} />
          <Route path="/fulfillment-optimization" component={FulfillmentOptimization} />
          <Route path="/abandoned-cart" component={AbandonedCart} />
          <Route path="/endless-aisle" component={EndlessAisle} />
          <Route path="/co-pilot" component={CoPilot} />

          {/* Resources */}
          <Route path="/portfolio" component={Portfolio} />
          <Route path="/portfolio/plan" component={PortfolioSection} />
          <Route path="/portfolio/buy-and-make" component={PortfolioSection} />
          <Route path="/portfolio/move" component={PortfolioSection} />
          <Route path="/portfolio/sell" component={PortfolioSection} />
          <Route path="/portfolio/shared-capabilities" component={PortfolioSection} />
          <Route path="/resources" component={CommerceResource} />
          <Route path="/resources/commerce-platform-evaluation" component={CommerceResource} />
          <Route path="/resources/commerce-migration-plan" component={CommerceResource} />
          <Route path="/resources/commerce-integration-planning" component={CommerceResource} />
          <Route path="/industries/fashion-apparel" component={CommerceResource} />
          <Route path="/industries/beauty-personal-care" component={CommerceResource} />
          <Route path="/industries/grocery" component={CommerceResource} />
          <Route path="/industries/electronics" component={CommerceResource} />
          <Route path="/editions/2027" component={Editions2027Access} />
          <Route path="/editions/2026" component={Editions2026} />
          <Route path="/editions-2026" component={Editions2026} />
          {/* Editions 2024/2025: fetch from API proxy and replace document (no iframe) */}
          <Route path="/editions/2025/:rest*" component={Editions2025Subpage} />
          <Route path="/editions/2025" component={Editions2025} />
          <Route path="/editions/2024/:rest*" component={Editions2024Subpage} />
          <Route path="/editions/2024" component={Editions2024} />
          <Route path="/professional-services" component={ProfessionalServices} />

          {/* AI Engine */}
          <Route path="/ai-commerce-engine" component={AICommerceEngine} />
          <Route path="/platform/agentic-commerce" component={AgenticCommerce} />
          <Route path="/platform/composable-commerce" component={ComposableCommerce} />

          {/* B2B */}
          <Route path="/solutions/b2b-commerce" component={B2BCommerce} />

          {/* Use-case landing pages */}
          <Route path="/solutions/omnichannel-retail" component={OmnichannelRetail} />
          <Route path="/solutions/marketplace" component={MarketplaceScale} />
          <Route path="/solutions/quick-commerce" component={HyperlocalCommerce} />
          <Route path="/solutions/global-expansion" component={GlobalExpansion} />

          {/* Case study deep-dives */}
          <Route path="/case-studies/jiomart" component={CaseStudyJioMart} />
          <Route path="/case-studies/tira" component={CaseStudyTira} />
          <Route path="/case-studies/ajio" component={CaseStudyAjio} />
          <Route path="/case-studies/netmeds" component={CaseStudyNetmeds} />

          {/* Dynamic & Admin */}
          <Route path="/landing/:slug" component={DynamicLandingPage} />
          <Route path="/admin" component={AdminDashboard} />
          <Route path="/admin/approval" component={ApprovalWorkflow} />
          <Route path="/unsubscribe" component={Unsubscribe} />
          <Route path="/influencer-intel" component={InfluencerIntel} />
          <Route path="/privacy-policy" component={PrivacyPolicy} />
          <Route path="/privacy" component={PrivacyPolicy} />
          <Route path="/terms" component={TermsAndConditions} />
          <Route path="/terms-and-conditions" component={TermsAndConditions} />
          <Route path="/sections" component={SectionShowcase} />

          {/* Fallback */}
          <Route path="/404" component={NotFound} />
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
