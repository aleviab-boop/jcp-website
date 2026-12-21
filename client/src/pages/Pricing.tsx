import { useSEO } from "@/hooks/useSEO";
import SiteLayout from "@/components/SiteLayout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CheckCircle2, ArrowRight, Zap, Building2, Globe } from "lucide-react";

const plans = [
  {
    name: "Growth",
    icon: Zap,
    price: "Custom",
    description: "For growing brands ready to scale their commerce operations.",
    color: "text-[#6464FF]",
    borderColor: "border-[#6464FF]/30",
    features: [
      "Storefront scope agreed in your proposal",
      "eCommerce & catalog management",
      "Order management system",
      "Basic analytics & reporting",
      "Email & chat support",
      "Integration requirements reviewed",
      "Service levels agreed in your contract",
      "Mobile-first storefronts",
    ],
    cta: "Get Started",
    href: "/contact-us",
    featured: false,
  },
  {
    name: "Enterprise",
    icon: Building2,
    price: "Custom",
    description: "For enterprise retailers requiring full omnichannel capabilities.",
    color: "text-[#0057FF]",
    borderColor: "border-[#0057FF]/50",
    features: [
      "Multi-storefront requirements",
      "Full omnichannel suite",
      "In-store & OmniPOS",
      "AI-powered recommendations",
      "Advanced analytics & BI",
      "Dedicated success manager",
      "Support coverage agreed in your contract",
      "Custom integrations",
      "Service-level requirements",
      "Approval workflows",
    ],
    cta: "Request a Demo",
    href: "/contact-us",
    featured: true,
  },
  {
    name: "Global",
    icon: Globe,
    price: "Custom",
    description: "For multinational retailers with complex cross-border requirements.",
    color: "text-yellow-500",
    borderColor: "border-yellow-400/30",
    features: [
      "Enterprise requirements review",
      "Multi-currency & multi-language",
      "Market-specific requirements review",
      "Global logistics network",
      "Data-residency requirements review",
      "Dedicated infrastructure",
      "White-glove onboarding",
      "Executive business reviews",
    ],
    cta: "Contact Sales",
    href: "/contact-us",
    featured: false,
  },
];

export default function Pricing() {
  useSEO({
    title: "JCP Pricing — Commerce Platform Plans & Enterprise",
    description: "Discuss JCP commerce platform pricing, deployment scope, integration requirements and a guided evaluation for your retail business.",
    keywords: "JCP pricing, commerce platform pricing, omnichannel retail plans, enterprise commerce pricing, order management cost, JCP plans, India commerce platform",
  });

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0057FF] via-[#0057FF]/90 to-[#0057FF]/20 text-white py-20 px-6">
      {/* Hero image background */}
      <div
        className="absolute inset-0 bg-cover bg-right bg-no-repeat"
        style={{ backgroundImage: `url(https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/hero-pricing_cf732ceb.webp)` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to right, rgba(10,15,40,0.97) 0%, rgba(10,15,40,0.88) 38%, rgba(10,15,40,0.55) 60%, rgba(10,15,40,0.15) 100%)" }}
        aria-hidden="true"
      />
        <div className="absolute inset-0 bg-[#0a0f28]/60 md:hidden" aria-hidden="true" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6">
            <Zap className="w-4 h-4 text-yellow-500" />
            <span>Flexible Pricing for Every Scale</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Commerce Platform Pricing
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Build a proposal around your commerce workflows, channels, integrations and operating scale. Confirm included modules and service commitments with our team.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan) => {
              const Icon = plan.icon;
              return (
                <Card
                  key={plan.name}
                  className={`relative ${plan.featured ? "border-2 border-[#0057FF] shadow-xl shadow-[#0057FF]/10 scale-105" : "border"} ${plan.borderColor}`}
                >
                  {plan.featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-[#0057FF] text-white text-xs font-semibold px-4 py-1 rounded-full">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <CardHeader className="pb-4">
                    <div className={`w-10 h-10 rounded-lg bg-current/10 flex items-center justify-center mb-3 ${plan.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold">{plan.name}</h3>
                    <p className="text-muted-foreground text-sm">{plan.description}</p>
                    <div className="mt-3">
                      <span className={`text-3xl font-bold ${plan.color}`}>{plan.price}</span>
                      <span className="text-muted-foreground text-sm ml-1">/ tailored to your needs</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2.5 mb-6">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href={plan.href}>
                      <Button
                        className={`w-full ${plan.featured ? "bg-[#0057FF] hover:bg-[#0041CC] text-white" : ""}`}
                        variant={plan.featured ? "default" : "outline"}
                      >
                        {plan.cta}
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-6 bg-[#F1F3FE]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">Pricing FAQ</h2>
          <div className="space-y-6">
            {[
              { q: "How is pricing calculated?", a: "Pricing is based on your annual GMV (Gross Merchandise Value), number of storefronts, and the specific modules you need. We work with you to build a package that fits your business." },
              { q: "Can we evaluate JCP before committing?", a: "We offer a guided proof-of-concept engagement for qualified enterprise prospects. Contact our sales team to discuss a tailored evaluation." },
              { q: "What's included in support?", a: "All plans include access to our documentation, community forums, and email support. Enterprise and Global plans include dedicated success managers and Support coverage agreed in your contract." },
              { q: "Can I start small and scale up?", a: "A phased deployment can start with a defined workflow or channel. Plan later modules, integrations and any data changes with the team before expanding." },
            ].map((item) => (
              <div key={item.q} className="border-b pb-6">
                <h3 className="font-semibold mb-2">{item.q}</h3>
                <p className="text-muted-foreground text-sm">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-gradient-to-r from-[#0057FF] to-[#6464FF] text-white text-center">
        <h2 className="text-3xl font-bold mb-4 text-white">Ready to Get Started?</h2>
        <p className="text-white/80 mb-8 max-w-xl mx-auto">
          Talk to our commerce experts to find the right plan for your business.
        </p>
        <Link href="/contact-us">
          <Button className="bg-white text-[#0057FF] hover:bg-white/90">
            Request a Demo <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </section>
    </SiteLayout>
  );
}
