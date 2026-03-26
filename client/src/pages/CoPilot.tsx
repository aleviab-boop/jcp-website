import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Bot, MessageSquare, Sparkles, BarChart3, Zap, Shield } from "lucide-react";

export default function CoPilot() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Commerce Co-Pilot"
        title="Your AI-Powered"
        highlight="Commerce Assistant"
        subtitle="An intelligent AI co-pilot that helps merchants manage their store, analyze data, and make better decisions through natural language conversations."
        primaryCta={{ label: "Try Co-Pilot", href: "/contact-us" }}
        secondaryCta={{ label: "See Demo", href: "/contact-us" }}
        stats={[
          { value: "10x", label: "Faster Operations" },
          { value: "85%", label: "Query Resolution" },
          { value: "24/7", label: "Available" },
        ]}
        gradient="teal"
          heroImageKey="copilot"
      />
      <FeatureGrid
        badge="AI Capabilities"
        title="What Co-Pilot Can Do"
        subtitle="From answering questions to executing complex operations, Co-Pilot understands your commerce context."
        features={[
          { icon: Bot, title: "Natural Language Commands", description: "Manage your store through conversation. Ask questions, run reports, and execute operations in plain English." },
          { icon: MessageSquare, title: "Contextual Assistance", description: "Co-Pilot understands your store context — products, orders, customers — to provide relevant, actionable answers." },
          { icon: Sparkles, title: "Content Generation", description: "Generate product descriptions, marketing copy, email campaigns, and social media posts with AI." },
          { icon: BarChart3, title: "Data Analysis", description: "Ask complex business questions and get instant insights with visualizations and recommendations." },
          { icon: Zap, title: "Task Automation", description: "Automate repetitive tasks like inventory updates, price changes, and order processing through simple commands." },
          { icon: Shield, title: "Smart Recommendations", description: "Proactive suggestions for pricing optimization, inventory reordering, and marketing campaigns based on data patterns." },
        ]}
      />
      <BenefitsSection
        title="Work Smarter, Not Harder"
        benefits={[
          { title: "Reduce Manual Work", description: "Automate repetitive tasks and complex operations through simple natural language commands." },
          { title: "Faster Decision Making", description: "Get instant answers to business questions without navigating complex dashboards or reports." },
          { title: "Always Available", description: "24/7 AI assistance that never takes a break, handling queries and tasks around the clock." },
          { title: "Continuous Learning", description: "Co-Pilot learns from your business patterns to provide increasingly relevant and accurate assistance." },
        ]}
      />
      <MetricsSection
        title="Co-Pilot Impact"
        metrics={[
          { value: "10x", label: "Faster Operations" },
          { value: "85%", label: "Resolution Rate" },
          { value: "60%", label: "Time Saved" },
          { value: "24/7", label: "Availability" },
        ]}
      />
      <FAQSection faqs={[
        { question: "What can I ask Co-Pilot?", answer: "Anything about your store — from 'What were my top selling products last week?' to 'Create a 20% discount for VIP customers' to 'Write a product description for this item.'" },
        { question: "Is Co-Pilot secure?", answer: "Yes, Co-Pilot operates within your store's security context with role-based access controls. It can only access data and perform actions that your role permits." },
        { question: "Does it support multiple languages?", answer: "Yes, Co-Pilot supports 15+ languages for both input and output, making it accessible to global teams." },
      ]} />
      <CTASection
        title="Meet Your New Commerce Assistant"
        subtitle="Experience the future of commerce management with AI-powered assistance that understands your business."
        primaryCta={{ label: "Try Co-Pilot", href: "/contact-us" }}
        secondaryCta={{ label: "Learn More", href: "/ai-for-commerce" }}
      />
    </SiteLayout>
  );
}
