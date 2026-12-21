import SiteLayout from "@/components/SiteLayout";
import { Hero, FiftyFifty, IconBanners, Metrics, FAQ, Banner, ProductCards } from "@/sections";
import { Mail, Bell, ShoppingCart, Target, Zap, BarChart3, Clock, Users, TrendingUp, MessageSquare } from "lucide-react";

// All 5 unique images — each used exactly once across the page
const IMAGES = {
  hero: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/abandoned-cart-hero-brkbxg78kV3xvyT8UnEoWX.webp",
  analytics: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/abandoned-cart-analytics-goRsyHbZ256EAMjdcS55HL.webp",
  notification: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/abandoned-cart-notification-dyy7pkKybgzXUshMHwxJrV.webp",
  automation: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/abandoned-cart-automation-Ck9dBgo497xuvy4sWTqvPM.webp",
  recovery: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/abandoned-cart-recovery-QKAqshv4nPMnkMGtR7GyN7.webp",
  electronics: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/abandoned-cart-electronics-FuvgdGQ4uAhSowsZxux2LT.webp",
  beauty: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/abandoned-cart-beauty-BPrHV62SfhA5sDuUhwpb4S.webp",
};

export default function AbandonedCart() {
  return (
    <SiteLayout>
      {/* ─── Section 1: Hero — 50:50 Split (Shopify Shipping Style) ─── */}
      <Hero
        label="ABANDONED CART RECOVERY"
        title="Recover Lost Revenue."
        accentText="Automatically."
        subtext="Every abandoned cart is a missed sale. Our AI-powered recovery engine brings Indian shoppers back to complete their purchase — through personalised emails, SMS, push notifications, and retargeting. Set it up once, recover revenue 24/7."
        cta={{ label: "Start Recovering Revenue", href: "/contact-us" }}
        secondaryCta={{ label: "See How It Works", href: "#how-it-works" }}
        trustBadges={["25% Recovery Rate", "3x Campaign ROI", "₹2Cr+ Revenue Recovered"]}
        imageUrl={IMAGES.hero}
        imagePosition="right"
      />

      {/* ─── Section 2: Metrics — Immediate Social Proof ─── */}
      <Metrics
        type="full-bleed"
        heading="Trusted by India's Leading D2C and Retail Brands"
        subheading="Real cart recovery results from brands running on our platform across India."
        metrics={[
          { value: "25%", bodyCopy: "Average cart recovery rate" },
          { value: "3x", bodyCopy: "Return on campaign spend" },
          { value: "₹2Cr+", bodyCopy: "Revenue recovered monthly" },
          { value: "45%", bodyCopy: "Email open rate" },
        ]}
      />

      {/* ─── Section 3: Dark Feature Block — Recovery Analytics Dashboard ─── */}
      <FiftyFifty
        imagePosition="left"
        label="RECOVERY INTELLIGENCE"
        title="See Exactly Where You're Losing Revenue — And Win It Back"
        subtext="Real-time analytics dashboard shows cart abandonment patterns, recovery funnel performance, and revenue attribution across every channel. Identify drop-off points, optimise messaging, and track every rupee recovered — from first reminder to completed purchase."
        image={IMAGES.analytics}
        primaryCta={{ label: "Explore Analytics", href: "/contact-us" }}
        showPointer={true}
        pointers={[
          { title: "Revenue Attribution", subtext: "Track exactly how much revenue each recovery channel generates — email, SMS, push, or retargeting ads." },
          { title: "Funnel Visualisation", subtext: "See the complete recovery funnel from cart abandonment to order completion with conversion rates at every step." },
        ]}
      />

      {/* ─── Section 4: Workflow Grid — 6 Recovery Capabilities ─── */}
      <IconBanners
        property="with-icons"
        showHeader={true}
        label="MULTI-CHANNEL RECOVERY"
        title="Reach Shoppers Wherever They Are"
        subtext="Abandoned cart recovery that works across every channel Indian consumers use — from WhatsApp to Instagram retargeting."
        cards={[
          { icon: <Mail className="w-5 h-5" />, heading: "Email Recovery Sequences", body: "Personalised cart recovery emails with dynamic product images, pricing in INR, and one-click return-to-cart links. Supports regional language templates for Hindi, Tamil, Bengali, and more." },
          { icon: <Bell className="w-5 h-5" />, heading: "Push Notifications", body: "Re-engage mobile shoppers with timely push notifications showing their exact cart items and a compelling reason to return. Optimised for Indian mobile-first shopping behaviour." },
          { icon: <MessageSquare className="w-5 h-5" />, heading: "WhatsApp & SMS Campaigns", body: "High open-rate WhatsApp and SMS messages with short cart links that bring customers back to a pre-filled checkout in one tap. 98% delivery rate across all Indian carriers." },
          { icon: <Target className="w-5 h-5" />, heading: "Retargeting Ads", body: "Automatically sync abandoned cart data to Meta, Google, and programmatic ad platforms to show personalised product ads across social feeds and display networks." },
          { icon: <Zap className="w-5 h-5" />, heading: "Smart Incentives Engine", body: "Automatically apply discounts, free shipping, or cashback offers based on cart value, customer lifetime value, and recovery attempt number. Never over-discount." },
          { icon: <BarChart3 className="w-5 h-5" />, heading: "A/B Testing & Optimisation", body: "Test subject lines, send times, discount amounts, and creative variations. The system automatically promotes winning variants for maximum recovery rate." },
        ]}
      />

      {/* ─── Section 5: FiftyFifty — Smart Notifications ─── */}
      <FiftyFifty
        imagePosition="right"
        label="SMART TIMING"
        title="The Right Message at the Right Moment"
        subtext="AI analyses each shopper's behaviour patterns — browsing history, purchase frequency, preferred shopping hours, and device usage — to determine the optimal moment to send recovery messages. Indian shoppers are 3x more likely to convert when contacted during their peak engagement window."
        image={IMAGES.notification}
        primaryCta={{ label: "See Smart Timing", href: "/contact-us" }}
        showPointer={true}
        pointers={[
          { title: "Behavioural Triggers", subtext: "Send recovery messages based on real-time signals like returning to site, viewing similar products, or price drops on cart items." },
          { title: "Time-Zone Aware", subtext: "Automatically adjusts send times for IST and handles India's diverse shopping patterns — late-night metro shoppers vs. morning tier-2 buyers." },
        ]}
      />

      {/* ─── Section 6: FiftyFifty — Automation Builder ─── */}
      <FiftyFifty
        imagePosition="left"
        label="AUTOMATION WORKFLOWS"
        title="Set Up Once. Recover Revenue Forever."
        subtext="Visual drag-and-drop workflow builder lets you create sophisticated multi-step recovery campaigns in minutes. Define triggers, conditions, delays, and actions — then let the system run autonomously. No coding required, no manual intervention needed."
        image={IMAGES.automation}
        primaryCta={{ label: "Build Your First Workflow", href: "/contact-us" }}
        showPointer={true}
        pointers={[
          { title: "Visual Workflow Builder", subtext: "Drag-and-drop interface to create multi-step recovery sequences with conditional logic, A/B splits, and time delays." },
          { title: "Pre-Built Templates", subtext: "Start with proven recovery templates optimised for Indian e-commerce — fashion, electronics, beauty, grocery, and more." },
        ]}
      />

      {/* ─── Section 7: ProductCards — Use Cases ─── */}
      <ProductCards
        type="stacked"
        grid="3-grid"
        showHeader={true}
        label="USE CASES"
        title="Recovery Strategies for Every Indian E-Commerce Vertical"
        subtext="Tailored abandoned cart recovery approaches for different product categories and customer segments."
        cards={[
          {
            image: IMAGES.recovery,
            title: "Fashion & Lifestyle",
            body: "Size uncertainty and comparison shopping drive 78% of fashion cart abandonments in India. Our system sends personalised size guides, styling suggestions, and limited-time offers to convert hesitant shoppers.",
            showImage: true,
          },
          {
            image: IMAGES.electronics,
            title: "Electronics & Gadgets",
            body: "High-value electronics carts need trust signals. Recovery campaigns include EMI options, warranty highlights, price-match guarantees, and social proof from verified Indian buyers.",
            showImage: true,
          },
          {
            image: IMAGES.beauty,
            title: "Beauty & Personal Care",
            body: "Replenishment reminders, bundle offers, and ingredient education emails recover beauty carts at 32% — the highest rate across all verticals in Indian e-commerce.",
            showImage: true,
          },
        ]}
      />

      {/* ─── Section 8: FAQ — AEO/GEO Optimised ─── */}
      <FAQ
        title="Frequently Asked Questions About Abandoned Cart Recovery"
        subtext="Everything Indian e-commerce brands need to know about recovering lost revenue from abandoned shopping carts."
        showSubtext={true}
        items={[
          {
            question: "What is abandoned cart recovery and why is it important for Indian e-commerce?",
            answer: "Abandoned cart recovery is the process of re-engaging shoppers who added items to their online shopping cart but left without completing the purchase. In India, the average cart abandonment rate is 70-80%, meaning 7 out of 10 potential sales are lost. With automated recovery campaigns across email, SMS, WhatsApp, and push notifications, brands typically recover 15-25% of these abandoned carts — translating to significant revenue that would otherwise be permanently lost.",
            defaultOpen: true,
          },
          {
            question: "How soon should recovery messages be sent after cart abandonment?",
            answer: "Best practice for Indian shoppers follows a 3-touch sequence: First message within 1 hour (highest conversion — the shopper still remembers their intent), second message at 24 hours (gentle reminder with social proof), and final message at 48-72 hours (urgency trigger with a time-limited incentive). Our AI optimises these timings per individual shopper based on their historical behaviour patterns.",
          },
          {
            question: "Does abandoned cart recovery work with guest checkouts and COD orders?",
            answer: "Yes. Cart recovery works for registered users, guest shoppers who provided their email or phone during browsing, and even anonymous visitors through retargeting pixels. For India's popular Cash on Delivery (COD) segment, recovery messages emphasise COD availability, easy returns, and trust signals to address payment hesitation — which is the #1 reason for cart abandonment in tier-2 and tier-3 cities.",
          },
          {
            question: "What recovery rate can Indian brands expect from automated cart recovery?",
            answer: "Indian e-commerce brands using multi-channel automated recovery typically see 20-30% recovery rates on abandoned carts. Email alone recovers 10-15%, WhatsApp adds another 5-8%, and retargeting contributes 3-5%. The combined effect of all channels working together produces significantly better results than any single channel. Fashion and beauty brands tend to see higher rates (25-32%) while electronics brands see 15-20%.",
          },
          {
            question: "How does AI personalisation improve cart recovery for Indian shoppers?",
            answer: "AI personalisation analyses each shopper's browsing history, purchase patterns, price sensitivity, preferred language, and engagement behaviour to craft hyper-relevant recovery messages. This includes dynamic product recommendations (showing complementary items), personalised discount thresholds (offering the minimum incentive needed to convert), regional language messaging, and optimal send-time prediction. AI-personalised campaigns see 40-60% higher conversion rates compared to generic recovery emails.",
          },
          {
            question: "Can I offer different incentives based on cart value or customer segment?",
            answer: "Absolutely. The smart incentives engine lets you define rules like: carts above ₹5,000 get free shipping, first-time buyers get 10% off, VIP customers get early access to new collections, and high-value carts (₹15,000+) get a personal callback from customer support. You can also set maximum discount caps to protect margins and exclude sale items from additional discounts.",
          },
          {
            question: "How does abandoned cart recovery integrate with existing marketing tools?",
            answer: "Our platform integrates natively with all major Indian e-commerce ecosystems including payment gateways (Razorpay, PayU, Cashfree), communication channels (WhatsApp Business API, MSG91, Gupshup), ad platforms (Meta Ads, Google Ads), analytics tools (Google Analytics 4, Mixpanel), and CRM systems. Data flows bidirectionally — cart events trigger recovery workflows, and recovery interactions feed back into customer profiles for better segmentation.",
          },
        ]}
      />

      {/* ─── Section 9: Bottom CTA Banner — Dark ─── */}
      <Banner
        type="dark"
        title="Stop Losing ₹50 Lakh+ in Revenue Every Month"
        subtext="Every abandoned cart is a customer who wanted to buy from you. Our automated recovery system brings them back — while you sleep. Set up in under 30 minutes."
        cta={{ label: "Start Recovering Revenue", href: "/contact-us" }}
        secondaryCta={{ label: "Calculate Your Lost Revenue", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
