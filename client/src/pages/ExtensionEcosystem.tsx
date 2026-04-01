import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Puzzle, Store, Code2, Shield, Zap, Users } from "lucide-react";

export default function ExtensionEcosystem() {
  return (
    <SiteLayout>
      <Hero
        label="Extension Ecosystem"
        title="Extend Your Commerce with"
        accentText="Powerful Integrations"
        subtext="A rich marketplace of pre-built extensions and a developer-friendly framework for building custom integrations that extend platform capabilities."
        cta={{ label: "Browse Extensions", href: "/contact-us" }}
        secondaryCta={{ label: "Build an Extension", href: "/contact-us" }}
        trustBadges={["100+ Extensions", "50+ Categories", "1-Click Installation"]}
        imageUrl={heroImages["extension-ecosystem"]}
        imagePosition="right"
      />
      <RichIconSection
        label="Marketplace"
        title="From analytics to shipping, payments to marketing — find the right extension for every business need."
        subtext="From analytics to shipping, payments to marketing — find the right extension for every business need."
        cards={[

        ]}
      />
      <Metrics
        title="Ecosystem Scale"
        metrics={[
          { value: "100+", bodyCopy: "Extensions" },
          { value: "50+", bodyCopy: "Partners" },
          { value: "10K+", bodyCopy: "Installations" },
          { value: "99.9%", bodyCopy: "Compatibility" },
        ]}
      />
      <FeatureSplitSection
        heading="Why Our Extension Ecosystem"
        features={[
          { stepLabel: "No Code Required", body: "Install and configure most extensions without any development work through intuitive setup wizards." },
          { stepLabel: "Seamless Integration", body: "Extensions integrate deeply with the platform, sharing data and workflows without custom glue code." },
          { stepLabel: "Continuous Updates", body: "Extensions are automatically updated to stay compatible with platform changes and security patches." },
          { stepLabel: "Revenue Opportunity", body: "Build and sell extensions to our merchant base through the marketplace partner program." },
        ]}
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "Can I build my own extensions?", answer: "Yes, our developer SDK provides everything you need to build, test, and publish custom extensions with full API access." },
          { question: "Are extensions free?", answer: "Many extensions are free. Premium extensions have transparent pricing with free trials available." },
          { question: "How are extensions updated?", answer: "Extensions are automatically updated when new versions are published, with rollback capability if issues arise." },
        ]}
      />
      <Banner
        type="purple"
        title="Supercharge Your Commerce Platform"
        subtext="Browse our extension marketplace or build custom integrations with our developer SDK."
        cta={{ label: "Browse Extensions", href: "/contact-us" }}
        secondaryCta={{ label: "Developer Docs", href: "/modular-api" }}
      />
    </SiteLayout>
  );
}
