import SiteLayout from "@/components/SiteLayout";
import {
  Hero,
  ProductCards,
  FiftyFifty,
  FullWidthMedia,
  IconBanners,
  Quote,
  FAQ,
  Banner,
  Comparison,
} from "../sections";
import { Share2, Mail, Search, Bell } from "lucide-react";

const IMAGES = {
  hero: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-hero-GHRGcTyfKxYKLbgWqmM4Gj.webp",
  socialCommerce: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-social-commerce-m8pgFFpTfYvfknHRTUTs9K.webp",
  campaignAutomation: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-campaign-automation-hTUqdycFF8jdtTth3oYTGW.webp",
  analytics: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-analytics-QN8o6aqYVYKxRJTLQeMydF.webp",
  promotions: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-promotions-GnmXqYFBPN7Aw973N4Ui5S.webp",
  seo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-seo-MaVB2V5MMk87p4hjvHMtKX.webp",
  whatsappCommerce: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-whatsapp-commerce-JhGxg9gwsKyx4MFa36txkb.webp",
  emailAutomation: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-email-automation-dCxg8BoigoHwcpC4T7E3WA.webp",
  flashSale: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-flash-sale-8pUncPr37HLLCE4Ea3vzbc.webp",
  loyaltyProgram: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-loyalty-program-equDPTrADadzWX3Gjp3WcC.webp",
  discountCodes: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-discount-codes-fk7gpan8o4nV4GKuivs3zr.webp",
  instagramShopping: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-instagram-shopping-XHRCvj8DiJz2wHbFdDAX9c.webp",
  facebookStorefront: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-facebook-storefront-6MbBXCUn5dDXyP96GfBAWc.webp",
  cartRecovery: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-cart-recovery-m7CzhyesK26dtKkvHJbKnz.webp",
  welcomeSeries: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-welcome-series-Ww9zhnWcpbLjRZ7sNJsSW8.webp",
  roiAnalytics: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-roi-analytics-GdsVBoYA3PvbTBCYVkJysZ.webp",
  socialDashboard: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-social-dashboard-KnPsejfuH9cJbuJ5tcYwFx.webp",
  winbackCampaign: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-winback-campaign-v2-SdxdEgSosRUeXBcL27bBHD.webp",
};

