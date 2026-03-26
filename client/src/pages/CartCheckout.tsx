import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { ShoppingCart, CreditCard, Shield, Zap, Gift, Smartphone, BarChart3, RefreshCw, Users } from "lucide-react";

export default function CartCheckout() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Cart & Checkout"
        title="Frictionless"
        highlight="Checkout Experience"
        subtitle="Maximize conversions with a streamlined, secure checkout flow that supports multiple payment methods, one-click purchases, and intelligent cart optimization."
        primaryCta={{ label: "Boost Conversions", href: "/contact-us" }}
        stats={[
          { value: "35%", label: "Higher Conversion" },
          { value: "50+", label: "Payment Methods" },
          { value: "<2s", label: "Checkout Speed" },
        ]}
          heroImageKey="cart-checkout"
      />
      <FeatureGrid
        badge="Features"
        title="Checkout That Converts"
        features={[
          { icon: Zap, title: "One-Click Checkout", description: "Returning customers complete purchases with a single click using saved payment methods and shipping addresses." },
          { icon: CreditCard, title: "50+ Payment Methods", description: "Accept UPI, cards, wallets, BNPL, bank transfers, and international payment methods in a unified checkout." },
          { icon: Gift, title: "Smart Promotions", description: "Auto-apply coupons, loyalty points, and promotional offers at checkout for maximum customer satisfaction." },
          { icon: ShoppingCart, title: "Cart Optimization", description: "AI-driven cross-sell and upsell suggestions that increase average order value without adding friction." },
          { icon: Smartphone, title: "Mobile-Optimized", description: "Responsive checkout designed for mobile-first shopping with autofill, biometric auth, and minimal form fields." },
          { icon: Shield, title: "PCI DSS Compliant", description: "Enterprise-grade security with tokenized payments, 3D Secure, and real-time fraud detection." },
          { icon: Users, title: "Guest Checkout", description: "Allow customers to purchase without creating an account while still capturing essential order information." },
          { icon: BarChart3, title: "Checkout Analytics", description: "Track drop-off points, payment method preferences, and conversion funnels to continuously optimize." },
          { icon: RefreshCw, title: "Cart Recovery", description: "Automated abandoned cart recovery with email, push, and SMS reminders to bring customers back." },
        ]}
      />
      <MetricsSection
        title="Checkout Performance"
        metrics={[
          { value: "35%", label: "Conversion Lift" },
          { value: "25%", label: "Cart Recovery" },
          { value: "15%", label: "Higher AOV" },
          { value: "<2s", label: "Load Time" },
        ]}
      />
      <BenefitsSection
        title="Why Jio Commerce Checkout?"
        benefits={[
          { title: "Reduce Cart Abandonment", description: "Streamlined checkout flow with minimal steps reduces abandonment rates by up to 35%." },
          { title: "Increase Average Order Value", description: "Smart upsell and cross-sell suggestions at checkout increase AOV by 15% on average." },
          { title: "Global Payment Support", description: "Accept payments from customers worldwide with 50+ payment methods and multi-currency support." },
          { title: "Enterprise Security", description: "PCI DSS Level 1 compliance with tokenized payments and real-time fraud prevention." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "What payment methods are supported?", answer: "50+ methods including UPI, credit/debit cards, net banking, wallets (Paytm, PhonePe), BNPL (Simpl, LazyPay), and international options (PayPal, Stripe)." },
          { question: "How does one-click checkout work?", answer: "Returning customers with saved payment methods and addresses can complete purchases with a single click, reducing checkout time to under 2 seconds." },
          { question: "Is the checkout PCI compliant?", answer: "Yes, our checkout is PCI DSS Level 1 compliant with tokenized payment processing and 3D Secure authentication." },
          { question: "Can I customize the checkout flow?", answer: "Yes, the checkout is fully customizable—add/remove steps, customize fields, and configure the layout to match your brand." },
        ]}
      />
      <CTASection
        title="Optimize Your Checkout"
        subtitle="See how a frictionless checkout can boost your conversion rates and revenue."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
