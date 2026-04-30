import { motion } from "framer-motion";
import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import SiteLayout from "@/components/SiteLayout";
import {
  Sparkles, Zap, Globe, ArrowRight, Calendar, Package,
  BarChart3, ShoppingCart, Brain, Layers,
} from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const EDITIONS = [
  {
    year: "2026",
    tag: "New",
    tagColor: "#0057FF",
    tagBg: "#EEF0FF",
    href: "/editions/2026",
    headline: "The Playground — AI-Native Commerce Reimagined.",
    summary: "JCP 2026 introduces an immersive interactive experience across six pillars: Storefront, Payments, Intelligence, Security, Build, and Engagement. Explore the future of AI-native commerce.",
    date: "Coming 2026",
    highlights: [
      { icon: Brain, label: "Intelligence", desc: "AI-native commerce intelligence powering every decision from demand forecasting to personalised journeys." },
      { icon: ShoppingCart, label: "Storefront", desc: "Next-gen storefront experiences with immersive 3D product visualisation and spatial commerce." },
      { icon: Sparkles, label: "Engagement", desc: "Hyper-personalised customer engagement powered by real-time behavioural AI and predictive analytics." },
      { icon: Layers, label: "Build", desc: "Composable commerce architecture with visual builders, low-code extensions, and instant deployments." },
    ],
    gradient: "from-[#0057FF] to-[#3635F1]",
    bgPattern: "radial-gradient(ellipse at 80% 20%, rgba(54,53,241,0.15) 0%, transparent 60%)",
  },
  {
    year: "2025",
    tag: "Latest",
    tagColor: "#0057FF",
    tagBg: "#EEF0FF",
    href: "/editions/2025",
    headline: "Sell Everywhere. Fulfil Intelligently. Grow with AI.",
    summary: "The most ambitious JCP release yet — 150+ new capabilities spanning Gen AI catalog enrichment, multi-region global commerce, real-time inventory intelligence, and the new AI Commerce Engine.",
    date: "Released January 2025",
    highlights: [
      { icon: Brain, label: "AI Commerce Engine", desc: "Predict demand, auto-route orders, generate catalog content, and personalise journeys — all from one AI layer." },
      { icon: Globe, label: "Global Commerce", desc: "Multi-currency, multi-language, cross-border tax, and localised checkout for 50+ markets." },
      { icon: Layers, label: "Sell Everywhere", desc: "Unified inventory and order management across web, app, in-store, marketplace, and social commerce." },
      { icon: BarChart3, label: "Advanced Analytics", desc: "Real-time revenue intelligence with AI-generated insights and automated anomaly detection." },
    ],
    gradient: "from-[#0057FF] to-[#6464FF]",
    bgPattern: "radial-gradient(ellipse at 80% 20%, rgba(54,53,241,0.12) 0%, transparent 60%)",
  },
  {
    year: "2024",
    tag: "Previous",
    tagColor: "#6B7280",
    tagBg: "#F3F4F6",
    href: "/editions/2024",
    headline: "The Unified Commerce Foundation.",
    summary: "JCP 2024 established the core unified commerce platform — bringing together omnichannel retail, order management, catalog, warehouse, and in-store operations under one architecture.",
    date: "Released January 2024",
    highlights: [
      { icon: ShoppingCart, label: "Omnichannel Retail", desc: "Unified storefront, inventory, and order management across online and offline channels." },
      { icon: Package, label: "Order Management", desc: "Intelligent order routing across warehouses, dark stores, and 3PL partners." },
      { icon: Zap, label: "Quick Commerce", desc: "Sub-30-minute hyperlocal delivery with dark store management and rider dispatch." },
      { icon: Sparkles, label: "Catalog Intelligence", desc: "Bulk catalog operations, attribute enrichment, and cross-channel syndication at scale." },
    ],
    gradient: "from-[#6B7280] to-[#9CA3AF]",
    bgPattern: "radial-gradient(ellipse at 80% 20%, rgba(107,114,128,0.08) 0%, transparent 60%)",
  },
];

