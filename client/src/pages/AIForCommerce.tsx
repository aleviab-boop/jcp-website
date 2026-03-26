import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Cpu, Search, BarChart3, Sparkles, Eye, ShoppingCart, MessageSquare, TrendingUp, Image } from "lucide-react";

export default function AIForCommerce() {
  return (
    <SiteLayout>
      <HeroSection
        badge="AI for Commerce"
        title="AI-Powered Commerce"
        highlight="Intelligence"
        subtitle="Leverage machine learning and generative AI to automate cataloging, personalize shopping experiences, optimize pricing, and predict demand across your entire commerce ecosystem."
        primaryCta={{ label: "Explore AI Solutions", href: "/contact-us" }}
        secondaryCta={{ label: "See AI in Action", href: "#" }}
        stats={[
          { value: "60%", label: "Faster Cataloging" },
          { value: "3x", label: "Higher Conversion" },
          { value: "25%", label: "Revenue Uplift" },
        ]}
        gradient="teal"
          heroImageKey="ai-commerce"
      />
      <FeatureGrid
        badge="AI Capabilities"
        title="Intelligence at Every Touchpoint"
        subtitle="From product discovery to post-purchase, AI enhances every step of the commerce journey."
        features={[
          { icon: Image, title: "AI Cataloging", description: "Automatically categorize products, generate descriptions, extract attributes from images, and enrich your catalog with AI-powered tools." },
          { icon: Search, title: "Smart Search & Discovery", description: "Natural language search, visual search, and AI-powered auto-suggestions that understand customer intent and context." },
          { icon: Sparkles, title: "Personalized Recommendations", description: "Real-time product recommendations based on browsing behavior, purchase history, and collaborative filtering algorithms." },
          { icon: TrendingUp, title: "Dynamic Pricing", description: "AI-optimized pricing that considers demand, competition, inventory levels, and customer segments to maximize margins." },
          { icon: BarChart3, title: "Demand Forecasting", description: "Predict future demand with machine learning models that analyze historical data, seasonality, and market trends." },
          { icon: Eye, title: "Visual Merchandising", description: "AI-driven product placement and category page optimization that maximizes engagement and conversion rates." },
          { icon: ShoppingCart, title: "Cart Optimization", description: "Intelligent cross-sell and upsell suggestions at checkout based on cart contents, customer profile, and trending combinations." },
          { icon: MessageSquare, title: "AI Commerce Co-Pilot", description: "Conversational AI assistant for customers and store associates that answers questions, finds products, and completes transactions." },
          { icon: Cpu, title: "Generative AI Content", description: "Auto-generate product descriptions, marketing copy, email campaigns, and social media content optimized for your brand voice." },
        ]}
      />
      <MetricsSection
        title="AI Impact on Commerce"
        subtitle="Measurable results from AI-powered commerce intelligence."
        metrics={[
          { value: "60%", label: "Faster Cataloging" },
          { value: "3x", label: "Conversion Lift" },
          { value: "25%", label: "Revenue Growth" },
          { value: "40%", label: "Cost Reduction" },
        ]}
      />
      <BenefitsSection
        title="Why AI-Powered Commerce?"
        benefits={[
          { title: "Automate Manual Work", description: "AI handles repetitive tasks like cataloging, tagging, and content generation, freeing your team for strategic work." },
          { title: "Personalize at Scale", description: "Deliver unique experiences to millions of customers simultaneously with real-time AI personalization." },
          { title: "Optimize Revenue", description: "Dynamic pricing and demand forecasting ensure you capture maximum value from every transaction." },
          { title: "Stay Competitive", description: "AI-driven insights help you respond to market changes faster than competitors." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "How does AI cataloging work?", answer: "Upload product images and basic information. Our AI analyzes images to extract attributes, generates SEO-optimized descriptions, suggests categories, and fills in missing data based on similar products in our training set." },
          { question: "What data is needed for personalization?", answer: "The AI works with browsing behavior, purchase history, and product interactions. It starts delivering recommendations from day one and improves continuously as more data is collected." },
          { question: "Can I customize the AI models?", answer: "Yes, our AI models can be fine-tuned with your specific product data, brand guidelines, and business rules to deliver more relevant results." },
          { question: "Is the AI available via API?", answer: "Yes, all AI capabilities are accessible through our REST APIs, allowing you to integrate intelligence into custom applications and workflows." },
          { question: "How does demand forecasting work?", answer: "Our ML models analyze historical sales data, seasonality patterns, market trends, and external factors to predict future demand at SKU level with high accuracy." },
        ]}
      />
      <CTASection
        title="Unlock AI-Powered Commerce"
        subtitle="See how artificial intelligence can transform your commerce operations and customer experiences."
        primaryCta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
