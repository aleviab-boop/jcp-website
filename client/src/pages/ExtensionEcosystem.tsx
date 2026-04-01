import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Puzzle, Store, Code2, Shield, Zap, Users } from "lucide-react";

export default function ExtensionEcosystem() {
  return (
    <SiteLayout>
      <Hero
        label="Extension Ecosystem"
        heading="Extend Your Commerce with"
        accentText="Powerful Integrations"
        subheading="A rich marketplace of pre-built extensions and a developer-friendly framework for building custom integrations that extend platform capabilities."
        cta={{ label: "Browse Extensions", href: "/contact-us" }}
        secondaryCta={{ label: "Build an Extension", href: "/contact-us" }}
        trustBadges={["100+ Extensions", "50+ Categories", "1-Click Installation"]}
        imageUrl={heroImages["extension-ecosystem"]}
        imagePosition="right"
        background="gradient"
      />
      <RichIconSection
        label="Marketplace"
        heading="From analytics to shipping, payments to marketing — find the right extension for every business need."
        subheading="From analytics to shipping, payments to marketing — find the right extension for every business need."
        cards={[

        ]}
        columns={3}
        background="white"
      />
      <Metrics
        heading="Ecosystem Scale"
        metrics={[
          { value: "100+", label: "Extensions" },
          { value: "50+", label: "Partners" },
          { value: "10K+", label: "Installations" },
          { value: "99.9%", label: "Compatibility" },
        ]}
        background="primary"
        columns={4}
      />
      <FeatureSplitSection
        heading="Why Our Extension Ecosystem"
        features={[
          { title: "No Code Required", body: "Install and configure most extensions without any development work through intuitive setup wizards." },
          { title: "Seamless Integration", body: "Extensions integrate deeply with the platform, sharing data and workflows without custom glue code." },
          { title: "Continuous Updates", body: "Extensions are automatically updated to stay compatible with platform changes and security patches." },
          { title: "Revenue Opportunity", body: "Build and sell extensions to our merchant base through the marketplace partner program." },
        ]}
        background="soft"
      />
      <FAQ
        heading="Frequently Asked Questions"
        items={[
          { question: "Can I build my own extensions?", answer: "Yes, our developer SDK provides everything you need to build, test, and publish custom extensions with full API access." },
          { question: "Are extensions free?", answer: "Many extensions are free. Premium extensions have transparent pricing with free trials available." },
          { question: "How are extensions updated?", answer: "Extensions are automatically updated when new versions are published, with rollback capability if issues arise." },
        ]}
        background="white"
      />
      <Banner
        variant="purple"
        heading="Supercharge Your Commerce Platform"
        subheading="Browse our extension marketplace or build custom integrations with our developer SDK."
        cta={{ label: "Browse Extensions", href: "/contact-us" }}
        secondaryCta={{ label: "Developer Docs", href: "/modular-api" }}
      />
    </SiteLayout>
  );
}
