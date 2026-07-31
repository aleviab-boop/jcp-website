import SiteLayout from "@/components/SiteLayout";
import { Hero, Metrics, Bento, IconBanners, FiftyFifty, IndexFiftyFifty, FullWidthText, FAQ, Banner } from "@/sections";
import { Search, TrendingUp, BarChart3, Users, Zap, Shield, CreditCard, Eye, MessageSquare, Sparkles } from "lucide-react";

// ─── Image Assets (Actual Platform Screenshots) ─────────────────────────────
const IMAGES = {
  heroDashboard: "/manus-storage/ii-actual-search_556d6d4f.webp",
  database: "/manus-storage/ii-actual-database_f42d7c94.webp",
  campaign: "/manus-storage/ii-actual-campaign_d9b5823a.webp",
  competitor: "/manus-storage/ii-actual-competitor_08c6343e.webp",
  contentIdeas: "/manus-storage/ii-actual-content_c4ef6299.webp",
  trending: "/manus-storage/ii-actual-trending_0f441161.webp",
  workflow: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/influencer-intel-workflow-v2_1_-4eqQMJDMtmXCGxPjnJmQYW.webp",
};

const PLATFORM_URL = "https://influencer-intel-platform.vercel.app";

// ─── Platform Logo SVG Component ────────────────────────────────────────────
function PlatformLogo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" role="img">
      <path d="M11 37C9 23 23 17 32 27c9-10 23-4 21 10" stroke="#4FB3D9" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M32 38C24 34 15 38 15 45c0 6 9 11 17 13z" fill="#D83E83" />
      <path d="M32 38c8-4 17 0 17 7 0 6-9 11-17 13z" fill="#ECBF4C" />
      <circle cx="23" cy="31" r="4" fill="#D83E83" />
      <circle cx="32" cy="31" r="4" fill="#4FB3D9" />
      <circle cx="41" cy="31" r="4" fill="#ECBF4C" />
    </svg>
  );
}

// ─── Logo Banner (replaces brand trust bar — shows platform identity) ───────
function LogoBanner() {
  return (
    <section className="py-10 border-b" style={{ borderColor: '#E8E8EC', background: '#FAFAFA' }}>
      <div className="max-w-5xl mx-auto px-6 flex flex-col items-center gap-4">
        <div className="flex items-center gap-3">
          <PlatformLogo size={48} />
          <span className="text-2xl font-bold tracking-tight" style={{ color: '#1A1A2E' }}>Influencer Intel</span>
        </div>
        <p className="text-sm text-center max-w-lg" style={{ color: '#5B6167' }}>
          India's AI-native influencer marketing operating system — powering creator discovery, campaign automation, and performance analytics at scale.
        </p>
      </div>
    </section>
  );
}

