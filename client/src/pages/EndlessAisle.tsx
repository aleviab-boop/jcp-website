import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Smartphone, Package, Store, BarChart3, Zap, Globe, ShoppingCart, Search, Shield } from "lucide-react";

export default function EndlessAisle() {
  return (
    <SiteLayout>
      <Hero
        label="Endless Aisle"
        heading="Never Lose a Sale to"
        accentText="Out-of-Stock"
        subheading="Empower store associates to access your entire online catalog from any physical store. Let customers order any product for home delivery or store pickup, even when it's not on the shelf."
        cta={{ label: "See Endless Aisle", href: "/contact-us" }}
        secondaryCta={{ label: "View Demo", href: "/contact-us" }}
        trustBadges={["35% Revenue Lift", "Zero Lost Sales", "100% Catalog Access"]}
        imageUrl={heroImages["endless-aisle"]}
        imagePosition="right"
        background="gradient"
      />
      <RichIconSection
        label="Capabilities"
        heading="Complete Endless Aisle Solution"
        subheading="Bridge the gap between your physical and digital inventory to capture every sale opportunity."
        cards={[
          { icon: <Search className="w-5 h-5" />, title: "Full Catalog Access", body: "Store associates can search and browse your entire online catalog from any in-store device, including products not stocked locally." },
          { icon: <ShoppingCart className="w-5 h-5" />, title: "In-Store Ordering", body: "Place orders for home delivery or alternate store pickup directly from the store floor with real-time inventory visibility." },
          { icon: <Smartphone className="w-5 h-5" />, title: "Mobile Associate App", body: "Dedicated mobile app for store associates with product lookup, availability check, and order placement capabilities." },
          { icon: <Package className="w-5 h-5" />, title: "Ship-from-Store", body: "Fulfill endless aisle orders from any store location, optimizing inventory utilization and reducing delivery times." },
          { icon: <Store className="w-5 h-5" />, title: "Store Pickup Options", body: "Offer customers the choice of home delivery or pickup from any store location with real-time availability confirmation." },
          { icon: <BarChart3 className="w-5 h-5" />, title: "Sales Attribution", body: "Track and attribute endless aisle sales to the originating store for accurate performance measurement and associate incentives." },
          { icon: <Globe className="w-5 h-5" />, title: "Multi-Location Inventory", body: "Real-time visibility into inventory across all stores, warehouses, and DCs to fulfill orders from the optimal location." },
          { icon: <Zap className="w-5 h-5" />, title: "Instant Availability Check", body: "Sub-second inventory queries across your entire network ensure associates always have accurate stock information." },
          { icon: <Shield className="w-5 h-5" />, title: "Secure Payments", body: "Process payments in-store with integrated POS or send payment links to customers for self-service checkout." },
        ]}
        columns={3}
        background="white"
      />
      <FeatureSplitSection
        heading="Why Endless Aisle Matters"
        features={[
          { title: "Capture Lost Sales", body: "Convert customers who would otherwise leave empty-handed into sales with access to your full catalog." },
          { title: "Increase Basket Size", body: "Associates can suggest complementary products from the full catalog, increasing average order value." },
          { title: "Reduce Inventory Risk", body: "Carry less safety stock in each store while still offering the full assortment through virtual inventory." },
          { title: "Improve Customer Satisfaction", body: "Customers leave satisfied knowing they can always get what they want, building loyalty and repeat visits." },
        ]}
        background="soft"
      />
      <Metrics
        heading="Endless Aisle Impact"
        metrics={[
          { value: "35%", label: "Revenue Lift" },
          { value: "90%", label: "Stockout Recovery" },
          { value: "20%", label: "Inventory Reduction" },
          { value: "4.8/5", label: "Customer Satisfaction" },
        ]}
        background="primary"
        columns={4}
      />
      <FAQ
        heading="Frequently Asked Questions"
        items={[
          { question: "How does inventory visibility work?", answer: "Real-time inventory feeds from all stores, warehouses, and DCs are aggregated and made available to associates in sub-second queries." },
          { question: "Can customers use endless aisle themselves?", answer: "Yes, you can deploy customer-facing kiosks or QR codes that let shoppers browse and order from the full catalog independently." },
          { question: "How are endless aisle orders fulfilled?", answer: "Orders can be fulfilled from any store, warehouse, or DC based on availability and proximity rules you configure." },
          { question: "How is sales attribution handled?", answer: "Each endless aisle sale is attributed to the originating store and associate for performance tracking and incentive calculations." },
        ]}
        background="white"
      />
      <Banner
        variant="purple"
        heading="Never Lose Another Sale"
        subheading="See how Endless Aisle can help your stores capture every sales opportunity."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
