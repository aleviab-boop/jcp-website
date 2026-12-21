import SiteLayout from "@/components/SiteLayout";
import { Hero, FullWidthMedia, IconBanners, Banner, FAQ } from "@/sections";
import { Scan, Zap, Layers, Package, CheckCircle, BarChart3 } from "lucide-react";

const PNP_IMAGES = {
  hero: 'https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/pnp-hero-2A3BH7W4W92E9p4QuWfvGE.webp',
  smartPicking: 'https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/pnp-smart-picking-UKeZaFrT7rWQu3SLEHiwjX.webp',
  packingStation: 'https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/pnp-packing-station-K5s9PPHEQM5CZk4pEZBXEi.webp',
  qualityCheck: 'https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/pnp-quality-check-a3YHvoRySYksB7reJyiKhD.webp',
  dispatch: 'https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/pnp-dispatch-UrqgEAynrT8V7pxvDVzyBP.webp',
  batchProcessing: 'https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/pnp-batch-processing-LHKpUZZTTu7L2opdqRSu7u.webp',
};

export default function PickAndPack() {
  return (
    <SiteLayout>
      {/* 1. Hero — Shopify International style: clean left text + right image, NO trust badges */}
      <Hero
        label="PICK & PACK"
        title="Fulfill faster across India"
        subtext="Process more orders in less time with AI-powered picking strategies and automated packing — all from one platform built for India's fastest-growing brands."
        cta={{ label: "Get started", href: "/contact-us" }}
        secondaryCta={{ label: "Start a free trial", href: "/contact-us" }}
        imageUrl={PNP_IMAGES.hero}
        imagePosition="right"
      />

      {/* 2. Brand Logos Strip — Social proof (like Shopify's brand logos row) */}
      <div className="py-12 border-b border-border">
        <div className="container">
          <div className="flex items-center justify-center gap-12 flex-wrap opacity-60">
            <span className="text-lg font-semibold tracking-wider text-muted-foreground">AJIO</span>
            <span className="text-lg font-semibold tracking-wider text-muted-foreground">Reliance Retail</span>
            <span className="text-lg font-semibold tracking-wider text-muted-foreground">Myntra</span>
            <span className="text-lg font-semibold tracking-wider text-muted-foreground">Tata CLiQ</span>
            <span className="text-lg font-semibold tracking-wider text-muted-foreground">Nykaa</span>
          </div>
        </div>
      </div>

      {/* 3. Full-Width Image + 3 Value Props — Markets-style section */}
      <FullWidthMedia
        type="feature"
        showHeader={true}
        label="INTELLIGENT PICKING"
        title="Pick smarter with AI-optimized strategies"
        subtext="Wave picking, batch picking, and zone picking — all orchestrated by AI to minimize travel time and maximize throughput from a single warehouse."
        image={PNP_IMAGES.smartPicking}
        features={[
          {
            title: "99.9% pick accuracy",
            subtext: "Scan-to-verify workflows eliminate mispicks and reduce returns by up to 35% across all channels."
          },
          {
            title: "40% faster fulfillment",
            subtext: "AI-optimized pick paths cut travel time and boost picker productivity from day one."
          },
          {
            title: "Scale to millions",
            subtext: "Process 5M+ orders daily with batch and wave picking strategies that grow with your business."
          }
        ]}
      />

      {/* 4. 6-Card Icon Grid — Localization-style capabilities */}
      <IconBanners
        property="with-icons"
        showHeader={true}
        label="CAPABILITIES"
        title="Everything you need to pick and pack at scale"
        subtext="Built-in tools that eliminate errors, reduce costs, and accelerate fulfillment across every warehouse."
        cards={[
          {
            icon: <Scan className="w-6 h-6" />,
            heading: "Scan-to-Verify",
            body: "Barcode and QR validation at every touchpoint ensures zero mispicks and complete order accuracy."
          },
          {
            icon: <Zap className="w-6 h-6" />,
            heading: "AI Pick Path",
            body: "Machine learning optimizes picker routes in real-time, reducing travel distance by up to 45%."
          },
          {
            icon: <Layers className="w-6 h-6" />,
            heading: "Wave & Batch Picking",
            body: "Group orders by zone, carrier, or priority to maximize picks per trip and reduce idle time."
          },
          {
            icon: <Package className="w-6 h-6" />,
            heading: "AI Cartonization",
            body: "Automatically select the optimal box size for every order — cut packaging costs by 30%."
          },
          {
            icon: <CheckCircle className="w-6 h-6" />,
            heading: "Quality Checkpoints",
            body: "Multi-stage verification with photo capture ensures every shipment meets brand standards."
          },
          {
            icon: <BarChart3 className="w-6 h-6" />,
            heading: "Real-Time Analytics",
            body: "Monitor picker performance, SLA adherence, and throughput with live dashboards and alerts."
          }
        ]}
      />

      {/* 5. Pricing Banner — Simple horizontal value statement (like Shopify's "Keep more of what you earn") */}
      <Banner
        textAlign="left"
        title="Reduce fulfillment costs by 30%"
        body="AI cartonization, optimized pick paths, and automated packing workflows — savings that compound with every order shipped."
        primaryCta={{ label: "See pricing", href: "/pricing" }}
        imagePosition="none"
      />

      {/* 6. Full-Width Image + Features — Packing Optimization (second Markets-style section) */}
      <FullWidthMedia
        type="feature"
        showHeader={true}
        label="AUTOMATED PACKING"
        title="Pack with precision, ship with confidence"
        subtext="From carton selection to label printing — every packing step is automated, verified, and optimized for cost and speed."
        image={PNP_IMAGES.packingStation}
        features={[
          {
            title: "Smart carton selection",
            subtext: "AI recommends the smallest viable box, reducing DIM weight charges and material waste."
          },
          {
            title: "Automated label printing",
            subtext: "Shipping labels, invoices, and manifests generated and printed in a single scan."
          },
          {
            title: "Brand-compliant packaging",
            subtext: "Custom packing rules per brand, channel, or product category — enforced automatically."
          }
        ]}
      />

      {/* 7. Dark Testimonial — Quote with image (like Shopify International's dark section) */}
      <div className="bg-[#0a0a0a] py-20">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-2xl md:text-3xl font-light text-white leading-relaxed mb-8">
                "JioCommerce's pick and pack engine transformed our fulfillment. We went from 2,000 orders a day to 15,000 — with fewer errors and lower costs than before."
              </p>
              <p className="text-white font-semibold text-lg">Reliance Retail</p>
              <p className="text-gray-400 text-sm">VP of Supply Chain Operations</p>
              <a href="/case-studies" className="text-blue-400 underline text-sm mt-4 inline-block hover:text-blue-300">Read the case study</a>
            </div>
            <div className="rounded-xl overflow-hidden">
              <img
                src={PNP_IMAGES.dispatch}
                alt="Warehouse dispatch operations powered by JioCommerce"
                className="w-full h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 8. FAQ — SEO/AEO optimized, minimal like Shopify International */}
      <FAQ
        title="Frequently asked questions"
        items={[
          {
            question: "What is pick and pack in e-commerce fulfillment?",
            answer: "Pick and pack is the warehouse process of selecting (picking) items from storage locations and packaging (packing) them for shipment. JioCommerce automates this entire workflow with AI-optimized pick paths, scan-to-verify accuracy, and intelligent cartonization — processing over 5 million orders daily across India's leading brands."
          },
          {
            question: "How does AI improve pick and pack accuracy?",
            answer: "JioCommerce uses machine learning to optimize picker routes, reducing travel time by 45%. Combined with barcode scan-to-verify at every touchpoint, the system achieves 99.9% pick accuracy — virtually eliminating mispicks, returns, and customer complaints."
          },
          {
            question: "What picking strategies does JioCommerce support?",
            answer: "The platform supports wave picking, batch picking, zone picking, and cluster picking — all orchestrated by AI based on order volume, warehouse layout, and carrier cut-off times. The system automatically selects the optimal strategy for each fulfillment cycle."
          },
          {
            question: "How does AI cartonization reduce shipping costs?",
            answer: "AI cartonization analyzes item dimensions and selects the smallest viable box for every order, reducing DIM weight charges by up to 30%. It also minimizes void fill material, cutting packaging costs while maintaining product protection standards."
          },
          {
            question: "Can JioCommerce handle multi-channel fulfillment?",
            answer: "Yes. The platform processes orders from marketplaces (Amazon, Flipkart, Myntra), D2C websites, retail stores, and B2B channels — all from a single warehouse with unified pick and pack workflows, priority rules, and SLA management."
          },
          {
            question: "What is the simplest way to get started with JioCommerce Pick & Pack?",
            answer: "Connect your sales channels, map your warehouse zones, and go live in under 2 weeks. JioCommerce provides guided onboarding, pre-built integrations with all major Indian marketplaces, and dedicated implementation support to ensure zero-disruption migration."
          }
        ]}
      />

      {/* 9. Final CTA — Minimal like Shopify International */}
      <div className="py-16 text-center">
        <div className="container">
          <a
            href="/contact-us"
            className="inline-flex items-center justify-center px-8 py-4 bg-black text-white font-semibold rounded-full text-lg hover:bg-gray-800 transition-colors"
          >
            Get started
          </a>
          <p className="mt-4 text-muted-foreground text-sm">
            Don't have an account? <a href="/contact-us" className="underline hover:text-foreground">Start a free trial</a>
          </p>
        </div>
      </div>
    </SiteLayout>
  );
}
