import SiteLayout from "@/components/SiteLayout";
import {
  Hero,
  ProductCards,
  FullWidthMedia,
  FiftyFifty,
  IconBanners,
  Accordion,
  IndexFiftyFifty,
  Quote,
  FAQ,
  Banner,
  Metrics,
  FullWidthText,
  Comparison,
} from "@/sections";
import { Bot, MessageSquare, Sparkles, Zap, BarChart3, Shield, Brain, Users } from "lucide-react";

// All 10 unique images — each used exactly once
const IMAGES = {
  hero: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/copilot-hero-3h72SCqTYKTH2nVxsiar9o.webp",
  voiceCommands: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/copilot-voice-commands-AmYwU858TDnJrz2RiCPpdV.webp",
  dataInsights: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/copilot-data-insights-Ao422eNkRaScxVnntnWixT.webp",
  automation: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/copilot-automation-X4KZEBTxfsK6nMzAvnMpvK.webp",
  recommendations: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/copilot-recommendations-D7HtV5vF4Yh9kqbs8bjP8a.webp",
  inventoryAlerts: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/copilot-inventory-alerts-i52Fp9dBU4xx5k5YSK86oA.webp",
  customerChat: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/copilot-customer-chat-L8M8JrTo82i2c2PFYSJoFk.webp",
  orderManagement: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/copilot-order-management-fbEHDkUQtSWqadVBSnRhCt.webp",
  reporting: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/copilot-reporting-CBz3RZzHfyMFKagW4SkLg9.webp",
  testimonial: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/copilot-testimonial-Zun8Lhuw8YWEHJJj5kwXnU.webp",
  askQuery: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/copilot-ask-query-oTsKsVkiP7E8TFTraoKn65.webp",
  aiAnalysis: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/copilot-ai-analysis-F2QdG5RGSLXnbHGfJm2pxT.webp",
  useCases: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/copilot-use-cases-bsGtPnmvv9xL3sGgmRmMDK.webp",
};

