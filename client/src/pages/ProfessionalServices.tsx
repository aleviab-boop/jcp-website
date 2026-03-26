import SiteLayout from "@/components/SiteLayout";
import { HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection } from "@/components/LandingPageSections";
import { Users, BookOpen, Zap, Shield, BarChart3, Globe, CheckCircle, Layers, Clock } from "lucide-react";

export default function ProfessionalServices() {
  return (
    <SiteLayout>
      <HeroSection
        badge="Professional Services"
        title="Expert Commerce"
        highlight="Implementation & Support"
        subtitle="Our team of commerce experts will help you implement, optimize, and scale your JioCommerce platform. From initial setup to ongoing optimization, we're with you every step of the way."
        primaryCta={{ label: "Talk to an Expert", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
        stats={[
          { value: "100+", label: "Implementations" },
          { value: "6 weeks", label: "Avg Go-Live" },
          { value: "98%", label: "CSAT Score" },
        ]}
          heroImageKey="professional-services"
      />
      <FeatureGrid
        badge="Our Services"
        title="End-to-End Commerce Expertise"
        subtitle="Comprehensive services to maximize your JioCommerce investment."
        features={[
          { icon: Zap, title: "Implementation Services", description: "Structured implementation methodology with dedicated project managers, solution architects, and technical consultants to get you live on time and on budget." },
          { icon: BookOpen, title: "Training & Enablement", description: "Role-based training programs for administrators, store managers, and operations teams to ensure your team gets maximum value from the platform." },
          { icon: Layers, title: "Custom Development", description: "Our engineering team builds custom integrations, extensions, and workflows tailored to your unique business requirements." },
          { icon: BarChart3, title: "Commerce Consulting", description: "Strategic advice on commerce architecture, omnichannel strategy, and technology roadmap from experts who've implemented 100+ commerce platforms." },
          { icon: Shield, title: "Managed Services", description: "Ongoing platform management, monitoring, optimization, and support so your team can focus on the business, not the technology." },
          { icon: Globe, title: "Migration Services", description: "Seamless migration from legacy platforms with data validation, parallel running, and zero-downtime cutover strategies." },
          { icon: Users, title: "Dedicated Success Manager", description: "Enterprise customers get a dedicated customer success manager who proactively monitors your platform health and business outcomes." },
          { icon: Clock, title: "24/7 Support", description: "Round-the-clock technical support with defined SLAs, escalation paths, and direct access to engineering for critical issues." },
          { icon: CheckCircle, title: "Health Checks", description: "Regular platform health assessments with performance benchmarking, security reviews, and optimization recommendations." },
        ]}
      />
      <MetricsSection
        title="Professional Services Track Record"
        subtitle="Our implementation expertise delivers consistent, measurable results."
        metrics={[
          { value: "100+", label: "Implementations" },
          { value: "6 weeks", label: "Avg Go-Live" },
          { value: "98%", label: "CSAT Score" },
          { value: "0", label: "Failed Implementations" },
        ]}
      />
      <BenefitsSection
        title="Why JioCommerce Professional Services?"
        benefits={[
          { title: "Commerce Specialists", description: "Our consultants specialize exclusively in commerce—not generalist IT consultants who happen to implement commerce platforms." },
          { title: "Proven Methodology", description: "Our implementation methodology is refined across 100+ projects and designed to minimize risk and accelerate time-to-value." },
          { title: "Long-Term Partnership", description: "We're invested in your success beyond go-live with ongoing optimization, training, and strategic guidance." },
          { title: "Flexible Engagement", description: "From full-service implementation to advisory support, we offer engagement models that fit your team and budget." },
        ]}
      />
      <FAQSection
        faqs={[
          { question: "How long does implementation take?", answer: "A standard single-channel implementation takes 6-8 weeks. Complex omnichannel implementations with multiple integrations typically take 3-6 months. We'll provide a detailed timeline during the scoping phase." },
          { question: "Do you offer fixed-price projects?", answer: "Yes, we offer both fixed-price and time-and-materials engagements depending on the scope and complexity of your project. Fixed-price projects require a detailed scope definition upfront." },
          { question: "Can you migrate our data from our current platform?", answer: "Yes, we have migration tools and experience migrating from all major commerce platforms including Magento, Shopify, SAP Hybris, and custom-built systems." },
          { question: "What happens after go-live?", answer: "After go-live, your dedicated success manager conducts regular check-ins, monitors platform health, and proactively identifies optimization opportunities. We also offer managed services for ongoing platform management." },
        ]}
      />
      <CTASection
        title="Let's Build Your Commerce Success Story"
        subtitle="Talk to our professional services team about your implementation needs."
        primaryCta={{ label: "Contact Professional Services", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
