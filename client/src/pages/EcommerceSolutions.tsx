import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner, FiftyFifty, Quote, CaseStudyAndSuccessStories } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { ShoppingCart, Globe, Smartphone, CreditCard, BarChart3, Search, Layers, Zap, Shield, Package } from "lucide-react";

export default function EcommerceSolutions() {
  return (
    <SiteLayout>
      <Hero
        label="eCommerce Platform"
        title="Launch & Scale Your"
        accentText="Online Store"
        subtext="Build beautiful, high-converting storefronts with a unified commerce platform that handles everything from catalog management to checkout optimization and beyond."
        cta={{ label: "Get Started", href: "/contact-us" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
        trustBadges={["100+ Brands Powered", "50M+ Monthly Transactions", "99.9% Uptime SLA"]}
        imageUrl={heroImages["ecommerce-solutions"]}
        imagePosition="right"
      />
      <RichIconSection
        label="Capabilities"
        title="A comprehensive suite of tools designed to help you build, manage, and scale your eCommerce operations."
        subtext="A comprehensive suite of tools designed to help you build, manage, and scale your eCommerce operations."
        cards={[
          { icon: <ShoppingCart className="w-5 h-5" />, subtitle: "Storefront Builder", body: "Launch beautiful, high-converting storefronts with pre-built templates, drag-and-drop customization, and headless API support." },
          { icon: <Search className="w-5 h-5" />, subtitle: "AI-Powered Search", body: "Deliver fast, relevant search results with semantic understanding, typo tolerance, and personalized ranking for each shopper." },
          { icon: <CreditCard className="w-5 h-5" />, subtitle: "Unified Payments", body: "Accept 50+ payment methods including UPI, cards, wallets, BNPL, and international gateways from a single integration." },
          { icon: <Package className="w-5 h-5" />, subtitle: "Order Management", body: "Intelligent order routing, fulfillment orchestration, and real-time tracking across all channels and fulfillment nodes." },
          { icon: <Layers className="w-5 h-5" />, subtitle: "Headless Commerce", body: "Decouple your frontend from the backend with REST and GraphQL APIs for maximum flexibility and performance." },
          { icon: <BarChart3 className="w-5 h-5" />, subtitle: "Commerce Analytics", body: "Real-time dashboards for sales, customer behavior, funnel performance, and inventory health across all channels." },
        ]}
      />
      <Metrics
        title="Key Metrics"
        metrics={[
          { value: "100+", bodyCopy: "Brands Powered" },
          { value: "50M+", bodyCopy: "Monthly Transactions" },
          { value: "99.9%", bodyCopy: "Uptime SLA" },
          { value: "4.8★", bodyCopy: "Customer Rating" },
        ]}
      />
      <FeatureSplitSection
        heading="Why Choose Jio Commerce for eCommerce?"
        features={[
          { stepLabel: "Faster Time to Market", body: "Launch your online store in weeks, not months, with pre-built templates and drag-and-drop customization." },
          { stepLabel: "Lower Total Cost of Ownership", body: "Eliminate the need for multiple vendors with an all-in-one platform that reduces integration complexity and maintenance costs." },
          { stepLabel: "Unlimited Scalability", body: "Handle flash sales, seasonal spikes, and rapid growth without worrying about infrastructure limitations." },
          { stepLabel: "Omnichannel Ready", body: "Seamlessly connect your online store with physical retail, marketplaces, and social commerce channels." },
        ]}
      />
      {/* FiftyFifty — How it works split */}
      <FiftyFifty
        imagePosition="right"
        label="How It Works"
        title="Commerce infrastructure built for scale"
        subtext="From storefront to fulfillment, every layer of the commerce stack is unified on a single platform — no stitching required."
        image={heroImages["ecommerce-solutions"] ?? ""}
        showPointer
        pointers={[
          { title: "Unified catalog & inventory", subtext: "Manage millions of SKUs across all channels from one place." },
          { title: "Real-time order orchestration", subtext: "Route orders intelligently to the nearest fulfillment node." },
          { title: "Composable checkout", subtext: "Customise every step of the checkout flow with no-code tools." },
        ]}
        primaryCta={{ label: "See a Live Demo", href: "/contact-us" }}
      />
      {/* Customer quote */}
      <Quote
        quote="Jio Commerce helped us go from 0 to 10 million monthly orders in under 18 months. The platform just scales with you."
        showPersonnel
        showDesignation
        personName="Rahul Sharma"
        designation="VP Engineering, JioMart"
      />
      {/* Case study carousel */}
      <CaseStudyAndSuccessStories
        label="Customer Stories"
        title="Brands growing on Jio Commerce"
        cardType="case-study"
        cards={[
          {
            company: "JioMart",
            industry: "Grocery & FMCG",
            quote: "We scaled to 10M+ monthly orders with zero downtime during peak sale events.",
            metrics: [
              { value: "10M+", label: "Monthly Orders" },
              { value: "99.9%", label: "Uptime" },
              { value: "3×", label: "Faster Checkout" },
            ],
          },
          {
            company: "Tira Beauty",
            industry: "Beauty & Wellness",
            quote: "Our conversion rate improved by 40% after switching to Jio Commerce's composable checkout.",
            metrics: [
              { value: "40%", label: "Higher Conversion" },
              { value: "2×", label: "Revenue Growth" },
              { value: "60%", label: "Faster Launch" },
            ],
          },
          {
            company: "Ajio",
            industry: "Fashion & Apparel",
            quote: "Managing 5M+ SKUs across 200+ brands became effortless with the unified catalog.",
            metrics: [
              { value: "5M+", label: "SKUs Managed" },
              { value: "200+", label: "Brands" },
              { value: "50%", label: "Ops Cost Saved" },
            ],
          },
        ]}
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "How quickly can I launch my online store?", answer: "Most brands launch within 4-6 weeks using our pre-built templates and guided setup process. Complex enterprise implementations typically take 8-12 weeks with our professional services team." },
          { question: "Can I migrate from my existing eCommerce platform?", answer: "Yes, we provide comprehensive migration tools and dedicated support for migrating from Shopify, Magento, WooCommerce, and other platforms. Your product catalog, customer data, and order history are preserved." },
          { question: "What payment gateways are supported?", answer: "We support 50+ payment gateways including Razorpay, PayU, Stripe, PayPal, and all major UPI providers. Multi-currency support is available for international transactions." },
          { question: "Is there a limit on the number of products?", answer: "No, our platform supports unlimited SKUs with efficient catalog management tools. We currently power stores with millions of products across multiple categories." },
          { question: "Do you offer a headless commerce option?", answer: "Yes, our headless commerce APIs (REST and GraphQL) allow you to build custom frontends using any technology while leveraging our commerce backend for orders, inventory, and payments." },
        ]}
      />
      <Banner
        type="purple"
        title="Ready to Launch Your Online Store?"
        subtext="Get a personalized demo and see how Jio Commerce can transform your eCommerce operations."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
      />
    </SiteLayout>
  );
}
