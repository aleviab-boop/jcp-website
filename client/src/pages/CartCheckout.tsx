import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { ShoppingCart, CreditCard, Shield, Zap, Gift, Smartphone, BarChart3, RefreshCw, Users } from "lucide-react";

export default function CartCheckout() {
  return (
    <SiteLayout>
      <Hero
        label="Cart & Checkout"
        heading="Frictionless"
        accentText="Checkout Experience"
        subheading="Maximize conversions with a streamlined, secure checkout flow that supports multiple payment methods, one-click purchases, and intelligent cart optimization."
        cta={{ label: "Boost Conversions", href: "/contact-us" }}
        trustBadges={["35% Higher Conversion", "50+ Payment Methods", "<2s Checkout Speed"]}
        imageUrl={heroImages["cart-checkout"]}
        imagePosition="right"
        background="gradient"
      />
      <RichIconSection
        label="Features"
        heading="Checkout That Converts"
        cards={[

        ]}
        columns={3}
        background="white"
      />
      <Metrics
        heading="Checkout Performance"
        metrics={[
          { value: "35%", label: "Conversion Lift" },
          { value: "25%", label: "Cart Recovery" },
          { value: "15%", label: "Higher AOV" },
          { value: "<2s", label: "Load Time" },
        ]}
        background="primary"
        columns={4}
      />
      <FeatureSplitSection
        heading="Why Jio Commerce Checkout?"
        features={[
          { title: "Reduce Cart Abandonment", body: "Streamlined checkout flow with minimal steps reduces abandonment rates by up to 35%." },
          { title: "Increase Average Order Value", body: "Smart upsell and cross-sell suggestions at checkout increase AOV by 15% on average." },
          { title: "Global Payment Support", body: "Accept payments from customers worldwide with 50+ payment methods and multi-currency support." },
          { title: "Enterprise Security", body: "PCI DSS Level 1 compliance with tokenized payments and real-time fraud prevention." },
        ]}
        background="soft"
      />
      <FAQ
        heading="Frequently Asked Questions"
        items={[
          { question: "What payment methods are supported?", answer: "50+ methods including UPI, credit/debit cards, net banking, wallets (Paytm, PhonePe), BNPL (Simpl, LazyPay), and international options (PayPal, Stripe)." },
          { question: "How does one-click checkout work?", answer: "Returning customers with saved payment methods and addresses can complete purchases with a single click, reducing checkout time to under 2 seconds." },
          { question: "Is the checkout PCI compliant?", answer: "Yes, our checkout is PCI DSS Level 1 compliant with tokenized payment processing and 3D Secure authentication." },
          { question: "Can I customize the checkout flow?", answer: "Yes, the checkout is fully customizable—add/remove steps, customize fields, and configure the layout to match your brand." },
        ]}
        background="white"
      />
      <Banner
        variant="purple"
        heading="Optimize Your Checkout"
        subheading="See how a frictionless checkout can boost your conversion rates and revenue."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
