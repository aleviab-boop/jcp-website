import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Layers, Cloud, Shield, Zap, Globe, Code2 } from "lucide-react";

export default function Architecture() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Platform Architecture"
        title="Built for Scale,"
        highlight="Designed for Speed"
        subtitle="A cloud-native, microservices architecture that delivers enterprise-grade performance, reliability, and flexibility for commerce at any scale."
        primaryCta={{ label: "Explore APIs", href: "/modular-api" }}
        secondaryCta={{ label: "Talk to Engineering", href: "/contact-us" }}
        stats={[
          { value: "99.99%", label: "Uptime SLA" },
          { value: "<50ms", label: "API Latency" },
          { value: "10B+", label: "API Calls/Month" },
        ]}
        gradient="navy"
          heroImageKey="architecture"
      />
      <FeatureGrid
        badge="Architecture Principles"
        title="Modern Commerce Infrastructure"
        subtitle="Every architectural decision is driven by performance, scalability, and developer experience."
        features={[
          { icon: Layers, title: "Microservices", description: "Each commerce capability runs as an independent service, enabling independent scaling, deployment, and technology choices." },
          { icon: Cloud, title: "Cloud-Native", description: "Built on Kubernetes with auto-scaling, self-healing, and multi-region deployment for maximum availability." },
          { icon: Shield, title: "Zero-Trust Security", description: "End-to-end encryption, mTLS between services, and comprehensive audit logging for enterprise security." },
          { icon: Zap, title: "Event-Driven", description: "Asynchronous event streaming with Apache Kafka for real-time data flow and loose coupling between services." },
          { icon: Globe, title: "Multi-Region", description: "Deploy across multiple cloud regions with automatic failover and data residency compliance." },
          { icon: Code2, title: "API-First", description: "Every feature is accessible via well-documented REST and GraphQL APIs with comprehensive SDKs." },
        ]}
      />
      <BenefitsSection
        title="Enterprise-Grade Foundation"
        benefits={[
          { title: "Infinite Scalability", description: "Handle flash sales, seasonal peaks, and rapid growth without performance degradation." },
          { title: "High Availability", description: "Multi-region deployment with automatic failover ensures your store is always online." },
          { title: "Developer Friendly", description: "Comprehensive APIs, SDKs, and documentation make it easy to build and extend." },
          { title: "Future-Proof", description: "Composable architecture lets you adopt new technologies and channels without re-platforming." },
        ]}
      />
      <MetricsSection
        title="Platform Performance"
        metrics={[
          { value: "99.99%", label: "Uptime" },
          { value: "<50ms", label: "API Latency" },
          { value: "10B+", label: "Monthly API Calls" },
          { value: "200+", label: "Edge Locations" },
        ]}
      />
      <FAQSection faqs={[
        { question: "What cloud providers do you support?", answer: "Our platform runs on AWS, GCP, and Azure with multi-cloud deployment options for maximum flexibility and resilience." },
        { question: "How do you handle data residency?", answer: "We support data residency requirements with region-specific deployments and configurable data storage policies." },
        { question: "What about disaster recovery?", answer: "Automated backups, cross-region replication, and tested disaster recovery procedures with RPO < 1 hour and RTO < 15 minutes." },
      ]} />
      <CTASection
        title="See the Architecture in Action"
        subtitle="Explore our APIs, review our architecture documentation, or talk to our engineering team."
        primaryCta={{ label: "Explore APIs", href: "/modular-api" }}
        secondaryCta={{ label: "Contact Engineering", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
