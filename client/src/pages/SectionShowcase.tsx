import React from 'react';
import SiteLayout from '@/components/SiteLayout';
import {
  Hero,
  Bento,
  Metrics,
  ProductCards,
  CaseStudyAndSuccessStories,
  Comparison,
  FAQ,
  ContactUs,
  FeatureSplitSection,
  FullWidthText,
  Banner,
  Quote,
  Accordion,
  RichIconSection,
} from '@/sections';
import {
  ShoppingCart, Cpu, Database, Shield, Store, Package, BarChart3,
} from 'lucide-react';

export default function SectionShowcase() {
  return (
    <SiteLayout>
      {/* Page header */}
      <div className="bg-[#131313] text-white py-12 text-center">
        <h1 style={{ fontFamily: 'var(--jio-font)', fontSize: '2.5rem', fontWeight: 500, letterSpacing: '-0.02em' }}>
          Jio Design System — Section Showcase
        </h1>
        <p className="mt-3 text-white/60" style={{ fontFamily: 'var(--jio-font)' }}>
          All section components with live data
        </p>
      </div>

      {/* 1. Hero — image={src string}, primaryCta, secondaryCta */}
      <Hero
        label="Section 11 — Hero"
        title="AI-native commerce that runs end-to-end."
        subtext="The unified commerce platform powering India's largest retail brands — from storefront to fulfilment, catalog to AI-driven growth."
        image={{ src: 'https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/hero-dashboard-mock-JJZdmzqKJvBqbNpSqHHVqR.png', alt: 'JCP Dashboard' }}
        imagePosition="left"
        primaryCta={{ label: 'Request a Demo', href: '/contact-us' }}
        secondaryCta={{ label: 'Explore Editions', href: '/editions/2026' }}
      />

      {/* 2. Metrics */}
      <Metrics
        label="Section 14 — Metrics"
        title="Trusted by India's largest retailers"
        subtext="Real numbers from real deployments across 100+ enterprise brands."
        metrics={[
          { value: '₹2.4T', bodyCopy: 'GMV Processed' },
          { value: '1B+', bodyCopy: 'Orders Fulfilled' },
          { value: '100+', bodyCopy: 'Enterprise Brands' },
          { value: '99.9%', bodyCopy: 'Platform Uptime' },
        ]}
      />

      {/* 3. FeatureSplitSection — image={src}, features[].stepLabel/body */}
      <FeatureSplitSection
        label="Section 10 — Feature Split"
        title="One platform. Every commerce motion."
        subtext="JCP unifies every commerce capability — from storefront to supply chain — in a single, modular platform."
        image={{ src: 'https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/platform-overview-BmKqpLvNz3xRtYwJdHfGsP.png', alt: 'JCP Platform' }}
        imagePosition="left"
        features={[
          { stepLabel: 'Omnichannel Commerce', body: 'Unify online, in-store, and marketplace channels with a single inventory and order management layer.' },
          { stepLabel: 'AI-Powered Intelligence', body: 'Built-in ML for recommendations, demand forecasting, dynamic pricing, and fraud prevention.' },
          { stepLabel: 'Composable Architecture', body: 'Headless APIs and modular microservices let you build exactly the commerce stack you need.' },
          { stepLabel: 'Enterprise-Grade Security', body: 'SOC 2 Type II certified, PCI DSS compliant, with end-to-end encryption and audit trails.' },
        ]}
        primaryCta={{ label: 'Explore Platform', href: '/platform' }}
      />

      {/* 4. Bento — cards[].imageSize/subtitle/body */}
      <Bento
        label="Section 12 — Bento"
        title="Everything you need to grow"
        subtext="A complete suite of commerce capabilities, all in one platform."
        cards={[
          {
            imageSize: 'wide',
            subtitle: 'Real-time Commerce Dashboard',
            body: 'Monitor GMV, orders, inventory, and customer metrics across all channels in real time.',
            image: 'https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/hero-dashboard-mock-JJZdmzqKJvBqbNpSqHHVqR.png',
            cta: { label: 'See Dashboard', href: '/platform' },
          },
          {
            imageSize: 'small',
            subtitle: 'AI Recommendations',
            body: 'Personalized product recommendations powered by deep learning.',
          },
          {
            imageSize: 'small',
            subtitle: 'Global Commerce',
            body: 'Multi-currency, multi-language, and cross-border logistics built in.',
          },
        ]}
      />

      {/* 5. ProductCards — cards[].title/body/pointers */}
      <ProductCards
        label="Section 13 — Product Cards"
        title="Choose your commerce plan"
        subtext="Flexible plans designed for every stage of your commerce journey."
        cards={[
          {
            title: 'Growth Edition',
            body: 'For growing brands ready to scale their commerce operations.',
            pointers: [{ text: 'Up to 3 storefronts' }, { text: 'eCommerce & catalog management' }, { text: 'Order management system' }, { text: 'Email & chat support' }],
            cta: { label: 'Get Started', href: '/contact-us' },
          },
          {
            title: 'Enterprise Edition',
            body: 'For enterprise retailers requiring full omnichannel capabilities.',
            pointers: [{ text: 'Unlimited storefronts' }, { text: 'Full omnichannel suite' }, { text: 'In-store & OmniPOS' }, { text: 'AI-powered recommendations' }, { text: '24/7 priority support' }],
            showImage: true,
            cta: { label: 'Request a Demo', href: '/contact-us' },
          },
          {
            title: 'Global Edition',
            body: 'For multinational retailers with complex cross-border requirements.',
            pointers: [{ text: 'All Enterprise features' }, { text: 'Multi-currency & tax' }, { text: 'Cross-border logistics' }, { text: 'Dedicated global team' }],
            cta: { label: 'Contact Sales', href: '/contact-us' },
          },
        ]}
      />

      {/* 6. Quote — quote/personName/designation */}
      <Quote
        quote="JioCommerce transformed our entire retail operation. We went from managing 5 separate systems to one unified platform — our team's productivity doubled in the first quarter."
        personName="Enterprise Client"
        designation="CTO, Leading Retail Enterprise"
      />

      {/* 7. CaseStudyAndSuccessStories — cards[].label/quote/metrics */}
      <CaseStudyAndSuccessStories
        label="Section 17 — Case Studies"
        title="Trusted by India's leading brands"
        subtext="See how enterprise retailers use JCP to transform their commerce operations."
        primaryButtonLabel="View All Case Studies"
        cards={[
          {
            label: 'Reliance Retail',
            quote: 'JCP unified our 1,200+ store network with our digital channels, giving us real-time inventory visibility across the entire estate.',
            metrics: [{ value: '40%', label: 'Faster fulfilment' }, { value: '₹800Cr', label: 'GMV in first year' }, { value: '99.2%', label: 'Order accuracy' }],
          },
          {
            label: 'Tata CLiQ',
            quote: 'The AI recommendation engine alone drove a 23% uplift in average order value within 60 days of going live.',
            metrics: [{ value: '23%', label: 'AOV increase' }, { value: '3.2x', label: 'Conversion lift' }, { value: '60 days', label: 'Time to value' }],
          },
          {
            label: 'Nykaa',
            quote: "Scaling from 2M to 10M SKUs was seamless with JCP's catalog management. The platform handled our peak sale traffic without a single downtime.",
            metrics: [{ value: '10M+', label: 'SKUs managed' }, { value: '0', label: 'Downtime incidents' }, { value: '5x', label: 'Catalog scale' }],
          },
        ]}
      />

      {/* 8. Comparison — featureGroups[].features as string[], columns[].name/values */}
      <Comparison
        label="Section 18 — Comparison"
        title="JCP vs. the alternatives"
        subtext="See how JioCommerce Platform compares to legacy and point-solution commerce platforms."
        featureGroups={[
          {
            title: 'Core Commerce',
            features: [
              'Unified inventory across channels',
              'AI-powered recommendations',
              'Real-time order tracking',
              'In-store POS integration',
              'Multi-currency support',
              'Headless API-first architecture',
              'Built-in fraud detection',
              'Sub-100ms API response time',
            ],
          },
        ]}
        columns={[
          { name: 'Legacy Platform', values: [false, false, true, false, false, false, false, false] },
          { name: 'Point Solutions', values: [false, false, false, true, false, false, false, false] },
          { name: 'JCP', values: [true, true, true, true, true, true, true, true] },
        ]}
        highlightColumn={2}
      />

      {/* 9. FAQ — items[].question/answer, no label prop */}
      <FAQ
        title="Frequently asked questions"
        subtext="Everything you need to know about JioCommerce Platform."
        items={[
          { question: 'How long does implementation take?', answer: 'Most enterprise implementations go live within 90 days. Our dedicated implementation team handles data migration, integrations, and training so your team can focus on business outcomes.' },
          { question: 'Can JCP integrate with our existing ERP?', answer: 'Yes. JCP has pre-built connectors for SAP, Oracle, Microsoft Dynamics, and 100+ other enterprise systems. Custom integrations are supported via our REST and GraphQL APIs.' },
          { question: 'What is the uptime SLA?', answer: 'JCP offers a 99.9% uptime SLA for all plans, backed by multi-region deployment on AWS. Enterprise and Global plans include enhanced SLAs with dedicated support.' },
          { question: 'Is JCP PCI DSS compliant?', answer: 'Yes. JCP is PCI DSS Level 1 compliant and SOC 2 Type II certified. All payment data is encrypted at rest and in transit.' },
          { question: 'Can we start with one module and expand later?', answer: 'Absolutely. JCP is designed as a composable platform. You can start with eCommerce or OMS and add modules like In-Store, WMS, or AI as your needs evolve.' },
        ]}
      />

      {/* 10. Banner */}
      <Banner
        type="purple"
        title="Ready to transform your commerce?"
        subtext="Join 100+ enterprise brands already using JCP to power their retail operations."
        primaryCta={{ label: 'Request a Demo', href: '/contact-us' }}
        secondaryCta={{ label: 'Talk to Sales', href: '/contact-us' }}
      />

      {/* 11. FullWidthText */}
      <FullWidthText
        title="Commerce built for the next decade"
        subtext="JCP is designed from the ground up for the demands of modern enterprise retail — AI-native, API-first, and infinitely composable."
        alignment="center"
        primaryCta={{ label: 'Learn More', href: '/platform' }}
      />

      {/* 12. RichIconSection — cards[].icon required */}
      <RichIconSection
        label="Section 1 — Rich Icon Section"
        title="Every capability. One platform."
        subtext="JCP brings together the full commerce stack — from storefront to supply chain — in a single, modular platform."
        cards={[
          { icon: <Store className="w-5 h-5" />, subtitle: 'eCommerce', paragraph: 'Full-featured online storefronts with AI-powered merchandising.' },
          { icon: <Package className="w-5 h-5" />, subtitle: 'In-Store', paragraph: 'Smart checkout, BOPIS, and endless aisle for physical retail.' },
          { icon: <ShoppingCart className="w-5 h-5" />, subtitle: 'Order Management', paragraph: 'Intelligent routing, fulfilment, and returns management.' },
          { icon: <Database className="w-5 h-5" />, subtitle: 'Warehouse', paragraph: 'End-to-end warehouse operations with real-time visibility.' },
          { icon: <Cpu className="w-5 h-5" />, subtitle: 'AI & Analytics', paragraph: 'Built-in ML for recommendations, forecasting, and insights.' },
          { icon: <BarChart3 className="w-5 h-5" />, subtitle: 'Global Commerce', paragraph: 'Multi-currency, multi-language, and cross-border logistics.' },
        ]}
      />

      {/* 13. Accordion — items[].title/body (not question/answer) */}
      <Accordion
        label="Section 11 — Accordion"
        title="How JCP works"
        subtext="A step-by-step overview of how JioCommerce Platform powers enterprise retail."
        items={[
          { title: 'Step 1: Connect your channels', body: "Integrate your online store, physical locations, and marketplaces through JCP's unified API layer. All channels share a single inventory and order management system." },
          { title: 'Step 2: Centralise your catalog', body: 'Import and enrich your product catalog with AI-assisted tagging, attribute management, and automated content generation. Publish to all channels in one click.' },
          { title: 'Step 3: Activate AI intelligence', body: 'Turn on built-in ML models for personalised recommendations, dynamic pricing, demand forecasting, and fraud prevention — no data science team required.' },
          { title: 'Step 4: Scale with confidence', body: "JCP's multi-region cloud infrastructure scales automatically to handle peak traffic, with a 99.9% uptime SLA and dedicated enterprise support." },
        ]}
      />

      {/* 14. ContactUs — type trusted/guided/thankyou, no label/title/subtext/fields/infoItems */}
      <ContactUs
        type="guided"
        formTitle="Tell us what you need"
        categoryOptions={['eCommerce Platform', 'In-Store Commerce', 'Order Management', 'Warehouse Management', 'AI for Commerce', 'Other']}
        submitLabel="Request a Demo"
        overlayTitle="Enterprise Commerce"
        overlayBody="Our team will get back to you within 24 hours."
        overlayCtaLabel="Learn more"
        overlayCtaHref="/platform"
      />
    </SiteLayout>
  );
}
