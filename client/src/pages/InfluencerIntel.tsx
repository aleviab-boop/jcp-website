import { useEffect, useRef, useState } from "react";
import { Search, TrendingUp, BarChart3, Users, Zap, Shield, CreditCard, Eye, MessageSquare, Star, ArrowRight, Sparkles } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";

// ─── Design Tokens (matching live lander) ────────────────────────────────────
const COLORS = {
  violet: "#5A31F4",
  violetLight: "#EEE9FF",
  yellow: "#FFE600",
  yellowLight: "#FFF9C4",
  green: "#00C853",
  ink: "#1A1A2E",
  ink2: "#5B6167",
  bg: "#FFFFFF",
  bgGradient: "linear-gradient(135deg, #faf8ff 0%, #fff9f0 50%, #f0f8ff 100%)",
  line: "#E8E8EC",
  coral: "#FF5252",
};

// ─── Image Assets (Actual Platform Screenshots) ─────────────────────────────
const IMAGES = {
  heroDashboard: "/manus-storage/ii-actual-search_556d6d4f.webp",
  discover: "/manus-storage/ii-actual-database_f42d7c94.webp",
  campaign: "/manus-storage/ii-actual-campaign_d9b5823a.webp",
  competitor: "/manus-storage/ii-actual-competitor_08c6343e.webp",
  contentIdeas: "/manus-storage/ii-actual-content_c4ef6299.webp",
  trending: "/manus-storage/ii-actual-trending_0f441161.webp",
  workflow: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/influencer-intel-workflow-v2_1_-4eqQMJDMtmXCGxPjnJmQYW.webp",
};

const PLATFORM_URL = "https://influencer-intel-platform.vercel.app";

// ─── Brand Logos ─────────────────────────────────────────────────────────────
const BRAND_LOGOS_ROW1 = ["GUESS", "Heineken", "H&M", "L'ORÉAL", "OPPO", "Nykaa", "PHILIPS", "Myntra", "Unilever", "Puma"];
const BRAND_LOGOS_ROW2 = ["Nike", "adidas", "Samsung", "Spotify", "Netflix", "SONY", "NIVEA", "ZARA", "boAt", "Mamaearth"];

// ─── Animated Search Placeholders ────────────────────────────────────────────
const SEARCH_PLACEHOLDERS = [
  "Vegan food bloggers in Mumbai",
  "Festive Diwali ethnic-wear creators who post in Hindi",
  "Summer Goa lookbook",
  "Fitness micro-influencers under 50K followers",
  "Tech reviewers in Bangalore with high engagement",
  "Beauty creators for skincare brand collaboration",
];

// ─── Category Chips ──────────────────────────────────────────────────────────
const CATEGORY_CHIPS = ["AI creators", "Micro influencer", "UGC creators", "Barter ready", "Cricket lover", "Podcast", "Beauty", "Gym freak", "Fashion", "Trading", "Education", "Food blogger"];

// ─── Fade-in Animation Hook ──────────────────────────────────────────────────
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, className: `transition-all duration-700 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}` };
}



