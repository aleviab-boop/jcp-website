import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { ShoppingCart, Mail, Bell, Target, BarChart3, Zap } from "lucide-react";

export default function AbandonedCart() {
  return (
    <SiteLayout>
      <Hero
        label="Abandoned Cart Recovery"
        title="Recover Lost Revenue"
        accentText="Automatically"
        subtext="Win back customers who left items in their cart with intelligent, multi-channel recovery campaigns that convert abandoned carts into completed orders."
        cta={{ label: "Get Started", href: "/contact-us" }}
        secondaryCta={{ label: "View Demo", href: "/contact-us" }}
        trustBadges={["25% Recovery Rate", "3x ROI on Campaigns", "$2M+ Revenue Recovered"]}
        imageUrl={heroImages["abandoned-cart"]}
        imagePosition="right"
      />
      <RichIconSection
        label="Recovery Tools"
        title="Reach abandoned cart customers through email, SMS, push notifications, and retargeting ads with personalized messaging."
        subtext="Reach abandoned cart customers through email, SMS, push notifications, and retargeting ads with personalized messaging."
        cards={[
          { icon: <Mail className="w-5 h-5" />, subtitle: "Email Recovery", body: "Send personalized cart recovery emails with dynamic product images, pricing, and one-click return-to-cart links." },
          { icon: <Bell className="w-5 h-5" />, subtitle: "Push Notifications", body: "Re-engage mobile shoppers with timely push notifications showing their exact cart items and a compelling reason to return." },
          { icon: <ShoppingCart className="w-5 h-5" />, subtitle: "SMS Campaigns", body: "High open-rate SMS messages with short cart links that bring customers back to a pre-filled checkout in one tap." },
          { icon: <Target className="w-5 h-5" />, subtitle: "Retargeting Ads", body: "Automatically sync abandoned cart data to ad platforms to show personalized product ads across social and display networks." },
          { icon: <Zap className="w-5 h-5" />, subtitle: "Smart Incentives", body: "Automatically apply discounts or free shipping offers based on cart value, customer tier, and recovery attempt number." },
          { icon: <BarChart3 className="w-5 h-5" />, subtitle: "Recovery Analytics", body: "Track recovery rates, revenue attributed, channel performance, and customer behavior with real-time dashboards." },
        ]}
      />
      <Metrics
        title="Recovery Impact"
        metrics={[
          { value: "25%", bodyCopy: "Recovery Rate" },
          { value: "3x", bodyCopy: "Campaign ROI" },
          { value: "$2M+", bodyCopy: "Revenue Recovered" },
          { value: "45%", bodyCopy: "Open Rate" },
        ]}
      />
      <FeatureSplitSection
        heading="Stop Losing Revenue"
        features={[
          { stepLabel: "Automated Recovery", body: "Set up once and let the system automatically recover abandoned carts 24/7 without manual intervention." },
          { stepLabel: "Personalized Messaging", body: "Dynamic content that shows exact cart items, personalized recommendations, and targeted incentives." },
          { stepLabel: "Multi-Channel Reach", body: "Reach customers through their preferred channel — email, SMS, push, or retargeting ads." },
          { stepLabel: "Smart Timing", body: "AI-optimized send times based on customer behavior patterns for maximum engagement and conversion." },
        ]}
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "How soon are recovery emails sent?", answer: "You can configure timing for each step. Best practice is 1 hour for the first email, 24 hours for the second, and 72 hours for the final reminder." },
          { question: "Can I offer discounts in recovery campaigns?", answer: "Yes, you can configure automatic discount offers based on cart value, customer segment, or number of recovery attempts." },
          { question: "Does it work with guest checkouts?", answer: "Yes, cart recovery works for both registered users and guest shoppers who have provided their email during checkout." },
        ]}
      />
      <Banner
        type="purple"
        title="Start Recovering Lost Sales Today"
        subtext="Every abandoned cart is a revenue opportunity. Our automated recovery system brings customers back to complete their purchase."
        cta={{ label: "Schedule Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Learn More", href: "/cart-and-checkout" }}
      />
    </SiteLayout>
  );
}
