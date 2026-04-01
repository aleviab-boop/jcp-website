import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { ShoppingCart, Mail, Bell, Target, BarChart3, Zap } from "lucide-react";

export default function AbandonedCart() {
  return (
    <SiteLayout>
      <Hero
        label="Abandoned Cart Recovery"
        heading="Recover Lost Revenue"
        accentText="Automatically"
        subheading="Win back customers who left items in their cart with intelligent, multi-channel recovery campaigns that convert abandoned carts into completed orders."
        cta={{ label: "Get Started", href: "/contact-us" }}
        secondaryCta={{ label: "View Demo", href: "/contact-us" }}
        trustBadges={["25% Recovery Rate", "3x ROI on Campaigns", "$2M+ Revenue Recovered"]}
        imageUrl={heroImages["abandoned-cart"]}
        imagePosition="right"
        background="gradient"
      />
      <RichIconSection
        label="Recovery Tools"
        heading="Reach abandoned cart customers through email, SMS, push notifications, and retargeting ads with personalized messaging."
        subheading="Reach abandoned cart customers through email, SMS, push notifications, and retargeting ads with personalized messaging."
        cards={[

        ]}
        columns={3}
        background="white"
      />
      <Metrics
        heading="Recovery Impact"
        metrics={[
          { value: "25%", label: "Recovery Rate" },
          { value: "3x", label: "Campaign ROI" },
          { value: "$2M+", label: "Revenue Recovered" },
          { value: "45%", label: "Open Rate" },
        ]}
        background="primary"
        columns={4}
      />
      <FeatureSplitSection
        heading="Stop Losing Revenue"
        features={[
          { title: "Automated Recovery", body: "Set up once and let the system automatically recover abandoned carts 24/7 without manual intervention." },
          { title: "Personalized Messaging", body: "Dynamic content that shows exact cart items, personalized recommendations, and targeted incentives." },
          { title: "Multi-Channel Reach", body: "Reach customers through their preferred channel — email, SMS, push, or retargeting ads." },
          { title: "Smart Timing", body: "AI-optimized send times based on customer behavior patterns for maximum engagement and conversion." },
        ]}
        background="soft"
      />
      <FAQ
        heading="Frequently Asked Questions"
        items={[
          { question: "How soon are recovery emails sent?", answer: "You can configure timing for each step. Best practice is 1 hour for the first email, 24 hours for the second, and 72 hours for the final reminder." },
          { question: "Can I offer discounts in recovery campaigns?", answer: "Yes, you can configure automatic discount offers based on cart value, customer segment, or number of recovery attempts." },
          { question: "Does it work with guest checkouts?", answer: "Yes, cart recovery works for both registered users and guest shoppers who have provided their email during checkout." },
        ]}
        background="white"
      />
      <Banner
        variant="purple"
        heading="Start Recovering Lost Sales Today"
        subheading="Every abandoned cart is a revenue opportunity. Our automated recovery system brings customers back to complete their purchase."
        cta={{ label: "Schedule Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Learn More", href: "/cart-and-checkout" }}
      />
    </SiteLayout>
  );
}
