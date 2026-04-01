import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Store, Smartphone, ShoppingBag, Scan, Users, BarChart3, Shield, Wifi, Eye, Sparkles } from "lucide-react";

export default function InStoreCommerce() {
  return (
    <SiteLayout>
      <Hero
        label="In-Store Commerce"
        heading="The Power Behind Smarter, Faster, and"
        accentText="Future-Ready Retail"
        subheading="Transform your physical stores into intelligent retail hubs with smart checkout solutions, BOPIS capabilities, and immersive shopping experiences that bridge online and offline."
        cta={{ label: "Explore More", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        trustBadges={["40% Faster Checkouts", "35% Higher Satisfaction", "25% Revenue Uplift"]}
        imageUrl={heroImages["instore-commerce"]}
        imagePosition="right"
        background="gradient"
      />
      <RichIconSection
        label="Smart Checkout"
        heading="Create customer-first retail journeys with cutting-edge checkout and fulfillment solutions."
        subheading="Create customer-first retail journeys with cutting-edge checkout and fulfillment solutions."
        cards={[

        ]}
        columns={3}
        background="white"
      />
      <Metrics
        heading="Proven Results, Fast Impact"
        subheading="Deliver better experiences, faster operations, and increased sales."
        metrics={[
          { value: "40%", label: "Faster Checkouts" },
          { value: "35%", label: "Higher Satisfaction" },
          { value: "+25%", label: "Remote Selling Uplift" },
          { value: "99%", label: "SLA Compliance" },
        ]}
        background="primary"
        columns={4}
      />
      <FeatureSplitSection
        heading="Customer Engagement & Personalization"
        features={[
          { title: "Smart Customer Recognition", body: "Identify customers as they enter the store and provide associates with relevant purchase history and preferences." },
          { title: "Personalized Recommendations", body: "AI-driven suggestions based on browsing history, past purchases, and real-time context for higher conversion." },
          { title: "Context-Aware Promotions", body: "Trigger location-based offers and personalized discounts based on customer segments and shopping behavior." },
          { title: "Post-Purchase Communication", body: "Automated follow-ups, review requests, and personalized re-engagement campaigns after every store visit." },
        ]}
        background="soft"
      />
      <FAQ
        heading="Frequently Asked Questions"
        items={[
          { question: "What hardware is required for in-store commerce?", answer: "Our solution is device-agnostic and works on existing tablets, smartphones, and browsers. No specialized hardware is required, though we support integration with barcode scanners, receipt printers, and payment terminals." },
          { question: "How does offline mode work?", answer: "When internet connectivity is lost, the system continues processing transactions locally. All data is encrypted and stored securely on the device, then automatically synced when connection is restored." },
          { question: "Can I integrate with my existing POS system?", answer: "Yes, we offer APIs and pre-built connectors for major POS systems. Our team can also build custom integrations for legacy systems during implementation." },
          { question: "How long does implementation take?", answer: "A typical single-store pilot can be live in 2-3 weeks. Multi-store rollouts are phased over 4-8 weeks depending on the number of locations and customization requirements." },
          { question: "Is staff training included?", answer: "Yes, we provide comprehensive training programs including on-site training, video tutorials, and ongoing support. Most associates are fully productive within 2-3 days." },
        ]}
        background="white"
      />
      <Banner
        variant="purple"
        heading="Transform Your Stores Today"
        subheading="Schedule a live walkthrough and see how our in-store commerce solutions can revolutionize your retail operations."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