export default function CoPilot() {
  return (
    <SiteLayout>
      {/* Section 1 — Hero: Clean centered text + right image */}
      <Hero
        label="COMMERCE CO-PILOT"
        title="Your AI-Powered Commerce Assistant That Actually Gets Things Done"
        subtext="India's most intelligent commerce co-pilot that understands your business context. Ask questions in plain English, automate complex workflows, generate content, and get real-time insights — all through natural conversation. No dashboards to navigate, no reports to build."
        cta={{ label: "Try Co-Pilot Free", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "/contact-us" }}
        trustBadges={["10x Faster Operations", "85% Query Resolution", "24/7 Available"]}
        imageUrl={IMAGES.hero}
        imagePosition="right"
      />

      {/* Section 2 — Metrics: Impact numbers */}
      <Metrics
        type="full-bleed"
        heading="Trusted by Leading Indian Brands"
        subheading="Commerce Co-Pilot is transforming how businesses operate across India"
        metrics={[
          { value: "10x", bodyCopy: "Faster Operations" },
          { value: "85%", bodyCopy: "Query Resolution Rate" },
          { value: "60%", bodyCopy: "Time Saved on Tasks" },
          { value: "₹2.4Cr", bodyCopy: "Avg. Annual Savings" },
        ]}
      />

      {/* Section 3 — ProductCards: 3 Capability Cards */}
      <ProductCards
        grid="3-grid"
        showHeader={true}
        label="AI Capabilities"
        title="Built-in Intelligence for Every Commerce Need"
        subtext="From answering questions to executing complex operations, Co-Pilot understands your entire commerce context and acts on it."
        cards={[
          {
            image: IMAGES.voiceCommands,
            title: "Natural Language Commands",
            body: "Ask questions in plain English like 'What were my top 10 products last month?' or 'Create a 20% discount for VIP customers' and get instant results.",
            showImage: true,
          },
          {
            image: IMAGES.dataInsights,
            title: "Real-Time Business Intelligence",
            body: "Get instant insights on sales trends, customer behavior, inventory levels, and operational metrics without navigating complex dashboards.",
            showImage: true,
          },
          {
            image: IMAGES.automation,
            title: "Workflow Automation",
            body: "Set up recurring tasks, automated reports, triggered actions, and complex multi-step workflows using simple natural language definitions.",
            showImage: true,
          },
        ]}
      />

      {/* Section 4 — FiftyFifty: Voice-First Commerce */}
      <FiftyFifty
        imagePosition="left"
        label="Voice Commerce"
        title="Manage Your Store with Just Your Voice"
        subtext="India's first voice-enabled commerce assistant. Give commands, ask questions, and manage operations hands-free — in English, Hindi, and 13 other Indian languages. Perfect for busy entrepreneurs who need answers on the go."
        image={IMAGES.recommendations}
        showPointer={true}
        pointers={[
          { title: "Multi-Language Support", subtext: "Understands English, Hindi, Tamil, Telugu, Bengali, and 10+ more languages" },
          { title: "Context-Aware Responses", subtext: "Remembers your business context across conversations for smarter answers" },
          { title: "Action Execution", subtext: "Execute bulk price updates, create promotions, and adjust inventory through voice" },
        ]}
        primaryCta={{ label: "Try Voice Commands", href: "/contact-us" }}
      />

      {/* Section 5 — FullWidthMedia: Integrated Tools */}
      <FullWidthMedia
        type="cards"
        showHeader={true}
        label="Integrated Intelligence"
        title="Let Your AI Co-Pilot Handle the Heavy Lifting"
        subtext="One intelligent assistant that connects to every part of your commerce stack — from inventory to marketing to customer service."
        cards={[
          { image: IMAGES.inventoryAlerts, heading: "Smart Inventory Alerts", body: "Proactive notifications for low stock, demand spikes, and reorder suggestions based on AI-predicted demand patterns." },
          { image: IMAGES.customerChat, heading: "AI Customer Support", body: "Automated customer query resolution with sentiment analysis, suggested responses, and intelligent escalation to human agents." },
          { image: IMAGES.orderManagement, heading: "Order Intelligence", body: "Real-time order tracking, delivery optimization, exception handling, and automated customer updates across all channels." },
        ]}
      />

      {/* Section 6 — Dark Scale Statement */}
      <FullWidthText
        onDarkBg={true}
        label="ENTERPRISE SCALE"
        title="One Assistant. Unlimited Possibilities."
        subtext="JioCommerce Co-Pilot processes over 50,000 merchant queries daily across India, handling everything from simple stock checks to complex multi-step workflow automation — with 99.7% uptime and sub-second response times."
        primaryCta={{ label: "See Enterprise Plans", href: "/contact-us" }}
      />

      {/* Section 7 — IndexFiftyFifty: How It Works */}
      <IndexFiftyFifty
        showHeader={true}
        label="How It Works"
        title="From Question to Action in Seconds"
        subtext="Co-Pilot doesn't just answer questions — it takes action. Here's how it transforms your daily operations."
        sections={[
          {
            id: "ask",
            indexLabel: "1. Ask Anything",
            image: IMAGES.askQuery,
            sectionTitle: "Type or speak your question in natural language",
            pointers: [
              { title: "No Training Required", subtext: "Co-Pilot understands commerce context out of the box — just ask like you'd ask a colleague" },
              { title: "Multi-Modal Input", subtext: "Type, speak, or even share screenshots — Co-Pilot processes all input types" },
            ],
          },
          {
            id: "understand",
            indexLabel: "2. AI Understands Context",
            image: IMAGES.aiAnalysis,
            sectionTitle: "Co-Pilot analyzes your business data in real-time",
            pointers: [
              { title: "Business Context Awareness", subtext: "Knows your products, customers, sales patterns, and operational history" },
              { title: "Predictive Intelligence", subtext: "Anticipates follow-up needs and suggests proactive actions" },
            ],
          },
          {
            id: "execute",
            indexLabel: "3. Execute & Report",
            image: IMAGES.reporting,
            sectionTitle: "Actions are executed and results delivered instantly",
            pointers: [
              { title: "Automated Execution", subtext: "From generating reports to updating prices — actions happen in real-time" },
              { title: "Audit Trail", subtext: "Every action is logged with full transparency for compliance and review" },
            ],
          },
        ]}
        activeSectionId="ask"
      />

      {/* Section 8 — Accordion: Use Cases */}
      <Accordion
        imagePosition="left"
        showHeader={true}
        label="Use Cases"
        title="What Can You Ask Co-Pilot?"
        subtext="From simple queries to complex operations — Co-Pilot handles it all."
        image={{ src: IMAGES.useCases, alt: "Co-Pilot use cases" }}
        items={[
          {
            title: "Sales & Revenue Queries",
            body: "Ask 'What were my top 5 products this week?' or 'Compare this month's revenue with last month' and get instant, visualized answers with trend analysis and actionable recommendations.",
            defaultExpanded: true,
          },
          {
            title: "Inventory Management",
            body: "Say 'Which products are running low?' or 'Set up auto-reorder for items below 50 units' — Co-Pilot monitors stock levels and takes action before stockouts happen.",
          },
          {
            title: "Content Generation",
            body: "Request 'Write product descriptions for my new collection' or 'Create an email campaign for Diwali sale' — brand-aware AI generates compelling copy in seconds.",
          },
          {
            title: "Customer Insights",
            body: "Ask 'Who are my most valuable customers?' or 'Show me customers who haven't ordered in 30 days' — get segmented lists with recommended re-engagement strategies.",
          },
          {
            title: "Pricing & Promotions",
            body: "Command 'Create a 20% discount for first-time buyers' or 'Suggest optimal pricing for my electronics category' — AI analyzes competition and demand to recommend prices.",
          },
          {
            title: "Operations & Logistics",
            body: "Query 'What's the average delivery time this week?' or 'Flag all delayed orders' — real-time operational visibility with automated exception handling.",
          },
        ]}
      />

      {/* Section 9 — IconBanners: Integration Ecosystem */}
      <IconBanners
        property="with-icons"
        showHeader={true}
        label="Integrations"
        title="Connected to Your Entire Commerce Stack"
        subtext="Co-Pilot pulls data from and takes action across all your connected systems — one conversation, complete control."
        cards={[
          { icon: <Bot className="w-5 h-5" />, heading: "Order Management", body: "Real-time order status, fulfillment tracking, and automated customer notifications across all sales channels." },
          { icon: <BarChart3 className="w-5 h-5" />, heading: "Analytics & Reports", body: "Instant access to sales, marketing, and operational reports — generated on-demand through natural language." },
          { icon: <Users className="w-5 h-5" />, heading: "Customer Data Platform", body: "Unified customer profiles, purchase history, preferences, and AI-powered segmentation for targeted actions." },
          { icon: <Sparkles className="w-5 h-5" />, heading: "Marketing Automation", body: "Create campaigns, schedule emails, manage social posts, and optimize ad spend — all through conversation." },
          { icon: <Shield className="w-5 h-5" />, heading: "Security & Compliance", body: "Role-based access controls ensure Co-Pilot only accesses data and performs actions within permitted scope." },
          { icon: <Brain className="w-5 h-5" />, heading: "Machine Learning", body: "Continuous learning from your business patterns to provide increasingly relevant and accurate assistance." },
        ]}
      />

      {/* Section 10 — Comparison: Co-Pilot vs Traditional Methods */}
      <Comparison
        showLabel={true}
        label="Why Co-Pilot?"
        title="Co-Pilot vs. Traditional Commerce Management"
        subtext="See how AI-powered assistance transforms every aspect of your daily operations."
        featureGroups={[
          {
            title: "Daily Operations",
            features: [
              "Natural language commands",
              "Voice-enabled management",
              "Multi-language support (15+ languages)",
              "Context-aware conversations",
              "Proactive alerts & suggestions",
            ],
          },
          {
            title: "Intelligence & Automation",
            features: [
              "AI-generated reports on demand",
              "Automated workflow creation",
              "Predictive inventory management",
              "Smart content generation",
              "Customer behavior predictions",
            ],
          },
          {
            title: "Enterprise Features",
            features: [
              "Role-based access control",
              "Full audit trail & compliance",
              "Custom AI model training",
              "API access for developers",
              "24/7 availability with 99.7% uptime",
            ],
          },
        ]}
        columns={[
          { name: "JioCommerce Co-Pilot", values: [true, true, true, true, true, true, true, true, true, true, true, true, true, true, true] },
          { name: "Manual Dashboard", values: [false, false, false, false, false, false, false, false, false, false, false, false, false, false, true] },
          { name: "Basic Chatbots", values: [true, false, false, true, false, false, false, false, false, false, false, false, false, false, false] },
        ]}
        highlightColumn={0}
      />

      {/* Section 11 — Quote: Testimonial */}
      <Quote
        showPersonnel={true}
        showDesignation={true}
        showImage={true}
        quote="Co-Pilot has completely transformed how we run our D2C brand. What used to take our team 3 hours of dashboard navigation and report building now happens in a 30-second conversation. It's like having a brilliant operations manager who never sleeps and knows everything about our business."
        personName="Enterprise Client"
        designation="Founder & CEO, Leading D2C Brand"
        avatarSrc={IMAGES.testimonial}
      />

      {/* Section 12 — FAQ */}
      <FAQ
        title="Frequently Asked Questions"
        subtext="Everything you need to know about JioCommerce Co-Pilot"
        items={[
          { question: "What can I ask Co-Pilot?", answer: "Anything about your store — from 'What were my top selling products last week?' to 'Create a 20% discount for VIP customers' to 'Write a product description for this item.' Co-Pilot handles queries, actions, content generation, and complex multi-step workflows." },
          { question: "Is Co-Pilot secure for enterprise use?", answer: "Absolutely. Co-Pilot operates within your store's security context with role-based access controls, full audit trails, SOC 2 compliance, and data encryption at rest and in transit. It can only access data and perform actions that your role permits." },
          { question: "Does it support Indian languages?", answer: "Yes, Co-Pilot supports 15+ languages including English, Hindi, Tamil, Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati, and Punjabi — for both input and output. Perfect for diverse Indian teams." },
          { question: "How does Co-Pilot learn about my business?", answer: "Co-Pilot automatically ingests your product catalog, sales history, customer data, and operational patterns. It continuously learns from your interactions to provide increasingly relevant and accurate assistance over time." },
          { question: "Can Co-Pilot execute actions or just answer questions?", answer: "Both. Co-Pilot can execute complex operations like bulk price updates, promotion creation, inventory adjustments, email campaign launches, and report generation — all through simple natural language commands." },
          { question: "What's the difference between Co-Pilot and regular chatbots?", answer: "Unlike basic chatbots, Co-Pilot understands your complete business context, can execute multi-step workflows, generates content, provides predictive insights, and learns from your patterns. It's a full commerce operations assistant, not just a Q&A bot." },
          { question: "Is there a free trial available?", answer: "Yes, all JioCommerce plans include Co-Pilot access. Start with our free trial to experience AI-powered commerce management with no commitment required." },
          { question: "Can I integrate Co-Pilot with my existing tools?", answer: "Co-Pilot integrates with your entire JioCommerce stack out of the box — including inventory, orders, marketing, analytics, and customer data. For external tools, our API allows custom integrations with any system." },
        ]}
      />

      {/* Section 13 — CTA Banner */}
      <Banner
        type="purple"
        title="Meet Your New Commerce Assistant"
        subtext="Experience the future of commerce management with AI-powered assistance that understands your business, speaks your language, and gets things done."
        cta={{ label: "Try Co-Pilot Free", href: "/contact-us" }}
        secondaryCta={{ label: "Schedule Demo", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
