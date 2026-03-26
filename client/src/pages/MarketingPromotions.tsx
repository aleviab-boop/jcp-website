import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Megaphone, Target, BarChart3, Mail, Zap, Users, ShoppingCart, Tag, Globe, TrendingUp } from "lucide-react";

export default function MarketingPromotions() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Marketing & Promotions"
        title="Drive Growth with"
        highlight="Intelligent Marketing"
        subtitle="Create targeted campaigns, recover abandoned carts, and maximize revenue with AI-powered marketing tools built for commerce. From email to push notifications, reach customers at the right moment."
        primaryCta={{ label: "Explore Marketing Tools", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        stats={[
          { value: "3.5x", label: "ROAS Improvement" },
          { value: "45%", label: "Cart Recovery Rate" },
          { value: "60%", label: "Email Open Rate" },
        ]}
          heroImageKey="marketing-promotions"
      />
      <FeatureGrid
        badge="Marketing Capabilities"
        title="Complete Marketing & Promotions Suite"
        subtitle="Every tool you need to attract, convert, and retain customers across all channels."
        features={[
          { icon: Target, title: "Customer Segmentation", description: "Build precise audience segments based on purchase history, browsing behavior, demographics, and RFM scores for hyper-targeted campaigns." },
          { icon: Mail, title: "Email & SMS Marketing", description: "Design and automate personalized email and SMS campaigns with drag-and-drop builders, A/B testing, and real-time performance analytics." },
          { icon: ShoppingCart, title: "Abandoned Cart Recovery", description: "Automatically recover lost revenue with multi-step cart abandonment sequences via email, SMS, and push notifications with personalized product recommendations." },
          { icon: Tag, title: "Promotions Engine", description: "Create complex discount rules, coupon codes, buy-X-get-Y offers, bundle deals, and flash sales with scheduling and budget controls." },
          { icon: Zap, title: "Dynamic Pricing", description: "AI-powered pricing engine adjusts prices in real-time based on demand, competition, inventory levels, and customer segments to maximize revenue." },
          { icon: Users, title: "Loyalty Programs", description: "Build and manage points-based loyalty programs, tiered memberships, and referral programs that drive repeat purchases and customer lifetime value." },
          { icon: BarChart3, title: "Campaign Analytics", description: "Comprehensive attribution reporting across all marketing channels with customer journey visualization and ROI measurement." },
          { icon: Globe, title: "Omnichannel Campaigns", description: "Coordinate campaigns across email, SMS, push notifications, in-app messages, and social media from a single marketing calendar." },
          { icon: TrendingUp, title: "Personalization Engine", description: "AI-driven product recommendations, personalized content, and dynamic offers based on individual customer profiles and real-time behavior." },
        ]}
      />
      <MetricsSection
        title="Marketing Performance Results"
        subtitle="Real outcomes from brands using JioCommerce Marketing & Promotions."
        metrics={[
          { value: "3.5x", label: "ROAS Improvement" },
          { value: "45%", label: "Cart Recovery Rate" },
          { value: "60%", label: "Email Open Rate" },
          { value: "28%", label: "Revenue Increase" },
        ]}
      />
      <BenefitsSection
        title="Why JioCommerce Marketing?"
        benefits={[
          { title: "Unified Customer View", description: "All customer data in one place enables truly personalized marketing that resonates and converts." },
          { title: "Automated Workflows", description: "Set up once, run forever. Automated triggers and sequences work 24/7 to engage customers at the right moment." },
          { title: "Commerce-Native", description: "Built specifically for retail, our marketing tools understand product catalogs, inventory, and purchase patterns natively." },
          { title: "Measurable ROI", description: "Every campaign, every channel, every touchpoint is tracked and attributed so you know exactly what's working." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "How does cart abandonment recovery work?", answer: "When a customer adds items to their cart but doesn't complete checkout, our system automatically triggers a sequence of personalized reminders via email, SMS, and push notifications with the exact items they left behind." },
          { question: "Can I run A/B tests on campaigns?", answer: "Yes, our A/B testing engine lets you test subject lines, content, send times, offers, and more. Statistical significance is calculated automatically and winners are deployed without manual intervention." },
          { question: "How is the loyalty program managed?", answer: "Our loyalty engine handles points accrual, redemption, tier management, and expiry automatically. Customers can check their balance via the app, website, or in-store, and points sync across all channels." },
          { question: "Does it integrate with Google and Meta ads?", answer: "Yes, we have native integrations with Google Ads, Meta Ads, and other major ad platforms for audience syncing, conversion tracking, and campaign management from within the JioCommerce platform." },
        ]}
      />
      <CTASection
        title="Supercharge Your Marketing"
        subtitle="See how JioCommerce Marketing tools can drive more revenue from your existing customer base."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
