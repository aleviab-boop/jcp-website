import { Link, useParams } from "wouter";
import SiteLayout from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { SimpleMarkdown } from "@/components/SimpleMarkdown";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Sparkles,
  BarChart3,
  Zap,
  Target,
  Layers,
  Lightbulb,
  HelpCircle,
  ArrowUpRight,
} from "lucide-react";

// ─── Section type from backend (array format) ───────────────────────
interface SectionItem {
  title: string;
  description: string;
  icon?: string;
}

interface PageSection {
  type: string;
  title: string;
  subtitle?: string;
  items: SectionItem[];
}

// ─── Normalize sectionsJson into a consistent array format ──────────
function normalizeSections(raw: unknown): PageSection[] {
  if (!raw) return [];

  // Already an array of section objects
  if (Array.isArray(raw)) {
    return raw.filter(
      (s: any) => s && typeof s === "object" && s.type && s.title
    ) as PageSection[];
  }

  // Object-based format (legacy): convert keyed buckets to array
  if (typeof raw === "object" && raw !== null) {
    const obj = raw as Record<string, any>;
    const sections: PageSection[] = [];

    if (Array.isArray(obj.features) && obj.features.length > 0) {
      sections.push({
        type: "features",
        title: "Key Features",
        subtitle: "",
        items: obj.features.map((f: any) =>
          typeof f === "string"
            ? { title: f, description: "", icon: "" }
            : { title: f.title || f, description: f.description || "", icon: f.icon || "" }
        ),
      });
    }

    if (Array.isArray(obj.benefits) && obj.benefits.length > 0) {
      sections.push({
        type: "benefits",
        title: "Why Choose This Solution",
        subtitle: "",
        items: obj.benefits.map((b: any) =>
          typeof b === "string"
            ? { title: b, description: "", icon: "" }
            : { title: b.title || b, description: b.description || "", icon: b.icon || "" }
        ),
      });
    }

    if (Array.isArray(obj.useCases) && obj.useCases.length > 0) {
      sections.push({
        type: "use_cases",
        title: "Use Cases",
        subtitle: "",
        items: obj.useCases.map((u: any) =>
          typeof u === "string"
            ? { title: u, description: "", icon: "" }
            : { title: u.title || u, description: u.description || "", icon: u.icon || "" }
        ),
      });
    }

    if (Array.isArray(obj.stats) && obj.stats.length > 0) {
      sections.push({
        type: "stats",
        title: "By the Numbers",
        subtitle: "",
        items: obj.stats.map((s: any) => ({
          title: s.value || s.title || "",
          description: s.label || s.description || "",
          icon: "",
        })),
      });
    }

    if (obj.mainContent && typeof obj.mainContent === "string") {
      sections.push({
        type: "content",
        title: "",
        subtitle: "",
        items: [{ title: "", description: obj.mainContent, icon: "" }],
      });
    }

    return sections;
  }

  return [];
}

// ─── Section icon mapping ───────────────────────────────────────────
function getSectionIcon(type: string, index: number) {
  const icons = [Zap, Target, Layers, Lightbulb, BarChart3, Sparkles];
  switch (type) {
    case "features": return CheckCircle2;
    case "benefits": return Sparkles;
    case "how_it_works": return Layers;
    case "use_cases": return Target;
    case "integrations": return Zap;
    case "faq": return HelpCircle;
    default: return icons[index % icons.length];
  }
}

const sectionColors = [
  { bg: "bg-[#0057FF]/10", text: "text-[#0057FF]" },
  { bg: "bg-[#6464FF]/10", text: "text-[#6464FF]" },
  { bg: "bg-yellow-500/10", text: "text-yellow-500" },
  { bg: "bg-purple-100", text: "text-purple-600" },
  { bg: "bg-emerald-100", text: "text-emerald-600" },
  { bg: "bg-rose-100", text: "text-rose-600" },
];

