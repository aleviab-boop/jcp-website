import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { ShoppingCart, Globe, Smartphone, CreditCard, BarChart3, Search, Layers, Zap, Shield, Package } from "lucide-react";

export default function EcommerceSolutions() {
  return (
    <SiteLayout>
      <HeroSection
        badge="eCommerce Platform"
        title="Launch & Scale Your"
        highlight="Online Store"
        subtitle="Build beautiful, high-converting storefronts with a unified commerce platform that handles everything from catalog management to checkout optimization and beyond."
        primaryCta={{ label: "Get Started", href: "/contact-us" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
        stats={[
          { value: "100+", label: "Brands Powered" },
          { value: "50M+", label: "Monthly Transactions" },
          { value: "99.9%", label: "Uptime SLA" },
        ]}
          heroImageKey="ecommerce-solutions"
      />
      <FeatureGrid
        badge="Capabilities"
        title="Everything You Need to Sell Online"
        subtitle="A comprehensive suite of tools designed to help you build, manage, and scale your eCommerce operations."
        features={[
          { icon: Layers, title: "Multi-Storefront Management", description: "Manage multiple storefronts from a single backend. Each store gets its own branding, catalog, and pricing while sharing inventory and operations." },
          { icon: Search, title: "AI-Powered Search & Discovery", description: "Help customers find exactly what they need with intelligent search, auto-suggestions, and personalized product recommendations." },
          { icon: CreditCard, title: "Seamless Payments", description: "Accept payments via 50+ gateways including UPI, cards, wallets, and BNPL. Support multi-currency transactions for global selling." },
          { icon: Smartphone, title: "Mobile-First Storefronts", description: "Responsive, PWA-ready storefronts optimized for mobile shopping with native app-like experiences and push notifications." },
          { icon: Package, title: "Real-Time Inventory Sync", description: "Maintain accurate stock levels across all channels with real-time inventory synchronization and automated low-stock alerts." },
          { icon: BarChart3, title: "Analytics & Insights", description: "Track conversion funnels, customer behavior, and revenue metrics with built-in analytics dashboards and custom reports." },
          { icon: Globe, title: "Global Selling", description: "Expand internationally with multi-language, multi-currency, and cross-border logistics support built into the platform." },
          { icon: Zap, title: "Headless Commerce API", description: "Use our robust REST and GraphQL APIs to build custom frontends while leveraging the full power of the commerce backend." },
          { icon: Shield, title: "Enterprise Security", description: "PCI DSS compliant infrastructure with SSL encryption, fraud detection, and role-based access control for your team." },
        ]}
      />
      <BenefitsSection
        title="Why Choose Jio Commerce for eCommerce?"
        subtitle="Join 100+ brands that have transformed their online selling with our platform."
        benefits={[
          { title: "Faster Time to Market", description: "Launch your online store in weeks, not months, with pre-built templates and drag-and-drop customization." },
          { title: "Lower Total Cost of Ownership", description: "Eliminate the need for multiple vendors with an all-in-one platform that reduces integration complexity and maintenance costs." },
          { title: "Unlimited Scalability", description: "Handle flash sales, seasonal spikes, and rapid growth without worrying about infrastructure limitations." },
          { title: "Omnichannel Ready", description: "Seamlessly connect your online store with physical retail, marketplaces, and social commerce channels." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "How quickly can I launch my online store?", answer: "Most brands launch within 4-6 weeks using our pre-built templates and guided setup process. Complex enterprise implementations typically take 8-12 weeks with our professional services team." },
          { question: "Can I migrate from my existing eCommerce platform?", answer: "Yes, we provide comprehensive migration tools and dedicated support for migrating from Shopify, Magento, WooCommerce, and other platforms. Your product catalog, customer data, and order history are preserved." },
          { question: "What payment gateways are supported?", answer: "We support 50+ payment gateways including Razorpay, PayU, Stripe, PayPal, and all major UPI providers. Multi-currency support is available for international transactions." },
          { question: "Is there a limit on the number of products?", answer: "No, our platform supports unlimited SKUs with efficient catalog management tools. We currently power stores with millions of products across multiple categories." },
          { question: "Do you offer a headless commerce option?", answer: "Yes, our headless commerce APIs (REST and GraphQL) allow you to build custom frontends using any technology while leveraging our commerce backend for orders, inventory, and payments." },
        ]}
      />
      <CTASection
        title="Ready to Launch Your Online Store?"
        subtitle="Get a personalized demo and see how Jio Commerce can transform your eCommerce operations."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
      />
    </SiteLayout>
  );
}
