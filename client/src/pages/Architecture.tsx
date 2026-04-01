import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Layers, Cloud, Shield, Zap, Globe, Code2 } from "lucide-react";

export default function Architecture() {
  return (
    <SiteLayout>
      <Hero
        label="Platform Architecture"
        title="Built for Scale,"
        accentText="Designed for Speed"
        subtext="A cloud-native, microservices architecture that delivers enterprise-grade performance, reliability, and flexibility for commerce at any scale."
        cta={{ label: "Explore APIs", href: "/modular-api" }}
        secondaryCta={{ label: "Talk to Engineering", href: "/contact-us" }}
        trustBadges={["99.99% Uptime SLA", "<50ms API Latency", "10B+ API Calls/Month"]}
        imageUrl={heroImages["architecture"]}
        imagePosition="right"
      />
      <RichIconSection
        label="Architecture Principles"
        title="Modern Commerce Infrastructure"
        subtext="Every architectural decision is driven by performance, scalability, and developer experience."
        cards={[
          { icon: <Layers className="w-5 h-5" />, subtitle: "Microservices", body: "Each commerce capability runs as an independent service, enabling independent scaling, deployment, and technology choices." },
          { icon: <Cloud className="w-5 h-5" />, subtitle: "Cloud-Native", body: "Built on Kubernetes with auto-scaling, self-healing, and multi-region deployment for maximum availability." },
          { icon: <Shield className="w-5 h-5" />, subtitle: "Zero-Trust Security", body: "End-to-end encryption, mTLS between services, and comprehensive audit logging for enterprise security." },
          { icon: <Zap className="w-5 h-5" />, subtitle: "Event-Driven", body: "Asynchronous event streaming with Apache Kafka for real-time data flow and loose coupling between services." },
          { icon: <Globe className="w-5 h-5" />, subtitle: "Multi-Region", body: "Deploy across multiple cloud regions with automatic failover and data residency compliance." },
          { icon: <Code2 className="w-5 h-5" />, subtitle: "API-First", body: "Every feature is accessible via well-documented REST and GraphQL APIs with comprehensive SDKs." },
        ]}
      />
      <FeatureSplitSection
        heading="Enterprise-Grade Foundation"
        features={[
          { stepLabel: "Infinite Scalability", body: "Handle flash sales, seasonal peaks, and rapid growth without performance degradation." },
          { stepLabel: "High Availability", body: "Multi-region deployment with automatic failover ensures your store is always online." },
          { stepLabel: "Developer Friendly", body: "Comprehensive APIs, SDKs, and documentation make it easy to build and extend." },
          { stepLabel: "Future-Proof", body: "Composable architecture lets you adopt new technologies and channels without re-platforming." },
        ]}
      />
      <Metrics
        title="Platform Performance"
        metrics={[
          { value: "99.99%", bodyCopy: "Uptime" },
          { value: "<50ms", bodyCopy: "API Latency" },
          { value: "10B+", bodyCopy: "Monthly API Calls" },
          { value: "200+", bodyCopy: "Edge Locations" },
        ]}
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "What cloud providers do you support?", answer: "Our platform runs on AWS, GCP, and Azure with multi-cloud deployment options for maximum flexibility and resilience." },
          { question: "How do you handle data residency?", answer: "We support data residency requirements with region-specific deployments and configurable data storage policies." },
          { question: "What about disaster recovery?", answer: "Automated backups, cross-region replication, and tested disaster recovery procedures with RPO < 1 hour and RTO < 15 minutes." },
        ]}
      />
      <Banner
        type="purple"
        title="See the Architecture in Action"
        subtext="Explore our APIs, review our architecture documentation, or talk to our engineering team."
        cta={{ label: "Explore APIs", href: "/modular-api" }}
        secondaryCta={{ label: "Contact Engineering", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
