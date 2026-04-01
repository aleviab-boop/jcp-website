import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner, FiftyFifty, CaseStudyAndSuccessStories } from "@/sections";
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
          { icon: <Megaphone className="w-5 h-5" />, subtitle: "Campaign Management", body: "Create, schedule, and automate multi-channel campaigns across email, SMS, push, and in-app with drag-and-drop builders." },
          { icon: <Tag className="w-5 h-5" />, subtitle: "Promotions Engine", body: "Build complex discount rules, coupons, BOGO offers, and tiered pricing with a no-code promotions configurator." },
          { icon: <Target className="w-5 h-5" />, subtitle: "Customer Segmentation", body: "Create dynamic segments based on purchase history, behavior, location, and LTV to deliver hyper-targeted campaigns." },
          { icon: <Users className="w-5 h-5" />, subtitle: "Loyalty Programs", body: "Reward customers with points, cashback, and tier benefits that drive repeat purchases and increase lifetime value." },
          { icon: <Mail className="w-5 h-5" />, subtitle: "Email & SMS Automation", body: "Trigger personalized messages at every stage of the customer journey — welcome, browse, cart, post-purchase, and win-back." },
          { icon: <TrendingUp className="w-5 h-5" />, subtitle: "Attribution & Analytics", body: "Track campaign ROI, ROAS, and revenue attribution across every channel and touchpoint with real-time dashboards." },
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
      {/* FiftyFifty — campaign builder split */}
      <FiftyFifty
        imagePosition="right"
        label="Campaign Builder"
        title="Build campaigns that convert, not just send"
        subtext="Our drag-and-drop campaign builder lets you create multi-channel journeys in minutes — email, SMS, push, and in-app — with built-in A/B testing and real-time analytics."
        image={heroImages["marketing-promotions"] ?? ""}
        showPointer
        pointers={[
          { title: "Drag-and-drop journey builder", subtext: "Design complex automation flows without writing a single line of code." },
          { title: "AI-powered send-time optimization", subtext: "Messages delivered at the exact moment each customer is most likely to engage." },
          { title: "Real-time revenue attribution", subtext: "Know exactly which campaigns are driving orders and revenue." },
        ]}
        primaryCta={{ label: "Start a Campaign", href: "/contact-us" }}
      />
      {/* Case studies */}
      <CaseStudyAndSuccessStories
        label="Marketing Results"
        title="Brands winning with JioCommerce Marketing"
        cardType="customer-stories"
        cards={[
          {
            company: "Netmeds",
            industry: "Health & Pharma",
            quote: "Our cart recovery rate jumped from 12% to 45% within 60 days of using JioCommerce Marketing.",
            metrics: [
              { value: "45%", label: "Cart Recovery" },
              { value: "3.5×", label: "ROAS" },
              { value: "28%", label: "Revenue Lift" },
            ],
          },
          {
            company: "Ajio",
            industry: "Fashion & Apparel",
            quote: "Loyalty program powered by JioCommerce increased repeat purchase rate by 2x in 6 months.",
            metrics: [
              { value: "2×", label: "Repeat Purchases" },
              { value: "60%", label: "Email Open Rate" },
              { value: "35%", label: "LTV Increase" },
            ],
          },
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
