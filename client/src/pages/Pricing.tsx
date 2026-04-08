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
      "Up to 3 storefronts",
      "eCommerce & catalog management",
      "Order management system",
      "Basic analytics & reporting",
      "Email & chat support",
      "Standard integrations (50+)",
      "99.9% uptime SLA",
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
    color: "text-[#3635F1]",
    borderColor: "border-[#3635F1]/50",
    features: [
      "Unlimited storefronts",
      "Full omnichannel suite",
      "In-store & OmniPOS",
      "AI-powered recommendations",
      "Advanced analytics & BI",
      "Dedicated success manager",
      "24/7 priority support",
      "Custom integrations",
      "SLA guarantees",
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
      "Everything in Enterprise",
      "Multi-currency & multi-language",
      "Cross-border compliance",
      "Global logistics network",
      "Regional data residency",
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
    description: "Explore JCP's flexible pricing plans for omnichannel commerce — from growth-stage brands to enterprise retailers. Transparent tiers, custom enterprise packages, and a free trial.",
    keywords: "JCP pricing, commerce platform pricing, omnichannel retail plans, enterprise commerce pricing, order management cost, JCP plans, India commerce platform",
  });

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#3635F1] via-[#3635F1]/90 to-[#3635F1]/20 text-white py-20 px-6">
      {/* Hero image background */}
      <div
        className="absolute inset-0 bg-cover bg-right bg-no-repeat"
        style={{ backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/hero-pricing-QPLQQHT9H6qA6momdUzZd7_0233d08c.webp)` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to right, rgba(10,15,40,0.97) 0%, rgba(10,15,40,0.88) 38%, rgba(10,15,40,0.55) 60%, rgba(10,15,40,0.15) 100%)" }}
        aria-hidden="true"
      />
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6">
            <Zap className="w-4 h-4 text-yellow-500" />
            <span>Flexible Pricing for Every Scale</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Commerce Platform Pricing
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            All plans include core commerce capabilities. Pricing is tailored to your GMV, number of storefronts, and feature requirements.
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
                  className={`relative ${plan.featured ? "border-2 border-[#3635F1] shadow-xl shadow-[#3635F1]/10 scale-105" : "border"} ${plan.borderColor}`}
                >
                  {plan.featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-[#3635F1] text-white text-xs font-semibold px-4 py-1 rounded-full">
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
                        className={`w-full ${plan.featured ? "bg-[#3635F1] hover:bg-[#2A29C0] text-white" : ""}`}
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
      <section className="py-16 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">Pricing FAQ</h2>
          <div className="space-y-6">
            {[
              { q: "How is pricing calculated?", a: "Pricing is based on your annual GMV (Gross Merchandise Value), number of storefronts, and the specific modules you need. We work with you to build a package that fits your business." },
              { q: "Is there a free trial?", a: "We offer a guided proof-of-concept engagement for qualified enterprise prospects. Contact our sales team to discuss a tailored evaluation." },
              { q: "What's included in support?", a: "All plans include access to our documentation, community forums, and email support. Enterprise and Global plans include dedicated success managers and 24/7 priority support." },
              { q: "Can I start small and scale up?", a: "Absolutely. Many of our customers start with the Growth plan and expand to Enterprise as their business scales. Upgrades are seamless with no data migration required." },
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
      <section className="py-16 px-6 bg-gradient-to-r from-[#3635F1] to-[#6464FF] text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="text-white/80 mb-8 max-w-xl mx-auto">
          Talk to our commerce experts to find the right plan for your business.
        </p>
        <Link href="/contact-us">
          <Button className="bg-white text-[#3635F1] hover:bg-white/90">
            Request a Demo <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </section>
    </SiteLayout>
  );
}
