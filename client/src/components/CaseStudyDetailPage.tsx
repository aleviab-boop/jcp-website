/**
 * CaseStudyDetailPage.tsx
 * ────────────────────────
 * Shared layout for individual brand case study deep-dive pages.
 * Each brand page passes its own data object and animated Dashboard component.
 */
import { useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import SiteLayout from "@/components/SiteLayout";
import {
  OrbitRing, PulseDot, ScanLine, FloatingParticles, GlowHalo,
  DataStream, CornerBrackets, RippleCircle,
} from "@/components/AnimatedOverlay";
import {
  motion, useScroll, useTransform, useInView as useFMInView,
} from "framer-motion";
import {
  ArrowRight, ArrowLeft, ChevronRight, CheckCircle2,
  TrendingUp, Target, Rocket, Activity, Clock, Zap,
  BarChart3, Globe, Users, Package, Star,
} from "lucide-react";

/* ─── animation constants ─────────────────────────────────────────────────── */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const spiralCard = (i: number) => ({
  hidden: {
    opacity: 0, scale: 0.65,
    rotate: (i % 2 === 0 ? -1 : 1) * (12 + i * 7),
    x: (i % 3 === 0 ? -70 : i % 3 === 1 ? 0 : 70),
    y: 50 + i * 8,
  },
  show: {
    opacity: 1, scale: 1, rotate: 0, x: 0, y: 0,
    transition: { duration: 0.7, delay: i * 0.11, ease: EASE as any },
  },
});

/* ─── types ───────────────────────────────────────────────────────────────── */
export interface CaseStudyMetric {
  label: string;
  value: string;
  source: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export interface CaseStudyChallenge {
  title: string;
  description: string;
}

export interface CaseStudyData {
  id: string;
  brand: string;
  logo: string;
  logoWhite?: string;   // white-on-transparent version for dark backgrounds
  logoHeight: number;
  industry: string;
  tagline: string;
  summary: string;                   // 2–3 sentence intro paragraph
  accent: { primary: string; secondary: string; bg: string; border: string };
  challenges: CaseStudyChallenge[];  // 3–4 challenge blocks
  solutions: CaseStudyChallenge[];   // matching JCP solution blocks
  metrics: CaseStudyMetric[];        // 6 headline metrics
  timeline: TimelineEvent[];         // 5–7 milestones
  deepDiveNarrative: string[];       // array of paragraphs
  tags: string[];
  Dashboard: React.ComponentType;
}

/* ─── helpers ─────────────────────────────────────────────────────────────── */
function ScrollReveal({ children, className = "", ...rest }: { children: React.ReactNode; className?: string; [k: string]: any }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.3"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [50, 0]);
  return (
    <motion.section ref={ref} className={className} style={{ opacity, y }} {...rest}>
      {children}
    </motion.section>
  );
}

function InViewFade({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useFMInView(ref, { once: true, amount: 0.15 });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}

/* ─── Hero ────────────────────────────────────────────────────────────────── */
function DetailHero({ data }: { data: CaseStudyData }) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const { accent } = data;

  return (
    <div ref={heroRef} className="relative overflow-hidden" style={{ background: "#0A0F1E", minHeight: 520 }}>
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: yBg }}>
        <div className="absolute inset-0" style={{
          background: `radial-gradient(ellipse 80% 60% at 70% 40%, ${accent.primary}22 0%, transparent 70%)`,
        }} />
      </motion.div>

      {/* Animated overlays */}
      <div className="absolute inset-0 pointer-events-none">
        <OrbitRing color={accent.primary} size={480} speed={22} opacity={0.07} />
        <OrbitRing color={accent.secondary} size={300} speed={14} opacity={0.09} dashed={false} />
        <FloatingParticles color={accent.primary} count={14} />
        <GlowHalo color={accent.primary} size={500} opacity={0.07} x="75%" y="50%" />
        <DataStream color={accent.primary} columns={7} />
        <CornerBrackets color={accent.primary} size={22} />
      </div>

      <motion.div className="relative container py-24 md:py-32" style={{ opacity }}>
        {/* Back link */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <Link href="/case-studies">
            <span className="inline-flex items-center gap-1.5 text-white/50 hover:text-white text-sm mb-8 cursor-pointer transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Case Studies
            </span>
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE }}
          >
            {/* Logo */}
            <div className="mb-6 inline-flex items-center justify-center px-5 py-3 rounded-2xl border"
              style={{ background: "rgba(255,255,255,0.07)", borderColor: "rgba(255,255,255,0.15)" }}>
              <img src={data.logoWhite ?? data.logo} alt={data.brand}
                style={{ height: data.logoHeight, maxWidth: 160, objectFit: "contain" }} />
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs font-semibold px-3 py-1 rounded-full border"
                style={{ background: `${accent.primary}22`, borderColor: `${accent.primary}44`, color: accent.secondary }}>
                {data.industry}
              </span>
              {data.tags.map(t => (
                <span key={t} className="text-xs px-2.5 py-1 rounded-full border border-white/10 text-white/40">{t}</span>
              ))}
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
              {data.tagline}
            </h1>
            <p className="text-white/60 text-lg leading-relaxed">{data.summary}</p>
          </motion.div>

          {/* Right: animated dashboard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
            style={{ perspective: 1000 }}
          >
            <div className="relative">
              <div className="absolute -inset-6 rounded-3xl blur-3xl opacity-20"
                style={{ background: `radial-gradient(ellipse, ${accent.primary} 0%, transparent 70%)` }} />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                <data.Dashboard />
              </div>
              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-5 -right-5 rounded-2xl px-4 py-2.5 shadow-xl border"
                style={{ background: "white", borderColor: accent.border }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="text-lg font-extrabold" style={{ color: accent.primary }}>
                  {data.metrics[0].value}
                </div>
                <div className="text-[10px] text-gray-500">{data.metrics[0].label}</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

/* ─── Metrics Band ────────────────────────────────────────────────────────── */
function MetricsBand({ data }: { data: CaseStudyData }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useFMInView(ref, { once: true, amount: 0.3 });
  const { accent } = data;
  return (
    <div ref={ref} className="py-12 border-y" style={{ borderColor: `${accent.primary}22`, background: `${accent.bg}` }}>
      <div className="container grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {data.metrics.map((m, i) => (
          <motion.div key={m.label}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.08, ease: EASE }}
            className="text-center"
          >
            <div className="text-2xl md:text-3xl font-extrabold tabular-nums mb-1" style={{ color: accent.primary }}>
              {m.value}
            </div>
            <div className="text-xs text-gray-500 leading-tight">{m.label}</div>
            <div className="text-[10px] text-gray-400 mt-0.5 italic">{m.source}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─── Challenge / Solution Grid ───────────────────────────────────────────── */
function ChallengeSection({ data }: { data: CaseStudyData }) {
  const { accent } = data;
  return (
    <ScrollReveal className="py-20" style={{ background: '#EEF0FB' }}>
      <div className="container max-w-5xl">
        <InViewFade className="text-center mb-14">
          <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border mb-4 inline-block"
            style={{ color: accent.primary, borderColor: accent.border, background: accent.bg }}>
            The Story
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3">Challenges &amp; Solutions</h2>
        </InViewFade>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Challenges */}
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-2" style={{ color: "#EF4444" }}>
              <div className="w-4 h-0.5 bg-red-400" /> Challenges Faced
            </div>
            {data.challenges.map((c, i) => (
              <InViewFade key={i} delay={i * 0.1}>
                <div className="rounded-xl p-5 border-l-4 border-red-400" style={{ background: "rgba(239,68,68,0.04)" }}>
                  <h3 className="font-bold text-gray-800 mb-1.5 text-sm">{c.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{c.description}</p>
                </div>
              </InViewFade>
            ))}
          </div>

          {/* Solutions */}
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-2" style={{ color: accent.primary }}>
              <div className="w-4 h-0.5" style={{ background: accent.primary }} /> JCP Solutions Applied
            </div>
            {data.solutions.map((s, i) => (
              <InViewFade key={i} delay={i * 0.1 + 0.05}>
                <div className="rounded-xl p-5 border-l-4" style={{ borderColor: accent.primary, background: accent.bg }}>
                  <h3 className="font-bold text-gray-800 mb-1.5 text-sm">{s.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{s.description}</p>
                </div>
              </InViewFade>
            ))}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

/* ─── Deep-Dive Narrative ─────────────────────────────────────────────────── */
function NarrativeSection({ data }: { data: CaseStudyData }) {
  const { accent } = data;
  return (
    <ScrollReveal className="py-20" style={{ background: "#EEF0FB" }}>
      <div className="container max-w-3xl">
        <InViewFade className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border mb-4 inline-block"
            style={{ color: accent.primary, borderColor: accent.border, background: accent.bg }}>
            In Depth
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3">The Full Story</h2>
        </InViewFade>
        <div className="space-y-6">
          {data.deepDiveNarrative.map((para, i) => (
            <InViewFade key={i} delay={i * 0.07}>
              <p className="text-base text-gray-700 leading-relaxed">{para}</p>
            </InViewFade>
          ))}
        </div>
      </div>
    </ScrollReveal>
  );
}

/* ─── Timeline ────────────────────────────────────────────────────────────── */
function TimelineSection({ data }: { data: CaseStudyData }) {
  const { accent } = data;
  return (
    <ScrollReveal className="py-20" style={{ background: '#EEF0FB' }}>
      <div className="container max-w-3xl">
        <InViewFade className="text-center mb-14">
          <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border mb-4 inline-block"
            style={{ color: accent.primary, borderColor: accent.border, background: accent.bg }}>
            Milestones
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3">Journey to Scale</h2>
        </InViewFade>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px" style={{ background: `${accent.primary}30` }} />

          <div className="space-y-8">
            {data.timeline.map((event, i) => (
              <InViewFade key={i} delay={i * 0.1}>
                <div className="flex gap-6 items-start">
                  {/* Dot */}
                  <div className="relative shrink-0 mt-1">
                    <motion.div
                      className="w-12 h-12 rounded-full flex items-center justify-center border-2 text-xs font-bold z-10 relative"
                      style={{
                        background: event.highlight ? accent.primary : "white",
                        borderColor: accent.primary,
                        color: event.highlight ? "white" : accent.primary,
                      }}
                      whileInView={{ scale: [0.7, 1.1, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                    >
                      {event.date.split(" ")[0]}
                    </motion.div>
                    {event.highlight && (
                      <motion.div className="absolute inset-0 rounded-full"
                        style={{ background: accent.primary, opacity: 0.2 }}
                        animate={{ scale: [1, 1.6, 1], opacity: [0.2, 0, 0.2] }}
                        transition={{ duration: 2, repeat: Infinity }} />
                    )}
                  </div>

                  {/* Content */}
                  <div className={`flex-1 rounded-xl p-5 border ${event.highlight ? "shadow-md" : ""}`}
                    style={{
                      background: event.highlight ? accent.bg : "rgba(0,0,0,0.02)",
                      borderColor: event.highlight ? accent.border : "rgba(0,0,0,0.06)",
                    }}>
                    <div className="text-xs text-gray-400 mb-1">{event.date}</div>
                    <h3 className="font-bold text-gray-800 mb-1" style={{ color: event.highlight ? accent.primary : undefined }}>
                      {event.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{event.description}</p>
                  </div>
                </div>
              </InViewFade>
            ))}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

/* ─── Results Summary ─────────────────────────────────────────────────────── */
function ResultsSection({ data }: { data: CaseStudyData }) {
  const { accent } = data;
  return (
    <ScrollReveal className="py-20" style={{ background: "#EEF0FB" }}>
      <div className="container max-w-5xl">
        <InViewFade className="text-center mb-14">
          <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border mb-4 inline-block"
            style={{ color: accent.primary, borderColor: accent.border, background: accent.bg }}>
            Outcomes
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3">Key Results</h2>
        </InViewFade>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={spiralCard(i).hidden}
              whileInView={spiralCard(i).show}
              viewport={{ once: true }}
              className="rounded-2xl p-6 border text-center"
              style={{ background: accent.bg, borderColor: accent.border }}
              whileHover={{ scale: 1.04, y: -5 }}
            >
              <div className="text-3xl font-extrabold mb-1 tabular-nums" style={{ color: accent.primary }}>
                {m.value}
              </div>
              <div className="text-sm font-semibold text-gray-700 mb-1">{m.label}</div>
              <div className="text-[11px] text-gray-400 italic">{m.source}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </ScrollReveal>
  );
}

/* ─── CTA ─────────────────────────────────────────────────────────────────── */
function DetailCTA({ data }: { data: CaseStudyData }) {
  const { accent } = data;
  return (
    <div className="py-20 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0A0F1E 0%, #1a1040 100%)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <OrbitRing color="#0057FF" size={400} speed={18} opacity={0.08} />
        <GlowHalo color={accent.primary} size={500} opacity={0.07} x="80%" y="50%" />
        <FloatingParticles color={accent.primary} count={10} />
      </div>
      <div className="container text-center relative">
        <InViewFade>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6 border"
            style={{ background: "rgba(54,53,241,0.2)", borderColor: "rgba(54,53,241,0.4)", color: "#8B9CF6" }}>
            <Rocket className="w-3 h-3" /> Ready to scale?
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Build your own success story
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto mb-10">
            See how JCP can transform your commerce operations — just like it did for {data.brand}.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact-us">
              <Button size="lg" className="h-12 px-8 text-base font-semibold gap-2"
                style={{ background: `linear-gradient(135deg, ${accent.primary}, ${accent.secondary})`, color: "white" }}>
                Request a Demo <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/case-studies">
              <Button size="lg" variant="outline" className="h-12 px-8 text-base font-semibold gap-2 border-white/20 text-white hover:bg-white/10">
                More Case Studies <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </InViewFade>
      </div>
    </div>
  );
}

/* ─── Main export ─────────────────────────────────────────────────────────── */
export default function CaseStudyDetailPage({ data }: { data: CaseStudyData }) {
  return (
    <SiteLayout>
      <DetailHero data={data} />
      <MetricsBand data={data} />
      <ChallengeSection data={data} />
      <NarrativeSection data={data} />
      <TimelineSection data={data} />
      <ResultsSection data={data} />
      <DetailCTA data={data} />
    </SiteLayout>
  );
}