export default function Editions() {
  useSEO({
    title: "JCP Editions — Platform Release History",
    description: "Explore JCP's annual platform editions. Each edition brings major new capabilities — from AI Commerce Engine in 2025 to the unified commerce foundation in 2024.",
    keywords: "JCP editions, platform releases, JCP 2025, JCP 2024, commerce platform updates, new features",
  });

  return (
    <SiteLayout>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(54,53,241,0.06) 0%, transparent 60%)" }} />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 bg-[#EEF0FF] text-[#0057FF] text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <Calendar />
            Annual platform releases
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            JCP <span className="text-[#0057FF]">Editions</span>
          </h1>
          <p className="text-xl text-gray-500 leading-relaxed">
            Every year, JCP ships a major platform edition — a cohesive set of capabilities built around a central theme. Each edition is a statement of where commerce is heading.
          </p>
        </motion.div>
      </section>

      {/* Edition cards */}
      <section className="max-w-5xl mx-auto px-4 pb-24 space-y-12">
        {EDITIONS.map((ed, i) => (
          <motion.div
            key={ed.year}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
            className="rounded-3xl border border-gray-100 overflow-hidden shadow-lg"
            style={{ background: `#FAFAFA` }}
          >
            {/* Card header */}
            <div className="relative p-8 md:p-10 overflow-hidden" style={{ background: ed.bgPattern }}>
              <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className="text-xs font-bold px-2.5 py-1 rounded-full"
                      style={{ color: ed.tagColor, background: ed.tagBg }}
                    >
                      {ed.tag}
                    </span>
                    <span className="text-sm text-gray-400 flex items-center gap-1.5">
                      <Calendar />
                      {ed.date}
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight max-w-xl">
                    JCP {ed.year}
                  </h2>
                </div>
{ed.year === "2026" ? (
                  <Link href={ed.href}>
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all"
                      style={{ background: `linear-gradient(135deg, ${ed.gradient.replace("from-[", "").replace("] to-[", ", ").replace("]", "")})` }}
                    >
                      Explore Edition <ArrowRight />
                    </motion.button>
                  </Link>
                ) : (
                  <a href={ed.href}>
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all"
                      style={{ background: `linear-gradient(135deg, ${ed.gradient.replace("from-[", "").replace("] to-[", ", ").replace("]", "")})` }}
                    >
                      Explore Edition <ArrowRight />
                    </motion.button>
                  </a>
                )}
              </div>
              <p className="text-gray-600 text-base leading-relaxed max-w-2xl">{ed.summary}</p>
            </div>

            {/* Highlights grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-gray-100">
              {ed.highlights.map(({ icon: Icon, label, desc }) => (
                <div key={label} className="bg-white p-6 hover:bg-[#FAFBFF] transition-colors">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ background: ed.tagBg }}>
                    <Icon style={{ color: ed.tagColor }} />
                  </div>
                  <div className="font-semibold text-gray-900 text-sm mb-1">{label}</div>
                  <div className="text-gray-500 text-sm leading-snug">{desc}</div>
                </div>
              ))}
            </div>

            {/* Footer CTA */}
            <div className="px-8 py-5 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
              <span className="text-sm text-gray-500">Full release notes, demos, and changelogs inside</span>
{ed.year === "2026" ? (
                <Link href={ed.href}>
                  <button className="text-sm font-semibold flex items-center gap-1.5 hover:gap-2.5 transition-all" style={{ color: ed.tagColor }}>
                    View full edition <ArrowRight />
                  </button>
                </Link>
              ) : (
                <a href={ed.href} className="text-sm font-semibold flex items-center gap-1.5 hover:gap-2.5 transition-all" style={{ color: ed.tagColor, textDecoration: 'none' }}>
                  View full edition <ArrowRight />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#0A0A1A] py-20 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Want to see what's next?
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Book a demo and get a preview of features currently in development for JCP 2026.
          </p>
          <Link href="/demo">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#0057FF] text-white font-semibold text-base hover:bg-[#2a29d4] transition-colors"
            >
              Request a Demo <ArrowRight />
            </motion.button>
          </Link>
        </motion.div>
      </section>

    </SiteLayout>
  );
}
