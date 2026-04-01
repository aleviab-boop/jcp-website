import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { ShoppingCart, Globe, Smartphone, CreditCard, BarChart3, Search, Layers, Zap, Shield, Package } from "lucide-react";

export default function EcommerceSolutions() {
  return (
    <SiteLayout>
      <Hero
        label="eCommerce Platform"
        heading="Launch & Scale Your"
        accentText="Online Store"
        subheading="Build beautiful, high-converting storefronts with a unified commerce platform that handles everything from catalog management to checkout optimization and beyond."
        cta={{ label: "Get Started", href: "/contact-us" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
        trustBadges={["100+ Brands Powered", "50M+ Monthly Transactions", "99.9% Uptime SLA"]}
        imageUrl={heroImages["ecommerce-solutions"]}
        imagePosition="right"
        background="gradient"
      />
      <RichIconSection
        label="Capabilities"
        heading="A comprehensive suite of tools designed to help you build, manage, and scale your eCommerce operations."
        subheading="A comprehensive suite of tools designed to help you build, manage, and scale your eCommerce operations."
        cards={[

        ]}
        columns={3}
        background="white"
      />
      <Metrics
        heading="Key Metrics"
        metrics={[

        ]}
        background="primary"
        columns={4}
      />
      <FeatureSplitSection
        heading="Why Choose Jio Commerce for eCommerce?"
        features={[
          { title: "Faster Time to Market", body: "Launch your online store in weeks, not months, with pre-built templates and drag-and-drop customization." },
          { title: "Lower Total Cost of Ownership", body: "Eliminate the need for multiple vendors with an all-in-one platform that reduces integration complexity and maintenance costs." },
          { title: "Unlimited Scalability", body: "Handle flash sales, seasonal spikes, and rapid growth without worrying about infrastructure limitations." },
          { title: "Omnichannel Ready", body: "Seamlessly connect your online store with physical retail, marketplaces, and social commerce channels." },
        ]}
        background="soft"
      />
      <FAQ
        heading="Frequently Asked Questions"
        items={[
          { question: "How quickly can I launch my online store?", answer: "Most brands launch within 4-6 weeks using our pre-built templates and guided setup process. Complex enterprise implementations typically take 8-12 weeks with our professional services team." },
          { question: "Can I migrate from my existing eCommerce platform?", answer: "Yes, we provide comprehensive migration tools and dedicated support for migrating from Shopify, Magento, WooCommerce, and other platforms. Your product catalog, customer data, and order history are preserved." },
          { question: "What payment gateways are supported?", answer: "We support 50+ payment gateways including Razorpay, PayU, Stripe, PayPal, and all major UPI providers. Multi-currency support is available for international transactions." },
          { question: "Is there a limit on the number of products?", answer: "No, our platform supports unlimited SKUs with efficient catalog management tools. We currently power stores with millions of products across multiple categories." },
          { question: "Do you offer a headless commerce option?", answer: "Yes, our headless commerce APIs (REST and GraphQL) allow you to build custom frontends using any technology while leveraging our commerce backend for orders, inventory, and payments." },
        ]}
        background="white"
      />
      <Banner
        variant="purple"
        heading="Ready to Launch Your Online Store?"
        subheading="Get a personalized demo and see how Jio Commerce can transform your eCommerce operations."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
      />
    </SiteLayout>
  );
}
