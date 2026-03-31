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
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#3635F1]/8 text-[#3635F1] border border-[#3635F1]/15 mb-6 tracking-wide uppercase"
                style={{ fontFamily: "'Jio Type', system-ui, sans-serif" }}>
                {badge}
              </span>
            )}
            {/* Hero heading: 48px / Medium / Jio Type / 120% / -2% / #131313 */}
            <h1
              className="mb-6"
              style={{
                fontFamily: "'Jio Type', system-ui, sans-serif",
                fontSize: "clamp(2.5rem, 5vw, 3rem)",
                fontWeight: 500,
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
                color: "#131313",
              }}
            >
              {title}
              {highlight && <span style={{ color: "#3635F1" }}> {highlight}</span>}
            </h1>
            {/* Body copy: 16px / Regular / Jio Type / 150% / -1% / #4B4F56 */}
            <p style={{
              fontFamily: "'Jio Type', system-ui, sans-serif",
              fontSize: "1rem",
              fontWeight: 400,
              lineHeight: 1.5,
              letterSpacing: "-0.01em",
              color: "#4B4F56",
              marginBottom: "2rem",
              maxWidth: "36rem",
            }}>{subtitle}</p>
            <div className="flex flex-wrap gap-3">
              {primaryCta && (
                <Link href={primaryCta.href}>
                  <Button
                    size="default"
                    className="gap-2"
                    style={{
                      height: "40px",
                      padding: "12px 16px",
                      background: "#3635F1",
                      color: "#FFFFFF",
                      fontFamily: "'Jio Type', system-ui, sans-serif",
                      fontSize: "1rem",
                      fontWeight: 500,
                      lineHeight: 1.2,
                      letterSpacing: "-0.01em",
                      borderRadius: "0.5rem",
                      border: "none",
                    }}
                  >
                    {primaryCta.label} <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              )}
              {secondaryCta && (
                <Link href={secondaryCta.href}>
                  <Button
                    size="default"
                    variant="outline"
                    style={{
                      height: "40px",
                      padding: "12px 16px",
                      fontFamily: "'Jio Type', system-ui, sans-serif",
                      fontSize: "1rem",
                      fontWeight: 500,
                      lineHeight: 1.2,
                      letterSpacing: "-0.01em",
                      borderColor: "rgba(54,53,241,0.30)",
                      color: "#3635F1",
                    }}
                    className="bg-transparent hover:bg-[#3635F1]/5"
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
                    <p style={{ fontFamily: "'Jio Type', system-ui, sans-serif", fontSize: "1.875rem", fontWeight: 700, color: "#131313", lineHeight: 1.2 }}>{s.value}</p>
                    <p style={{ fontFamily: "'Jio Type', system-ui, sans-serif", fontSize: "0.875rem", fontWeight: 400, color: "#4B4F56", marginTop: "0.25rem" }}>{s.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: hero image — 5:4 ratio (580×464px), 32px corner radius */}
          {imageUrl && (
            <div className="hidden lg:flex items-center justify-end">
              <div className="relative w-full max-w-lg">
                {/* Decorative indigo ring */}
                <div
                  className="absolute -inset-4 rounded-3xl pointer-events-none"
                  style={{ background: "linear-gradient(135deg, rgba(54,53,241,0.08) 0%, rgba(100,100,255,0.04) 100%)" }}
                  aria-hidden="true"
                />
                {/* 5:4 ratio image — object-contain so no part of the image is cropped */}
                <div style={{ borderRadius: "32px", overflow: "hidden", border: "1px solid rgba(54,53,241,0.10)", background: "rgba(54,53,241,0.03)" }}>
                  <img
                    src={imageUrl}
                    alt={`${badge ?? "Platform"} illustration`}
                    className="w-full h-auto block"
                    style={{ display: "block" }}
                  />
                </div>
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
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#3635F1]/8 text-[#3635F1] border border-[#3635F1]/15 mb-5 tracking-wide uppercase"
              style={{ fontFamily: "'Jio Type', system-ui, sans-serif" }}>
              {badge}
            </span>
          )}
          {/* Section heading: 40px / Medium / Jio Type / 120% / -2% / #131313 */}
          <h2
            className="mb-4"
            style={{
              fontFamily: "'Jio Type', system-ui, sans-serif",
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              fontWeight: 500,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              color: "#131313",
            }}
          >
            {title}
          </h2>
          {subtitle && (
            <p style={{
              fontFamily: "'Jio Type', system-ui, sans-serif",
              fontSize: "1rem",
              fontWeight: 400,
              lineHeight: 1.5,
              letterSpacing: "-0.01em",
              color: "#4B4F56",
            }}>{subtitle}</p>
          )}
        </div>

        {/* Horizontal rule */}
        <div className="w-16 h-0.5 bg-[#3635F1] mx-auto mb-12 rounded-full" />

        {/* Rich icon cards: 278×171px | 24px radius | 24px padding | 16px gap | 32px icon | 1px border #C5C9D2 */}
        <div className={`grid grid-cols-1 md:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""} gap-6 justify-items-center`}>
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="group hover:shadow-md transition-all duration-300"
                style={{
                  width: "100%",
                  maxWidth: "278px",
                  minHeight: "171px",
                  borderRadius: "24px",
                  padding: "24px",
                  background: "#FFFFFF",
                  border: "1px solid #C5C9D2",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "4px",
                    background: "rgba(54,53,241,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                  className="group-hover:scale-105 transition-transform"
                >
                  <Icon className="w-4 h-4" style={{ color: "#3635F1" }} />
                </div>
                {/* Feature title: 18px / Medium / 140% / -2% / #1C1E21 */}
                <div>
                  <h3 style={{
                    fontFamily: "'Jio Type', system-ui, sans-serif",
                    fontSize: "1.125rem",
                    fontWeight: 500,
                    lineHeight: 1.4,
                    letterSpacing: "-0.02em",
                    color: "#1C1E21",
                    marginBottom: "0.5rem",
                  }}>{f.title}</h3>
                  {/* Body copy: 14px / Regular / 150% / -1% / #4B4F56 */}
                  <p style={{
                    fontFamily: "'Jio Type', system-ui, sans-serif",
                    fontSize: "0.875rem",
                    fontWeight: 400,
                    lineHeight: 1.5,
                    letterSpacing: "-0.01em",
                    color: "#4B4F56",
                  }}>{f.description}</p>
                </div>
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
            className="mb-4"
            style={{
              fontFamily: "'Jio Type', system-ui, sans-serif",
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              fontWeight: 500,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              color: "#131313",
            }}
          >
            {title}
          </h2>
          {subtitle && (
            <p style={{
              fontFamily: "'Jio Type', system-ui, sans-serif",
              fontSize: "1rem",
              fontWeight: 400,
              lineHeight: 1.5,
              letterSpacing: "-0.01em",
              color: "#4B4F56",
            }}>{subtitle}</p>
          )}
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
                {/* Feature pointer: 18px / Medium / 140% / -2% / #1C1E21 */}
                <h3 style={{
                  fontFamily: "'Jio Type', system-ui, sans-serif",
                  fontSize: "1.125rem",
                  fontWeight: 500,
                  lineHeight: 1.4,
                  letterSpacing: "-0.02em",
                  color: "#1C1E21",
                  marginBottom: "0.25rem",
                }}>{b.title}</h3>
                {/* Body copy: 14px / Regular / 150% / -1% / #4B4F56 */}
                <p style={{
                  fontFamily: "'Jio Type', system-ui, sans-serif",
                  fontSize: "0.875rem",
                  fontWeight: 400,
                  lineHeight: 1.5,
                  letterSpacing: "-0.01em",
                  color: "#4B4F56",
                }}>{b.description}</p>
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
            className="mb-4"
            style={{
              fontFamily: "'Jio Type', system-ui, sans-serif",
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              fontWeight: 500,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
            }}
          >
            {title}
          </h2>
          {subtitle && (
            <p style={{
              fontFamily: "'Jio Type', system-ui, sans-serif",
              fontSize: "1rem",
              fontWeight: 400,
              lineHeight: 1.5,
              letterSpacing: "-0.01em",
              color: "rgba(255,255,255,0.75)",
            }}>{subtitle}</p>
          )}
        </div>

        <div className="w-16 h-0.5 bg-white/40 mx-auto mb-12 rounded-full" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {metrics.map((m) => (
            <div key={m.label} className="text-center">
              <p style={{
                fontFamily: "'Jio Type', system-ui, sans-serif",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                color: "#FFFFFF",
                lineHeight: 1.2,
                marginBottom: "0.5rem",
              }}>{m.value}</p>
              <p style={{
                fontFamily: "'Jio Type', system-ui, sans-serif",
                fontSize: "0.875rem",
                fontWeight: 500,
                color: "rgba(255,255,255,0.80)",
              }}>{m.label}</p>
              {m.description && (
                <p style={{
                  fontFamily: "'Jio Type', system-ui, sans-serif",
                  fontSize: "0.75rem",
                  color: "rgba(255,255,255,0.50)",
                  marginTop: "0.25rem",
                }}>{m.description}</p>
              )}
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
            className="mb-4"
            style={{
              fontFamily: "'Jio Type', system-ui, sans-serif",
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              fontWeight: 500,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              color: "#131313",
            }}
          >
            {title}
          </h2>
          {subtitle && (
            <p style={{
              fontFamily: "'Jio Type', system-ui, sans-serif",
              fontSize: "1rem",
              fontWeight: 400,
              lineHeight: 1.5,
              letterSpacing: "-0.01em",
              color: "#4B4F56",
            }}>{subtitle}</p>
          )}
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
                <AccordionTrigger
                  className="text-left hover:no-underline py-4 hover:text-[#3635F1] transition-colors"
                  style={{
                    fontFamily: "'Jio Type', system-ui, sans-serif",
                    fontSize: "1.125rem",
                    fontWeight: 500,
                    lineHeight: 1.4,
                    letterSpacing: "-0.02em",
                    color: "#1C1E21",
                  }}
                >
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent
                  className="pb-4"
                  style={{
                    fontFamily: "'Jio Type', system-ui, sans-serif",
                    fontSize: "1rem",
                    fontWeight: 400,
                    lineHeight: 1.5,
                    letterSpacing: "-0.01em",
                    color: "#4B4F56",
                  }}
                >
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
          className="mb-4"
          style={{
            fontFamily: "'Jio Type', system-ui, sans-serif",
            fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
            fontWeight: 500,
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            color: "#FFFFFF",
          }}
        >
          {title}
        </h2>
        {subtitle && (
          <p style={{
            fontFamily: "'Jio Type', system-ui, sans-serif",
            fontSize: "1rem",
            fontWeight: 400,
            lineHeight: 1.5,
            letterSpacing: "-0.01em",
            color: "rgba(255,255,255,0.75)",
            marginBottom: "2rem",
            maxWidth: "42rem",
            marginLeft: "auto",
            marginRight: "auto",
          }}>{subtitle}</p>
        )}
        <div className="flex flex-wrap justify-center gap-3">
          {primaryCta && (
            <Link href={primaryCta.href}>
              <Button
                size="default"
                className="gap-2"
                style={{
                  height: "40px",
                  padding: "12px 16px",
                  background: "#FFFFFF",
                  color: "#3635F1",
                  fontFamily: "'Jio Type', system-ui, sans-serif",
                  fontSize: "1rem",
                  fontWeight: 500,
                  lineHeight: 1.2,
                  letterSpacing: "-0.01em",
                  borderRadius: "0.5rem",
                  border: "none",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
                }}
              >
                {primaryCta.label} <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          )}
          {secondaryCta && (
            <Link href={secondaryCta.href}>
              <Button
                size="default"
                variant="outline"
                style={{
                  height: "40px",
                  padding: "12px 16px",
                  fontFamily: "'Jio Type', system-ui, sans-serif",
                  fontSize: "1rem",
                  fontWeight: 500,
                  lineHeight: 1.2,
                  letterSpacing: "-0.01em",
                  borderColor: "rgba(255,255,255,0.40)",
                  color: "#FFFFFF",
                }}
                className="bg-transparent hover:bg-white/10"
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
