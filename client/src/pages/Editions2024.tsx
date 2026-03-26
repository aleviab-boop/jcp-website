import SiteLayout from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Sparkles, Rocket, Shield, Globe, Zap, BarChart3 } from "lucide-react";
import { Link } from "wouter";

const highlights = [
  { icon: Sparkles, title: "AI-Powered Commerce", description: "Introduced generative AI capabilities for product descriptions, customer support, and personalized recommendations." },
  { icon: Rocket, title: "Performance Boost", description: "50% faster page loads with new edge caching, optimized APIs, and progressive web app enhancements." },
  { icon: Shield, title: "Enhanced Security", description: "SOC 2 Type II compliance, advanced fraud detection, and zero-trust architecture implementation." },
  { icon: Globe, title: "Global Expansion", description: "Support for 30+ new currencies, 15+ languages, and region-specific tax and compliance rules." },
  { icon: Zap, title: "Automation Engine", description: "New workflow automation builder for order processing, inventory management, and customer communications." },
  { icon: BarChart3, title: "Advanced Analytics", description: "Real-time dashboards, predictive analytics, and custom report builder for data-driven decisions." },
];

const quarters = [
  {
    quarter: "Q1 2024",
    title: "Foundation",
    updates: [
      "New headless commerce API v3 with GraphQL support",
      "Redesigned admin dashboard with dark mode",
      "Multi-warehouse inventory management",
      "Improved search with AI-powered relevance ranking",
    ],
  },
  {
    quarter: "Q2 2024",
    title: "Intelligence",
    updates: [
      "AI product description generator",
      "Smart pricing recommendations engine",
      "Automated customer segmentation",
      "Visual merchandising drag-and-drop builder",
    ],
  },
  {
    quarter: "Q3 2024",
    title: "Scale",
    updates: [
      "Global CDN with 200+ edge locations",
      "Multi-storefront management console",
      "Advanced order routing with ML optimization",
      "Real-time inventory synchronization across channels",
    ],
  },
  {
    quarter: "Q4 2024",
    title: "Innovation",
    updates: [
      "Generative AI for customer support chatbots",
      "AR product visualization integration",
      "Composable commerce marketplace",
      "Advanced B2B commerce features",
    ],
  },
];

export default function Editions2024() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="jio-gradient-hero text-white relative overflow-hidden">
      {/* Hero image background */}
      <div
        className="absolute inset-0 bg-cover bg-right bg-no-repeat"
        style={{ backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/hero-editions-2024-EUjR8cPXppzyi829XUwpmh.png)` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to right, rgba(10,15,40,0.97) 0%, rgba(10,15,40,0.88) 38%, rgba(10,15,40,0.55) 60%, rgba(10,15,40,0.15) 100%)" }}
        aria-hidden="true"
      />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(79,70,229,0.3)_0%,_transparent_60%)]" />
        <div className="container relative py-20 md:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/10 border border-white/20 mb-6">
              Editions 2024
            </span>
            <h1 className="jio-heading-xl text-white mb-6">
              A Year of <span className="text-jio-teal">Transformation</span>
            </h1>
            <p className="jio-body text-white/70 mb-8 max-w-2xl">
              2024 was our most ambitious year yet. From AI-powered commerce to global expansion, 
              explore the innovations that redefined what's possible in e-commerce.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/editions/2025">
                <Button size="lg" className="bg-jio-blue hover:bg-jio-blue/90 text-white gap-2 shadow-lg shadow-jio-blue/30">
                  See Editions 2025 <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="jio-section bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-jio-blue/10 text-jio-blue mb-4">
              Key Highlights
            </span>
            <h2 className="jio-heading-lg text-foreground mb-4">What We Shipped in 2024</h2>
            <p className="jio-body text-muted-foreground">
              Major platform enhancements that empowered thousands of merchants to grow their businesses.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((h) => {
              const Icon = h.icon;
              return (
                <Card key={h.title} className="group hover:shadow-lg transition-all duration-300 border-border/50">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-jio-blue/10 flex items-center justify-center mb-4 group-hover:bg-jio-blue/20 transition-colors">
                      <Icon className="w-6 h-6 text-jio-blue" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{h.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{h.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quarterly Timeline */}
      <section className="jio-section bg-secondary/30">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="jio-heading-lg text-foreground mb-4">Quarterly Roadmap</h2>
            <p className="jio-body text-muted-foreground">A quarter-by-quarter look at our 2024 releases.</p>
          </div>
          <div className="max-w-4xl mx-auto space-y-8">
            {quarters.map((q) => (
              <div key={q.quarter} className="flex gap-6">
                <div className="shrink-0 w-24 text-right">
                  <span className="text-sm font-bold text-jio-blue">{q.quarter}</span>
                  <p className="text-xs text-muted-foreground">{q.title}</p>
                </div>
                <div className="relative flex-1 pl-6 border-l-2 border-jio-blue/20 pb-4">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-jio-blue border-2 border-background" />
                  <ul className="space-y-2">
                    {q.updates.map((u) => (
                      <li key={u} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-jio-teal shrink-0 mt-1.5" />
                        {u}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="jio-section jio-gradient-hero text-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="jio-heading-lg text-white mb-4">2024 by the Numbers</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "500+", label: "Features Shipped" },
              { value: "99.99%", label: "Platform Uptime" },
              { value: "10x", label: "API Performance" },
              { value: "30+", label: "New Markets" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-4xl md:text-5xl font-extrabold text-white mb-2">{s.value}</p>
                <p className="text-sm font-medium text-white/80">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="jio-section jio-gradient-blue text-white">
        <div className="container text-center">
          <h2 className="jio-heading-lg text-white mb-4">Ready for What's Next?</h2>
          <p className="jio-body text-white/70 mb-8 max-w-2xl mx-auto">
            See what we're building in 2025 — even more AI, global expansion, and commerce innovation.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/editions/2025">
              <Button size="lg" className="bg-white text-jio-blue hover:bg-white/90 gap-2 shadow-lg">
                Editions 2025 <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/contact-us">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent">
                Contact Sales
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
