import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Infinity, Store, Smartphone, Package, BarChart3, Users } from "lucide-react";

export default function EndlessAisle() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Endless Aisle"
        title="Never Lose a Sale to"
        highlight="Out-of-Stock"
        subtitle="Extend your in-store inventory digitally by giving store associates and customers access to your entire catalog, fulfilling orders from any location."
        primaryCta={{ label: "Get Started", href: "/contact-us" }}
        secondaryCta={{ label: "View Demo", href: "/contact-us" }}
        stats={[
          { value: "15%", label: "Revenue Uplift" },
          { value: "Zero", label: "Lost Sales" },
          { value: "100%", label: "Catalog Access" },
        ]}
        gradient="blue"
          heroImageKey="endless-aisle"
      />
      <FeatureGrid
        badge="Capabilities"
        title="Your Entire Catalog, Everywhere"
        subtitle="Bridge the gap between online and offline by making your full product range available at every touchpoint."
        features={[
          { icon: Infinity, title: "Infinite Inventory", description: "Access products from all warehouses, stores, and suppliers directly from the store floor — never say 'out of stock' again." },
          { icon: Store, title: "In-Store Kiosks", description: "Self-service kiosks that let customers browse, compare, and order from the full catalog while in-store." },
          { icon: Smartphone, title: "Associate App", description: "Mobile app for store associates to look up products, check availability, and place orders on behalf of customers." },
          { icon: Package, title: "Ship-from-Anywhere", description: "Orders placed in-store can be fulfilled from the nearest warehouse, another store, or directly from suppliers." },
          { icon: BarChart3, title: "Demand Insights", description: "Track which products are frequently requested but not stocked to optimize future inventory allocation." },
          { icon: Users, title: "Customer Profiles", description: "Access customer purchase history and preferences to provide personalized recommendations in-store." },
        ]}
      />
      <BenefitsSection
        title="Capture Every Sale"
        benefits={[
          { title: "Eliminate Lost Sales", description: "Convert out-of-stock situations into completed orders by fulfilling from alternative locations." },
          { title: "Increase Average Order Value", description: "Expose customers to your full catalog, encouraging discovery of products not available on the shelf." },
          { title: "Reduce Inventory Costs", description: "Carry less physical inventory in stores while still offering the complete product range." },
          { title: "Enhanced Customer Experience", description: "Customers get what they want, when they want it, regardless of local stock availability." },
        ]}
      />
      <MetricsSection
        title="Proven Results"
        metrics={[
          { value: "15%", label: "Revenue Uplift" },
          { value: "0%", label: "Lost Sales" },
          { value: "30%", label: "Higher AOV" },
          { value: "95%", label: "Customer Satisfaction" },
        ]}
      />
      <FAQSection faqs={[
        { question: "How does the customer receive the order?", answer: "Customers can choose home delivery, ship-to-store for pickup, or same-day delivery from a nearby fulfillment location." },
        { question: "Does it work with existing POS systems?", answer: "Yes, our endless aisle solution integrates with all major POS systems and can also work as a standalone kiosk or tablet app." },
        { question: "How is inventory availability shown?", answer: "Real-time inventory visibility across all locations with accurate availability and estimated delivery dates." },
      ]} />
      <CTASection
        title="Unlock Your Full Revenue Potential"
        subtitle="Stop losing sales to out-of-stock situations. Give every customer access to your entire product catalog."
        primaryCta={{ label: "Schedule Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Learn More", href: "/in-store-commerce" }}
      />
    </SiteLayout>
  );
}
