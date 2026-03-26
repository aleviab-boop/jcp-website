import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Code, Zap, Shield, Globe, Layers, RefreshCw, BarChart3, Lock, Webhook } from "lucide-react";

export default function ModularAPI() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Modular API"
        title="Build Anything with"
        highlight="Commerce APIs"
        subtitle="JioCommerce's modular API architecture lets you compose exactly the commerce capabilities you need. Use our pre-built modules or build custom experiences with our comprehensive REST and GraphQL APIs."
        primaryCta={{ label: "View API Docs", href: "/contact-us" }}
        secondaryCta={{ label: "Watch Demo", href: "#" }}
        stats={[
          { value: "200+", label: "API Endpoints" },
          { value: "99.99%", label: "API Uptime" },
          { value: "<50ms", label: "Avg Response Time" },
        ]}
          heroImageKey="modular-api"
      />
      <FeatureGrid
        badge="API Capabilities"
        title="Enterprise-Grade Commerce APIs"
        subtitle="Every commerce function exposed as a clean, well-documented API for maximum flexibility."
        features={[
          { icon: Code, title: "REST & GraphQL", description: "Choose between REST APIs for simplicity or GraphQL for flexible data fetching. Both are fully supported with comprehensive documentation and SDKs." },
          { icon: Zap, title: "Real-Time Webhooks", description: "Subscribe to commerce events—order placed, inventory updated, payment received—and receive real-time notifications to your endpoints." },
          { icon: Shield, title: "OAuth 2.0 Security", description: "Industry-standard OAuth 2.0 authentication with scoped API keys, rate limiting, and IP whitelisting for enterprise security." },
          { icon: Globe, title: "Multi-Region", description: "APIs are served from multiple regions with automatic failover and geographic routing for low-latency global performance." },
          { icon: Layers, title: "Modular Architecture", description: "Use only the modules you need—catalog, cart, checkout, orders, inventory—and compose them into custom commerce experiences." },
          { icon: RefreshCw, title: "Versioned APIs", description: "Stable, versioned APIs with long-term support guarantees. Upgrade on your schedule without breaking changes." },
          { icon: BarChart3, title: "API Analytics", description: "Monitor API usage, latency, error rates, and quota consumption with real-time dashboards and alerting." },
          { icon: Lock, title: "Data Encryption", description: "All API traffic is encrypted in transit with TLS 1.3. Sensitive data is encrypted at rest with AES-256." },
          { icon: Webhook, title: "Event Streaming", description: "High-throughput event streaming for real-time inventory updates, price changes, and catalog synchronization across systems." },
        ]}
      />
      <MetricsSection
        title="API Performance Benchmarks"
        subtitle="JioCommerce APIs are built for enterprise scale and reliability."
        metrics={[
          { value: "200+", label: "API Endpoints" },
          { value: "99.99%", label: "API Uptime" },
          { value: "<50ms", label: "Avg Response Time" },
          { value: "10M+", label: "Daily API Calls" },
        ]}
      />
      <BenefitsSection
        title="Why JioCommerce APIs?"
        benefits={[
          { title: "Build Faster", description: "Pre-built commerce logic means you focus on your unique experience, not reinventing the wheel." },
          { title: "Scale Confidently", description: "Auto-scaling infrastructure handles traffic spikes without manual intervention or capacity planning." },
          { title: "Integrate Anything", description: "Connect any system—ERP, CRM, WMS, PIM—with our comprehensive API and webhook ecosystem." },
          { title: "Future-Proof", description: "Modular architecture lets you adopt new capabilities without rewriting your integration layer." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "Do you support GraphQL?", answer: "Yes, we offer both REST and GraphQL APIs. GraphQL is particularly useful for frontend applications that need flexible data fetching and want to minimize over-fetching." },
          { question: "What are the rate limits?", answer: "Rate limits vary by plan. Standard plans include 1,000 requests/minute per API key. Enterprise plans have custom limits based on your needs." },
          { question: "How do webhooks work?", answer: "You register webhook endpoints for specific events (e.g., order.created, inventory.updated). When the event occurs, we send an HTTP POST to your endpoint with the event payload within seconds." },
          { question: "Are there SDKs available?", answer: "Yes, we provide official SDKs for Node.js, Python, PHP, Java, and .NET. Community SDKs are available for other languages." },
        ]}
      />
      <CTASection
        title="Start Building with JioCommerce APIs"
        subtitle="Access our developer documentation and start integrating commerce capabilities today."
        primaryCta={{ label: "View API Docs", href: "/contact-us" }}
        secondaryCta={{ label: "Request a Demo", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