// ─── Hero Section ────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="pt-16 md:pt-24 pb-12 md:pb-16" style={{ background: COLORS.bgGradient }}>
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Left: Text Content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6" style={{ background: COLORS.violetLight, color: COLORS.violet }}>
              India's AI-native InfluencerOS
            </div>

            {/* Headline */}
            <h1 className="text-[32px] md:text-[48px] font-extrabold leading-[1.1] tracking-[-0.02em] mb-5" style={{ color: COLORS.ink }}>
              The smart way to run{" "}
              <span style={{ color: COLORS.violet }}>influencer campaigns</span>
            </h1>

            {/* Subtext */}
            <p className="text-base md:text-lg leading-relaxed mb-8" style={{ color: COLORS.ink2 }}>
              Get instant influencer-marketing impact — find creators, run campaigns, manage contracts, and handle payouts, all in one place.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href={PLATFORM_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-white font-semibold text-sm hover:scale-[1.02] transition-transform shadow-lg"
                style={{ background: COLORS.violet }}
              >
                Start discovering <ArrowRight size={16} />
              </a>
              <a
                href={PLATFORM_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm border-2 hover:shadow-md transition"
                style={{ borderColor: COLORS.violet, color: COLORS.violet }}
              >
                Book a demo
              </a>
            </div>

            {/* Stats row */}
            <div className="flex gap-8">
              <div>
                <div className="text-2xl font-bold" style={{ color: COLORS.ink }}>8,500+</div>
                <div className="text-xs" style={{ color: COLORS.ink2 }}>Verified creators</div>
              </div>
              <div>
                <div className="text-2xl font-bold" style={{ color: COLORS.ink }}>14+</div>
                <div className="text-xs" style={{ color: COLORS.ink2 }}>Categories</div>
              </div>
              <div>
                <div className="text-2xl font-bold" style={{ color: COLORS.ink }}>500+</div>
                <div className="text-xs" style={{ color: COLORS.ink2 }}>Brands trust us</div>
              </div>
            </div>
          </div>

          {/* Right: Platform Screenshot */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl border" style={{ borderColor: COLORS.line }}>
              <img
                src={IMAGES.discover}
                alt="Influencer Intel platform — Creator database with AI-powered search"
                className="w-full h-auto"
                loading="eager"
              />
            </div>
            {/* Floating accent card */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl p-3 border" style={{ borderColor: COLORS.line }}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: COLORS.violetLight }}>
                  <Search size={14} style={{ color: COLORS.violet }} />
                </div>
                <div>
                  <div className="text-xs font-bold" style={{ color: COLORS.ink }}>AI-Powered Match</div>
                  <div className="text-[10px]" style={{ color: COLORS.ink2 }}>96% relevance score</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Trust Bar (Brand Marquee) ───────────────────────────────────────────────
function TrustBar() {
  return (
    <section className="py-10 border-y overflow-hidden" style={{ borderColor: COLORS.line, background: "white" }}>
      <p className="text-center text-sm font-semibold mb-6" style={{ color: COLORS.ink2 }}>
        Trusted by <strong style={{ color: COLORS.ink }}>500+ brands</strong>
      </p>
      {/* Row 1 - scrolling left */}
      <div className="relative mb-4">
        <div className="flex animate-[scroll-left_30s_linear_infinite] gap-12 items-center">
          {[...BRAND_LOGOS_ROW1, ...BRAND_LOGOS_ROW1].map((brand, i) => (
            <span key={i} className="text-sm font-bold whitespace-nowrap opacity-40 hover:opacity-80 transition" style={{ color: COLORS.ink }}>{brand}</span>
          ))}
        </div>
      </div>
      {/* Row 2 - scrolling right */}
      <div className="relative">
        <div className="flex animate-[scroll-right_35s_linear_infinite] gap-12 items-center">
          {[...BRAND_LOGOS_ROW2, ...BRAND_LOGOS_ROW2].map((brand, i) => (
            <span key={i} className="text-sm font-bold whitespace-nowrap opacity-40 hover:opacity-80 transition" style={{ color: COLORS.ink }}>{brand}</span>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes scroll-left { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes scroll-right { from { transform: translateX(-50%); } to { transform: translateX(0); } }
      `}</style>
    </section>
  );
}

// ─── Platform Overview (Tabbed Section) ──────────────────────────────────────
function PlatformOverview() {
  const [activeTab, setActiveTab] = useState(0);
  const fade = useFadeIn();

  const tabs = [
    {
      title: "Largest Influencer Database",
      desc: "India's largest verified creator network — AI-powered filters, deep insights and smart discovery across Instagram & YouTube.",
      icon: <Users size={20} />,
    },
    {
      title: "Campaign Management",
      desc: "Automate and manage high-volume creator campaigns — from outreach to approvals — in one dashboard.",
      icon: <BarChart3 size={20} />,
    },
    {
      title: "Competitor Analysis",
      desc: "Uncover competitors' creators, share of voice and influencer overlaps — benchmarked by size, category and location.",
      icon: <Eye size={20} />,
    },
    {
      title: "AI Content Idea Generator",
      desc: "Drop a few tokens and get a full scene-by-scene reel script, alternative concepts, a caption — downloadable as a PDF to hand to creators.",
      icon: <Sparkles size={20} />,
    },
  ];

  const tabContent = [
    // Database tab
    <div key={0} className="rounded-2xl overflow-hidden shadow-xl border" style={{ borderColor: COLORS.line }}>
      <img src={IMAGES.discover} alt="Influencer Intel — Creator database with 8,520+ indexed and scored Indian creators" className="w-full h-auto" loading="lazy" />
    </div>,
    // Campaign tab
    <div key={1} className="rounded-2xl overflow-hidden shadow-xl border" style={{ borderColor: COLORS.line }}>
      <img src={IMAGES.campaign} alt="Influencer Intel — Campaign management dashboard with outreach automation" className="w-full h-auto" loading="lazy" />
    </div>,
    // Competitor tab
    <div key={2} className="rounded-2xl overflow-hidden shadow-xl border" style={{ borderColor: COLORS.line }}>
      <img src={IMAGES.competitor} alt="Influencer Intel — Competitor analysis showing brand mentions and creator overlaps" className="w-full h-auto" loading="lazy" />
    </div>,
    // Content Idea Generator tab
    <div key={3} className="rounded-2xl overflow-hidden shadow-xl border" style={{ borderColor: COLORS.line }}>
      <img src={IMAGES.contentIdeas} alt="Influencer Intel — AI content idea generator with reel scripts and PDF export" className="w-full h-auto" loading="lazy" />
    </div>,
  ];

  return (
    <section className="py-16 md:py-24" style={{ background: "white" }}>
      <div ref={fade.ref} className={`max-w-[1200px] mx-auto px-6 md:px-12 ${fade.className}`}>
        <div className="text-center mb-14">
          <h2 className="text-[28px] md:text-[40px] font-extrabold tracking-[-0.01em] mb-4" style={{ color: COLORS.ink }}>
            India's influencer marketing platform — find creators, run campaigns, pay creators
          </h2>
          <p className="text-lg max-w-3xl mx-auto" style={{ color: COLORS.ink2 }}>
            A unified AI-powered platform to discover creators, automate engagement, analyze competitors and scale campaigns faster.
          </p>
        </div>

        <div className="grid md:grid-cols-[350px_1fr] gap-8">
          {/* Left: Tabs */}
          <div className="space-y-3">
            {tabs.map((tab, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${activeTab === i ? "border-dashed shadow-md" : "border-transparent hover:bg-gray-50"}`}
                style={{ borderColor: activeTab === i ? COLORS.yellow : "transparent", background: activeTab === i ? COLORS.yellowLight + "40" : undefined }}
              >
                <div className="flex items-center gap-3 mb-1">
                  <span style={{ color: activeTab === i ? COLORS.violet : COLORS.ink2 }}>{tab.icon}</span>
                  <span className="text-sm font-semibold" style={{ color: COLORS.ink }}>{tab.title}</span>
                </div>
                {activeTab === i && (
                  <p className="text-xs mt-2 pl-8" style={{ color: COLORS.ink2 }}>{tab.desc}</p>
                )}
              </button>
            ))}
          </div>

          {/* Right: Content */}
          <div className="flex items-center">
            {tabContent[activeTab]}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Database Section ────────────────────────────────────────────────────────
function DatabaseSection() {
  const fade = useFadeIn();
  const cities = ["MUM", "DL", "BLR", "HYD", "CHN", "KOL", "PUN", "JAI", "AHM", "LKO"];
  const creators = [
    { name: "Aisha Kapoor", city: "Mumbai", followers: "248K", er: "4.8%", match: 96 },
    { name: "Rohan Mehta", city: "Delhi", followers: "512K", er: "3.1%", match: 92 },
    { name: "Neha Sharma", city: "Bangalore", followers: "89K", er: "6.2%", match: 90 },
    { name: "Arjun Rao", city: "Hyderabad", followers: "1.2M", er: "2.4%", match: 88 },
  ];

  return (
    <section id="database" className="py-16 md:py-24" style={{ background: COLORS.bgGradient }}>
      <div ref={fade.ref} className={`max-w-[1200px] mx-auto px-6 md:px-12 ${fade.className}`}>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] mb-3" style={{ color: COLORS.coral }}>The largest influencer database</p>
            <h2 className="text-[32px] md:text-[48px] font-extrabold leading-[1.1] tracking-[-0.02em] mb-5" style={{ color: COLORS.ink, fontStyle: "italic" }}>
              8,520 creators, indexed and scored
            </h2>
            <p className="text-base mb-6" style={{ color: COLORS.ink2 }}>
              Search across India with 12+ data metrics, 14+ categories and 10+ languages. Every creator is credibility-scored with live engagement data and an AI match to your brief.
            </p>
            {/* City tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {cities.map((city) => (
                <span key={city} className="px-3 py-1 rounded-full text-xs font-semibold border" style={{ borderColor: COLORS.line, color: COLORS.ink2 }}>{city}</span>
              ))}
            </div>
            <a href={PLATFORM_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-semibold text-sm hover:scale-[1.02] transition-transform" style={{ background: COLORS.coral }}>
              Explore the database <ArrowRight size={16} />
            </a>
          </div>

          {/* Right: Creator Cards */}
          <div className="p-6 rounded-2xl border bg-white/80 backdrop-blur-sm" style={{ borderColor: COLORS.line }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: COLORS.green }}></span>
              <span className="text-xs" style={{ color: COLORS.ink2 }}>Live search · summer Goa lookbook</span>
              <span className="ml-auto text-xs" style={{ color: COLORS.ink2 }}>updated just now</span>
            </div>
            <div className="space-y-3">
              {creators.map((c, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl border hover:shadow-sm transition" style={{ borderColor: COLORS.line }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ background: COLORS.violet }}>
                    {c.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate" style={{ color: COLORS.ink }}>{c.name}</p>
                    <p className="text-xs" style={{ color: COLORS.ink2 }}>{c.city} · {c.followers} · {c.er} ER</p>
                  </div>
                  <span className="text-xs font-bold px-2 py-1 rounded-full" style={{ background: COLORS.violetLight, color: COLORS.violet }}>{c.match}% match</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Feature Grid (8 cards) ──────────────────────────────────────────────────
function FeatureGrid() {
  const fade = useFadeIn();
  const features = [
    { action: "Run campaign", title: "Campaign Management", desc: "Automate outreach, approvals, and recruitment pipelines end-to-end.", detail: "Send personalized invitations at scale, track acceptances, manage multi-stage content review pipelines, and process creator payouts — all from a single unified dashboard.", icon: <BarChart3 size={18} /> },
    { action: "Search creators", title: "Influencer Discovery", desc: "Type a brief in plain English, get a credibility-scored shortlist in minutes.", detail: "AI matches creators against your brief using 12+ data metrics including engagement rate, audience demographics, credibility score, and content style across 14+ categories.", icon: <Search size={18} /> },
    { action: "Generate brief", title: "AI Campaign Intelligence", desc: "Auto-generate content briefs and reel concepts tailored to each creator.", detail: "Get scene-by-scene reel scripts, alternative creative concepts, caption variations, and downloadable PDF briefs — ready to hand directly to creators for production.", icon: <Sparkles size={18} /> },
    { action: "View report", title: "AI Analytics Dashboard", desc: "Predicted vs. real likes & views, with confidence and trend signals.", detail: "Compare forecasted engagement against actual performance with confidence intervals. Track trend signals, audience growth patterns, and ROI metrics over time.", icon: <TrendingUp size={18} /> },
    { action: "Benchmark", title: "Competitor Analysis", desc: "Track creator overlaps and share of voice against your competitors.", detail: "Uncover which creators mention competing brands, analyze share of voice by category and geography, and identify untapped creator segments in your market.", icon: <Eye size={18} /> },
    { action: "Auto-reply", title: "Comment to DM", desc: "Turn comments into personalized conversations, automatically.", detail: "Set trigger keywords on your posts. When users comment, the system sends a personalized DM with your campaign link, product info, or custom message — zero manual effort.", icon: <MessageSquare size={18} /> },
    { action: "Send payout", title: "Contracts & Payments", desc: "Streamlined agreements and creator payouts in one flow.", detail: "Generate creator agreements with customizable templates, track deliverable milestones, and process bulk payouts with automated invoicing and tax documentation.", icon: <CreditCard size={18} /> },
    { action: "Run check", title: "Quality & Fraud", desc: "Fake-follower detection and a 0\u2013100 quality gate on every creator.", detail: "Detect fake followers, engagement pods, and bot activity using ML analysis. Every creator receives a credibility score before you invest — protecting your campaign budget.", icon: <Shield size={18} /> },
  ];

  return (
    <section id="features" className="py-16 md:py-24" style={{ background: "white" }}>
      <div ref={fade.ref} className={`max-w-[1200px] mx-auto px-6 md:px-12 ${fade.className}`}>
        <div className="text-center mb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] mb-3" style={{ color: COLORS.ink2 }}>Everything in one place</p>
          <h2 className="text-[28px] md:text-[40px] font-extrabold tracking-[-0.01em] mb-4" style={{ color: COLORS.ink }}>Quality content at scale</h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: COLORS.ink2 }}>One platform to discover, recruit, brief, run, and measure — the full influencer lifecycle.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {features.map((f, i) => (
            <a
              key={i}
              href={PLATFORM_URL}
              target="_blank"
              rel="noopener"
              className="group relative p-5 rounded-2xl border overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-violet-300 hover:-translate-y-1"
              style={{ borderColor: COLORS.line }}
            >
              {/* Default state */}
              <div className="transition-all duration-300 group-hover:opacity-0 group-hover:translate-y-[-8px]">
                <div className="flex items-center gap-2 mb-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg transition-colors duration-300" style={{ background: COLORS.violetLight, color: COLORS.violet }}>
                    {f.icon}
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles size={12} style={{ color: COLORS.violet }} />
                  <span className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: COLORS.violet }}>{f.action}</span>
                </div>
                <h3 className="text-[15px] font-bold mb-2" style={{ color: COLORS.ink }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: COLORS.ink2 }}>{f.desc}</p>
              </div>

              {/* Hover reveal state */}
              <div className="absolute inset-0 p-5 flex flex-col justify-center opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 rounded-2xl" style={{ background: `linear-gradient(135deg, ${COLORS.violet}, #7C3AED)` }}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/20 text-white">
                    {f.icon}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-white/80">{f.action}</span>
                </div>
                <h3 className="text-[15px] font-bold mb-3 text-white">{f.title}</h3>
                <p className="text-[13px] leading-relaxed text-white/90">{f.detail}</p>
                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-white/80">
                  <span>Learn more</span>
                  <ArrowRight size={12} />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Trending Section ───────────────────────────────────────────────────────
function TrendingSection() {
  const fade = useFadeIn();
  return (
    <section className="py-16 md:py-24" style={{ background: COLORS.bgGradient }}>
      <div ref={fade.ref} className={`max-w-[1200px] mx-auto px-6 md:px-12 ${fade.className}`}>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] mb-3" style={{ color: COLORS.green }}>Real-time intelligence</p>
            <h2 className="text-[32px] md:text-[44px] font-extrabold leading-[1.1] tracking-[-0.02em] mb-5" style={{ color: COLORS.ink }}>
              Stay ahead with trending topics
            </h2>
            <p className="text-base mb-6" style={{ color: COLORS.ink2 }}>
              Monitor live Google Trends, breaking news, and viral moments across India. Get instant alerts when topics relevant to your brand start trending — so you can activate creators before competitors.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: COLORS.green }}>✓</span>
                <span className="text-sm" style={{ color: COLORS.ink }}>Live Google Trends integration</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: COLORS.green }}>✓</span>
                <span className="text-sm" style={{ color: COLORS.ink }}>Breaking news & viral moment alerts</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: COLORS.green }}>✓</span>
                <span className="text-sm" style={{ color: COLORS.ink }}>Category-specific trend tracking</span>
              </li>
            </ul>
            <a href={`${PLATFORM_URL}/trending`} target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-semibold text-sm hover:scale-[1.02] transition-transform" style={{ background: COLORS.green }}>
              Explore Trending <TrendingUp size={16} />
            </a>
          </div>

          {/* Right: Screenshot */}
          <div className="rounded-2xl overflow-hidden shadow-xl border" style={{ borderColor: COLORS.line }}>
            <img src={IMAGES.trending} alt="Influencer Intel — Trending topics with live Google Trends and news" className="w-full h-auto" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── How It Works (Animated Video Slideshow) ────────────────────────────────
function HowItWorks() {
  const fade = useFadeIn();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const slides = [
    { image: IMAGES.discover, label: "Step 1", title: "Discover Creators", description: "Search 8,500+ scored creators with AI-powered filters" },
    { image: IMAGES.campaign, label: "Step 2", title: "Run Campaigns", description: "Automate outreach, approvals, and recruitment pipelines" },
    { image: IMAGES.contentIdeas, label: "Step 3", title: "Generate Content Briefs", description: "AI creates scene-by-scene scripts tailored to each creator" },
    { image: IMAGES.competitor, label: "Step 4", title: "Analyze Competition", description: "Track creator overlaps and share of voice vs competitors" },
    { image: IMAGES.trending, label: "Step 5", title: "Monitor Trends", description: "Stay ahead with real-time Google Trends and viral moments" },
  ];

  // Auto-advance when in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isInView, slides.length]);

  return (
    <section id="how-it-works" className="py-16 md:py-24" style={{ background: "white" }} ref={sectionRef}>
      <div ref={fade.ref} className={`max-w-[1200px] mx-auto px-6 md:px-12 ${fade.className}`}>
        <div className="text-center mb-12">
          <h2 className="text-[28px] md:text-[40px] font-extrabold tracking-[-0.01em] mb-4" style={{ color: COLORS.ink }}>How the platform works</h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: COLORS.ink2 }}>See the full workflow in action — from discovery to insights</p>
        </div>

        {/* Video-style slideshow */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border" style={{ borderColor: COLORS.line }}>
          {/* Progress bar */}
          <div className="absolute top-0 left-0 right-0 z-20 flex gap-1 p-3">
            {slides.map((_, i) => (
              <div key={i} className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.3)" }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    background: i === activeSlide ? COLORS.violet : i < activeSlide ? "white" : "transparent",
                    width: i === activeSlide ? "100%" : i < activeSlide ? "100%" : "0%",
                    transition: i === activeSlide ? "width 3.5s linear" : "width 0.3s ease",
                  }}
                />
              </div>
            ))}
          </div>

          {/* Slides */}
          <div className="relative aspect-[16/9] bg-gray-900">
            {slides.map((slide, i) => (
              <div
                key={i}
                className="absolute inset-0 transition-opacity duration-700 ease-in-out"
                style={{ opacity: i === activeSlide ? 1 : 0 }}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            ))}

            {/* Bottom gradient overlay with caption */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 md:p-8 z-10">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider px-2 py-1 rounded" style={{ background: COLORS.violet, color: "white" }}>
                  {slides[activeSlide].label}
                </span>
                <span className="text-white/70 text-sm">{activeSlide + 1} / {slides.length}</span>
              </div>
              <h3 className="text-white text-xl md:text-2xl font-bold mb-1">{slides[activeSlide].title}</h3>
              <p className="text-white/80 text-sm md:text-base">{slides[activeSlide].description}</p>
            </div>
          </div>

          {/* Navigation dots */}
          <div className="absolute bottom-4 right-6 z-20 flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveSlide(i)}
                className="w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer"
                style={{
                  background: i === activeSlide ? "white" : "rgba(255,255,255,0.4)",
                  transform: i === activeSlide ? "scale(1.3)" : "scale(1)",
                }}
                aria-label={`Go to step ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Step indicators below */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mt-6">
          {slides.map((slide, i) => (
            <button
              key={i}
              onClick={() => setActiveSlide(i)}
              className="text-center p-3 rounded-xl transition-all duration-300 cursor-pointer"
              style={{
                background: i === activeSlide ? COLORS.violetLight : "transparent",
                border: i === activeSlide ? `2px solid ${COLORS.violet}` : "2px solid transparent",
              }}
            >
              <span className="text-xs font-bold uppercase tracking-wider block mb-1" style={{ color: i === activeSlide ? COLORS.violet : COLORS.ink2 }}>
                {slide.label}
              </span>
              <span className="text-xs font-medium block" style={{ color: i === activeSlide ? COLORS.ink : COLORS.ink2 }}>
                {slide.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Built for Teams ─────────────────────────────────────────────────────────
function BuiltForTeams() {
  const fade = useFadeIn();
  const roles = [
    { icon: <Users size={24} />, title: "Agencies", desc: "Manage multiple clients and campaigns from one place. Multi-brand dashboards, team roles, and bulk operations.", color: COLORS.violet },
    { icon: <Zap size={24} />, title: "Brands & Marketers", desc: "Run influencer campaigns in-house, end to end. From discovery to payout without agency fees.", color: COLORS.green },
    { icon: <Star size={24} />, title: "Creators", desc: "Get discovered, receive briefs, and get paid on time. Build your portfolio and track your growth.", color: COLORS.coral },
    { icon: <Shield size={24} />, title: "Super Admins", desc: "Full oversight, roles, and controls across the platform. Manage accounts, billing, and permissions.", color: COLORS.yellow },
  ];

  return (
    <section className="py-16 md:py-24" style={{ background: "white" }}>
      <div ref={fade.ref} className={`max-w-[1200px] mx-auto px-6 md:px-12 ${fade.className}`}>
        <div className="text-center mb-12">
          <h2 className="text-[28px] md:text-[40px] font-extrabold tracking-[-0.01em]" style={{ color: COLORS.ink }}>Built for agencies, brands, and creators</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-5">
          {roles.map((r, i) => (
            <div key={i} className="p-6 rounded-2xl border hover:shadow-lg transition-shadow" style={{ borderColor: COLORS.line }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: r.color + "15", color: r.color }}>{r.icon}</div>
              <h3 className="text-lg font-bold mb-2" style={{ color: COLORS.ink }}>{r.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: COLORS.ink2 }}>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ Section ─────────────────────────────────────────────────────────────
function FAQSection() {
  const [openIdx, setOpenIdx] = useState(0);
  const fade = useFadeIn();

  const faqs = [
    { q: "What is Influencer Intel?", a: "Influencer Intel is India's AI-native influencer marketing platform. It combines creator discovery, campaign management, competitor analysis, and AI-powered content generation in one unified dashboard — helping brands and agencies run smarter influencer campaigns." },
    { q: "How does discovery work?", a: "Type a campaign brief in plain English (e.g., 'vegan food bloggers in Mumbai'). Our AI searches live Instagram data, matches creators by niche, engagement, and audience quality, then ranks them by relevance to your brief." },
    { q: "How many influencers are in the database?", a: "Over 8,520 creators are indexed and scored across 14+ categories, 10+ languages, and all major Indian cities. The database grows daily through our always-on discovery engine." },
    { q: "Can I manage full campaigns?", a: "Yes. From outreach and approvals to contracts, content briefs, and payouts — everything happens in one dashboard. No more spreadsheets or email chains." },
    { q: "Do you offer UGC?", a: "Yes. You can discover UGC creators, send briefs, manage content approvals, and handle payouts — all within the platform. Filter specifically for 'UGC creators' or 'Barter ready' creators." },
    { q: "How do you ensure influencer quality?", a: "Every creator gets a 0–100 quality score based on fake-follower detection, engagement authenticity, audience demographics, and content consistency. We flag inflated or bot-driven accounts automatically." },
    { q: "How is pricing structured?", a: "We offer flexible plans for agencies, brands, and individual marketers. Visit our pricing page or book a demo to get a custom quote based on your team size and campaign volume." },
    { q: "How do I get started?", a: "Sign up for free, describe your first campaign, and start discovering creators immediately. No credit card required. Agency demo available at agency@gmail.com / agency." },
  ];

  return (
    <section className="py-16 md:py-24" style={{ background: COLORS.bgGradient }}>
      <div ref={fade.ref} className={`max-w-[800px] mx-auto px-6 md:px-12 ${fade.className}`}>
        <div className="text-center mb-12">
          <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.01em]" style={{ color: COLORS.ink }}>Frequently asked questions</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-xl border overflow-hidden" style={{ borderColor: COLORS.line, background: "white" }}>
              <button
                onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="text-[15px] font-semibold" style={{ color: COLORS.ink }}>{faq.q}</span>
                <span className="text-lg font-bold ml-4" style={{ color: COLORS.ink2 }}>{openIdx === i ? "−" : "+"}</span>
              </button>
              {openIdx === i && (
                <div className="px-5 pb-5">
                  <p className="text-sm leading-relaxed" style={{ color: COLORS.ink2 }}>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Final CTA ───────────────────────────────────────────────────────────────
function FinalCTA() {
  const fade = useFadeIn();
  return (
    <section className="py-16 md:py-24" style={{ background: COLORS.ink }}>
      <div ref={fade.ref} className={`max-w-[800px] mx-auto px-6 md:px-12 text-center ${fade.className}`}>
        <h2 className="text-[28px] md:text-[40px] font-extrabold tracking-[-0.01em] text-white mb-4">Ready to run smarter campaigns?</h2>
        <p className="text-lg mb-8 text-white/70">Start discovering creators today — from your first brief to your first payout.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={PLATFORM_URL} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-base text-black hover:scale-[1.02] transition-transform" style={{ background: COLORS.yellow }}>
            Start discovering <ArrowRight size={18} />
          </a>
          <a href={PLATFORM_URL} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-base text-white border border-white/30 hover:bg-white/10 transition">
            Book a demo
          </a>
        </div>
        <p className="text-xs text-white/40 mt-6">No credit card required. Free plan available.</p>
      </div>
    </section>
  );
}



// ─── Main Page ───────────────────────────────────────────────────────────────
export default function InfluencerIntel() {
  return (
    <SiteLayout>
      <div style={{ fontFamily: "'Inter', -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" }}>
        <HeroSection />
        <TrustBar />
        <PlatformOverview />
        <DatabaseSection />
        <FeatureGrid />
        <TrendingSection />
        <HowItWorks />
        <BuiltForTeams />
        <FAQSection />
        <FinalCTA />
      </div>
    </SiteLayout>
  );
}
