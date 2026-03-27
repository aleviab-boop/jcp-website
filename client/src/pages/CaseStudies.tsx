import SiteLayout from "@/components/SiteLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Users, ShoppingCart, Store, Globe, Package } from "lucide-react";
import { Link } from "wouter";

const caseStudies = [
  { id: 1, brand: "JioMart", industry: "Grocery & Essentials", icon: ShoppingCart, metric: "100M+", metricLabel: "Monthly Orders", description: "How JioMart scaled from zero to 100M+ monthly orders using Jio Commerce's unified platform for online and offline grocery retail.", tags: ["eCommerce", "Fulfillment", "Scale"] },
  { id: 2, brand: "Tira", industry: "Beauty & Personal Care", icon: Users, metric: "3x", metricLabel: "Conversion Lift", description: "Tira's journey to 3x conversion improvement through AI-powered personalization and omnichannel beauty commerce.", tags: ["AI", "Personalization", "Beauty"] },
  { id: 3, brand: "Urban Ladder", industry: "Furniture & Home", icon: Store, metric: "40%", metricLabel: "Revenue Growth", description: "How Urban Ladder unified their online and offline furniture retail experience to drive 40% revenue growth.", tags: ["Omnichannel", "Furniture", "In-Store"] },
  { id: 4, brand: "7-Eleven", industry: "Convenience Retail", icon: Store, metric: "500+", metricLabel: "Stores Connected", description: "7-Eleven's digital transformation connecting 500+ convenience stores with a unified commerce platform.", tags: ["Retail", "POS", "Convenience"] },
  { id: 5, brand: "Azorte", industry: "Fashion & Apparel", icon: Globe, metric: "60%", metricLabel: "Faster Cataloging", description: "Azorte leveraged AI-powered catalog management to reduce product listing time by 60% across channels.", tags: ["AI", "Catalog", "Fashion"] },
  { id: 6, brand: "Reliance Digital", industry: "Consumer Electronics", icon: Package, metric: "99.5%", metricLabel: "Fulfillment Accuracy", description: "How Reliance Digital achieved 99.5% fulfillment accuracy with intelligent order routing and warehouse management.", tags: ["Fulfillment", "Electronics", "WMS"] },
];

export default function CaseStudies() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden relative bg-white py-16 md:py-20">
      {/* Hero image background */}
      <div
        className="absolute inset-0 bg-cover bg-right bg-no-repeat"
        style={{ backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/hero-case-studies-hHwsJJcNkU8BYSznS4P394.png)` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to right, rgba(10,15,40,0.97) 0%, rgba(10,15,40,0.88) 38%, rgba(10,15,40,0.55) 60%, rgba(10,15,40,0.15) 100%)" }}
        aria-hidden="true"
      />
        <div className="container text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/10 border border-white/20 mb-6">
            Case Studies
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Success Stories from Leading Brands
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            See how 100+ enterprise brands have transformed their commerce operations with Jio Commerce.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((study) => {
              const Icon = study.icon;
              return (
                <Card key={study.id} className="group hover:shadow-lg transition-all duration-300 border-border/50 overflow-hidden">
                  <div className="h-48 bg-gradient-to-br from-[#3635F1]/5 to-[#6464FF]/5 flex flex-col items-center justify-center p-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#3635F1]/10 flex items-center justify-center mb-3 group-hover:bg-[#3635F1] group-hover:text-white transition-all">
                      <Icon className="w-7 h-7 text-[#3635F1] group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{study.brand}</h3>
                    <p className="text-xs text-muted-foreground">{study.industry}</p>
                  </div>
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3 mb-4 p-3 bg-secondary/50 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-[#6464FF] shrink-0" />
                      <div>
                        <p className="text-lg font-bold text-foreground">{study.metric}</p>
                        <p className="text-xs text-muted-foreground">{study.metricLabel}</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{study.description}</p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {study.tags.map((tag) => (
                        <span key={tag} className="text-xs bg-[#3635F1]/5 text-[#3635F1] px-2 py-0.5 rounded-full">{tag}</span>
                      ))}
                    </div>
                    <span className="text-sm font-medium text-[#3635F1] flex items-center gap-1 group-hover:underline cursor-pointer">
                      Read Full Story <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">Ready to Write Your Success Story?</h2>
          <p className="text-base leading-relaxed text-white/70 mb-8 max-w-2xl mx-auto">
            Join 100+ enterprise brands that trust Jio Commerce to power their retail transformation.
          </p>
          <Link href="/contact-us">
            <Button size="lg" className="bg-white text-[#3635F1] hover:bg-white/90 gap-2 shadow-lg h-12 px-6">
              Get Started <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
