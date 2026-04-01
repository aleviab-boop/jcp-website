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
  IconBanners,
  Quote,
  Accordion,
  RichIconSection,
} from '@/sections';
import {
  ShoppingCart, Store, Package, BarChart3, Zap, Globe, Layers,
  Megaphone, Code, ArrowRight, CheckCircle, Star, Mail, Phone, MapPin,
  TrendingUp, Users, Shield, Clock, Cpu, Database,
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
          All 21 section components with live data
        </p>
      </div>

      {/* 1. Hero */}
      <Hero
        label="Section 11 — Hero"
        heading="AI-native commerce that runs"
        accentText="end-to-end."
        subheading="The unified commerce platform powering India's largest retail brands — from storefront to fulfilment, catalog to AI-driven growth."
        imageUrl="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/hero-dashboard-mock-JJZdmzqKJvBqbNpSqHHVqR.png"
        imagePosition="right"
        cta={{ label: 'Request a Demo', href: '/contact-us' }}
        secondaryCta={{ label: 'Explore Editions', href: '/editions-2025' }}
        trustBadges={['100+ enterprise brands', '1B+ orders processed', '99.9% uptime SLA']}
        background="gradient"
      />

      {/* 2. Metrics */}
      <Metrics
        label="Section 14 — Metrics"
        heading="Trusted by India's largest retailers"
        subheading="Real numbers from real deployments across 100+ enterprise brands."
        metrics={[
          { value: '₹2.4T', label: 'GMV Processed', description: 'Across all JCP-powered storefronts' },
          { value: '1B+', label: 'Orders Fulfilled', description: 'With 99.2% on-time delivery rate' },
          { value: '100+', label: 'Enterprise Brands', description: 'From D2C to large-format retail' },
          { value: '99.9%', label: 'Platform Uptime', description: 'SLA-backed availability guarantee' },
        ]}
        background="primary"
        columns={4}
      />

      {/* 3. FeatureSplitSection */}
      <FeatureSplitSection
        label="Section 10 — Feature Split"
        heading="One platform. Every commerce motion."
        subheading="JCP unifies every commerce capability — from storefront to supply chain — in a single, modular platform."
        imageUrl="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/platform-overview-BmKqpLvNz3xRtYwJdHfGsP.png"
        imagePosition="right"
        features={[
          { icon: <ShoppingCart className="w-4 h-4" />, title: 'Omnichannel Commerce', body: 'Unify online, in-store, and marketplace channels with a single inventory and order management layer.' },
          { icon: <Cpu className="w-4 h-4" />, title: 'AI-Powered Intelligence', body: 'Built-in ML for recommendations, demand forecasting, dynamic pricing, and fraud prevention.' },
          { icon: <Database className="w-4 h-4" />, title: 'Composable Architecture', body: 'Headless APIs and modular microservices let you build exactly the commerce stack you need.' },
          { icon: <Shield className="w-4 h-4" />, title: 'Enterprise-Grade Security', body: 'SOC 2 Type II certified, PCI DSS compliant, with end-to-end encryption and audit trails.' },
        ]}
        cta={{ label: 'Explore Platform', href: '/platform' }}
        background="soft"
      />

      {/* 4. Bento */}
      <Bento
        label="Section 12 — Bento"
        heading="Everything you need to grow"
        subheading="A complete suite of commerce capabilities, all in one platform."
        cards={[
          {
            size: 'wide',
            heading: 'Real-time Commerce Dashboard',
            body: 'Monitor GMV, orders, inventory, and customer metrics across all channels in real time.',
            imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/hero-dashboard-mock-JJZdmzqKJvBqbNpSqHHVqR.png',
            background: 'soft',
            cta: { label: 'See Dashboard', href: '/platform' },
          },
          {
            size: 'small',
            icon: <Zap className="w-5 h-5" />,
            heading: 'AI Recommendations',
            body: 'Personalized product recommendations powered by deep learning.',
            background: 'primary',
          },
          {
            size: 'small',
            icon: <Globe className="w-5 h-5" />,
            heading: 'Global Commerce',
            body: 'Multi-currency, multi-language, and cross-border logistics built in.',
            background: 'dark',
          },
        ]}
        background="white"
      />

      {/* 5. ProductCards */}
      <ProductCards
        label="Section 13 — Product Cards"
        heading="Choose your commerce plan"
        subheading="Flexible plans designed for every stage of your commerce journey."
        cards={[
          {
            icon: <Zap className="w-5 h-5" />,
            label: 'Growth',
            name: 'Growth Edition',
            description: 'For growing brands ready to scale their commerce operations.',
            features: ['Up to 3 storefronts', 'eCommerce & catalog management', 'Order management system', 'Email & chat support'],
            price: 'Custom',
            cta: { label: 'Get Started', href: '/contact-us' },
          },
          {
            icon: <Store className="w-5 h-5" />,
            label: 'Enterprise',
            name: 'Enterprise Edition',
            description: 'For enterprise retailers requiring full omnichannel capabilities.',
            features: ['Unlimited storefronts', 'Full omnichannel suite', 'In-store & OmniPOS', 'AI-powered recommendations', '24/7 priority support'],
            price: 'Custom',
            highlighted: true,
            cta: { label: 'Request a Demo', href: '/contact-us' },
          },
          {
            icon: <Globe className="w-5 h-5" />,
            label: 'Global',
            name: 'Global Edition',
            description: 'For multinational retailers with complex cross-border requirements.',
            features: ['All Enterprise features', 'Multi-currency & tax', 'Cross-border logistics', 'Dedicated global team'],
            price: 'Custom',
            cta: { label: 'Contact Sales', href: '/contact-us' },
          },
        ]}
        background="soft"
      />

      {/* 6. Quote */}
      <Quote
        quote="JioCommerce transformed our entire retail operation. We went from managing 5 separate systems to one unified platform — our team's productivity doubled in the first quarter."
        authorName="Ankit Sharma"
        authorTitle="CTO, Reliance Retail"
        background="soft"
      />

      {/* 7. CaseStudyAndSuccessStories */}
      <CaseStudyAndSuccessStories
        label="Section 17 — Case Studies"
        heading="Trusted by India's leading brands"
        subheading="See how enterprise retailers use JCP to transform their commerce operations."
        cards={[
          {
            company: 'Reliance Retail',
            industry: 'Large Format Retail',
            quote: 'JCP unified our 1,200+ store network with our digital channels, giving us real-time inventory visibility across the entire estate.',
            metrics: [{ value: '40%', label: 'Faster fulfilment' }, { value: '₹800Cr', label: 'GMV in first year' }, { value: '99.2%', label: 'Order accuracy' }],
            cta: { label: 'Read Case Study', href: '/case-studies' },
          },
          {
            company: 'Tata CLiQ',
            industry: 'Fashion & Lifestyle',
            quote: 'The AI recommendation engine alone drove a 23% uplift in average order value within 60 days of going live.',
            metrics: [{ value: '23%', label: 'AOV increase' }, { value: '3.2x', label: 'Conversion lift' }, { value: '60 days', label: 'Time to value' }],
            cta: { label: 'Read Case Study', href: '/case-studies' },
          },
          {
            company: 'Nykaa',
            industry: 'Beauty & Personal Care',
            quote: 'Scaling from 2M to 10M SKUs was seamless with JCP\'s catalog management. The platform handled our peak sale traffic without a single downtime.',
            metrics: [{ value: '10M+', label: 'SKUs managed' }, { value: '0', label: 'Downtime incidents' }, { value: '5x', label: 'Catalog scale' }],
            cta: { label: 'Read Case Study', href: '/case-studies' },
          },
        ]}
        background="white"
        cta={{ label: 'View All Case Studies', href: '/case-studies' }}
      />

      {/* 8. Comparison */}
      <Comparison
        label="Section 18 — Comparison"
        heading="JCP vs. the alternatives"
        subheading="See how JioCommerce Platform compares to legacy and point-solution commerce platforms."
        columns={['Legacy OMS', 'Point Solutions', 'JCP']}
        highlightColumn={2}
        rows={[
          { feature: 'Unified inventory across channels', values: [false, false, true] },
          { feature: 'AI-powered recommendations', values: [false, false, true] },
          { feature: 'Real-time order tracking', values: [true, false, true] },
          { feature: 'In-store POS integration', values: [false, true, true] },
          { feature: 'Multi-currency support', values: [false, false, true] },
          { feature: 'Headless API-first architecture', values: [false, false, true] },
          { feature: 'Built-in fraud detection', values: [false, false, true] },
          { feature: 'Sub-100ms API response time', values: [false, false, true] },
        ]}
        background="soft"
      />

      {/* 9. FAQ */}
      <FAQ
        label="Section 19 — FAQ"
        heading="Frequently asked questions"
        subheading="Everything you need to know about JioCommerce Platform."
        items={[
          { question: 'How long does implementation take?', answer: 'Most enterprise implementations go live within 90 days. Our dedicated implementation team handles data migration, integrations, and training so your team can focus on business outcomes.' },
          { question: 'Can JCP integrate with our existing ERP?', answer: 'Yes. JCP has pre-built connectors for SAP, Oracle, Microsoft Dynamics, and 100+ other enterprise systems. Custom integrations are supported via our REST and GraphQL APIs.' },
          { question: 'What is the uptime SLA?', answer: 'JCP offers a 99.9% uptime SLA for all plans, backed by multi-region deployment on AWS. Enterprise and Global plans include enhanced SLAs with dedicated support.' },
          { question: 'Is JCP PCI DSS compliant?', answer: 'Yes. JCP is PCI DSS Level 1 compliant and SOC 2 Type II certified. All payment data is encrypted at rest and in transit.' },
          { question: 'Can we start with one module and expand later?', answer: 'Absolutely. JCP is designed as a composable platform. You can start with eCommerce or OMS and add modules like In-Store, WMS, or AI as your needs evolve.' },
        ]}
        background="white"
        cta={{ label: 'Contact Support', href: '/contact-us' }}
      />

      {/* 10. Banner */}
      <Banner
        variant="purple"
        heading="Ready to transform your commerce?"
        subheading="Join 100+ enterprise brands already using JCP to power their retail operations."
        cta={{ label: 'Request a Demo', href: '/contact-us' }}
        secondaryCta={{ label: 'Talk to Sales', href: '/contact-us' }}
      />

      {/* 11. ContactUs */}
      <ContactUs
        label="Section 20 — Contact Us"
        heading="Tell us what you need"
        subheading="Our team will get back to you within 24 hours to discuss how JCP can help your business."
        fields={[
          { name: 'firstName', label: 'First Name', type: 'text', placeholder: 'Enter your first name', required: true },
          { name: 'lastName', label: 'Last Name', type: 'text', placeholder: 'Enter your last name', required: true },
          { name: 'email', label: 'Work Email', type: 'email', placeholder: 'you@company.com', required: true },
          { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+91 98765 43210' },
          { name: 'category', label: 'I am interested in', type: 'select', options: ['eCommerce Platform', 'In-Store Commerce', 'Order Management', 'Warehouse Management', 'AI for Commerce', 'Other'], required: true },
          { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Tell us about your commerce challenges…' },
        ]}
        submitLabel="Request a Demo"
        infoItems={[
          { icon: <Mail className="w-4 h-4" />, label: 'Email', value: 'enterprise@jiocommerce.io' },
          { icon: <Phone className="w-4 h-4" />, label: 'Phone', value: '+91 22 6200 0000' },
          { icon: <MapPin className="w-4 h-4" />, label: 'Office', value: 'Jio World Centre, Mumbai' },
        ]}
        background="soft"
      />
    </SiteLayout>
  );
}
