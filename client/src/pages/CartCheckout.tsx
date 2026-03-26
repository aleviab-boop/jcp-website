import SiteLayout from "@/components/SiteLayout";
import {
  HeroSection,
  FeatureGrid,
  BenefitsSection,
  MetricsSection,
  FAQSection,
  CTASection,
} from "@/components/LandingPageSections";
import {
  ShoppingCart,
  CreditCard,
  Shield,
  Zap,
  Gift,
  Smartphone,
  BarChart3,
  RefreshCw,
  Users,
  Globe,
} from "lucide-react";

export default function CartCheckout() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Cart & Checkout"
        title="Transform Your"
        highlight="Cart & Checkout Experience"
        subtitle="Maximize conversions with intelligent cart management, frictionless checkout flows, and enterprise-grade security. From cart persistence to one-click payments — every step optimized to convert."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "See How It Works", href: "#features" }}
        stats={[
          { value: "45%", label: "Higher Conversion" },
          { value: "58%", label: "Less Cart Abandonment" },
          { value: "50+", label: "Payment Methods" },
        ]}
        heroImageKey="cart-checkout"
      />

      <FeatureGrid
        badge="Core Capabilities"
        title="Complete Cart and Checkout Management"
        subtitle="Four integrated systems working together to optimise every aspect of your customer's shopping journey."
        features={[
          {
            icon: ShoppingCart,
            title: "Intelligent Shopping Cart",
            description:
              "Advanced cart management with real-time cross-device sync, AI-powered product recommendations, and automated abandoned cart recovery campaigns that maximize conversion rates.",
          },
          {
            icon: Zap,
            title: "One-Click Checkout",
            description:
              "Express checkout for returning customers with saved payment details. Reduce checkout time to under 2 seconds with pre-filled addresses, tokenized cards, and biometric authentication.",
          },
          {
            icon: CreditCard,
            title: "50+ Payment Methods",
            description:
              "Accept UPI, cards, wallets, BNPL, net banking, and international payment methods. Native integrations with Stripe, PayPal, Razorpay, PhonePe, and all major Indian gateways.",
          },
          {
            icon: Shield,
            title: "Enterprise-Grade Security",
            description:
              "Level 1 PCI DSS compliance, AI-powered fraud detection, end-to-end encryption, and full GDPR compliance. Every transaction protected without adding checkout friction.",
          },
          {
            icon: Smartphone,
            title: "Mobile-Optimized Flow",
            description:
              "Touch-friendly interface designed for mobile-first shopping. Autofill, biometric auth, minimal form fields, and a responsive layout that converts mobile visitors into buyers.",
          },
          {
            icon: Gift,
            title: "Dynamic Promotions",
            description:
              "Auto-apply coupons, loyalty points, referral rewards, and time-limited offers at checkout. Real-time price optimization and promotional automation to lift average order value.",
          },
          {
            icon: Users,
            title: "Guest Checkout",
            description:
              "No-registration checkout reduces drop-off for first-time buyers. Optionally prompt account creation post-purchase to build your customer base without blocking the sale.",
          },
          {
            icon: BarChart3,
            title: "Conversion Analytics",
            description:
              "Real-time conversion tracking, A/B testing engine, and customer journey mapping. AI-powered recommendations continuously optimize your checkout funnel for peak performance.",
          },
          {
            icon: Globe,
            title: "Platform Integrations",
            description:
              "Native integrations with Shopify, WooCommerce, Magento, and custom platforms. Connect with Google Analytics, Facebook Pixel, Salesforce, HubSpot, and 500+ tools.",
          },
        ]}
        columns={3}
      />

      <MetricsSection
        title="Proven Results Across Leading Brands"
        subtitle="Real outcomes from brands using JioCommerce Cart & Checkout."
        metrics={[
          { value: "45%", label: "Higher Conversion Rate" },
          { value: "58%", label: "Reduced Cart Abandonment" },
          { value: "2x", label: "Faster Checkout Speed" },
          { value: "30%", label: "Increase in AOV" },
        ]}
      />

      <BenefitsSection
        title="Why JioCommerce Cart & Checkout?"
        subtitle="Every feature is designed to remove friction and maximize revenue at the most critical step of the buyer journey."
        benefits={[
          {
            title: "Cross-Device Cart Sync",
            description:
              "Customers who add items on mobile can complete their purchase on desktop — or vice versa — with seamless cart persistence across all devices and sessions.",
          },
          {
            title: "Smart Abandoned Cart Recovery",
            description:
              "Multi-channel recovery campaigns via email, SMS, and push notifications automatically re-engage shoppers who left without completing their purchase.",
          },
          {
            title: "AI-Powered Upselling",
            description:
              "Intelligent cross-sell and upsell suggestions at cart and checkout stages increase average order value without adding friction to the buying experience.",
          },
          {
            title: "Real-Time Fraud Prevention",
            description:
              "AI-powered fraud scoring and automated holds for suspicious orders protect your revenue and customers before transactions enter the fulfillment pipeline.",
          },
          {
            title: "Flexible Address & Delivery",
            description:
              "Support for multiple saved addresses, real-time shipping rate comparison across 50+ carriers, and delivery slot selection for a complete post-cart experience.",
          },
          {
            title: "Continuous A/B Optimization",
            description:
              "Built-in A/B testing engine lets you experiment with checkout layouts, CTA copy, and payment method ordering to continuously improve conversion rates.",
          },
        ]}
      />

      <FAQSection
        title="Frequently Asked Questions"
        subtitle="Common questions about JioCommerce Cart & Checkout."
        faqs={[
          {
            question: "How does cross-device cart sync work?",
            answer:
              "When a logged-in customer adds items to their cart on any device, the cart state is persisted in real time to our cloud. When they switch devices, the cart is immediately restored — no re-adding items required. For guest users, cart state is stored in a long-lived browser cookie.",
          },
          {
            question: "Which payment methods are supported?",
            answer:
              "We support 50+ payment methods including UPI (GPay, PhonePe, Paytm), credit/debit cards, net banking, digital wallets, BNPL (Simpl, LazyPay, ZestMoney), EMI, and international methods like Stripe, PayPal, and Klarna. New payment methods can be added via our open payment gateway API.",
          },
          {
            question: "How is PCI DSS compliance maintained?",
            answer:
              "JioCommerce is a Level 1 PCI DSS certified platform. Card data is tokenized at the point of entry and never stored on your servers. All transaction data is encrypted end-to-end, and our fraud detection system monitors every transaction in real time.",
          },
          {
            question: "Can I customize the checkout flow?",
            answer:
              "Yes. The checkout flow is fully configurable — you can add or remove steps, customize form fields, set up conditional logic (e.g., show BNPL only for orders above ₹1,000), and apply your brand's visual identity. Headless checkout is also available for fully custom implementations.",
          },
          {
            question: "How does abandoned cart recovery work?",
            answer:
              "When a customer adds items to their cart but doesn't complete the purchase, our system triggers a multi-channel recovery sequence: an email after 1 hour, an SMS after 4 hours, and a push notification after 24 hours. Each message includes a direct link back to the pre-filled cart.",
          },
        ]}
      />

      <CTASection
        title="Ready to Transform Your Checkout?"
        subtitle="JioCommerce Cart & Checkout helps you boost conversions, delight customers, and grow revenue — without the hassle of manual processes."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
      />
    </SiteLayout>
  );
}
