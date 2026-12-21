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
  hero: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-hero-GHRGcTyfKxYKLbgWqmM4Gj.webp",
  socialCommerce: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-social-commerce-m8pgFFpTfYvfknHRTUTs9K.webp",
  campaignAutomation: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-campaign-automation-hTUqdycFF8jdtTth3oYTGW.webp",
  analytics: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-analytics-QN8o6aqYVYKxRJTLQeMydF.webp",
  promotions: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-promotions-GnmXqYFBPN7Aw973N4Ui5S.webp",
  seo: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-seo-MaVB2V5MMk87p4hjvHMtKX.webp",
  whatsappCommerce: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-whatsapp-commerce-JhGxg9gwsKyx4MFa36txkb.webp",
  emailAutomation: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-email-automation-dCxg8BoigoHwcpC4T7E3WA.webp",
  flashSale: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-flash-sale-8pUncPr37HLLCE4Ea3vzbc.webp",
  loyaltyProgram: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-loyalty-program-equDPTrADadzWX3Gjp3WcC.webp",
  discountCodes: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-discount-codes-fk7gpan8o4nV4GKuivs3zr.webp",
  instagramShopping: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-instagram-shopping-XHRCvj8DiJz2wHbFdDAX9c.webp",
  facebookStorefront: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-facebook-storefront-6MbBXCUn5dDXyP96GfBAWc.webp",
  cartRecovery: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-cart-recovery-m7CzhyesK26dtKkvHJbKnz.webp",
  welcomeSeries: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-welcome-series-Ww9zhnWcpbLjRZ7sNJsSW8.webp",
  roiAnalytics: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-roi-analytics-GdsVBoYA3PvbTBCYVkJysZ.webp",
  socialDashboard: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-social-dashboard-KnPsejfuH9cJbuJ5tcYwFx.webp",
  winbackCampaign: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/mktg-winback-campaign-v2-SdxdEgSosRUeXBcL27bBHD.webp",
};

