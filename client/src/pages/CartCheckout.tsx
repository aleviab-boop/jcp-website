import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { ShoppingCart, CreditCard, Shield, Zap, Gift, Smartphone, BarChart3, RefreshCw, Users } from "lucide-react";

export default function CartCheckout() {
  return (
    <SiteLayout>
      <Hero
        label="Cart & Checkout"
        title="Frictionless"
        accentText="Checkout Experience"
        subtext="Maximize conversions with a streamlined, secure checkout flow that supports multiple payment methods, one-click purchases, and intelligent cart optimization."
        cta={{ label: "Boost Conversions", href: "/contact-us" }}
        trustBadges={["35% Higher Conversion", "50+ Payment Methods", "<2s Checkout Speed"]}
        imageUrl={heroImages["cart-checkout"]}
        imagePosition="right"
      />
      <RichIconSection
        label="Features"
        title="Checkout That Converts"
        cards={[
          { icon: <Zap className="w-5 h-5" />, subtitle: "One-Click Checkout", body: "Returning customers complete purchases in under 2 seconds with saved addresses and tokenized payment methods." },
          { icon: <CreditCard className="w-5 h-5" />, subtitle: "50+ Payment Methods", body: "Accept UPI, cards, net banking, wallets, BNPL, and international payments from a single unified integration." },
          { icon: <Gift className="w-5 h-5" />, subtitle: "Smart Upsell & Cross-sell", body: "AI-powered product suggestions at cart and checkout increase average order value by 15% without disrupting the flow." },
          { icon: <Shield className="w-5 h-5" />, subtitle: "PCI DSS Compliance", body: "Level 1 PCI DSS certified with tokenized payments, 3D Secure authentication, and real-time fraud prevention." },
          { icon: <Smartphone className="w-5 h-5" />, subtitle: "Mobile-First Design", body: "Optimized for mobile with native-feel interactions, auto-fill support, and thumb-friendly layout for higher mobile conversion." },
          { icon: <RefreshCw className="w-5 h-5" />, subtitle: "Cart Persistence", body: "Carts are saved across sessions and devices so customers can pick up exactly where they left off, reducing abandonment." },
        ]}
      />
      <Metrics
        title="Checkout Performance"
        metrics={[
          { value: "35%", bodyCopy: "Conversion Lift" },
          { value: "25%", bodyCopy: "Cart Recovery" },
          { value: "15%", bodyCopy: "Higher AOV" },
          { value: "<2s", bodyCopy: "Load Time" },
        ]}
      />
      <FeatureSplitSection
        heading="Why Jio Commerce Checkout?"
        features={[
          { stepLabel: "Reduce Cart Abandonment", body: "Streamlined checkout flow with minimal steps reduces abandonment rates by up to 35%." },
          { stepLabel: "Increase Average Order Value", body: "Smart upsell and cross-sell suggestions at checkout increase AOV by 15% on average." },
          { stepLabel: "Global Payment Support", body: "Accept payments from customers worldwide with 50+ payment methods and multi-currency support." },
          { stepLabel: "Enterprise Security", body: "PCI DSS Level 1 compliance with tokenized payments and real-time fraud prevention." },
        ]}
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "What payment methods are supported?", answer: "50+ methods including UPI, credit/debit cards, net banking, wallets (Paytm, PhonePe), BNPL (Simpl, LazyPay), and international options (PayPal, Stripe)." },
          { question: "How does one-click checkout work?", answer: "Returning customers with saved payment methods and addresses can complete purchases with a single click, reducing checkout time to under 2 seconds." },
          { question: "Is the checkout PCI compliant?", answer: "Yes, our checkout is PCI DSS Level 1 compliant with tokenized payment processing and 3D Secure authentication." },
          { question: "Can I customize the checkout flow?", answer: "Yes, the checkout is fully customizable—add/remove steps, customize fields, and configure the layout to match your brand." },
        ]}
      />
      <Banner
        type="purple"
        title="Optimize Your Checkout"
        subtext="See how a frictionless checkout can boost your conversion rates and revenue."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
