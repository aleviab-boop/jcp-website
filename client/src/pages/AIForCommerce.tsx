import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner, FiftyFifty, CaseStudyAndSuccessStories } from "@/sections";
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
          { icon: <Sparkles className="w-5 h-5" />, subtitle: "AI Cataloging", body: "Auto-generate product titles, descriptions, attributes, and categories from images using multimodal AI — 60% faster than manual entry." },
          { icon: <Search className="w-5 h-5" />, subtitle: "Visual Search", body: "Let shoppers find products by uploading photos. Our visual AI matches intent to catalog with 95%+ accuracy across millions of SKUs." },
          { icon: <TrendingUp className="w-5 h-5" />, subtitle: "Dynamic Pricing", body: "Optimize prices in real-time based on demand signals, competitor data, inventory levels, and customer segments to maximize revenue." },
          { icon: <Eye className="w-5 h-5" />, subtitle: "Personalization Engine", body: "Deliver hyper-personalized product recommendations, banners, and offers to each shopper based on real-time behavioral signals." },
          { icon: <BarChart3 className="w-5 h-5" />, subtitle: "Demand Forecasting", body: "Predict future demand at SKU level using ML models trained on historical sales, seasonality, and external market signals." },
          { icon: <MessageSquare className="w-5 h-5" />, subtitle: "AI Commerce Copilot", body: "Natural language interface for merchants to query analytics, generate content, and configure promotions without technical expertise." },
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
      {/* FiftyFifty — AI in action split */}
      <FiftyFifty
        imagePosition="left"
        label="AI in Action"
        title="From raw image to live listing in seconds"
        subtext="Upload a product photo and watch our AI generate titles, descriptions, attributes, and categories — ready to publish across all your storefronts."
        image={heroImages["ai-commerce"] ?? ""}
        showPointer
        pointers={[
          { title: "Multimodal AI understands images", subtext: "Extracts color, material, style, and dimensions automatically." },
          { title: "SEO-optimized copy generated", subtext: "Titles and descriptions tuned for search ranking from day one." },
          { title: "Continuous model improvement", subtext: "Fine-tune on your catalog for increasingly accurate outputs." },
        ]}
        primaryCta={{ label: "Try AI Cataloging", href: "/contact-us" }}
      />
      {/* Case studies */}
      <CaseStudyAndSuccessStories
        label="AI Results"
        title="Real impact from AI-powered commerce"
        cardType="case-study"
        cards={[
          {
            company: "JioMart",
            industry: "Grocery & FMCG",
            quote: "AI cataloging reduced our time-to-publish from 3 days to 4 hours per SKU.",
            metrics: [
              { value: "60%", label: "Faster Cataloging" },
              { value: "3×", label: "Conversion Lift" },
              { value: "95%", label: "AI Accuracy" },
            ],
          },
          {
            company: "Tira Beauty",
            industry: "Beauty & Wellness",
            quote: "Personalization drove a 3x increase in repeat purchases within 90 days.",
            metrics: [
              { value: "3×", label: "Repeat Purchases" },
              { value: "40%", label: "Cart Size Increase" },
              { value: "25%", label: "Revenue Uplift" },
            ],
          },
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
