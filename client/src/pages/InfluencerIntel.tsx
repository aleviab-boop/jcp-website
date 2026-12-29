import { useState, useEffect, useRef } from "react";
import { Search, TrendingUp, BarChart3, Users, Zap, Shield, CreditCard, Eye, MessageSquare, Star, ArrowRight, Sparkles } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";

// ─── Design Tokens ──────────────────────────────────────────────────────────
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
  heroDashboard: "/manus-storage/pasted_file_XuXMPT_Screenshot2026-08-03at6.06.27PM_265e3c76.webp",
  discover: "/manus-storage/pasted_file_08OfqG_Screenshot2026-08-03at5.52.52PM_cfa53b68.webp",
  campaign: "/manus-storage/pasted_file_OFxWWr_Screenshot2026-08-03at6.03.01PM_6c26aad3.webp",
  competitor: "/manus-storage/pasted_file_ddZGlu_Screenshot2026-08-03at5.53.17PM_baa24a4f.webp",
  contentIdeas: "/manus-storage/pasted_file_Lsx1sC_Screenshot2026-08-03at6.02.52PM_5b596ce7.webp",
  trending: "/manus-storage/pasted_file_YZVoqq_Screenshot2026-08-03at5.53.51PM_83beeccb.webp",
  replyAssistant: "/manus-storage/pasted_file_mQeNaQ_Screenshot2026-08-03at6.03.46PM_26de60f8.webp",
  workflow: "/manus-storage/pasted_file_DIsULY_influencer-intel-workflow-v2_886be83e.webp",
  searchResults: "/manus-storage/pasted_file_PDxNkp_Screenshot2026-08-03at5.53.03PM_248b0355.webp",
  creatorDetail: "/manus-storage/pasted_file_Mcz6th_Screenshot2026-08-03at5.53.34PM_f5c23b22.webp",
  platformLander: "/manus-storage/pasted_file_XuXMPT_Screenshot2026-08-03at6.06.27PM_265e3c76.webp",
  // Real-life people images
  heroInfluencer: "/manus-storage/ii-hero-new_f83b1ed9.png",
  brandCollab: "/manus-storage/ii-brand-collab_2dacf15a.jpg",
  contentCreator: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ii-creator-studio-clean-2yYD8diwnpFhbQthSVGK9h.webp",
  marketingTeam: "/manus-storage/ii-marketing-team_bca016bc.jpg",
  socialTrends: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ii-analytics-clean-nNo2VAQVyKVugS84nZDJ3g.webp",
  beautyCreator: "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ii-beauty-clean-aQCoDuWijAMGMPprVLcCnJ.webp",
};

const PLATFORM_URL = "https://influencer-intel-platform.vercel.app";

// ─── Brand Logos ─────────────────────────────────────────────────────────────
const BRAND_LOGOS_ROW1 = [
  { name: "GUESS", src: "/manus-storage/guess_92841050.png" },
  { name: "Heineken", src: "/manus-storage/heineken_5ec8ccdf.png" },
  { name: "H&M", src: "/manus-storage/hm_e2704bd5.png" },
  { name: "L'ORÉAL", src: "/manus-storage/loreal_21b60345.png" },
  { name: "OPPO", src: "/manus-storage/oppo_cda16cbb.png" },
  { name: "Love Beauty and Planet", src: "/manus-storage/lovebeautyplanet_9bfb285d.png" },
  { name: "Nykaa", src: "/manus-storage/nykaa_8b6108d2.png" },
  { name: "PHILIPS", src: "/manus-storage/philips_304f46c0.png" },
  { name: "Myntra", src: "/manus-storage/myntra_39364252.png" },
  { name: "Unilever", src: "/manus-storage/unilever_735b5a70.png" },
];
const BRAND_LOGOS_ROW2 = [
  { name: "Nike", src: "/manus-storage/nike_e5ffd97c.png" },
  { name: "adidas", src: "/manus-storage/adidas_838d8fc9.png" },
  { name: "Samsung", src: "/manus-storage/samsung_8d2b7470.png" },
  { name: "Spotify", src: "/manus-storage/spotify_681af070.png" },
  { name: "Netflix", src: "/manus-storage/netflix_5b255ce2.png" },
  { name: "SONY", src: "/manus-storage/sony_31d1f917.png" },
  { name: "NIVEA", src: "/manus-storage/nivea_962e0f23.png" },
  { name: "PUMA", src: "/manus-storage/puma_656b1e8b.png" },
  { name: "ZARA", src: "/manus-storage/zara_7d8f70ce.png" },
  { name: "boAt", src: "/manus-storage/boat_d9b5ac0c.png" },
  { name: "Mamaearth", src: "/manus-storage/mamaearth_37be2282.png" },
  { name: "Noise", src: "/manus-storage/noise_cefd5333.png" },
];

