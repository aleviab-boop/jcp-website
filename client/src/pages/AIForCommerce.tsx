import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Cpu, Search, BarChart3, Sparkles, Eye, ShoppingCart, MessageSquare, TrendingUp, Image } from "lucide-react";

export default function AIForCommerce() {
  return (
    <SiteLayout>
      <Hero
        label="AI for Commerce"
        title="AI-Powered Commerce"
        accentText="Intelligence"
        subtext="Leverage machine learning and generative AI to automate cataloging, personalize shopping experiences, optimize pricing, and predict demand across your entire commerce ecosystem."
        cta={{ label: "Explore AI Solutions", href: "/contact-us" }}
        secondaryCta={{ label: "See AI in Action", href: "#" }}
        trustBadges={["60% Faster Cataloging", "3x Higher Conversion", "25% Revenue Uplift"]}
        imageUrl={heroImages["ai-commerce"]}
        imagePosition="right"
      />
      <RichIconSection
        label="AI Capabilities"
        title="From product discovery to post-purchase, AI enhances every step of the commerce journey."
        subtext="From product discovery to post-purchase, AI enhances every step of the commerce journey."
        cards={[

        ]}
      />
      <Metrics
        title="AI Impact on Commerce"
        subheading="Measurable results from AI-powered commerce intelligence."
        metrics={[
          { value: "60%", bodyCopy: "Faster Cataloging" },
          { value: "3x", bodyCopy: "Conversion Lift" },
          { value: "25%", bodyCopy: "Revenue Growth" },
          { value: "40%", bodyCopy: "Cost Reduction" },
        ]}
      />
      <FeatureSplitSection
        heading="Why AI-Powered Commerce?"
        features={[
          { stepLabel: "Automate Manual Work", body: "AI handles repetitive tasks like cataloging, tagging, and content generation, freeing your team for strategic work." },
          { stepLabel: "Personalize at Scale", body: "Deliver unique experiences to millions of customers simultaneously with real-time AI personalization." },
          { stepLabel: "Optimize Revenue", body: "Dynamic pricing and demand forecasting ensure you capture maximum value from every transaction." },
          { stepLabel: "Stay Competitive", body: "AI-driven insights help you respond to market changes faster than competitors." },
        ]}
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "How does AI cataloging work?", answer: "Upload product images and basic information. Our AI analyzes images to extract attributes, generates SEO-optimized descriptions, suggests categories, and fills in missing data based on similar products in our training set." },
          { question: "What data is needed for personalization?", answer: "The AI works with browsing behavior, purchase history, and product interactions. It starts delivering recommendations from day one and improves continuously as more data is collected." },
          { question: "Can I customize the AI models?", answer: "Yes, our AI models can be fine-tuned with your specific product data, brand guidelines, and business rules to deliver more relevant results." },
          { question: "Is the AI available via API?", answer: "Yes, all AI capabilities are accessible through our REST APIs, allowing you to integrate intelligence into custom applications and workflows." },
          { question: "How does demand forecasting work?", answer: "Our ML models analyze historical sales data, seasonality patterns, market trends, and external factors to predict future demand at SKU level with high accuracy." },
        ]}
      />
      <Banner
        type="purple"
        title="Unlock AI-Powered Commerce"
        subtext="See how artificial intelligence can transform your commerce operations and customer experiences."
        cta={{ label: "Request a Demo", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
