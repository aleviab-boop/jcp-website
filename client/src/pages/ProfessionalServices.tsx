import SiteLayout from "@/components/SiteLayout";
import { Hero, RichIconSection, FeatureSplitSection, Metrics, FAQ, Banner } from "@/sections";
import { heroImages } from "@/lib/heroImages";
import { Zap, BookOpen, Layers, BarChart3, Shield, Globe, Users, Clock, CheckCircle } from "lucide-react";

export default function ProfessionalServices() {
  return (
    <SiteLayout>
      <Hero
        label="Professional Services"
        title="Commerce Expertise,"
        accentText="Delivered"
        subtext="From implementation to ongoing optimization, our professional services team ensures you get maximum value from your JioCommerce investment. 100+ successful implementations and counting."
        cta={{ label: "Talk to Our Team", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
        trustBadges={["100+ Implementations", "6 weeks Avg Go-Live", "98% CSAT Score"]}
        imageUrl={heroImages["professional-services"]}
        imagePosition="right"
      />
      <RichIconSection
        label="Our Services"
        title="End-to-End Commerce Expertise"
        subtext="Comprehensive services to maximize your JioCommerce investment."
        cards={[
          { icon: <Zap className="w-5 h-5" />, subtitle: "Implementation Services", body: "Structured implementation methodology with dedicated project managers, solution architects, and technical consultants to get you live on time and on budget." },
          { icon: <BookOpen className="w-5 h-5" />, subtitle: "Training & Enablement", body: "Role-based training programs for administrators, store managers, and operations teams to ensure your team gets maximum value from the platform." },
          { icon: <Layers className="w-5 h-5" />, subtitle: "Custom Development", body: "Our engineering team builds custom integrations, extensions, and workflows tailored to your unique business requirements." },
          { icon: <BarChart3 className="w-5 h-5" />, subtitle: "Commerce Consulting", body: "Strategic advice on commerce architecture, omnichannel strategy, and technology roadmap from experts who've implemented 100+ commerce platforms." },
          { icon: <Shield className="w-5 h-5" />, subtitle: "Managed Services", body: "Ongoing platform management, monitoring, optimization, and support so your team can focus on the business, not the technology." },
          { icon: <Globe className="w-5 h-5" />, subtitle: "Migration Services", body: "Seamless migration from legacy platforms with data validation, parallel running, and zero-downtime cutover strategies." },
          { icon: <Users className="w-5 h-5" />, subtitle: "Dedicated Success Manager", body: "Enterprise customers get a dedicated customer success manager who proactively monitors your platform health and business outcomes." },
          { icon: <Clock className="w-5 h-5" />, subtitle: "24/7 Support", body: "Round-the-clock technical support with defined SLAs, escalation paths, and direct access to engineering for critical issues." },
          { icon: <CheckCircle className="w-5 h-5" />, subtitle: "Health Checks", body: "Regular platform health assessments with performance benchmarking, security reviews, and optimization recommendations." },
        ]}
      />
      <Metrics
        title="Professional Services Track Record"
        subheading="Our implementation expertise delivers consistent, measurable results."
        metrics={[
          { value: "100+", bodyCopy: "Implementations" },
          { value: "6 wks", bodyCopy: "Avg Go-Live" },
          { value: "98%", bodyCopy: "CSAT Score" },
          { value: "0", bodyCopy: "Failed Implementations" },
        ]}
      />
      <FeatureSplitSection
        heading="Why JioCommerce Professional Services?"
        features={[
          { stepLabel: "Commerce Specialists", body: "Our consultants specialize exclusively in commerce—not generalist IT consultants who happen to implement commerce platforms." },
          { stepLabel: "Proven Methodology", body: "Our implementation methodology is refined across 100+ projects and designed to minimize risk and accelerate time-to-value." },
          { stepLabel: "Long-Term Partnership", body: "We're invested in your success beyond go-live with ongoing optimization, training, and strategic guidance." },
          { stepLabel: "Flexible Engagement", body: "From full-service implementation to advisory support, we offer engagement models that fit your team and budget." },
        ]}
      />
      <FAQ
        title="Frequently Asked Questions"
        items={[
          { question: "How long does implementation take?", answer: "A standard single-channel implementation takes 6-8 weeks. Complex omnichannel implementations with multiple integrations typically take 3-6 months. We'll provide a detailed timeline during the scoping phase." },
          { question: "Do you offer fixed-price projects?", answer: "Yes, we offer both fixed-price and time-and-materials engagements depending on the scope and complexity of your project. Fixed-price projects require a detailed scope definition upfront." },
          { question: "Can you migrate our data from our current platform?", answer: "Yes, we have migration tools and experience migrating from all major commerce platforms including Magento, Shopify, SAP Hybris, and custom-built systems." },
          { question: "What happens after go-live?", answer: "After go-live, your dedicated success manager conducts regular check-ins, monitors platform health, and proactively identifies optimization opportunities. We also offer managed services for ongoing platform management." },
        ]}
      />
      <Banner
        type="purple"
        title="Let's Build Your Commerce Success Story"
        subtext="Talk to our professional services team about your implementation needs."
        cta={{ label: "Contact Professional Services", href: "/contact-us" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </SiteLayout>
  );
}