// ─── Fade-in Animation Hook ─────────────────────────────────────────────────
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


// ─── Hero Section (50:50 Split) ─────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative pt-16 md:pt-24 pb-12 md:pb-16 overflow-hidden">
      {/* Glossy background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#faf8ff] via-[#f3eeff] to-[#f0f8ff]" />
      <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full opacity-20 blur-[100px]" style={{ background: COLORS.violet }} />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full opacity-15 blur-[80px]" style={{ background: "#00C853" }} />

      <div className="relative max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Left: Text Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm border border-white/60" style={{ background: "rgba(238,233,255,0.7)", color: COLORS.violet }}>
              India's AI-native InfluencerOS
            </div>

            <h1 className="text-[32px] md:text-[48px] font-extrabold leading-[1.1] tracking-[-0.02em] mb-5" style={{ color: COLORS.ink }}>
              Scale creator marketing{" "}
              <span className="bg-gradient-to-r from-[#5A31F4] to-[#8B5CF6] bg-clip-text text-transparent">effortlessly</span>
            </h1>

            <p className="text-base md:text-lg leading-relaxed mb-8" style={{ color: COLORS.ink2 }}>
              Get instant influencer-marketing impact — find creators, run campaigns, manage contracts, and handle payouts, all in one place.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href={PLATFORM_URL}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/35 hover:scale-[1.02]"
                style={{ background: `linear-gradient(135deg, ${COLORS.violet}, #7C3AED)` }}
              >
                Start discovering <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a
                href={PLATFORM_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm border-2 hover:shadow-md transition-all duration-300 backdrop-blur-sm"
                style={{ borderColor: COLORS.violet, color: COLORS.violet, background: "rgba(255,255,255,0.6)" }}
              >
                Book a demo
              </a>
            </div>

            <div className="flex gap-8">
              <div>
                <div className="text-2xl font-bold" style={{ color: COLORS.ink }}>10,000+</div>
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

          {/* Right: Platform Screenshot with glossy frame */}
          <div className="relative">
            {/* Glow behind the card */}
            <div className="absolute inset-4 rounded-3xl blur-2xl opacity-30" style={{ background: `linear-gradient(135deg, ${COLORS.violet}40, #7C3AED30)` }} />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/50 backdrop-blur-sm" style={{ boxShadow: "0 25px 50px -12px rgba(90, 49, 244, 0.15), 0 0 0 1px rgba(255,255,255,0.8) inset" }}>
              <img
                src={IMAGES.heroInfluencer}
                alt="Content creator with professional ring light setup"
                className="w-full h-auto object-cover"
                style={{ aspectRatio: '16/10' }}
                loading="eager"
              />
              {/* Glossy overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent pointer-events-none" />
            </div>
            {/* Floating accent card */}
            <div className="absolute -bottom-4 -left-4 bg-white/90 backdrop-blur-md rounded-xl shadow-xl p-3 border border-white/60" style={{ boxShadow: "0 8px 32px rgba(90,49,244,0.12)" }}>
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
    <section className="py-10 overflow-hidden relative" style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(12px)" }}>
      <div className="absolute inset-0 border-y" style={{ borderColor: "rgba(90,49,244,0.06)" }} />
      <p className="relative text-center text-sm font-semibold mb-6" style={{ color: COLORS.ink2 }}>
        Trusted by <strong style={{ color: COLORS.ink }}>500+ brands</strong>
      </p>
      <div className="relative mb-4">
        <div className="flex animate-[scroll-left_30s_linear_infinite] gap-12 items-center">
          {[...BRAND_LOGOS_ROW1, ...BRAND_LOGOS_ROW1].map((brand, i) => (
            <img key={i} src={brand.src} alt={brand.name} className="h-7 w-auto object-contain opacity-80 hover:opacity-100 transition" />
          ))}
        </div>
      </div>
      <div className="relative">
        <div className="flex animate-[scroll-right_35s_linear_infinite] gap-12 items-center">
          {[...BRAND_LOGOS_ROW2, ...BRAND_LOGOS_ROW2].map((brand, i) => (
            <img key={i} src={brand.src} alt={brand.name} className="h-7 w-auto object-contain opacity-80 hover:opacity-100 transition" />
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
      desc: "A private, self-growing library of every creator the platform has ever seen. Three discovery engines — AI web search, live profile crawl, and the growing internal database — run in parallel on every brief, then results are merged, deduplicated and ranked.",
      icon: <Users size={20} />,
    },
    {
      title: "Campaign Management",
      desc: "Plan and run campaigns end-to-end — recruits, briefs, deliverables, status, budgets and creator payouts in one place. Track performance across creators with reach, engagement and outcomes — not guesswork.",
      icon: <BarChart3 size={20} />,
    },
    {
      title: "Competitor Analysis",
      desc: "See which creators competitor brands are already working with — mine rivals' rosters for talent. Every creator gets a campaign fit score, authenticity check, and engagement breakdown before you spend.",
      icon: <Eye size={20} />,
    },
    {
      title: "AI Content Idea Generator",
      desc: "Generates campaign content ideas, hooks and full scene-by-scene reel scripts tailored to the brand and creator. Refine with AI — ask for a punchier hook, different music, or a shorter caption. Download as PDF to hand to creators.",
      icon: <Sparkles size={20} />,
    },
    {
      title: "Reply Assistant",
      desc: "Paste a creator's message and get three ready-to-send responses, each with a different angle — enthusiastic, negotiation, or polite decline. Outreach and negotiation stay fast and on-brand without leaving the tool.",
      icon: <MessageSquare size={20} />,
    },
  ];

  const tabImages = [IMAGES.discover, IMAGES.campaign, IMAGES.competitor, IMAGES.contentIdeas, IMAGES.replyAssistant];

  return (
    <section className="py-16 md:py-24 relative overflow-hidden" style={{ background: "white" }}>
      {/* Subtle shimmer line at top */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-200/50 to-transparent" />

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
                className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${activeTab === i ? "shadow-lg" : "hover:bg-gray-50/80"}`}
                style={{
                  background: activeTab === i ? "rgba(255,255,255,0.9)" : undefined,
                  border: activeTab === i ? `2px solid ${COLORS.violet}30` : "2px solid transparent",
                  boxShadow: activeTab === i ? `0 8px 32px rgba(90,49,244,0.08), inset 0 1px 0 rgba(255,255,255,0.9)` : undefined,
                }}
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

          {/* Right: Screenshot with glossy frame */}
          <div className="flex items-center">
            <div className="relative w-full rounded-2xl overflow-hidden" style={{ boxShadow: "0 25px 60px -12px rgba(0,0,0,0.08), 0 0 0 1px rgba(90,49,244,0.06)" }}>
              <img src={tabImages[activeTab]} alt={tabs[activeTab].title} className="w-full h-auto transition-opacity duration-500" loading="lazy" />
              {/* Top glossy reflection */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/8 via-transparent to-transparent pointer-events-none" />
            </div>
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
    <section id="database" className="py-16 md:py-24 relative overflow-hidden" style={{ background: COLORS.bgGradient }}>
      <div className="absolute top-[20%] left-[-10%] w-[300px] h-[300px] rounded-full opacity-10 blur-[80px]" style={{ background: COLORS.coral }} />

      <div ref={fade.ref} className={`relative max-w-[1200px] mx-auto px-6 md:px-12 ${fade.className}`}>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] mb-3" style={{ color: COLORS.coral }}>The largest influencer database</p>
            <h2 className="text-[32px] md:text-[48px] font-extrabold leading-[1.1] tracking-[-0.02em] mb-5" style={{ color: COLORS.ink, fontStyle: "italic" }}>
              10,000+ creators, indexed and scored
            </h2>
            <p className="text-base mb-6" style={{ color: COLORS.ink2 }}>
              A self-growing database that gets sharper with every search. Three discovery engines — AI web search, live public profile crawl, and the internal database — run in parallel on every brief. Results are merged, deduplicated and ranked. Vernacular creators, regional stars and festival-driven campaigns that global tools miss are indexed here.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {cities.map((city) => (
                <span key={city} className="px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm" style={{ background: "rgba(255,255,255,0.7)", border: "1px solid rgba(232,232,236,0.8)", color: COLORS.ink2 }}>{city}</span>
              ))}
            </div>
            <a href={PLATFORM_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-red-500/20 hover:shadow-xl hover:shadow-red-500/30 hover:scale-[1.02]" style={{ background: `linear-gradient(135deg, ${COLORS.coral}, #FF7043)` }}>
              Explore the database <ArrowRight size={16} />
            </a>
          </div>

          {/* Right: Platform Screenshot */}
          <div className="relative">
            <div className="absolute inset-4 rounded-3xl blur-2xl opacity-20" style={{ background: `linear-gradient(135deg, ${COLORS.coral}40, #FF704330)` }} />
            <div className="relative rounded-2xl overflow-hidden" style={{ boxShadow: "0 25px 60px -12px rgba(255,82,82,0.1), 0 0 0 1px rgba(255,82,82,0.06)" }}>
              <img src={IMAGES.searchResults} alt="Creator search results for food creators in Bangalore" className="w-full h-auto" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Feature Grid (Decluttered - 2 rows of 4, clean cards with shimmer) ─────
function FeatureGrid() {
  const fade = useFadeIn();
  const features = [
    { action: "RUN CAMPAIGN", title: "Campaign Management", desc: "Plan and run campaigns end-to-end — recruits, briefs, deliverables, budgets and creator payouts. Track performance with reach, engagement and outcomes in one dashboard.", icon: <BarChart3 size={20} />, color: COLORS.violet },
    { action: "SEARCH CREATORS", title: "Influencer Discovery", desc: "Type a campaign brief in plain English — the AI reads intent (niche, city, follower range, platform) and returns matching creators ranked by relevance. No filter grids, no lists to buy.", icon: <Search size={20} />, color: "#3B82F6" },
    { action: "GENERATE BRIEF", title: "AI Content Intelligence", desc: "Generate full scene-by-scene reel scripts, hooks and post concepts tailored to brand and creator. Refine with AI — ask for a punchier hook, different music, or a shorter caption.", icon: <Sparkles size={20} />, color: "#8B5CF6" },
    { action: "VIEW REPORT", title: "AI Analytics Dashboard", desc: "Track performance across creators and campaigns — reach, engagement and outcomes. Reel performance forecasts predict views before you publish.", icon: <TrendingUp size={20} />, color: COLORS.green },
    { action: "BENCHMARK", title: "Competitor Analysis", desc: "See which creators competitor brands are already working with — mine rivals' rosters for talent and benchmark share of voice by size, category and location.", icon: <Eye size={20} />, color: "#F59E0B" },
    { action: "DRAFT REPLY", title: "Reply Assistant", desc: "Drafts and suggests replies to creator conversations, so outreach and negotiation stay fast and on-brand. Turns comments on posts into DM conversations automatically.", icon: <MessageSquare size={20} />, color: "#EC4899" },
    { action: "SEND PAYOUT", title: "Contracts & Payments", desc: "Track budgets, spend and creator payments per campaign. Finance and marketing stay in sync with streamlined agreements and one-click payouts.", icon: <CreditCard size={20} />, color: "#14B8A6" },
    { action: "RUN CHECK", title: "Quality & Fraud", desc: "Every creator gets a 0–100 authenticity score — fake-follower detection, engagement authenticity, audience demographics and content consistency. Bot-driven accounts flagged automatically.", icon: <Shield size={20} />, color: COLORS.coral },
  ];

  return (
    <section id="features" className="py-16 md:py-24 relative overflow-hidden" style={{ background: "white" }}>
      {/* Ambient glow */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.04] blur-[100px]" style={{ background: COLORS.violet }} />

      <div ref={fade.ref} className={`relative max-w-[1200px] mx-auto px-6 md:px-12 ${fade.className}`}>
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] mb-3" style={{ color: COLORS.ink2 }}>Everything in one place</p>
          <h2 className="text-[28px] md:text-[40px] font-extrabold tracking-[-0.01em] mb-4" style={{ color: COLORS.ink }}>Quality content at scale</h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: COLORS.ink2 }}>One platform to discover, recruit, brief, run, and measure — the full influencer lifecycle.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <a
              key={i}
              href={PLATFORM_URL}
              target="_blank"
              rel="noopener"
              className="group relative p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1.5 overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.8)",
                border: "1px solid rgba(232,232,236,0.8)",
                boxShadow: "0 2px 8px rgba(0,0,0,0.03), inset 0 1px 0 rgba(255,255,255,0.9)",
              }}
            >
              {/* Shimmer on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/40 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              </div>

              {/* Hover glow border */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ boxShadow: `0 8px 32px ${f.color}15, 0 0 0 1px ${f.color}20, inset 0 1px 0 rgba(255,255,255,1)` }} />

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110" style={{ background: `${f.color}12`, color: f.color }}>
                  {f.icon}
                </div>

                {/* Action label */}
                <span className="text-[10px] font-bold uppercase tracking-[0.1em] block mb-2" style={{ color: f.color }}>{f.action}</span>

                {/* Title */}
                <h3 className="text-[15px] font-bold mb-2.5 leading-tight" style={{ color: COLORS.ink }}>{f.title}</h3>

                {/* Description */}
                <p className="text-[13px] leading-relaxed" style={{ color: COLORS.ink2 }}>{f.desc}</p>

                {/* Arrow */}
                <div className="mt-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 translate-x-[-4px] group-hover:translate-x-0 transition-all duration-300">
                  <span className="text-xs font-semibold" style={{ color: f.color }}>Learn more</span>
                  <ArrowRight size={12} style={{ color: f.color }} />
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
    <section className="py-16 md:py-24 relative overflow-hidden" style={{ background: COLORS.bgGradient }}>
      <div className="absolute bottom-0 right-[-5%] w-[350px] h-[350px] rounded-full opacity-10 blur-[80px]" style={{ background: COLORS.green }} />

      <div ref={fade.ref} className={`relative max-w-[1200px] mx-auto px-6 md:px-12 ${fade.className}`}>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] mb-3" style={{ color: COLORS.green }}>Real-time intelligence</p>
            <h2 className="text-[32px] md:text-[44px] font-extrabold leading-[1.1] tracking-[-0.02em] mb-5" style={{ color: COLORS.ink }}>
              Stay ahead with trending topics
            </h2>
            <p className="text-base mb-6" style={{ color: COLORS.ink2 }}>
              Monitor breaking news and viral moments across India. Get instant alerts when topics relevant to your brand start trending — so you can activate creators before competitors.
            </p>
            <ul className="space-y-3 mb-6">
              {["Breaking news & viral moment alerts", "Category-specific trend tracking", "Real-time social listening"].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-sm" style={{ background: `linear-gradient(135deg, ${COLORS.green}, #4CAF50)` }}>✓</span>
                  <span className="text-sm" style={{ color: COLORS.ink }}>{item}</span>
                </li>
              ))}
            </ul>
            <a href={`${PLATFORM_URL}/trending`} target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-green-500/20 hover:shadow-xl hover:shadow-green-500/30 hover:scale-[1.02]" style={{ background: `linear-gradient(135deg, ${COLORS.green}, #4CAF50)` }}>
              Explore Trending <TrendingUp size={16} />
            </a>
          </div>

          {/* Right: Screenshot with glossy frame */}
          <div className="relative">
            <div className="absolute inset-4 rounded-3xl blur-2xl opacity-20" style={{ background: `linear-gradient(135deg, ${COLORS.green}40, #4CAF5030)` }} />
            <div className="relative rounded-2xl overflow-hidden" style={{ boxShadow: "0 25px 60px -12px rgba(0,200,83,0.1), 0 0 0 1px rgba(0,200,83,0.06)" }}>
              <img src={IMAGES.trending} alt="Trending topics and viral moments dashboard" className="w-full h-auto" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent pointer-events-none" />
            </div>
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
    { image: IMAGES.discover, label: "Step 1", title: "Discover Creators", description: "Search 10,000+ scored creators with AI-powered filters" },
    { image: IMAGES.campaign, label: "Step 2", title: "Run Campaigns", description: "Automate outreach, approvals, and recruitment pipelines" },
    { image: IMAGES.contentIdeas, label: "Step 3", title: "Generate Content Briefs", description: "AI creates scene-by-scene scripts tailored to each creator" },
    { image: IMAGES.competitor, label: "Step 4", title: "Analyze Competition", description: "Track creator overlaps and share of voice vs competitors" },
    { image: IMAGES.trending, label: "Step 5", title: "Monitor Trends", description: "Stay ahead with real-time trending topics and viral moments" },
  ];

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
    <section id="how-it-works" className="py-16 md:py-24 relative overflow-hidden" style={{ background: "white" }} ref={sectionRef}>
      {/* Top shimmer line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-200/50 to-transparent" />

      <div ref={fade.ref} className={`relative max-w-[1200px] mx-auto px-6 md:px-12 ${fade.className}`}>
        <div className="text-center mb-12">
          <h2 className="text-[28px] md:text-[40px] font-extrabold tracking-[-0.01em] mb-4" style={{ color: COLORS.ink }}>How the platform works</h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: COLORS.ink2 }}>See the full workflow in action — from discovery to insights</p>
        </div>

        {/* Video-style slideshow with glossy frame */}
        <div className="relative rounded-2xl overflow-hidden" style={{ boxShadow: "0 30px 60px -12px rgba(90,49,244,0.12), 0 0 0 1px rgba(90,49,244,0.06), inset 0 1px 0 rgba(255,255,255,0.8)" }}>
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
                <span className="text-xs font-bold uppercase tracking-wider px-2 py-1 rounded shadow-md" style={{ background: `linear-gradient(135deg, ${COLORS.violet}, #7C3AED)`, color: "white" }}>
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
                  boxShadow: i === activeSlide ? "0 0 8px rgba(255,255,255,0.5)" : "none",
                }}
                aria-label={`Go to step ${i + 1}`}
              />
            ))}
          </div>

          {/* Glossy top reflection */}
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white/5 to-transparent pointer-events-none z-10" />
        </div>

        {/* Step indicators below */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mt-6">
          {slides.map((slide, i) => (
            <button
              key={i}
              onClick={() => setActiveSlide(i)}
              className="text-center p-3 rounded-xl transition-all duration-300 cursor-pointer"
              style={{
                background: i === activeSlide ? "rgba(238,233,255,0.7)" : "transparent",
                border: i === activeSlide ? `2px solid ${COLORS.violet}40` : "2px solid transparent",
                boxShadow: i === activeSlide ? "0 4px 12px rgba(90,49,244,0.08)" : "none",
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
    { icon: <Shield size={24} />, title: "Super Admins", desc: "Full oversight, roles, and controls across the platform. Manage accounts, billing, and permissions.", color: "#F59E0B" },
  ];

  return (
    <section className="py-16 md:py-24 relative overflow-hidden" style={{ background: COLORS.bgGradient }}>
      <div className="absolute top-[30%] right-[-5%] w-[300px] h-[300px] rounded-full opacity-10 blur-[80px]" style={{ background: COLORS.violet }} />

      <div ref={fade.ref} className={`relative max-w-[1200px] mx-auto px-6 md:px-12 ${fade.className}`}>
        <div className="text-center mb-12">
          <h2 className="text-[28px] md:text-[40px] font-extrabold tracking-[-0.01em]" style={{ color: COLORS.ink }}>Built for agencies, brands, and creators</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-5">
          {roles.map((r, i) => (
            <div
              key={i}
              className="group p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden relative"
              style={{
                background: "rgba(255,255,255,0.75)",
                border: "1px solid rgba(232,232,236,0.8)",
                backdropFilter: "blur(12px)",
                boxShadow: "0 2px 8px rgba(0,0,0,0.03), inset 0 1px 0 rgba(255,255,255,0.9)",
              }}
            >
              {/* Hover shimmer */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/50 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110" style={{ background: r.color + "12", color: r.color }}>{r.icon}</div>
                <h3 className="text-lg font-bold mb-2" style={{ color: COLORS.ink }}>{r.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: COLORS.ink2 }}>{r.desc}</p>
              </div>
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
    { q: "What is Influencer Intel?", a: "Influencer Intel is India's AI-native influencer marketing platform — a search engine for creators. Type a campaign brief in plain English and get ranked, real influencers with live profile data, ready to reach out to. It combines discovery, campaign management, competitor analysis, AI content generation, reply assistance and payouts in one unified platform." },
    { q: "How does discovery work?", a: "Three discovery engines run in parallel: an AI web search pass, a live public profile crawl, and the growing internal database. Type a brief in plain English — the AI reads intent (niche, city, follower range, platform) — and returns matching creators merged, deduplicated and ranked. No filters to fight, no lists to buy." },
    { q: "How many influencers are in the database?", a: "Over 10,000 creators are indexed and scored across 14+ categories, 10+ languages, and all major Indian cities. The database is self-growing — every search enriches it. Vernacular creators, regional stars and festival-driven campaigns that global tools miss are all indexed here." },
    { q: "Can I manage full campaigns?", a: "Yes. From outreach and approvals to contracts, content briefs, and payouts — everything happens in one dashboard. No more spreadsheets or email chains." },
    { q: "Do you offer UGC?", a: "Yes. You can discover UGC creators, send briefs, manage content approvals, and handle payouts — all within the platform. Filter specifically for 'UGC creators' or 'Barter ready' creators." },
    { q: "How do you ensure influencer quality?", a: "Every creator gets a 0–100 quality score based on fake-follower detection, engagement authenticity, audience demographics, and content consistency. We flag inflated or bot-driven accounts automatically." },
    { q: "How is pricing structured?", a: "We offer flexible plans for agencies, brands, and individual marketers. Visit our pricing page or book a demo to get a custom quote based on your team size and campaign volume." },
    { q: "How do I get started?", a: "Sign up for free, describe your first campaign, and start discovering creators immediately. No credit card required." },
  ];

  return (
    <section className="py-16 md:py-24 relative" style={{ background: "white" }}>
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-200/40 to-transparent" />

      <div ref={fade.ref} className={`max-w-[800px] mx-auto px-6 md:px-12 ${fade.className}`}>
        <div className="text-center mb-12">
          <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.01em]" style={{ color: COLORS.ink }}>Frequently asked questions</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl overflow-hidden transition-all duration-300"
              style={{
                background: openIdx === i ? "rgba(238,233,255,0.3)" : "rgba(255,255,255,0.8)",
                border: `1px solid ${openIdx === i ? COLORS.violet + "20" : COLORS.line}`,
                boxShadow: openIdx === i ? "0 4px 16px rgba(90,49,244,0.06)" : "none",
              }}
            >
              <button
                onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="text-[15px] font-semibold" style={{ color: COLORS.ink }}>{faq.q}</span>
                <span className="text-lg font-bold ml-4 transition-transform duration-300" style={{ color: COLORS.violet, transform: openIdx === i ? "rotate(0)" : "rotate(0)" }}>{openIdx === i ? "−" : "+"}</span>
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

// ─── Platform Video Section ────────────────────────────────────────────────
function PlatformVideo() {
  const fade = useFadeIn();
  return (
    <section className="py-16 md:py-24 relative overflow-hidden" style={{ background: COLORS.bgGradient }}>
      <div className="absolute top-[30%] left-[-5%] w-[300px] h-[300px] rounded-full opacity-10 blur-[80px]" style={{ background: COLORS.violet }} />

      <div ref={fade.ref} className={`relative max-w-[1000px] mx-auto px-6 md:px-12 ${fade.className}`}>
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] mb-3" style={{ color: COLORS.violet }}>See it in action</p>
          <h2 className="text-[28px] md:text-[40px] font-extrabold tracking-[-0.01em] mb-4" style={{ color: COLORS.ink }}>
            Watch the platform walkthrough
          </h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: COLORS.ink2 }}>
            See how brands and agencies use Influencer Intel to discover creators, run campaigns, and scale influencer marketing.
          </p>
        </div>

        {/* YouTube Embed with glossy frame */}
        <div className="relative rounded-2xl overflow-hidden" style={{ boxShadow: "0 30px 60px -12px rgba(90,49,244,0.12), 0 0 0 1px rgba(90,49,244,0.06)" }}>
          <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
            <YouTubeEmbed
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/w4NMZDn1fNc"
              title="Influencer Intel Platform Walkthrough"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              style={{ border: "none" }}
            />
          </div>
          {/* Glossy top reflection */}
          <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
}

// ─── Final CTA ───────────────────────────────────────────────────────────────
function FinalCTA() {
  const fade = useFadeIn();
  return (
    <section className="py-16 md:py-24 relative overflow-hidden" style={{ background: COLORS.ink }}>
      {/* Ambient glow orbs */}
      <div className="absolute top-[-20%] left-[20%] w-[400px] h-[400px] rounded-full opacity-20 blur-[100px]" style={{ background: COLORS.violet }} />
      <div className="absolute bottom-[-20%] right-[20%] w-[300px] h-[300px] rounded-full opacity-15 blur-[80px]" style={{ background: "#7C3AED" }} />

      <div ref={fade.ref} className={`relative max-w-[800px] mx-auto px-6 md:px-12 text-center ${fade.className}`}>
        <h2 className="text-[28px] md:text-[40px] font-extrabold tracking-[-0.01em] text-white mb-4">Ready to run smarter campaigns?</h2>
        <p className="text-lg mb-8 text-white/70">Start discovering creators today — from your first brief to your first payout.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={PLATFORM_URL} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-base text-black transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-yellow-500/30" style={{ background: `linear-gradient(135deg, ${COLORS.yellow}, #FFC107)` }}>
            Start discovering <ArrowRight size={18} />
          </a>
          <a href={PLATFORM_URL} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-base text-white border border-white/20 hover:bg-white/10 hover:border-white/40 transition-all duration-300 backdrop-blur-sm">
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
        <PlatformVideo />
        <FinalCTA />
      </div>
    </SiteLayout>
  );
}