export default function MarketingPromotions() {
  return (
    <SiteLayout>
      {/* ─── Hero ─── */}
      <Hero
        label="MARKETING & PROMOTIONS"
        title="Connect Promotions to the Shopping Journey"
        subtext="JCP connects promotion rules, loyalty, offer eligibility and cart recovery with your commerce workflow. Define who can receive an offer, where it applies and how its performance is reviewed."
        imageUrl={IMAGES.hero}
        imagePosition="right"
        trustBadges={["Promotion Rules", "Offer Eligibility", "Loyalty & Rewards", "Cart Recovery"]}
        primaryCta={{ label: "Launch Your First Campaign", href: "/contact-us" }}
        secondaryCta={{ label: "See Marketing Plans", href: "/pricing" }}
        background="light"
      />

      {/* ─── 4-Column Channel Navigation (like Shopify's Marketplaces/Social/Search/More) ─── */}
      <IconBanners
        property="with-icons"
        showHeader
        title="Connect Campaigns to Commerce."
        subtext="Reach customers wherever they are — from social feeds to search results to their inbox."
        cards={[
          { icon: <Share2 size={28} />, heading: "Social Commerce", body: "Prepare product-led campaigns for the social channels in your marketing plan." },
          { icon: <Mail size={28} />, heading: "Email & SMS", body: "Coordinate consented customer messages with relevant offers and campaign reporting." },
          { icon: <Search size={28} />, heading: "Search & SEO", body: "Prepare clear product information and campaign destinations for search discovery." },
          { icon: <Bell size={28} />, heading: "Push & In-App", body: "Re-engage customers with timely push notifications, in-app messages, and browser alerts." },
        ]}
      />

      {/* ─── SOCIAL COMMERCE Section (like Shopify's Marketplaces section) ─── */}
      <FullWidthMedia
        type="cards"
        showHeader
        label="SOCIAL COMMERCE"
        title="Turn followers into customers"
        subtext="Connect social campaign destinations with product information, availability and a clear path to checkout."
        image={IMAGES.socialCommerce}
        cards={[
          { image: IMAGES.instagramShopping, heading: "Social Product Discovery", body: "Link product-led social content to the appropriate shopping destination, subject to each channel’s requirements." },
          { image: IMAGES.whatsappCommerce, heading: "Messaging Journeys", body: "Plan product conversations, customer consent and order handoffs for supported messaging channels." },
          { image: IMAGES.facebookStorefront, heading: "Connected Storefronts", body: "Keep the product information used in channel campaigns consistent with the storefront and order workflow." },
        ]}
      />

      {/* ─── Social Commerce Deep-Dive (like Shopify Marketplace Connect) ─── */}
      <FiftyFifty
        imagePosition="right"
        label="UNIFIED SOCIAL DASHBOARD"
        title="Coordinate Product Data Across Campaign Channels"
        subtext="Use shared product and order information to connect marketing campaigns with commerce operations. Confirm the integrations and reporting available for each channel."
        image={IMAGES.socialDashboard}
        showPointer
        pointers={[
          { title: "Product Feed Mapping", subtext: "Map approved product records to the feeds and destinations used by your campaigns." },
          { title: "Social-first creatives", subtext: "Prepare channel-specific images and copy, with brand and factual review before publication." },
          { title: "Customer Conversation Handoffs", subtext: "Define how customer queries move from campaign channels to the team responsible for support." },
        ]}
        primaryCta={{ label: "Connect Your Channels", href: "/contact-us" }}
      />

      {/* ─── EMAIL & AUTOMATION Section (like Shopify's Social Media section) ─── */}
      <FullWidthMedia
        type="cards"
        showHeader
        label="EMAIL & AUTOMATION"
        title="From browse to buy — automatically"
        subtext="Define welcome, cart-recovery and repeat-purchase journeys using customer eligibility, consent and the communication channels in scope."
        image={IMAGES.emailAutomation}
        cards={[
          { image: IMAGES.cartRecovery, heading: "Cart Recovery", body: "Follow up eligible abandoned carts through configured channels, with opt-out handling and clear offer rules." },
          { image: IMAGES.welcomeSeries, heading: "Welcome Series", body: "Convert first-time visitors into loyal customers with personalized onboarding journeys." },
          { image: IMAGES.winbackCampaign, heading: "Win-Back Campaigns", body: "Plan relevant offers for inactive customers using purchase context and agreed eligibility rules." },
        ]}
      />

      {/* ─── Campaign Builder (like Shopify's Discover More Social Channels) ─── */}
      <FiftyFifty
        imagePosition="left"
        label="CAMPAIGN BUILDER"
        title="Build campaigns that convert, not just send"
        subtext="Define campaign audiences, triggers, messages and offers before activation. Review the configured channels, testing approach and reporting with the team."
        image={IMAGES.campaignAutomation}
        showPointer
        pointers={[
          { title: "Drag-and-drop journey builder", subtext: "Design complex automation flows without writing a single line of code." },
          { title: "Message Timing and Frequency", subtext: "Choose message timing and frequency, then evaluate engagement without assuming a guaranteed best send time." },
          { title: "Real-time revenue attribution", subtext: "Connect campaign activity with order outcomes using an agreed attribution model." },
        ]}
        primaryCta={{ label: "Start a Campaign", href: "/contact-us" }}
      />

      {/* ─── SEARCH & SEO Section (like Shopify's Online Search section) ─── */}
      <FullWidthMedia
        type="feature"
        showHeader
        label="SEARCH & DISCOVERY"
        title="Help customers find your products everywhere online"
        subtext="Prepare descriptive product information, accurate metadata and relevant campaign destinations. Search visibility depends on content quality, crawlability and the systems serving each channel."
        image={IMAGES.seo}
        features={[
          { title: "Product Feed Preparation", subtext: "Prepare product feeds and validate them against the requirements of the channels you use." },
          { title: "Product Metadata Review", subtext: "Review product titles, descriptions and structured information for accuracy before publication." },
          { title: "Campaign-to-Commerce Handoffs", subtext: "Connect campaign destinations, offer rules and measurement with the commerce journey." },
        ]}
        primaryCta={{ label: "Boost Your Visibility", href: "/contact-us" }}
      />

      {/* ─── PROMOTIONS & OFFERS Section (like Shopify's More Sales Channels) ─── */}
      <ProductCards
        type="stacked"
        grid="3-grid"
        showHeader
        label="PROMOTIONS ENGINE"
        title="Configure Offers with Clear Eligibility Rules"
        subtext="Set promotion conditions, usage limits and validity windows. Connect the offer to checkout and review its redemption behavior before activation."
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
        subtext="Review campaign engagement, offer redemption and resulting orders using agreed measurement definitions. Identify gaps in tracking before drawing conclusions about performance."
        image={IMAGES.roiAnalytics}
        showPointer
        pointers={[
          { title: "Multi-touch attribution", subtext: "Understand the full customer journey across channels, not just last-click." },
          { title: "Real-time dashboards", subtext: "Live campaign performance with revenue, ROAS, and customer acquisition cost." },
          { title: "AI recommendations", subtext: "Review campaign results and identify tests for audiences, messages and offer eligibility." },
        ]}
        primaryCta={{ label: "See Your Analytics", href: "/contact-us" }}
      />

      {/* ─── Testimonial (like Shopify's green/brand testimonial carousel) ─── */}
      <Quote
        quote="A useful promotion has a clear audience, explicit eligibility rules and a checkout experience that applies the offer as intended."
        showPersonnel
        showDesignation
        personName="Illustrative workflow"
        designation="Planning example — not a customer testimonial"
      />

      {/* ─── Comparison Table ─── */}
      <Comparison
        showLabel
        showSubtext
        label="Implementation checklist"
        title="Plan Your Marketing Workflow"
        subtext="Use this checklist to configure, test and review the workflow with your implementation team."
        columnCount={3}
        featureGroups={[
          {
            title: "Channels & Reach",
            features: ["Channel and audience scope", "Messaging consent", "Product feed mapping", "Campaign destination review"],
          },
          {
            title: "Automation & AI",
            features: ["Message scheduling", "Cart recovery eligibility", "Customer segments", "Content approval"],
          },
          {
            title: "Analytics & ROI",
            features: ["Attribution definitions", "Campaign reporting", "Repeat-purchase analysis", "Test and review process"],
          },
        ]}
        columns={[
          { name: "Configure", values: [true, true, true, true, true, true, true, true, true, true, true, true] },
          { name: "Validate", values: [true, true, true, true, true, true, true, true, true, true, true, true] },
          { name: "Review", values: [true, true, true, true, true, true, true, true, true, true, true, true] },
        ]}
        highlightColumn={0}
      />

      {/* ─── FAQ ─── */}
      <FAQ
        title="Marketing & Promotions — Frequently Asked Questions"
        items={[
          {
            question: "What marketing channels does JioCommerce support?",
            answer: "JCP connects promotions, loyalty and cart-recovery workflows with commerce. Review the messaging and acquisition channels needed for your deployment, including provider requirements and consent handling.",
            defaultOpen: true,
          },
          {
            question: "How does the AI-powered campaign optimization work?",
            answer: "Use campaign and order data to review audiences, message timing and offer relevance. Agree how recommendations are evaluated and approved before changing live campaigns.",
          },
          {
            question: "Can I recover abandoned carts automatically?",
            answer: "Cart recovery follows eligible abandoned carts through configured communication channels. Define timing, consent, offer rules and exclusions, then measure results against a clear baseline.",
          },
          {
            question: "Is JioCommerce Marketing suitable for small businesses?",
            answer: "Fit depends on your promotion rules, customer data, channels and operating needs. Review the implementation scope and commercial terms with the team.",
          },
          {
            question: "How does social commerce integration work?",
            answer: "Map product information and campaign destinations for each supported social channel. Confirm account requirements, checkout behavior and order handoffs before activation.",
          },
          {
            question: "What kind of promotions can I create?",
            answer: "Configure offer eligibility around products, cart conditions, customers and validity windows. Review the discount and loyalty mechanics required for your business with the team.",
          },
          {
            question: "How do I measure marketing ROI?",
            answer: "Agree the conversion events, campaign costs and attribution model used in reporting. Compare offer redemption and order outcomes while accounting for incomplete tracking.",
          },
          {
            question: "Can I integrate with my existing marketing tools?",
            answer: "Review the interfaces required by your analytics, messaging and marketing tools. Confirm supported data exchanges and custom integration scope rather than assuming every provider is preconnected.",
          },
        ]}
      />

      {/* ─── Final CTA Banner ─── */}
      <Banner
        title="Ready to grow your brand?"
        heading="Start marketing smarter today"
        body="Bring your promotion, loyalty and cart-recovery requirements to a guided JCP demo."
        textAlign="center"
        imagePosition="none"
        showPrimaryCta
        showSecondaryCta
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "Talk to Marketing Expert", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