export default function DynamicLandingPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug || "";

  const { data: page, isLoading, error } = trpc.content.getDynamicPage.useQuery(
    { slug },
    { enabled: !!slug }
  );

  if (isLoading) {
    return (
      <SiteLayout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#0057FF]" />
          <span className="ml-3 text-muted-foreground">Loading page...</span>
        </div>
      </SiteLayout>
    );
  }

  if (error || !page) {
    return (
      <SiteLayout>
        <div className="min-h-[60vh] flex flex-col items-center justify-center">
          <AlertCircle className="w-16 h-16 text-muted-foreground/30 mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">Page Not Found</h2>
          <p className="text-muted-foreground mb-6">This page doesn't exist yet or is still being generated.</p>
          <Link href="/">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </Button>
          </Link>
        </div>
      </SiteLayout>
    );
  }

  const sections = normalizeSections(page.sectionsJson);
  const heroStats = Array.isArray(page.heroStats) ? (page.heroStats as Array<{ value: string; label: string }>) : [];

  // Determine hero gradient
  const gradientMap: Record<string, string> = {
    blue: "from-[#0057FF] via-blue-700 to-blue-900",
    teal: "from-[#6464FF] via-teal-700 to-teal-900",
    purple: "from-purple-600 via-purple-700 to-purple-900",
    green: "from-emerald-600 via-emerald-700 to-emerald-900",
  };
  const heroGradient = gradientMap[(page.heroGradient as string) || "blue"] || gradientMap.blue;

  return (
    <SiteLayout relatedContent={{ title: page.title, description: page.heroSubtitle }}>
      {/* Hero Section */}
      <section className={`bg-gradient-to-br ${heroGradient} text-white py-16 md:py-24 relative overflow-hidden`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_60%)]" />
        <div className="container relative z-10">
          <div className="max-w-3xl">
            {page.heroBadge && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/10 border border-white/20 mb-6">
                <Sparkles className="w-3 h-3 mr-1.5" /> {page.heroBadge as string}
              </span>
            )}
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-4">
              {page.heroTitle || page.title}
              {page.heroHighlight && (
                <span className="text-yellow-500"> {page.heroHighlight as string}</span>
              )}
            </h1>
            <p className="text-lg text-white/70 leading-relaxed mb-8">
              {page.heroSubtitle || page.metaDescription || ""}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact-us">
                <Button className="bg-white text-[#0057FF] hover:bg-white/90 gap-2 shadow-lg h-12 px-6">
                  Get Started <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/pricing">
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent h-12 px-6">
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Stats */}
      {heroStats.length > 0 && (
        <section className="py-10 bg-secondary/30 border-b border-border/50">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {heroStats.map((stat, i) => (
                <div key={i}>
                  <p className="text-3xl md:text-4xl font-extrabold text-[#0057FF] mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Dynamic Sections */}
      {sections.map((section, sectionIndex) => {
        const isAlt = sectionIndex % 2 === 1;
        const colorSet = sectionColors[sectionIndex % sectionColors.length];

        // Content section (markdown)
        if (section.type === "content" && section.items[0]?.description) {
          return (
            <section key={sectionIndex} className="py-16 md:py-20 bg-background">
              <div className="container">
                <div className="max-w-4xl mx-auto">
                  <article className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-[#0057FF]">
                    <SimpleMarkdown content={section.items[0].description} className="" />
                  </article>
                </div>
              </div>
            </section>
          );
        }

        // FAQ section
        if (section.type === "faq") {
          return (
            <section key={sectionIndex} className={`py-16 md:py-20 ${isAlt ? "bg-secondary/30" : "bg-background"}`}>
              <div className="container">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">{section.title}</h2>
                  {section.subtitle && <p className="text-base leading-relaxed text-muted-foreground">{section.subtitle}</p>}
                </div>
                <div className="max-w-3xl mx-auto space-y-4">
                  {section.items.map((item, i) => (
                    <div key={i} className="p-5 rounded-xl bg-background border border-border/50">
                      <div className="flex items-start gap-3">
                        <HelpCircle className="w-5 h-5 text-[#0057FF] shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        // CTA section
        if (section.type === "cta") {
          return (
            <section key={sectionIndex} className="py-16 md:py-20 text-white">
              <div className="container text-center">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">{section.title}</h2>
                {section.subtitle && <p className="text-base leading-relaxed text-white/70 mb-8 max-w-2xl mx-auto">{section.subtitle}</p>}
                <Link href="/contact-us">
                  <Button className="bg-white text-[#0057FF] hover:bg-white/90 gap-2 shadow-lg h-12 px-6">
                    Get Started <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </section>
          );
        }

        // Default: features / benefits / how_it_works / use_cases / integrations
        const SectionIcon = getSectionIcon(section.type, sectionIndex);
        const useCards = section.type === "benefits" || section.type === "how_it_works" || section.items.every(i => i.description.length > 60);

        return (
          <section key={sectionIndex} className={`py-16 md:py-20 ${isAlt ? "bg-secondary/30" : "bg-background"}`}>
            <div className="container">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">{section.title}</h2>
                {section.subtitle && (
                  <p className="text-base leading-relaxed text-muted-foreground">{section.subtitle}</p>
                )}
              </div>

              {useCards ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {section.items.map((item, i) => {
                    const color = sectionColors[i % sectionColors.length];
                    return (
                      <Card key={i} className="group hover:shadow-lg transition-all duration-300 border-border/50">
                        <CardContent className="p-6">
                          <div className={`w-10 h-10 rounded-lg mb-4 flex items-center justify-center ${color.bg}`}>
                            <SectionIcon className={`w-5 h-5 ${color.text}`} />
                          </div>
                          <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {section.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-background border border-border/50 hover:shadow-md transition-shadow">
                      <CheckCircle2 className={`w-5 h-5 ${colorSet.text} shrink-0 mt-0.5`} />
                      <div>
                        <p className="text-sm font-medium text-foreground">{item.title}</p>
                        {item.description && (
                          <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}

      {/* Final CTA (always present) */}
      <section className="py-16 md:py-20 text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
            Ready to Get Started with {page.title}?
          </h2>
          <p className="text-base leading-relaxed text-white/70 mb-8 max-w-2xl mx-auto">
            Transform your commerce operations with our enterprise-grade solutions. Request a personalized demo today.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/contact-us">
              <Button className="bg-white text-[#0057FF] hover:bg-white/90 gap-2 shadow-lg h-12 px-6">
                Request a Demo <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/blog">
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent h-12 px-6 gap-2">
                Read Our Blog <ArrowUpRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
