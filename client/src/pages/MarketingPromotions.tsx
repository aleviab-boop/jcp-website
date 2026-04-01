import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Megaphone, Target, BarChart3, Mail, Zap, Users, ShoppingCart, Tag, Globe, TrendingUp } from "lucide-react";

export default function MarketingPromotions() {
  return (
    <SiteLayout>
      <Hero
        label="Marketing & Promotions"
        title="Drive Growth with"
        accentText="Intelligent Marketing"
        subtext="Create targeted campaigns, recover abandoned carts, and maximize revenue with AI-powered marketing tools built for commerce. From email to push notifications, reach customers at the right moment."
        cta={{ label: "Explore Marketing Tools", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        trustBadges={["3.5x ROAS Improvement", "45% Cart Recovery Rate", "60% Email Open Rate"]}
        imageUrl={heroImages["marketing-promotions"]}
        imagePosition="right"
      />
      <RichIconSection
        label="Marketing Capabilities"
        title="Every tool you need to attract, convert, and retain customers across all channels."
        subtext="Every tool you need to attract, convert, and retain customers across all channels."
        cards={[

        ]}
      />
      <Metrics
        title="Marketing Performance Results"
        subheading="Real outcomes from brands using JioCommerce Marketing & Promotions."
        metrics={[
          { value: "3.5x", bodyCopy: "ROAS Improvement" },
          { value: "45%", bodyCopy: "Cart Recovery Rate" },
          { value: "60%", bodyCopy: "Email Open Rate" },
          { value: "28%", bodyCopy: "Revenue Increase" },
        ]}
      />
      <FeatureSplitSection
        heading="Why JioCommerce Marketing?"
        features={[
          { stepLabel: "Unified Customer View", body: "All customer data in one place enables truly personalized marketing that resonates and converts." },
          { stepLabel: "Automated Workflows", body: "Set up once, run forever. Automated triggers and sequences work 24/7 to engage customers at the right moment." },
          { stepLabel: "Commerce-Native", body: "Built specifically for retail, our marketing tools understand product catalogs, inventory, and purchase patterns natively." },
          { stepLabel: "Measurable ROI", body: "Every campaign, every channel, every touchpoint is tracked and attributed so you know exactly what's working." },
        ]}
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "How does cart abandonment recovery work?", answer: "When a customer adds items to their cart but doesn't complete checkout, our system automatically triggers a sequence of personalized reminders via email, SMS, and push notifications with the exact items they left behind." },
          { question: "Can I run A/B tests on campaigns?", answer: "Yes, our A/B testing engine lets you test subject lines, content, send times, offers, and more. Statistical significance is calculated automatically and winners are deployed without manual intervention." },
          { question: "How is the loyalty program managed?", answer: "Our loyalty engine handles points accrual, redemption, tier management, and expiry automatically. Customers can check their balance via the app, website, or in-store, and points sync across all channels." },
          { question: "Does it integrate with Google and Meta ads?", answer: "Yes, we have native integrations with Google Ads, Meta Ads, and other major ad platforms for audience syncing, conversion tracking, and campaign management from within the JioCommerce platform." },
        ]}
      />
      <Banner
        type="purple"
        title="Supercharge Your Marketing"
        subtext="See how JioCommerce Marketing tools can drive more revenue from your existing customer base."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
