import SiteLayout from "@/components/SiteLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Target, Heart, Globe, Zap, Users, Award, Building, Sparkles } from "lucide-react";
import { Link } from "wouter";

const values = [
  { icon: Target, title: "Customer First", description: "Every decision starts with the customer. We build solutions that solve real problems for retailers and their shoppers." },
  { icon: Heart, title: "Innovation at Core", description: "We push the boundaries of what's possible in commerce technology, investing heavily in AI, ML, and cutting-edge infrastructure." },
  { icon: Globe, title: "Think Global, Act Local", description: "Our platform serves brands worldwide while respecting local nuances in payments, logistics, and customer expectations." },
  { icon: Zap, title: "Speed & Reliability", description: "We obsess over performance. Every millisecond matters when processing billions of transactions for enterprise brands." },
];

const milestones = [
  { year: "2012", title: "Fynd Founded", description: "Started as an online fashion platform connecting offline stores to online shoppers." },
  { year: "2015", title: "Omnichannel Pioneer", description: "Launched India's first omnichannel retail platform, bridging online and offline commerce." },
  { year: "2019", title: "Jio Partnership", description: "Strategic partnership with Reliance Jio to build the commerce infrastructure for India's largest retail network." },
  { year: "2021", title: "Jio Commerce Launch", description: "Launched Jio Commerce as a full-stack unified commerce platform for enterprise brands." },
  { year: "2023", title: "100+ Brands", description: "Crossed the milestone of powering 100+ enterprise brands across India and globally." },
  { year: "2025", title: "Editions 2025", description: "Released the biggest platform update with AI Commerce Co-Pilot, global expansion, and composable APIs." },
  { year: "2026", title: "Editions 2026", description: "Launched Editions 2026 with next-generation agentic commerce, real-time AI personalization, and expanded global infrastructure." },
];

const stats = [
  { value: "100+", label: "Enterprise Brands" },
  { value: "1B+", label: "Orders Processed" },
  { value: "1000+", label: "Team Members" },
  { value: "10+", label: "Countries" },
];

export default function AboutUs() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden relative bg-[#F1F3FE] py-16 md:py-24">
      {/* Hero image background */}
      <div
        className="absolute inset-0 bg-cover bg-right bg-no-repeat"
        style={{ backgroundImage: `url(https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/hero-about-us_979335e7.webp)` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to right, rgba(10,15,40,0.97) 0%, rgba(10,15,40,0.88) 38%, rgba(10,15,40,0.55) 60%, rgba(10,15,40,0.15) 100%)" }}
        aria-hidden="true"
      />
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/10 border border-white/20 mb-6">
                About Jio Commerce
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
                Building the Future of{" "}
                <span className="bg-gradient-to-r from-[#6464FF] to-[#0057FF] bg-clip-text text-transparent">
                  Unified Commerce
                </span>
              </h1>
              <p className="text-lg text-white/70 mb-8 leading-relaxed">
                Jio Commerce, powered by Fynd, is India's leading unified commerce platform. We help enterprise brands transform their retail operations with AI-driven technology that connects every channel, touchpoint, and customer interaction.
              </p>
              <Link href="/contact-us">
                <Button className="bg-[#0057FF] hover:bg-[#0041CC] text-white gap-2 h-12 px-6">
                  Join Our Journey <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="hidden lg:block">
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center">
                    <p className="text-3xl font-extrabold text-white mb-1">{stat.value}</p>
                    <p className="text-sm text-white/60">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#0057FF]/10 text-[#0057FF] mb-4">
              Our Mission
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-6">
              Democratize Commerce Technology for Every Brand
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground leading-relaxed">
              We believe every brand—regardless of size—deserves access to world-class commerce technology. Our mission is to build the most comprehensive, AI-powered unified commerce platform that enables brands to deliver exceptional customer experiences across every channel.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <Card key={value.title} className="text-center border-border/50">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-[#0057FF]/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-[#0057FF]" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">Our Journey</h2>
          </div>
          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, i) => (
              <div key={milestone.year} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-[#0057FF] flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {milestone.year.slice(2)}
                  </div>
                  {i < milestones.length - 1 && <div className="w-0.5 h-full bg-[#0057FF]/20 mt-2" />}
                </div>
                <div className="pb-8">
                  <p className="text-xs font-medium text-[#0057FF] mb-1">{milestone.year}</p>
                  <h3 className="font-semibold text-foreground mb-1">{milestone.title}</h3>
                  <p className="text-sm text-muted-foreground">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Powered by Fynd */}
      <section className="py-16 md:py-20 bg-secondary/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Building className="w-8 h-8 text-[#0057FF]" />
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">Powered by Fynd</h2>
            </div>
            <p className="text-base leading-relaxed text-muted-foreground leading-relaxed mb-6">
              Jio Commerce is built and operated by Fynd (Shopsense Retail Technologies), India's leading omnichannel platform company. Founded in 2012, Fynd has been at the forefront of retail technology innovation, connecting offline stores to the digital world and building the infrastructure that powers India's largest retail networks.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 bg-background rounded-lg px-4 py-2 border border-border/50">
                <Award className="w-4 h-4 text-yellow-500" />
                <span className="text-sm font-medium text-foreground">Reliance-backed</span>
              </div>
              <div className="flex items-center gap-2 bg-background rounded-lg px-4 py-2 border border-border/50">
                <Users className="w-4 h-4 text-[#0057FF]" />
                <span className="text-sm font-medium text-foreground">1000+ Engineers</span>
              </div>
              <div className="flex items-center gap-2 bg-background rounded-lg px-4 py-2 border border-border/50">
                <Sparkles className="w-4 h-4 text-[#6464FF]" />
                <span className="text-sm font-medium text-foreground">AI-First Approach</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 text-white bg-[#131313] rounded-3xl mx-4 md:mx-8 mb-12">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">Join Our Mission</h2>
          <p className="text-base leading-relaxed text-white/70 mb-8 max-w-2xl mx-auto">
            Whether you're a brand looking to transform your commerce or a talented individual looking to make an impact, we'd love to hear from you.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/contact-us">
              <Button className="bg-white text-[#0057FF] hover:bg-white/90 gap-2 h-12 px-6">
                Contact Us <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
