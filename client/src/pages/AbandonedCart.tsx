import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { ShoppingCart, Mail, Bell, Target, BarChart3, Zap } from "lucide-react";

export default function AbandonedCart() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Abandoned Cart Recovery"
        title="Recover Lost Revenue"
        highlight="Automatically"
        subtitle="Win back customers who left items in their cart with intelligent, multi-channel recovery campaigns that convert abandoned carts into completed orders."
        primaryCta={{ label: "Get Started", href: "/contact-us" }}
        secondaryCta={{ label: "View Demo", href: "/contact-us" }}
        stats={[
          { value: "25%", label: "Recovery Rate" },
          { value: "3x", label: "ROI on Campaigns" },
          { value: "$2M+", label: "Revenue Recovered" },
        ]}
        gradient="teal"
          heroImageKey="abandoned-cart"
      />
      <FeatureGrid
        badge="Recovery Tools"
        title="Multi-Channel Cart Recovery"
        subtitle="Reach abandoned cart customers through email, SMS, push notifications, and retargeting ads with personalized messaging."
        features={[
          { icon: Mail, title: "Email Sequences", description: "Automated multi-step email campaigns with personalized product recommendations and dynamic discount offers." },
          { icon: Bell, title: "Push Notifications", description: "Browser and mobile push notifications that remind customers about items left in their cart with one-tap checkout." },
          { icon: ShoppingCart, title: "Cart Persistence", description: "Save cart contents across sessions and devices so customers can pick up exactly where they left off." },
          { icon: Target, title: "Smart Segmentation", description: "Segment abandoned carts by value, product category, customer type, and behavior for targeted recovery campaigns." },
          { icon: BarChart3, title: "Recovery Analytics", description: "Track recovery rates, revenue recovered, and campaign performance with detailed attribution reporting." },
          { icon: Zap, title: "Exit Intent Detection", description: "Detect when customers are about to leave and trigger real-time interventions with personalized offers." },
        ]}
      />
      <BenefitsSection
        title="Stop Losing Revenue"
        benefits={[
          { title: "Automated Recovery", description: "Set up once and let the system automatically recover abandoned carts 24/7 without manual intervention." },
          { title: "Personalized Messaging", description: "Dynamic content that shows exact cart items, personalized recommendations, and targeted incentives." },
          { title: "Multi-Channel Reach", description: "Reach customers through their preferred channel — email, SMS, push, or retargeting ads." },
          { title: "Smart Timing", description: "AI-optimized send times based on customer behavior patterns for maximum engagement and conversion." },
        ]}
      />
      <MetricsSection
        title="Recovery Impact"
        metrics={[
          { value: "25%", label: "Recovery Rate" },
          { value: "3x", label: "Campaign ROI" },
          { value: "$2M+", label: "Revenue Recovered" },
          { value: "45%", label: "Open Rate" },
        ]}
      />
      <FAQSection faqs={[
        { question: "How soon are recovery emails sent?", answer: "You can configure timing for each step. Best practice is 1 hour for the first email, 24 hours for the second, and 72 hours for the final reminder." },
        { question: "Can I offer discounts in recovery campaigns?", answer: "Yes, you can configure automatic discount offers based on cart value, customer segment, or number of recovery attempts." },
        { question: "Does it work with guest checkouts?", answer: "Yes, cart recovery works for both registered users and guest shoppers who have provided their email during checkout." },
      ]} />
      <CTASection
        title="Start Recovering Lost Sales Today"
        subtitle="Every abandoned cart is a revenue opportunity. Our automated recovery system brings customers back to complete their purchase."
        primaryCta={{ label: "Schedule Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Learn More", href: "/cart-and-checkout" }}
      />
    </SiteLayout>
  );
}