export default function InfluencerIntel() {
  return (
    <SiteLayout>
      {/* 1. Hero — Shopify-style: label + bold headline + subtext + CTA + image */}
      <Hero
        label="INFLUENCER MARKETING"
        title="Run Smarter"
        accentText="Influencer Campaigns."
        subtext="Discover creators, automate outreach, manage contracts, and track performance — all from a single AI-powered platform built for India's creator economy."
        cta={{ label: "Get Started", href: PLATFORM_URL }}
        secondaryCta={{ label: "Book a Demo", href: "/contact-us" }}
        imageUrl={IMAGES.heroDashboard}
        imagePosition="right"
        trustBadges={["8,500+ Indexed Creators", "AI-Powered Matching", "End-to-End Automation"]}
      />

      {/* 2. Logo Banner — Prominent platform identity */}
      <LogoBanner />

      {/* 3. Metrics — Key platform numbers */}
      <Metrics
        title="Platform at a Glance"
        subheading="Real numbers from India's largest influencer marketing infrastructure."
        metrics={[
          { value: '8,500+', bodyCopy: 'Verified creators indexed and scored' },
          { value: '14+', bodyCopy: 'Content categories covered' },
          { value: '10+', bodyCopy: 'Indian languages supported' },
          { value: '12+', bodyCopy: 'Data metrics per creator profile' },
        ]}
      />

      {/* 4. Bento — Creator Discovery (like Shopify's "Markets" section) */}
      <Bento
        grid="assymetric-horizontal"
        label="CREATOR DISCOVERY"
        title="Find the Right Creators in Minutes"
        subtext="Search India's largest verified creator network using natural-language queries. AI-powered filters, credibility scoring, and engagement analytics surface the best matches for any campaign brief."
        cards={[
          {
            imageSize: 'wide',
            image: IMAGES.database,
            subtitle: 'AI-Powered Search',
            body: 'Type a brief in plain English — "festive Diwali ethnic-wear creators in Hindi" — and get a credibility-scored shortlist with engagement rates, audience demographics, and brand-fit signals.',
            cta: { label: 'Explore Database', href: PLATFORM_URL },
          },
          {
            imageSize: 'square',
            image: IMAGES.competitor,
            subtitle: 'Competitor Benchmarking',
            body: 'Uncover which creators work with competing brands. Analyze share of voice, creator overlaps, and category positioning.',
          },
          {
            imageSize: 'small',
            image: IMAGES.contentIdeas,
            subtitle: 'AI Content Briefs',
            body: 'Auto-generate scene-by-scene reel scripts, captions, and creative concepts tailored to each creator.',
          },
        ]}
        primaryCta={{ label: 'Try Creator Search', href: PLATFORM_URL }}
      />

      {/* 5. IconBanners — 6-card capability grid (like Shopify's "Localization" section) */}
      <IconBanners
        property="with-icons"
        showHeader={true}
        label="CAPABILITIES"
        title="The Full Influencer Lifecycle — One Platform"
        subtext="Every tool your team needs to run influencer campaigns from discovery through payment, without switching between apps."
        cards={[
          { icon: <Search className="w-5 h-5" />, heading: "Natural-Language Discovery", body: "Search creators using conversational queries. Filter by niche, location, engagement rate, language, audience size, and credibility score." },
          { icon: <BarChart3 className="w-5 h-5" />, heading: "Campaign Automation", body: "Automate outreach sequences, approval workflows, and recruitment pipelines. Manage hundreds of creators from a single dashboard." },
          { icon: <Eye className="w-5 h-5" />, heading: "Competitor Intelligence", body: "Track which creators mention competing brands. Benchmark share of voice and identify untapped creator segments in your category." },
          { icon: <Sparkles className="w-5 h-5" />, heading: "AI Content Generation", body: "Generate scene-by-scene reel scripts, caption variations, and creative concepts. Export as PDF briefs ready to hand to creators." },
          { icon: <TrendingUp className="w-5 h-5" />, heading: "Predictive Analytics", body: "Forecast engagement before publishing. Compare predicted vs. actual likes and views with confidence intervals and trend signals." },
          { icon: <Shield className="w-5 h-5" />, heading: "Quality & Fraud Detection", body: "Detect fake followers, engagement pods, and bot activity. Every creator receives a 0–100 credibility score before you invest." },
        ]}
      />

      {/* 6. FiftyFifty — Campaign Management deep dive */}
      <FiftyFifty
        imagePosition="left"
        label="CAMPAIGN MANAGEMENT"
        title="Automate the Entire Campaign Pipeline"
        subtext="From creator shortlisting to contract signing to content approval — manage every stage of your influencer campaign without manual coordination."
        image={IMAGES.campaign}
        primaryCta={{ label: "See Campaign Tools", href: PLATFORM_URL }}
        pointers={[
          { title: "Automated Outreach", subtext: "Send personalized invitations at scale. Track responses, follow-ups, and acceptance rates from one unified inbox." },
          { title: "Approval Workflows", subtext: "Set up multi-stage content review pipelines. Creators submit drafts, your team approves or requests revisions — all tracked with timestamps." },
          { title: "Contract & Payment Management", subtext: "Generate agreements, track deliverables, and process creator payouts in a single flow — eliminating spreadsheet chaos." },
        ]}
      />

      {/* 7. Dark FullWidthText — Value statement (like Shopify's pricing banner) */}
      <FullWidthText
        onDarkBg={true}
        label="REAL-TIME INTELLIGENCE"
        title="Stay Ahead of Every Trend"
        subtext="Monitor live Google Trends, breaking news, and viral moments across India. Get instant alerts when topics relevant to your campaigns start trending — so you can activate creators before the moment passes."
        primaryCta={{ label: "Explore Trending", href: `${PLATFORM_URL}/trending` }}
        showButtons={true}
      />

      {/* 8. FiftyFifty — Trending & Analytics */}
      <FiftyFifty
        imagePosition="right"
        label="TREND MONITORING"
        title="Activate Creators at the Right Moment"
        subtext="Real-time trend intelligence helps you identify viral opportunities and brief creators while topics are still rising — not after they peak."
        image={IMAGES.trending}
        primaryCta={{ label: "View Live Trends", href: `${PLATFORM_URL}/trending` }}
        pointers={[
          { title: "Google Trends Integration", subtext: "Live search interest data across categories, regions, and languages — updated in real-time with historical comparison." },
          { title: "Breaking News Alerts", subtext: "Curated industry news feed with relevance scoring. Know when a brand moment or cultural event creates a campaign opportunity." },
          { title: "Category-Specific Tracking", subtext: "Set up custom watchlists for topics, keywords, and competitor mentions. Get notified when any tracked topic starts trending." },
        ]}
      />

      {/* 9. IndexFiftyFifty — How It Works (Shopify-style stepped process) */}
      <IndexFiftyFifty
        label="HOW IT WORKS"
        title="From Brief to Results in Three Steps"
        subtext="A streamlined workflow that takes you from campaign idea to measurable results — with AI assistance at every stage."
        sections={[
          {
            id: 'discover',
            indexLabel: '01',
            image: IMAGES.database,
            sectionTitle: 'Define & Discover',
            pointers: [
              { title: 'Write your brief', subtext: 'Describe your ideal creator in natural language — niche, location, audience size, engagement threshold, and content style.' },
              { title: 'AI matches instantly', subtext: 'The platform scores every creator against your brief and returns a ranked shortlist with match percentages and engagement predictions.' },
            ],
            cta: { label: 'Try Discovery', href: PLATFORM_URL },
          },
          {
            id: 'execute',
            indexLabel: '02',
            image: IMAGES.campaign,
            sectionTitle: 'Execute & Manage',
            pointers: [
              { title: 'Automate outreach', subtext: 'Send personalized invitations, track acceptances, and manage creator communications from a unified dashboard.' },
              { title: 'Generate content briefs', subtext: 'AI creates scene-by-scene scripts, caption options, and creative direction — exported as PDF for each creator.' },
            ],
            cta: { label: 'See Automation', href: PLATFORM_URL },
          },
          {
            id: 'measure',
            indexLabel: '03',
            image: IMAGES.competitor,
            sectionTitle: 'Measure & Optimize',
            pointers: [
              { title: 'Track performance', subtext: 'Compare predicted vs. actual engagement. See which creators, formats, and topics drive the highest ROI.' },
              { title: 'Benchmark against competitors', subtext: 'Analyze share of voice, creator overlaps, and category positioning to refine your strategy for the next campaign.' },
            ],
            cta: { label: 'View Analytics', href: PLATFORM_URL },
          },
        ]}
      />

      {/* 10. Additional capabilities — Comment to DM & Payments */}
      <IconBanners
        property="with-icons"
        showHeader={true}
        label="ENGAGEMENT & PAYMENTS"
        title="Close the Loop — From Comment to Payout"
        subtext="Automate creator engagement and streamline payments so your team can focus on strategy, not logistics."
        cards={[
          { icon: <MessageSquare className="w-5 h-5" />, heading: "Comment to DM Automation", body: "Turn post comments into personalized direct messages automatically. Engage potential creators and fans without manual effort." },
          { icon: <CreditCard className="w-5 h-5" />, heading: "Contracts & Payments", body: "Generate creator agreements, track deliverable milestones, and process payouts in a single streamlined flow." },
          { icon: <Users className="w-5 h-5" />, heading: "Multi-Brand Dashboards", body: "Agencies can manage multiple clients from one account. Separate workspaces, team roles, and campaign budgets per brand." },
          { icon: <Zap className="w-5 h-5" />, heading: "UGC Content Library", body: "Collect, organize, and repurpose user-generated content from campaigns. Track usage rights and content performance over time." },
        ]}
      />

      {/* 11. Platform workflow image */}
      <section className="py-16 md:py-24" style={{ background: '#FAFAFA' }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <PlatformLogo size={36} />
            <span className="text-lg font-bold tracking-tight" style={{ color: '#1A1A2E' }}>Influencer Intel</span>
          </div>
          <h2 className="text-[28px] md:text-[40px] font-medium leading-[1.1] tracking-[-0.01em] mb-4" style={{ color: '#1A1A2E', fontFamily: 'JioTypeW05, sans-serif' }}>
            End-to-End Platform Architecture
          </h2>
          <p className="text-base max-w-2xl mx-auto mb-10" style={{ color: '#5B6167' }}>
            From discovery engine to live search — see how every module connects to deliver a seamless influencer marketing workflow.
          </p>
          <div className="rounded-2xl overflow-hidden shadow-2xl border" style={{ borderColor: '#E8E8EC' }}>
            <img src={IMAGES.workflow} alt="Platform architecture — end-to-end workflow from discovery to analytics" className="w-full h-auto" loading="lazy" />
          </div>
        </div>
      </section>

      {/* 12. FAQ */}
      <FAQ
        title="Frequently Asked Questions"
        subtext="Everything you need to know about the influencer marketing platform."
        items={[
          {
            question: 'How does the AI-powered creator discovery work?',
            answer: 'Write a brief in natural language describing your ideal creator — niche, location, audience size, engagement rate, language, and content style. The AI scores every indexed creator against your criteria and returns a ranked shortlist with match percentages, credibility scores, and engagement predictions.',
            defaultOpen: true,
          },
          {
            question: 'How many creators are in the database?',
            answer: 'The platform indexes over 8,500 verified Indian creators across Instagram and YouTube, covering 14+ content categories and 10+ languages. Each profile includes 12+ data metrics including engagement rate, audience demographics, credibility score, and historical performance data.',
          },
          {
            question: 'Can I manage full campaigns end-to-end?',
            answer: 'Yes. The platform covers the entire campaign lifecycle — from creator discovery and outreach automation to content brief generation, approval workflows, contract management, and creator payouts. No need for separate tools or spreadsheets.',
          },
          {
            question: 'How does competitor analysis work?',
            answer: 'Track which creators mention competing brands, analyze share of voice across categories, and identify creator overlaps. The system benchmarks your influencer strategy against competitors by size, category, and geographic reach.',
          },
          {
            question: 'What about content quality and fraud detection?',
            answer: 'Every creator receives a 0–100 credibility score based on engagement authenticity analysis. The system detects fake followers, engagement pods, and bot activity — ensuring you only invest in creators with genuine audiences.',
          },
          {
            question: 'Is the platform suitable for agencies managing multiple brands?',
            answer: 'Yes. Multi-brand dashboards allow agencies to manage separate client workspaces, team roles, campaign budgets, and reporting — all from a single account with role-based access controls.',
          },
          {
            question: 'How does the trending feature help campaigns?',
            answer: 'Real-time Google Trends integration, breaking news monitoring, and category-specific watchlists alert you when relevant topics start trending. This lets you brief creators on timely content while topics are still rising — maximizing engagement and relevance.',
          },
          {
            question: 'How do I get started?',
            answer: 'Sign up for a free account to explore the creator database and search functionality. For full campaign management, content generation, and analytics features, contact our team for a guided demo and onboarding.',
          },
        ]}
      />

      {/* 13. Final CTA Banner */}
      <Banner
        type="purple"
        title="Ready to Scale Your Influencer Marketing?"
        subtext="Start discovering creators, automating campaigns, and measuring results — all from one platform."
        cta={{ label: "Get Started Free", href: PLATFORM_URL }}
        secondaryCta={{ label: "Book a Demo", href: "/contact-us" }}
        imagePosition="none"
        textAlign="center"
      />
    </SiteLayout>
  );
}