export default function MarketingPromotions() {
  return (
    <SiteLayout>
      {/* ─── Hero ─── */}
      <Hero
        label="MARKETING & PROMOTIONS"
        title="Reach every customer where they scroll, search, and shop"
        subtext="India's most comprehensive omnichannel marketing platform for e-commerce. Run campaigns across social media, email, SMS, push notifications, and search — all from one unified dashboard with built-in AI optimization."
        imageUrl={IMAGES.hero}
        imagePosition="right"
        trustBadges={["Omnichannel Campaigns", "AI-Powered Targeting", "Real-Time Analytics", "Built for Indian Commerce"]}
        primaryCta={{ label: "Launch Your First Campaign", href: "/contact-us" }}
        secondaryCta={{ label: "See Marketing Plans", href: "/pricing" }}
        background="light"
      />

      {/* ─── 4-Column Channel Navigation (like Shopify's Marketplaces/Social/Search/More) ─── */}
      <IconBanners
        property="with-icons"
        showHeader
        title="Every channel. One platform."
        subtext="Reach customers wherever they are — from social feeds to search results to their inbox."
        cards={[
          { icon: <Share2 size={28} />, heading: "Social Commerce", body: "Sell directly on Instagram, Facebook, WhatsApp, and YouTube with shoppable posts and stories." },
          { icon: <Mail size={28} />, heading: "Email & SMS", body: "Automated campaigns with AI-optimized send times, personalized content, and revenue tracking." },
          { icon: <Search size={28} />, heading: "Search & SEO", body: "Get found on Google Shopping, organic search, and paid ads with built-in SEO tools." },
          { icon: <Bell size={28} />, heading: "Push & In-App", body: "Re-engage customers with timely push notifications, in-app messages, and browser alerts." },
        ]}
      />

      {/* ─── SOCIAL COMMERCE Section (like Shopify's Marketplaces section) ─── */}
      <FullWidthMedia
        type="cards"
        showHeader
        label="SOCIAL COMMERCE"
        title="Turn followers into customers"
        subtext="Sell on India's most popular social platforms, build brand loyalty, and manage all your social commerce from JioCommerce."
        image={IMAGES.socialCommerce}
        cards={[
          { image: IMAGES.instagramShopping, heading: "Instagram Shopping", body: "Tag products in posts, stories, and reels. Let customers buy without leaving the app." },
          { image: IMAGES.whatsappCommerce, heading: "WhatsApp Commerce", body: "Send catalogs, process orders, and provide support — all within India's favorite messaging app." },
          { image: IMAGES.facebookStorefront, heading: "Facebook Shops", body: "Create a full storefront on Facebook with synchronized inventory and automated order management." },
        ]}
      />

      {/* ─── Social Commerce Deep-Dive (like Shopify Marketplace Connect) ─── */}
      <FiftyFifty
        imagePosition="right"
        label="UNIFIED SOCIAL DASHBOARD"
        title="All your social channels in one place"
        subtext="Manage product catalogs, track engagement, fulfill orders, and measure channel performance across every social platform from a single JioCommerce dashboard. No switching between apps."
        image={IMAGES.socialDashboard}
        showPointer
        pointers={[
          { title: "One-click product sync", subtext: "Push your entire catalog to Instagram, Facebook, and WhatsApp simultaneously." },
          { title: "Social-first creatives", subtext: "AI generates platform-optimized images and copy for each channel automatically." },
          { title: "Unified inbox", subtext: "Reply to customer queries from all platforms in one conversation thread." },
        ]}
        primaryCta={{ label: "Connect Your Channels", href: "/contact-us" }}
      />

      {/* ─── EMAIL & AUTOMATION Section (like Shopify's Social Media section) ─── */}
      <FullWidthMedia
        type="cards"
        showHeader
        label="EMAIL & AUTOMATION"
        title="From browse to buy — automatically"
        subtext="Set up intelligent automation workflows that nurture leads, recover abandoned carts, and drive repeat purchases without manual effort."
        image={IMAGES.emailAutomation}
        cards={[
          { image: IMAGES.cartRecovery, heading: "Cart Recovery", body: "Automated multi-step sequences via email, SMS, and WhatsApp recover up to 45% of abandoned carts." },
          { image: IMAGES.welcomeSeries, heading: "Welcome Series", body: "Convert first-time visitors into loyal customers with personalized onboarding journeys." },
          { image: IMAGES.winbackCampaign, heading: "Win-Back Campaigns", body: "Re-engage dormant customers with AI-timed offers based on their purchase history and preferences." },
        ]}
      />

      {/* ─── Campaign Builder (like Shopify's Discover More Social Channels) ─── */}
      <FiftyFifty
        imagePosition="left"
        label="CAMPAIGN BUILDER"
        title="Build campaigns that convert, not just send"
        subtext="Our drag-and-drop campaign builder lets you create multi-channel journeys in minutes — email, SMS, push, and in-app — with built-in A/B testing and real-time analytics."
        image={IMAGES.campaignAutomation}
        showPointer
        pointers={[
          { title: "Drag-and-drop journey builder", subtext: "Design complex automation flows without writing a single line of code." },
          { title: "AI-powered send-time optimization", subtext: "Messages delivered at the exact moment each customer is most likely to engage." },
          { title: "Real-time revenue attribution", subtext: "Know exactly which campaigns are driving orders and revenue." },
        ]}
        primaryCta={{ label: "Start a Campaign", href: "/contact-us" }}
      />

      {/* ─── SEARCH & SEO Section (like Shopify's Online Search section) ─── */}
      <FullWidthMedia
        type="feature"
        showHeader
        label="SEARCH & DISCOVERY"
        title="Help customers find your products everywhere online"
        subtext="Optimize your product listings for Google Shopping, organic search, and paid campaigns. Built-in SEO tools ensure your products rank higher and convert better."
        image={IMAGES.seo}
        features={[
          { title: "Google Shopping Sync", subtext: "Automatically push optimized product feeds to Google Merchant Center." },
          { title: "SEO Auto-Optimization", subtext: "AI-generated meta titles, descriptions, and structured data for every product page." },
          { title: "Paid Campaign Manager", subtext: "Create and manage Google Ads and Meta Ads directly from your JioCommerce dashboard." },
        ]}
        primaryCta={{ label: "Boost Your Visibility", href: "/contact-us" }}
      />

      {/* ─── PROMOTIONS & OFFERS Section (like Shopify's More Sales Channels) ─── */}
      <ProductCards
        type="stacked"
        grid="3-grid"
        showHeader
        label="PROMOTIONS ENGINE"
        title="Every type of offer. One powerful engine."
        subtext="From flash sales to loyalty rewards — create promotions that drive urgency, increase AOV, and keep customers coming back."
        cards={[
          {
            title: "Discount Codes & Coupons",
            body: "Generate unique or bulk discount codes with advanced rules — minimum order, specific products, first-time buyers, or VIP tiers.",
            image: IMAGES.discountCodes,
            showImage: true,
            pointers: [{ text: "Percentage & flat discounts" }, { text: "Auto-apply at checkout" }, { text: "Usage limits & expiry" }],
            cta: { label: "Create Discount", href: "/contact-us" },
          },
          {
            title: "Flash Sales & Timers",
            body: "Create urgency with countdown timers, limited-stock alerts, and time-bound offers that drive immediate action.",
            image: IMAGES.flashSale,
            showImage: true,
            pointers: [{ text: "Countdown widgets" }, { text: "Stock scarcity alerts" }, { text: "Scheduled activation" }],
            cta: { label: "Set Up Flash Sale", href: "/contact-us" },
          },
          {
            title: "Loyalty & Rewards",
            body: "Build a points-based loyalty program that rewards purchases, referrals, reviews, and social shares.",
            image: IMAGES.loyaltyProgram,
            showImage: true,
            pointers: [{ text: "Points per purchase" }, { text: "Referral bonuses" }, { text: "Tier-based rewards" }],
            cta: { label: "Launch Loyalty Program", href: "/contact-us" },
          },
        ]}
      />

      {/* ─── Analytics & ROI (like Shopify's Google/Sell across Google section) ─── */}
      <FiftyFifty
        imagePosition="right"
        label="MARKETING ANALYTICS"
        title="Measure what matters. Optimize what works."
        subtext="Full-funnel analytics with revenue attribution across every channel. Know exactly which campaigns, creatives, and audiences are driving your growth — and double down on what works."
        image={IMAGES.roiAnalytics}
        showPointer
        pointers={[
          { title: "Multi-touch attribution", subtext: "Understand the full customer journey across channels, not just last-click." },
          { title: "Real-time dashboards", subtext: "Live campaign performance with revenue, ROAS, and customer acquisition cost." },
          { title: "AI recommendations", subtext: "Get actionable suggestions to improve underperforming campaigns automatically." },
        ]}
        primaryCta={{ label: "See Your Analytics", href: "/contact-us" }}
      />

      {/* ─── Testimonial (like Shopify's green/brand testimonial carousel) ─── */}
      <Quote
        quote="JioCommerce Marketing helped us achieve a 3.5x ROAS within 90 days. The unified dashboard for email, SMS, and social campaigns saved our team 20 hours per week. Cart recovery alone added ₹12 lakhs in monthly revenue."
        showPersonnel
        showDesignation
        personName="Enterprise Client"
        designation="Head of Growth, Leading E-Commerce Brand"
      />

      {/* ─── Comparison Table ─── */}
      <Comparison
        showLabel
        showSubtext
        label="WHY JIOCOMMERCE"
        title="JioCommerce Marketing vs. alternatives"
        subtext="See how our integrated marketing platform compares to standalone tools and basic e-commerce marketing."
        columnCount={3}
        featureGroups={[
          {
            title: "Channels & Reach",
            features: [
              "Omnichannel campaigns (Email + SMS + Push + Social)",
              "WhatsApp Commerce integration",
              "Instagram & Facebook Shopping sync",
              "Google Shopping & SEO tools",
            ],
          },
          {
            title: "Automation & AI",
            features: [
              "AI-powered send-time optimization",
              "Automated cart recovery sequences",
              "Predictive customer segmentation",
              "AI-generated creatives & copy",
            ],
          },
          {
            title: "Analytics & ROI",
            features: [
              "Multi-touch revenue attribution",
              "Real-time campaign dashboards",
              "Customer lifetime value tracking",
              "A/B testing with auto-winner selection",
            ],
          },
        ]}
        columns={[
          { name: "JioCommerce", values: [true, true, true, true, true, true, true, true, true, true, true, true] },
          { name: "Standalone Tools", values: [false, false, true, false, true, true, false, false, false, true, false, false] },
          { name: "Basic Platforms", values: [false, false, false, false, false, false, false, false, false, false, false, false] },
        ]}
        highlightColumn={0}
      />

      {/* ─── FAQ ─── */}
      <FAQ
        title="Marketing & Promotions — Frequently Asked Questions"
        items={[
          {
            question: "What marketing channels does JioCommerce support?",
            answer: "JioCommerce supports email, SMS, WhatsApp, push notifications, in-app messages, Instagram Shopping, Facebook Shops, Google Shopping, Google Ads, Meta Ads, and affiliate marketing — all managed from one unified dashboard.",
            defaultOpen: true,
          },
          {
            question: "How does the AI-powered campaign optimization work?",
            answer: "Our AI analyzes customer behavior patterns, purchase history, and engagement data to optimize send times, personalize content, segment audiences, and recommend budget allocation across channels for maximum ROAS.",
          },
          {
            question: "Can I recover abandoned carts automatically?",
            answer: "Yes. Our multi-step cart recovery system sends automated sequences via email, SMS, and WhatsApp with personalized product reminders, urgency triggers, and dynamic discount offers. Brands typically recover 35-45% of abandoned carts.",
          },
          {
            question: "Is JioCommerce Marketing suitable for small businesses?",
            answer: "Absolutely. Our platform scales from startups sending their first campaign to enterprise brands managing millions of customer touchpoints. Pricing is based on contacts and messages sent, so you only pay for what you use.",
          },
          {
            question: "How does social commerce integration work?",
            answer: "Connect your Instagram, Facebook, and WhatsApp Business accounts to JioCommerce. Products sync automatically, orders flow into your unified dashboard, and you can manage inventory, fulfillment, and customer communication from one place.",
          },
          {
            question: "What kind of promotions can I create?",
            answer: "Percentage discounts, flat amount off, BOGO, free shipping, minimum order thresholds, first-purchase offers, loyalty points, referral bonuses, flash sales with countdown timers, bundle deals, and tiered pricing — all with advanced targeting rules.",
          },
          {
            question: "How do I measure marketing ROI?",
            answer: "Our analytics dashboard provides multi-touch attribution, showing exactly which campaigns, channels, and touchpoints contributed to each sale. Track ROAS, CAC, LTV, and revenue attribution in real-time across all channels.",
          },
          {
            question: "Can I integrate with my existing marketing tools?",
            answer: "Yes. JioCommerce integrates with Google Analytics, Meta Pixel, Klaviyo, Mailchimp, HubSpot, and 50+ other marketing tools. Our open API also allows custom integrations with any platform.",
          },
        ]}
      />

      {/* ─── Final CTA Banner ─── */}
      <Banner
        title="Ready to grow your brand?"
        heading="Start marketing smarter today"
        body="Join thousands of Indian brands using JioCommerce to reach more customers, drive more sales, and build lasting relationships — all from one platform."
        textAlign="center"
        imagePosition="none"
        showPrimaryCta
        showSecondaryCta
        cta={{ label: "Start Free Trial", href: "/contact-us" }}
        secondaryCta={{ label: "Talk to Marketing Expert", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
