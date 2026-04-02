import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import { useEffect } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

// Core pages
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import CaseStudies from "./pages/CaseStudies";
import Pricing from "./pages/Pricing";
import Solutions from "./pages/Solutions";
import Products from "./pages/Products";
import Status from "./pages/Status";
import UpdateLog from "./pages/UpdateLog";

// Platform pages
import EcommerceSolutions from "./pages/EcommerceSolutions";
import InStoreCommerce from "./pages/InStoreCommerce";
import OmniPOS from "./pages/OmniPOS";
import OrderManagement from "./pages/OrderManagement";
import OrderRouting from "./pages/OrderRouting";
import PickAndPack from "./pages/PickAndPack";
import CatalogManagement from "./pages/CatalogManagement";
import WarehouseManagement from "./pages/WarehouseManagement";
import TransportManagement from "./pages/TransportManagement";
import MarketingPromotions from "./pages/MarketingPromotions";
import MultiStorefront from "./pages/MultiStorefront";
import ModularAPI from "./pages/ModularAPI";
import ExtensionEcosystem from "./pages/ExtensionEcosystem";
import Architecture from "./pages/Architecture";
import Channels from "./pages/Channels";

// Solutions pages
import AIForCommerce from "./pages/AIForCommerce";
import InventoryAggregation from "./pages/InventoryAggregation";
import GlobalCommerce from "./pages/GlobalCommerce";
import SupplyChainLogistics from "./pages/SupplyChainLogistics";
import CartCheckout from "./pages/CartCheckout";
import ReturnRefund from "./pages/ReturnRefund";
import FulfillmentOptimization from "./pages/FulfillmentOptimization";
import AbandonedCart from "./pages/AbandonedCart";
import EndlessAisle from "./pages/EndlessAisle";
import CoPilot from "./pages/CoPilot";

// Resources pages
import Editions2025 from "./pages/Editions2025";
import Editions2024 from "./pages/Editions2024";
import ProfessionalServices from "./pages/ProfessionalServices";

// AI Engine page
import AICommerceEngine from "./pages/AICommerceEngine";

// Use-case landing pages
import OmnichannelRetail from "./pages/OmnichannelRetail";
import MarketplaceScale from "./pages/MarketplaceScale";
import HyperlocalCommerce from "./pages/HyperlocalCommerce";
import GlobalExpansion from "./pages/GlobalExpansion";

// Case study deep-dive pages
import CaseStudyJioMart from "./pages/CaseStudyJioMart";
import CaseStudyTira from "./pages/CaseStudyTira";
import CaseStudyAjio from "./pages/CaseStudyAjio";
import CaseStudyNetmeds from "./pages/CaseStudyNetmeds";

// New standalone pages
import Demo from "./pages/Demo";
import Editions from "./pages/Editions";

// Dynamic & Admin pages
import DynamicLandingPage from "./pages/DynamicLandingPage";
import AdminDashboard from "./pages/AdminDashboard";
import ApprovalWorkflow from "./pages/ApprovalWorkflow";
import Unsubscribe from "./pages/Unsubscribe";
import SectionShowcase from "./pages/SectionShowcase";
import DesignSystem from "./pages/DesignSystem";

/** Scrolls to the top of the page on every route change. */
function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location]);
  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Switch>
      {/* Core */}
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
      <Route path="/editions-2025" component={Editions2025} />
      <Route path="/editions-2024" component={Editions2024} />
      <Route path="/professional-services" component={ProfessionalServices} />

      {/* AI Engine */}
      <Route path="/ai-commerce-engine" component={AICommerceEngine} />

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
      <Route path="/sections" component={SectionShowcase} />

      {/* Fallback */}
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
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
