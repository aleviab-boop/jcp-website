import SiteLayout from "@/components/SiteLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap, Shield, Globe, Cpu, Eye, Layers, RefreshCw } from "lucide-react";
import { Link } from "wouter";

const editionUpdates = [
  { icon: Cpu, title: "AI Commerce Co-Pilot", description: "Conversational AI assistant for customers and store associates that answers questions, finds products, and completes transactions using natural language.", category: "AI & Intelligence" },
  { icon: Sparkles, title: "Generative AI Cataloging", description: "Auto-generate product descriptions, SEO content, and marketing copy from product images using state-of-the-art generative AI models.", category: "AI & Intelligence" },
  { icon: Eye, title: "Visual Search 2.0", description: "Enhanced visual search powered by multimodal AI that understands product context, style, and attributes from images.", category: "Discovery" },
  { icon: Globe, title: "Global Commerce Expansion", description: "Support for 30+ new currencies, 15 additional languages, and cross-border logistics integrations for seamless international selling.", category: "Global" },
  { icon: Layers, title: "Composable Commerce APIs", description: "New headless commerce APIs with GraphQL support, enabling brands to build custom frontends while leveraging the full commerce backend.", category: "Platform" },
  { icon: Shield, title: "Enhanced Security Suite", description: "Advanced fraud detection with ML-powered risk scoring, biometric authentication, and PCI DSS Level 1 compliance enhancements.", category: "Security" },
  { icon: RefreshCw, title: "Real-Time Inventory 2.0", description: "Sub-second inventory sync across unlimited channels with predictive stock allocation and automated replenishment triggers.", category: "Operations" },
  { icon: Zap, title: "Hyper-Personalization Engine", description: "Next-generation personalization with real-time context awareness, behavioral predictions, and dynamic content optimization.", category: "AI & Intelligence" },
];

export default function Editions2025() {
  return (
    <SiteLayout>
      <section className="jio-gradient-hero text-white py-16 md:py-24 relative overflow-hidden">
      {/* Hero image background */}
      <div
        className="absolute inset-0 bg-cover bg-right bg-no-repeat"
        style={{ backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/hero-editions-2025-TfgPr5KmBYoKDehNFJi2Tq.png)` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to right, rgba(10,15,40,0.97) 0%, rgba(10,15,40,0.88) 38%, rgba(10,15,40,0.55) 60%, rgba(10,15,40,0.15) 100%)" }}
        aria-hidden="true"
      />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(20,184,166,0.2)_0%,_transparent_60%)]" />
        <div className="container relative text-center">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium bg-jio-gold/20 text-jio-gold border border-jio-gold/30 mb-6">
            <Sparkles className="w-3 h-3 mr-1.5" /> Editions 2025
          </span>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6">
            The Biggest Update to{" "}
            <span className="bg-gradient-to-r from-jio-teal to-jio-gold bg-clip-text text-transparent">
              Jio Commerce
            </span>{" "}
            Ever
          </h1>
          <p className="text-lg text-white/70 max-w-3xl mx-auto mb-8">
            Editions 2025 brings AI-powered commerce intelligence, global expansion capabilities, composable architecture, and enhanced security to help you build the future of retail.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/contact-us">
              <Button size="lg" className="bg-jio-gold hover:bg-jio-gold/90 text-black gap-2 shadow-lg h-12 px-6">
                Get Early Access <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent h-12 px-6">
              View Changelog
            </Button>
          </div>
        </div>
      </section>

      <section className="jio-section bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="jio-heading-lg text-foreground mb-4">What's New in Editions 2025</h2>
            <p className="jio-body text-muted-foreground">
              A comprehensive set of updates across AI, global commerce, platform architecture, and security.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {editionUpdates.map((update) => {
              const Icon = update.icon;
              return (
                <Card key={update.title} className="group hover:shadow-lg transition-all duration-300 border-border/50">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-jio-blue/10 flex items-center justify-center shrink-0 group-hover:bg-jio-blue transition-colors">
                        <Icon className="w-6 h-6 text-jio-blue group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-semibold text-foreground">{update.title}</h3>
                        </div>
                        <span className="text-xs text-jio-teal font-medium">{update.category}</span>
                        <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{update.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="jio-section jio-gradient-blue text-white">
        <div className="container text-center">
          <h2 className="jio-heading-lg text-white mb-4">Be the First to Experience Editions 2025</h2>
          <p className="jio-body text-white/70 mb-8 max-w-2xl mx-auto">
            Get early access to the most powerful commerce platform update yet.
          </p>
          <Link href="/contact-us">
            <Button size="lg" className="bg-white text-jio-blue hover:bg-white/90 gap-2 shadow-lg h-12 px-6">
              Request Early Access <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
