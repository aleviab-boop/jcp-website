import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Code, Zap, Shield, Globe, Layers, RefreshCw, BarChart3, Lock, Webhook } from "lucide-react";

export default function ModularAPI() {
  return (
    <SiteLayout>
      <Hero
        label="Modular API"
        heading="Composable"
        accentText="Commerce APIs"
        subheading="JioCommerce's modular API architecture lets you compose exactly the commerce capabilities you need. Use our pre-built modules or build custom experiences with our comprehensive REST and GraphQL APIs."
        cta={{ label: "View API Docs", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "/contact-us" }}
        trustBadges={["200+ API Endpoints", "99.99% API Uptime", "<50ms Avg Response Time"]}
        imageUrl={heroImages["modular-api"]}
        imagePosition="right"
        background="gradient"
      />
      <RichIconSection
        label="API Capabilities"
        heading="Enterprise-Grade Commerce APIs"
        subheading="Every commerce function exposed as a clean, well-documented API for maximum flexibility."
        cards={[
          { icon: <Code className="w-5 h-5" />, title: "REST & GraphQL", body: "Choose between REST APIs for simplicity or GraphQL for flexible data fetching. Both are fully supported with comprehensive documentation and SDKs." },
          { icon: <Zap className="w-5 h-5" />, title: "Real-Time Webhooks", body: "Subscribe to commerce events—order placed, inventory updated, payment received—and receive real-time notifications to your endpoints." },
          { icon: <Shield className="w-5 h-5" />, title: "OAuth 2.0 Security", body: "Industry-standard OAuth 2.0 authentication with scoped API keys, rate limiting, and IP whitelisting for enterprise security." },
          { icon: <Globe className="w-5 h-5" />, title: "Multi-Region", body: "APIs are served from multiple regions with automatic failover and geographic routing for low-latency global performance." },
          { icon: <Layers className="w-5 h-5" />, title: "Modular Architecture", body: "Use only the modules you need—catalog, cart, checkout, orders, inventory—and compose them into custom commerce experiences." },
          { icon: <RefreshCw className="w-5 h-5" />, title: "Versioned APIs", body: "Stable, versioned APIs with long-term support guarantees. Upgrade on your schedule without breaking changes." },
          { icon: <BarChart3 className="w-5 h-5" />, title: "API Analytics", body: "Monitor API usage, latency, error rates, and quota consumption with real-time dashboards and alerting." },
          { icon: <Lock className="w-5 h-5" />, title: "Data Encryption", body: "All API traffic is encrypted in transit with TLS 1.3. Sensitive data is encrypted at rest with AES-256." },
          { icon: <Webhook className="w-5 h-5" />, title: "Event Streaming", body: "High-throughput event streaming for real-time inventory updates, price changes, and catalog synchronization across systems." },
        ]}
        columns={3}
        background="white"
      />
      <Metrics
        heading="API Performance Benchmarks"
        subheading="JioCommerce APIs are built for enterprise scale and reliability."
        metrics={[
          { value: "200+", label: "API Endpoints" },
          { value: "99.99%", label: "API Uptime" },
          { value: "<50ms", label: "Avg Response Time" },
          { value: "10M+", label: "Daily API Calls" },
        ]}
        background="primary"
        columns={4}
      />
      <FeatureSplitSection
        heading="Why JioCommerce APIs?"
        features={[
          { title: "Build Faster", body: "Pre-built commerce logic means you focus on your unique experience, not reinventing the wheel." },
          { title: "Scale Confidently", body: "Auto-scaling infrastructure handles traffic spikes without manual intervention or capacity planning." },
          { title: "Integrate Anything", body: "Connect any system—ERP, CRM, WMS, PIM—with our comprehensive API and webhook ecosystem." },
          { title: "Future-Proof", body: "Modular architecture lets you adopt new capabilities without rewriting your integration layer." },
        ]}
        background="soft"
      />
      <FAQ
        heading="Frequently Asked Questions"
        items={[
          { question: "Do you support GraphQL?", answer: "Yes, we offer both REST and GraphQL APIs. GraphQL is particularly useful for frontend applications that need flexible data fetching and want to minimize over-fetching." },
          { question: "What are the rate limits?", answer: "Rate limits vary by plan. Standard plans include 1,000 requests/minute per API key. Enterprise plans have custom limits based on your needs." },
          { question: "How do webhooks work?", answer: "You register webhook endpoints for specific events (e.g., order.created, inventory.updated). When the event occurs, we send an HTTP POST to your endpoint with the event payload within seconds." },
          { question: "Are there SDKs available?", answer: "Yes, we provide official SDKs for Node.js, Python, PHP, Java, and .NET. Community SDKs are available for other languages." },
        ]}
        background="white"
      />
      <Banner
        variant="purple"
        heading="Start Building with JioCommerce APIs"
        subheading="Access our developer documentation and start integrating commerce capabilities today."
        cta={{ label: "View API Docs", href: "/contact-us" }}
        secondaryCta={{ label: "Request a Demo", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
