import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Bot, MessageSquare, Sparkles, BarChart3, Zap, Shield } from "lucide-react";

export default function CoPilot() {
  return (
    <SiteLayout>
      <Hero
        label="Commerce Co-Pilot"
        title="Your AI-Powered"
        accentText="Commerce Assistant"
        subtext="An intelligent AI co-pilot that helps merchants manage their store, analyze data, and make better decisions through natural language conversations."
        cta={{ label: "Try Co-Pilot", href: "/contact-us" }}
        secondaryCta={{ label: "See Demo", href: "/contact-us" }}
        trustBadges={["10x Faster Operations", "85% Query Resolution", "24/7 Available"]}
        imageUrl={heroImages["copilot"]}
        imagePosition="right"
      />
      <RichIconSection
        label="AI Capabilities"
        title="From answering questions to executing complex operations, Co-Pilot understands your commerce context."
        subtext="From answering questions to executing complex operations, Co-Pilot understands your commerce context."
        cards={[
          { icon: <MessageSquare className="w-5 h-5" />, subtitle: "Natural Language Queries", body: "Ask questions in plain English like 'What were my top 10 products last month?' and get instant, accurate answers." },
          { icon: <Sparkles className="w-5 h-5" />, subtitle: "Content Generation", body: "Generate product descriptions, email campaigns, push notifications, and promotional copy in seconds with brand-aware AI." },
          { icon: <Zap className="w-5 h-5" />, subtitle: "Action Execution", body: "Execute complex operations like bulk price updates, promotion creation, and inventory adjustments through simple commands." },
          { icon: <BarChart3 className="w-5 h-5" />, subtitle: "Business Intelligence", body: "Get instant insights on sales trends, customer behavior, and operational metrics without navigating complex dashboards." },
          { icon: <Bot className="w-5 h-5" />, subtitle: "Workflow Automation", body: "Set up recurring tasks, automated reports, and triggered actions using natural language workflow definitions." },
          { icon: <Shield className="w-5 h-5" />, subtitle: "Role-Based Access", body: "Co-Pilot respects your organization's access controls, ensuring users can only query and act within their permitted scope." },
        ]}
      />
      <Metrics
        title="Co-Pilot Impact"
        metrics={[
          { value: "10x", bodyCopy: "Faster Operations" },
          { value: "85%", bodyCopy: "Resolution Rate" },
          { value: "60%", bodyCopy: "Time Saved" },
          { value: "24/7", bodyCopy: "Availability" },
        ]}
      />
      <FeatureSplitSection
        heading="Work Smarter, Not Harder"
        features={[
          { stepLabel: "Reduce Manual Work", body: "Automate repetitive tasks and complex operations through simple natural language commands." },
          { stepLabel: "Faster Decision Making", body: "Get instant answers to business questions without navigating complex dashboards or reports." },
          { stepLabel: "Always Available", body: "24/7 AI assistance that never takes a break, handling queries and tasks around the clock." },
          { stepLabel: "Continuous Learning", body: "Co-Pilot learns from your business patterns to provide increasingly relevant and accurate assistance." },
        ]}
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "What can I ask Co-Pilot?", answer: "Anything about your store — from 'What were my top selling products last week?' to 'Create a 20% discount for VIP customers' to 'Write a product description for this item.'" },
          { question: "Is Co-Pilot secure?", answer: "Yes, Co-Pilot operates within your store's security context with role-based access controls. It can only access data and perform actions that your role permits." },
          { question: "Does it support multiple languages?", answer: "Yes, Co-Pilot supports 15+ languages for both input and output, making it accessible to global teams." },
        ]}
      />
      <Banner
        type="purple"
        title="Meet Your New Commerce Assistant"
        subtext="Experience the future of commerce management with AI-powered assistance that understands your business."
        cta={{ label: "Try Co-Pilot", href: "/contact-us" }}
        secondaryCta={{ label: "Learn More", href: "/ai-for-commerce" }}
      />
    </SiteLayout>
  );
}
