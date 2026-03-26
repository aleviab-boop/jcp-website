import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Puzzle, Store, Code2, Shield, Zap, Users } from "lucide-react";

export default function ExtensionEcosystem() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Extension Ecosystem"
        title="Extend Your Commerce with"
        highlight="Powerful Integrations"
        subtitle="A rich marketplace of pre-built extensions and a developer-friendly framework for building custom integrations that extend platform capabilities."
        primaryCta={{ label: "Browse Extensions", href: "/contact-us" }}
        secondaryCta={{ label: "Build an Extension", href: "/contact-us" }}
        stats={[
          { value: "100+", label: "Extensions" },
          { value: "50+", label: "Categories" },
          { value: "1-Click", label: "Installation" },
        ]}
        gradient="navy"
          heroImageKey="extension-ecosystem"
      />
      <FeatureGrid
        badge="Marketplace"
        title="Everything You Need, Ready to Install"
        subtitle="From analytics to shipping, payments to marketing — find the right extension for every business need."
        features={[
          { icon: Puzzle, title: "Pre-Built Extensions", description: "100+ ready-to-use extensions for analytics, marketing, payments, shipping, customer support, and more." },
          { icon: Store, title: "Extension Marketplace", description: "Browse, compare, and install extensions from a curated marketplace with ratings and reviews." },
          { icon: Code2, title: "Developer SDK", description: "Build custom extensions with our comprehensive SDK, documentation, and sandbox testing environment." },
          { icon: Shield, title: "Security Reviewed", description: "Every extension undergoes security review and testing before being published to the marketplace." },
          { icon: Zap, title: "One-Click Install", description: "Install and configure extensions in seconds with automatic dependency resolution and setup wizards." },
          { icon: Users, title: "Partner Ecosystem", description: "Join our partner program to build and monetize extensions for thousands of merchants." },
        ]}
      />
      <BenefitsSection
        title="Why Our Extension Ecosystem"
        benefits={[
          { title: "No Code Required", description: "Install and configure most extensions without any development work through intuitive setup wizards." },
          { title: "Seamless Integration", description: "Extensions integrate deeply with the platform, sharing data and workflows without custom glue code." },
          { title: "Continuous Updates", description: "Extensions are automatically updated to stay compatible with platform changes and security patches." },
          { title: "Revenue Opportunity", description: "Build and sell extensions to our merchant base through the marketplace partner program." },
        ]}
      />
      <MetricsSection
        title="Ecosystem Scale"
        metrics={[
          { value: "100+", label: "Extensions" },
          { value: "50+", label: "Partners" },
          { value: "10K+", label: "Installations" },
          { value: "99.9%", label: "Compatibility" },
        ]}
      />
      <FAQSection faqs={[
        { question: "Can I build my own extensions?", answer: "Yes, our developer SDK provides everything you need to build, test, and publish custom extensions with full API access." },
        { question: "Are extensions free?", answer: "Many extensions are free. Premium extensions have transparent pricing with free trials available." },
        { question: "How are extensions updated?", answer: "Extensions are automatically updated when new versions are published, with rollback capability if issues arise." },
      ]} />
      <CTASection
        title="Supercharge Your Commerce Platform"
        subtitle="Browse our extension marketplace or build custom integrations with our developer SDK."
        primaryCta={{ label: "Browse Extensions", href: "/contact-us" }}
        secondaryCta={{ label: "Developer Docs", href: "/modular-api" }}
      />
    </SiteLayout>
  );
}
