import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
  /** Key from heroImages map — renders the CDN image as a right-side background */
  heroImageKey?: string;
}

export function HeroSection({ badge, title, highlight, subtitle, primaryCta, secondaryCta, stats, gradient = "navy", heroImageKey }: HeroProps) {
  const gradientClass = gradient === "navy" ? "jio-gradient-hero" : gradient === "blue" ? "jio-gradient-blue" : "jio-gradient-teal";
  const imageUrl = heroImageKey ? heroImages[heroImageKey] : undefined;
  return (
    <section className={`${gradientClass} text-white relative overflow-hidden`}>
      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(79,70,229,0.3)_0%,_transparent_60%)]" />
      {/* Hero image — right 55%, fades to transparent on the left */}
      {imageUrl && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-right bg-no-repeat"
            style={{ backgroundImage: `url(${imageUrl})` }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, rgba(10,15,40,0.97) 0%, rgba(10,15,40,0.88) 38%, rgba(10,15,40,0.55) 60%, rgba(10,15,40,0.15) 100%)",
            }}
            aria-hidden="true"
          />
        </>
      )}
      <div className="container relative py-20 md:py-28 lg:py-32">
        <div className="max-w-3xl">
          {badge && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/10 border border-white/20 mb-6">
              {badge}
            </span>
          )}
          <h1 className="jio-heading-xl text-white mb-6">
            {title}
            {highlight && <span className="text-jio-teal"> {highlight}</span>}
          </h1>
          <p className="jio-body text-white/70 mb-8 max-w-2xl">{subtitle}</p>
          <div className="flex flex-wrap gap-3">
            {primaryCta && (
              <Link href={primaryCta.href}>
                <Button size="lg" className="bg-jio-blue hover:bg-jio-blue/90 text-white gap-2 shadow-lg">
                  {primaryCta.label} <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            )}
            {secondaryCta && (
              <Link href={secondaryCta.href}>
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent">
                  {secondaryCta.label}
                </Button>
              </Link>
            )}
          </div>
          {stats && stats.length > 0 && (
            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/10">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-3xl font-extrabold text-white">{s.value}</p>
                  <p className="text-sm text-white/50 mt-1">{s.label}</p>
                </div>
              ))}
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
    <section className="jio-section bg-background">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          {badge && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-jio-blue/10 text-jio-blue mb-4">
              {badge}
            </span>
          )}
          <h2 className="jio-heading-lg text-foreground mb-4">{title}</h2>
          {subtitle && <p className="jio-body text-muted-foreground">{subtitle}</p>}
        </div>
        <div className={`grid grid-cols-1 md:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""} gap-6`}>
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <Card key={f.title} className="group hover:shadow-lg transition-all duration-300 border-border/50">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-jio-blue/10 flex items-center justify-center mb-4 group-hover:bg-jio-blue/20 transition-colors">
                    <Icon className="w-6 h-6 text-jio-blue" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
                </CardContent>
              </Card>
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
    <section className="jio-section bg-secondary/30">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="jio-heading-lg text-foreground mb-4">{title}</h2>
          {subtitle && <p className="jio-body text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {benefits.map((b) => (
            <div key={b.title} className="flex gap-4 p-5 bg-background rounded-xl border border-border/50">
              <CheckCircle2 className="w-6 h-6 text-jio-teal shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.description}</p>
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
    <section className="jio-section jio-gradient-hero text-white">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="jio-heading-lg text-white mb-4">{title}</h2>
          {subtitle && <p className="jio-body text-white/60">{subtitle}</p>}
        </div>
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
    <section className="jio-section bg-background">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="jio-heading-lg text-foreground mb-4">{title}</h2>
          {subtitle && <p className="jio-body text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border rounded-xl px-5 bg-background">
                <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4 leading-relaxed">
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
    <section className="jio-section jio-gradient-blue text-white">
      <div className="container text-center">
        <h2 className="jio-heading-lg text-white mb-4">{title}</h2>
        {subtitle && <p className="jio-body text-white/70 mb-8 max-w-2xl mx-auto">{subtitle}</p>}
        <div className="flex flex-wrap justify-center gap-3">
          {primaryCta && (
            <Link href={primaryCta.href}>
              <Button size="lg" className="bg-white text-jio-blue hover:bg-white/90 gap-2 shadow-lg">
                {primaryCta.label} <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          )}
          {secondaryCta && (
            <Link href={secondaryCta.href}>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent">
                {secondaryCta.label}
              </Button>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
