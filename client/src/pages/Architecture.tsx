import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Layers, Cloud, Shield, Zap, Globe, Code2 } from "lucide-react";

export default function Architecture() {
  return (
    <SiteLayout>
      <Hero
        label="Platform Architecture"
        heading="Built for Scale,"
        accentText="Designed for Speed"
        subheading="A cloud-native, microservices architecture that delivers enterprise-grade performance, reliability, and flexibility for commerce at any scale."
        cta={{ label: "Explore APIs", href: "/modular-api" }}
        secondaryCta={{ label: "Talk to Engineering", href: "/contact-us" }}
        trustBadges={["99.99% Uptime SLA", "<50ms API Latency", "10B+ API Calls/Month"]}
        imageUrl={heroImages["architecture"]}
        imagePosition="right"
        background="gradient"
      />
      <RichIconSection
        label="Architecture Principles"
        heading="Modern Commerce Infrastructure"
        subheading="Every architectural decision is driven by performance, scalability, and developer experience."
        cards={[
          { icon: <Layers className="w-5 h-5" />, title: "Microservices", body: "Each commerce capability runs as an independent service, enabling independent scaling, deployment, and technology choices." },
          { icon: <Cloud className="w-5 h-5" />, title: "Cloud-Native", body: "Built on Kubernetes with auto-scaling, self-healing, and multi-region deployment for maximum availability." },
          { icon: <Shield className="w-5 h-5" />, title: "Zero-Trust Security", body: "End-to-end encryption, mTLS between services, and comprehensive audit logging for enterprise security." },
          { icon: <Zap className="w-5 h-5" />, title: "Event-Driven", body: "Asynchronous event streaming with Apache Kafka for real-time data flow and loose coupling between services." },
          { icon: <Globe className="w-5 h-5" />, title: "Multi-Region", body: "Deploy across multiple cloud regions with automatic failover and data residency compliance." },
          { icon: <Code2 className="w-5 h-5" />, title: "API-First", body: "Every feature is accessible via well-documented REST and GraphQL APIs with comprehensive SDKs." },
        ]}
        columns={3}
        background="white"
      />
      <FeatureSplitSection
        heading="Enterprise-Grade Foundation"
        features={[
          { title: "Infinite Scalability", body: "Handle flash sales, seasonal peaks, and rapid growth without performance degradation." },
          { title: "High Availability", body: "Multi-region deployment with automatic failover ensures your store is always online." },
          { title: "Developer Friendly", body: "Comprehensive APIs, SDKs, and documentation make it easy to build and extend." },
          { title: "Future-Proof", body: "Composable architecture lets you adopt new technologies and channels without re-platforming." },
        ]}
        background="soft"
      />
      <Metrics
        heading="Platform Performance"
        metrics={[
          { value: "99.99%", label: "Uptime" },
          { value: "<50ms", label: "API Latency" },
          { value: "10B+", label: "Monthly API Calls" },
          { value: "200+", label: "Edge Locations" },
        ]}
        background="primary"
        columns={4}
      />
      <FAQ
        heading="Frequently Asked Questions"
        items={[
          { question: "What cloud providers do you support?", answer: "Our platform runs on AWS, GCP, and Azure with multi-cloud deployment options for maximum flexibility and resilience." },
          { question: "How do you handle data residency?", answer: "We support data residency requirements with region-specific deployments and configurable data storage policies." },
          { question: "What about disaster recovery?", answer: "Automated backups, cross-region replication, and tested disaster recovery procedures with RPO < 1 hour and RTO < 15 minutes." },
        ]}
        background="white"
      />
      <Banner
        variant="purple"
        heading="See the Architecture in Action"
        subheading="Explore our APIs, review our architecture documentation, or talk to our engineering team."
        cta={{ label: "Explore APIs", href: "/modular-api" }}
        secondaryCta={{ label: "Contact Engineering", href: "/contact-us" }}
      />
    </SiteLayout>
  );
}
