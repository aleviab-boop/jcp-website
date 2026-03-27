import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import type { LucideIcon } from "lucide-react";
import { heroImages } from "@/lib/heroImages";

/* ─── Hero Section ─────────────────────────────────────────────────────────── */

interface HeroProps {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  stats?: { value: string; label: string }[];
  gradient?: "navy" | "blue" | "teal";
  /** Key from heroImages map — renders the CDN image as a right-side panel */
  heroImageKey?: string;
}

export function HeroSection({ badge, title, highlight, subtitle, primaryCta, secondaryCta, stats, heroImageKey }: HeroProps) {
  const imageUrl = heroImageKey ? heroImages[heroImageKey] : undefined;
  return (
    <section className="relative overflow-hidden bg-white border-b border-gray-100">
      {/* Soft lavender gradient blob — top right */}
      <div
        className="absolute top-0 right-0 w-[55%] h-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 80% 30%, rgba(100,100,255,0.10) 0%, rgba(54,53,241,0.05) 40%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      {/* Paint blob decoration — bottom left */}
      <div
        className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(54,53,241,0.06) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="container relative">
        <div className={`grid ${imageUrl ? "lg:grid-cols-2" : "grid-cols-1"} gap-12 items-center py-20 md:py-28`}>
          {/* Left: text content */}
          <div className="max-w-2xl">
            {badge && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#3635F1]/8 text-[#3635F1] border border-[#3635F1]/15 mb-6 tracking-wide uppercase">
                {badge}
              </span>
            )}
            <h1
              className="mb-6 leading-[1.05] tracking-tight text-[#141414]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic", fontSize: "clamp(2.4rem, 5vw, 3.8rem)", fontWeight: 700 }}
            >
              {title}
              {highlight && <span style={{ color: "#3635F1" }}> {highlight}</span>}
            </h1>
            <p className="text-lg text-[#4a4a4a] mb-8 leading-relaxed max-w-xl">{subtitle}</p>
            <div className="flex flex-wrap gap-3">
              {primaryCta && (
                <Link href={primaryCta.href}>
                  <Button
                    size="lg"
                    className="gap-2 shadow-sm font-semibold"
                    style={{ background: "#3635F1", color: "#fff" }}
                  >
                    {primaryCta.label} <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              )}
              {secondaryCta && (
                <Link href={secondaryCta.href}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="font-semibold border-[#3635F1]/30 text-[#3635F1] hover:bg-[#3635F1]/5 bg-transparent"
                  >
                    {secondaryCta.label}
                  </Button>
                </Link>
              )}
            </div>
            {stats && stats.length > 0 && (
              <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-gray-100">
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="text-3xl font-extrabold text-[#141414]">{s.value}</p>
                    <p className="text-sm text-[#6b7280] mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: hero image */}
          {imageUrl && (
            <div className="hidden lg:flex items-center justify-end">
              <div className="relative w-full max-w-lg">
                {/* Decorative indigo ring */}
                <div
                  className="absolute -inset-4 rounded-3xl pointer-events-none"
                  style={{ background: "linear-gradient(135deg, rgba(54,53,241,0.08) 0%, rgba(100,100,255,0.04) 100%)" }}
                  aria-hidden="true"
                />
                <img
                  src={imageUrl}
                  alt={`${badge ?? "Platform"} illustration`}
                  className="relative rounded-2xl shadow-xl w-full object-cover"
                  style={{ border: "1px solid rgba(54,53,241,0.10)" }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── Feature Grid ─────────────────────────────────────────────────────────── */

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface FeatureGridProps {
  badge?: string;
  title: string;
  subtitle?: string;
  features: Feature[];
  columns?: 2 | 3;
}

export function FeatureGrid({ badge, title, subtitle, features, columns = 3 }: FeatureGridProps) {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="container">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          {badge && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#3635F1]/8 text-[#3635F1] border border-[#3635F1]/15 mb-5 tracking-wide uppercase">
              {badge}
            </span>
          )}
          <h2
            className="mb-4 leading-tight text-[#141414]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic", fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)", fontWeight: 700 }}
          >
            {title}
          </h2>
          {subtitle && <p className="text-base text-[#6b7280] leading-relaxed">{subtitle}</p>}
        </div>

        {/* Horizontal rule */}
        <div className="w-16 h-0.5 bg-[#3635F1] mx-auto mb-12 rounded-full" />

        <div className={`grid grid-cols-1 md:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""} gap-6`}>
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="group p-6 rounded-2xl border border-gray-100 bg-white hover:border-[#3635F1]/20 hover:shadow-md transition-all duration-300"
                style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform"
                  style={{ background: "rgba(54,53,241,0.08)" }}
                >
                  <Icon className="w-5 h-5" style={{ color: "#3635F1" }} />
                </div>
                <h3 className="text-base font-semibold text-[#141414] mb-2">{f.title}</h3>
                <p className="text-sm text-[#6b7280] leading-relaxed">{f.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Benefits Section ─────────────────────────────────────────────────────── */

interface Benefit {
  title: string;
  description: string;
}

interface BenefitsSectionProps {
  title: string;
  subtitle?: string;
  benefits: Benefit[];
}

export function BenefitsSection({ title, subtitle, benefits }: BenefitsSectionProps) {
  return (
    <section className="py-20 md:py-24" style={{ background: "#F7F8FA" }}>
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2
            className="mb-4 leading-tight text-[#141414]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic", fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)", fontWeight: 700 }}
          >
            {title}
          </h2>
          {subtitle && <p className="text-base text-[#6b7280] leading-relaxed">{subtitle}</p>}
        </div>

        <div className="w-16 h-0.5 bg-[#3635F1] mx-auto mb-12 rounded-full" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="flex gap-4 p-5 bg-white rounded-2xl border border-gray-100 hover:border-[#3635F1]/20 hover:shadow-sm transition-all duration-200"
            >
              <div className="shrink-0 mt-0.5">
                <CheckCircle2 className="w-5 h-5" style={{ color: "#3635F1" }} />
              </div>
              <div>
                <h3 className="font-semibold text-[#141414] mb-1">{b.title}</h3>
                <p className="text-sm text-[#6b7280] leading-relaxed">{b.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Metrics Section ──────────────────────────────────────────────────────── */

interface Metric {
  value: string;
  label: string;
  description?: string;
}

interface MetricsSectionProps {
  title: string;
  subtitle?: string;
  metrics: Metric[];
}

export function MetricsSection({ title, subtitle, metrics }: MetricsSectionProps) {
  return (
    <section
      className="py-20 md:py-24 text-white"
      style={{ background: "linear-gradient(135deg, #3635F1 0%, #6464FF 50%, #8B5CF6 100%)" }}
    >
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2
            className="mb-4 leading-tight text-white"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic", fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)", fontWeight: 700 }}
          >
            {title}
          </h2>
          {subtitle && <p className="text-base text-white/70 leading-relaxed">{subtitle}</p>}
        </div>

        <div className="w-16 h-0.5 bg-white/40 mx-auto mb-12 rounded-full" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {metrics.map((m) => (
            <div key={m.label} className="text-center">
              <p className="text-4xl md:text-5xl font-extrabold text-white mb-2">{m.value}</p>
              <p className="text-sm font-medium text-white/80">{m.label}</p>
              {m.description && <p className="text-xs text-white/50 mt-1">{m.description}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ Section ──────────────────────────────────────────────────────────── */

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  title?: string;
  subtitle?: string;
  faqs: FAQItem[];
}

export function FAQSection({ title = "Frequently Asked Questions", subtitle, faqs }: FAQSectionProps) {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2
            className="mb-4 leading-tight text-[#141414]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic", fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)", fontWeight: 700 }}
          >
            {title}
          </h2>
          {subtitle && <p className="text-base text-[#6b7280] leading-relaxed">{subtitle}</p>}
        </div>

        <div className="w-16 h-0.5 bg-[#3635F1] mx-auto mb-12 rounded-full" />

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border border-gray-100 rounded-2xl px-5 bg-white hover:border-[#3635F1]/20 transition-colors"
              >
                <AccordionTrigger className="text-left font-medium text-[#141414] hover:no-underline py-4 hover:text-[#3635F1] transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[#6b7280] pb-4 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Section ──────────────────────────────────────────────────────────── */

interface CTASectionProps {
  title: string;
  subtitle?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function CTASection({ title, subtitle, primaryCta, secondaryCta }: CTASectionProps) {
  return (
    <section
      className="py-20 md:py-24 text-white relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #3635F1 0%, #6464FF 50%, #8B5CF6 100%)" }}
    >
      {/* Decorative blob */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-20"
        style={{ background: "radial-gradient(circle, #fff 0%, transparent 70%)", transform: "translate(30%, -30%)" }}
        aria-hidden="true"
      />
      <div className="container text-center relative">
        <h2
          className="mb-4 leading-tight text-white"
          style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic", fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)", fontWeight: 700 }}
        >
          {title}
        </h2>
        {subtitle && <p className="text-base text-white/75 mb-8 max-w-2xl mx-auto leading-relaxed">{subtitle}</p>}
        <div className="flex flex-wrap justify-center gap-3">
          {primaryCta && (
            <Link href={primaryCta.href}>
              <Button
                size="lg"
                className="gap-2 shadow-lg font-semibold"
                style={{ background: "#fff", color: "#3635F1" }}
              >
                {primaryCta.label} <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          )}
          {secondaryCta && (
            <Link href={secondaryCta.href}>
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 bg-transparent font-semibold"
              >
                {secondaryCta.label}
              </Button>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
