import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Store, Smartphone, ShoppingBag, Scan, Users, BarChart3, Shield, Wifi, Eye, Sparkles } from "lucide-react";

export default function InStoreCommerce() {
  return (
    <SiteLayout>
      <HeroSection
        badge="In-Store Commerce"
        title="The Power Behind Smarter, Faster, and"
        highlight="Future-Ready Retail"
        subtitle="Transform your physical stores into intelligent retail hubs with smart checkout solutions, BOPIS capabilities, and immersive shopping experiences that bridge online and offline."
        primaryCta={{ label: "Explore More", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        stats={[
          { value: "40%", label: "Faster Checkouts" },
          { value: "35%", label: "Higher Satisfaction" },
          { value: "25%", label: "Revenue Uplift" },
        ]}
          heroImageKey="instore-commerce"
      />
      <FeatureGrid
        badge="Smart Checkout"
        title="Elevate Your In-Store Experience"
        subtitle="Create customer-first retail journeys with cutting-edge checkout and fulfillment solutions."
        features={[
          { icon: Smartphone, title: "Mobile POS", description: "Empower store associates with mobile point-of-sale devices for anywhere-in-store checkout, reducing queue times and improving customer experience." },
          { icon: Scan, title: "Scan & Go", description: "Enable customers to scan products with their phones and check out without waiting in line. Fast, app-free purchases through kiosks or mobile." },
          { icon: ShoppingBag, title: "BOPIS", description: "Buy Online, Pick Up In Store seamlessly. Customers order online and collect in-store with real-time inventory visibility and pickup notifications." },
          { icon: Eye, title: "Virtual Try-Ons", description: "Augmented reality experiences that let customers virtually try products before purchasing, reducing returns and increasing confidence." },
          { icon: Store, title: "Store-to-Door Fulfillment", description: "Ship from store capabilities that turn every location into a fulfillment center, reducing delivery times and shipping costs." },
          { icon: Sparkles, title: "Endless Aisle", description: "Never lose a sale due to out-of-stock. Let customers browse and order from your entire catalog in-store, with home delivery for items not on shelf." },
        ]}
      />
      <FeatureGrid
        badge="Operations"
        title="Operations Made Simple"
        subtitle="Simplify store operations with tools designed for efficiency and compliance."
        features={[
          { icon: Shield, title: "Security & Compliance", description: "PCI DSS compliant transactions, role-based access control, and comprehensive audit trails for every store operation." },
          { icon: Wifi, title: "Offline Mode", description: "Keep transactions running even without internet connectivity. All data syncs automatically when connection is restored." },
          { icon: Users, title: "Staff Empowerment", description: "Role-based dashboards, performance tracking, and commission management tools that motivate and enable your retail team." },
        ]}
        columns={3}
      />
      <MetricsSection
        title="Proven Results, Fast Impact"
        subtitle="Deliver better experiences, faster operations, and increased sales."
        metrics={[
          { value: "40%", label: "Faster Checkouts" },
          { value: "35%", label: "Higher Satisfaction" },
          { value: "+25%", label: "Remote Selling Uplift" },
          { value: "99%", label: "SLA Compliance" },
        ]}
      />
      <FeatureGrid
        badge="Data-Driven"
        title="Powering Retail with Data-Driven Selling"
        subtitle="Turn store data into actionable insights for smarter decision-making."
        features={[
          { icon: BarChart3, title: "Store-Level KPIs", description: "Real-time dashboards showing footfall, conversion rates, average transaction value, and sales per square foot for every location." },
          { icon: Sparkles, title: "AI Recommendations", description: "Context-aware product recommendations based on customer profiles, purchase history, and real-time cart analysis." },
          { icon: Users, title: "Customer Recognition", description: "Identify returning customers and provide personalized experiences with loyalty integration and purchase history at the associate's fingertips." },
        ]}
        columns={3}
      />
      <BenefitsSection
        title="Customer Engagement & Personalization"
        subtitle="Create context-aware, personalized experiences at every touchpoint."
        benefits={[
          { title: "Smart Customer Recognition", description: "Identify customers as they enter the store and provide associates with relevant purchase history and preferences." },
          { title: "Personalized Recommendations", description: "AI-driven suggestions based on browsing history, past purchases, and real-time context for higher conversion." },
          { title: "Context-Aware Promotions", description: "Trigger location-based offers and personalized discounts based on customer segments and shopping behavior." },
          { title: "Post-Purchase Communication", description: "Automated follow-ups, review requests, and personalized re-engagement campaigns after every store visit." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "What hardware is required for in-store commerce?", answer: "Our solution is device-agnostic and works on existing tablets, smartphones, and browsers. No specialized hardware is required, though we support integration with barcode scanners, receipt printers, and payment terminals." },
          { question: "How does offline mode work?", answer: "When internet connectivity is lost, the system continues processing transactions locally. All data is encrypted and stored securely on the device, then automatically synced when connection is restored." },
          { question: "Can I integrate with my existing POS system?", answer: "Yes, we offer APIs and pre-built connectors for major POS systems. Our team can also build custom integrations for legacy systems during implementation." },
          { question: "How long does implementation take?", answer: "A typical single-store pilot can be live in 2-3 weeks. Multi-store rollouts are phased over 4-8 weeks depending on the number of locations and customization requirements." },
          { question: "Is staff training included?", answer: "Yes, we provide comprehensive training programs including on-site training, video tutorials, and ongoing support. Most associates are fully productive within 2-3 days." },
        ]}
      />
      <CTASection
        title="Transform Your Stores Today"
        subtitle="Schedule a live walkthrough and see how our in-store commerce solutions can revolutionize your retail operations."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
