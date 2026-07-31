import { useEffect, useRef, useState } from "react";
import { Search, TrendingUp, BarChart3, Users, Zap, Shield, FileText, CreditCard, Eye, Layers, Globe, Lock, UserCheck, MessageSquare, Star, ArrowRight, CheckCircle2, Menu, X } from "lucide-react";

// ─── Image Assets ─────────────────────────────────────────────────────────────
const IMAGES = {
  heroDashboard: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ii-hero-dashboard-7GHg5hec3uq5Sy3ontAZR5.webp",
  discover: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ii-discover-search-mHJdyJU6wrxZySQD5Vzf8W.webp",
  predict: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ii-predict-engine-DoKGPBLTuKmm4pgKBR524S.webp",
  campaign: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/ii-campaign-dashboard-3J4dChPXFPeGJuHw7b8ahg.webp",
  workflow: "/manus-storage/influencer-intel-workflow_55bbc2bb.webp",
};

// ─── Design Tokens ────────────────────────────────────────────────────────────
const COLORS = {
  ink: "#0A0A0A",
  ink2: "#5B6167",
  bg: "#FFFFFF",
  bgAlt: "#F6F6F7",
  line: "#E3E3E3",
  accent: "#5A31F4",
  accentHover: "#4A28C9",
  accentSoft: "#EEE9FF",
  positive: "#008060",
};

// ─── Fade-in Animation Hook ───────────────────────────────────────────────────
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

// ─── Section Wrapper ──────────────────────────────────────────────────────────
function Section({ children, bg = "white", className = "", id }: { children: React.ReactNode; bg?: "white" | "alt" | "dark"; className?: string; id?: string }) {
  const bgClass = bg === "alt" ? "bg-[#F6F6F7]" : bg === "dark" ? "bg-[#0A0A0A] text-white" : "bg-white";
  return (
    <section id={id} className={`py-16 md:py-28 ${bgClass} ${className}`}>
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">{children}</div>
    </section>
  );
}

// ─── Navigation ───────────────────────────────────────────────────────────────
function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white"}`} style={{ borderBottom: `1px solid ${COLORS.line}` }}>
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xl font-extrabold tracking-tight" style={{ color: COLORS.ink }}>Influencer Intel</span>
          <span className="hidden md:inline-flex text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: COLORS.accentSoft, color: COLORS.accent }}>New · Predict Engine</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium hover:opacity-70 transition" style={{ color: COLORS.ink2 }}>Platform</a>
          <a href="#teams" className="text-sm font-medium hover:opacity-70 transition" style={{ color: COLORS.ink2 }}>Solutions</a>
          <a href="#pricing" className="text-sm font-medium hover:opacity-70 transition" style={{ color: COLORS.ink2 }}>Pricing</a>
          <a href="#how-it-works" className="text-sm font-medium hover:opacity-70 transition" style={{ color: COLORS.ink2 }}>Resources</a>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <a href="https://influencer-intel-platform.vercel.app/" target="_blank" rel="noopener" className="text-sm font-medium hover:underline" style={{ color: COLORS.ink }}>Log in</a>
          <a href="https://influencer-intel-platform.vercel.app/" target="_blank" rel="noopener" className="text-sm font-semibold px-5 py-2.5 rounded-[10px] text-white hover:scale-[1.02] transition-transform" style={{ background: COLORS.ink }}>Start free</a>
        </div>
        <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {mobileOpen && (
        <div className="md:hidden bg-white border-t px-6 py-4 space-y-3" style={{ borderColor: COLORS.line }}>
          <a href="#features" className="block text-sm font-medium py-2" style={{ color: COLORS.ink2 }}>Platform</a>
          <a href="#teams" className="block text-sm font-medium py-2" style={{ color: COLORS.ink2 }}>Solutions</a>
          <a href="#pricing" className="block text-sm font-medium py-2" style={{ color: COLORS.ink2 }}>Pricing</a>
          <a href="#how-it-works" className="block text-sm font-medium py-2" style={{ color: COLORS.ink2 }}>Resources</a>
          <hr style={{ borderColor: COLORS.line }} />
          <a href="https://influencer-intel-platform.vercel.app/" target="_blank" rel="noopener" className="block text-sm font-medium py-2" style={{ color: COLORS.ink }}>Log in</a>
          <a href="https://influencer-intel-platform.vercel.app/" target="_blank" rel="noopener" className="block text-sm font-semibold text-center py-3 rounded-[10px] text-white" style={{ background: COLORS.ink }}>Start free</a>
        </div>
      )}
    </nav>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  const fade = useFadeIn();
  return (
    <section className="pt-28 md:pt-36 pb-16 md:pb-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div ref={fade.ref} className={`grid md:grid-cols-2 gap-12 md:gap-16 items-center ${fade.className}`}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] mb-4" style={{ color: COLORS.accent }}>INFLUENCER INTEL</p>
            <h1 className="text-[38px] md:text-[64px] font-extrabold leading-[1.05] tracking-[-0.02em] mb-6" style={{ color: COLORS.ink }}>
              Run smarter influencer campaigns
            </h1>
            <p className="text-lg leading-relaxed mb-8" style={{ color: COLORS.ink2 }}>
              Discover, recruit, and pay creators — all in one place. Find the right influencer, predict their next hit, and monitor every campaign from a single dashboard.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <a href="https://influencer-intel-platform.vercel.app/" target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[10px] text-white font-semibold text-base hover:scale-[1.02] hover:shadow-lg transition-all" style={{ background: COLORS.ink }}>
                Start free <ArrowRight size={18} />
              </a>
              <a href="https://influencer-intel-platform.vercel.app/" target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[10px] font-semibold text-base border hover:bg-gray-50 transition" style={{ color: COLORS.ink, borderColor: COLORS.ink }}>
                Book a demo
              </a>
            </div>
            <p className="text-sm" style={{ color: COLORS.ink2 }}>No credit card required.</p>
            {/* Stats Row */}
            <div className="flex flex-wrap gap-8 mt-10 pt-8 border-t" style={{ borderColor: COLORS.line }}>
              <div>
                <p className="text-[44px] md:text-[60px] font-extrabold leading-none" style={{ color: COLORS.ink }}>12K+</p>
                <p className="text-sm mt-1" style={{ color: COLORS.ink2 }}>Creators discovered</p>
              </div>
              <div>
                <p className="text-[44px] md:text-[60px] font-extrabold leading-none" style={{ color: COLORS.ink }}>500+</p>
                <p className="text-sm mt-1" style={{ color: COLORS.ink2 }}>Brands & agencies</p>
              </div>
              <div>
                <p className="text-[44px] md:text-[60px] font-extrabold leading-none" style={{ color: COLORS.ink }}>3‑in‑1</p>
                <p className="text-sm mt-1" style={{ color: COLORS.ink2 }}>Discover · Predict · Monitor</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-xl overflow-hidden shadow-2xl border" style={{ borderColor: COLORS.line }}>
              <img src={IMAGES.heroDashboard} alt="Influencer Intel Dashboard — Creator search with relevance scores" className="w-full h-auto" loading="eager" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Trust Bar ────────────────────────────────────────────────────────────────
function TrustBar() {
  const fade = useFadeIn();
  return (
    <section className="py-10 border-y" style={{ borderColor: COLORS.line, background: COLORS.bgAlt }}>
      <div ref={fade.ref} className={`max-w-[1200px] mx-auto px-6 md:px-12 text-center ${fade.className}`}>
        <p className="text-sm font-medium" style={{ color: COLORS.ink2 }}>
          Trusted by <strong style={{ color: COLORS.ink }}>12,000+ creators</strong> and <strong style={{ color: COLORS.ink }}>500+ brands and agencies</strong> across India
        </p>
      </div>
    </section>
  );
}

// ─── Feature Pillars ──────────────────────────────────────────────────────────
function FeaturePillars() {
  const fade = useFadeIn();
  const pillars = [
    {
      icon: <Search size={24} />,
      title: "Find the right creators in minutes",
      lead: "Describe your campaign in plain English and let Influencer Intel do the searching.",
      bullets: ["Find creators with a plain-English brief", "Live Instagram search, ranked by relevance", "Filter by niche, audience, location, and engagement"],
      image: IMAGES.discover,
      alt: "Influencer Intel — Discover creators with plain-English search",
    },
    {
      icon: <TrendingUp size={24} />,
      title: "Predict their next hit",
      lead: "Back winners before the numbers come in.",
      bullets: ["Forecast projected reach, engagement, and brand fit", "Spot fake followers and inflated engagement", "Compare creators side by side on expected impact"],
      image: IMAGES.predict,
      alt: "Influencer Intel — AI Prediction Engine for creator performance",
    },
    {
      icon: <BarChart3 size={24} />,
      title: "From brief to payout, in one flow",
      lead: "Run the whole campaign without leaving the platform.",
      bullets: ["Send briefs and sign contracts in-app", "Pay creators directly — no spreadsheets", "Track every campaign live on one dashboard"],
      image: IMAGES.campaign,
      alt: "Influencer Intel — Campaign management dashboard",
    },
  ];

  return (
    <Section id="features">
      <div ref={fade.ref} className={fade.className}>
        <div className="text-center mb-16">
          <h2 className="text-[28px] md:text-[40px] font-bold tracking-[-0.01em] mb-4" style={{ color: COLORS.ink }}>Everything you need to run influencer campaigns</h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: COLORS.ink2 }}>From the first brief to the final payout, Influencer Intel replaces the spreadsheets, DMs, and guesswork with one connected workflow.</p>
        </div>
        <div className="space-y-20">
          {pillars.map((p, i) => (
            <div key={i} className={`grid md:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "md:[direction:rtl]" : ""}`}>
              <div className={i % 2 === 1 ? "md:[direction:ltr]" : ""}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: COLORS.accentSoft, color: COLORS.accent }}>{p.icon}</div>
                <h3 className="text-[22px] font-semibold mb-3" style={{ color: COLORS.ink }}>{p.title}</h3>
                <p className="text-base mb-5" style={{ color: COLORS.ink2 }}>{p.lead}</p>
                <ul className="space-y-3">
                  {p.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-3 text-base" style={{ color: COLORS.ink2 }}>
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0" style={{ color: COLORS.positive }} />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={i % 2 === 1 ? "md:[direction:ltr]" : ""}>
                <div className="rounded-2xl overflow-hidden shadow-xl border" style={{ borderColor: COLORS.line }}>
                  <img src={p.image} alt={p.alt} className="w-full h-auto" loading="lazy" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ─── Spotlight — Predict Engine ───────────────────────────────────────────────
function Spotlight() {
  const fade = useFadeIn();
  return (
    <Section bg="alt">
      <div ref={fade.ref} className={fade.className}>
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] mb-4" style={{ color: COLORS.accent }}>THE PREDICT ENGINE</p>
          <h2 className="text-[28px] md:text-[40px] font-bold tracking-[-0.01em] mb-4" style={{ color: COLORS.ink }}>Find the right influencer. Predict their next hit.</h2>
          <p className="text-lg max-w-3xl mx-auto" style={{ color: COLORS.ink2 }}>Influencer Intel scores every creator on projected reach, engagement, and brand fit, then ranks live Instagram results by how well they match your brief — so your budget goes to the creators most likely to perform.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {[
            { stat: "Relevance-ranked", label: "Live Instagram results sorted by fit" },
            { stat: "Predictive", label: "Performance forecasts for every creator" },
            { stat: "3× faster", label: "Sourcing vs. manual outreach" },
          ].map((s, i) => (
            <div key={i} className="text-center p-6 rounded-2xl bg-white border" style={{ borderColor: COLORS.line }}>
              <p className="text-2xl md:text-3xl font-extrabold mb-2" style={{ color: COLORS.ink }}>{s.stat}</p>
              <p className="text-sm" style={{ color: COLORS.ink2 }}>{s.label}</p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl overflow-hidden shadow-2xl border" style={{ borderColor: COLORS.line }}>
          <img src={IMAGES.predict} alt="Influencer Intel Predict Engine — Creator performance forecasting" className="w-full h-auto" loading="lazy" />
        </div>
      </div>
    </Section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────
function HowItWorks() {
  const fade = useFadeIn();
  const steps = [
    { num: "1", title: "Write a brief", desc: "Describe your campaign in plain English." },
    { num: "2", title: "Discover & shortlist", desc: "Get relevance-ranked creators and save your favorites." },
    { num: "3", title: "Recruit & contract", desc: "Send briefs and sign contracts in-app." },
    { num: "4", title: "Pay & monitor", desc: "Pay creators directly and track performance live." },
  ];
  return (
    <Section id="how-it-works">
      <div ref={fade.ref} className={fade.className}>
        <div className="text-center mb-14">
          <h2 className="text-[28px] md:text-[40px] font-bold tracking-[-0.01em] mb-4" style={{ color: COLORS.ink }}>One workflow, from brief to payout</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div key={s.num} className="relative p-6 rounded-2xl bg-white border text-center" style={{ borderColor: COLORS.line }}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-sm" style={{ background: COLORS.accent }}>{s.num}</div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: COLORS.ink }}>{s.title}</h3>
              <p className="text-sm" style={{ color: COLORS.ink2 }}>{s.desc}</p>
            </div>
          ))}
        </div>
        {/* Workflow Diagram */}
        <div className="mt-14 rounded-2xl overflow-hidden shadow-xl border" style={{ borderColor: COLORS.line }}>
          <img src={IMAGES.workflow} alt="Influencer Intel — End-to-end workflow: Discovery Engine + Live Search" className="w-full h-auto" loading="lazy" />
        </div>
      </div>
    </Section>
  );
}

// ─── Built for Every Team ─────────────────────────────────────────────────────
function BuiltForTeams() {
  const fade = useFadeIn();
  const roles = [
    { icon: <Users size={24} />, title: "Agencies", desc: "Manage multiple clients and campaigns from one place." },
    { icon: <Zap size={24} />, title: "Brands & marketers", desc: "Run influencer campaigns in-house, end to end." },
    { icon: <Star size={24} />, title: "Creators", desc: "Get discovered, receive briefs, and get paid on time." },
    { icon: <Shield size={24} />, title: "Admins & super admins", desc: "Full oversight, roles, and controls across the platform." },
  ];
  return (
    <Section bg="alt" id="teams">
      <div ref={fade.ref} className={fade.className}>
        <div className="text-center mb-12">
          <h2 className="text-[28px] md:text-[40px] font-bold tracking-[-0.01em]" style={{ color: COLORS.ink }}>Built for agencies, brands, and creators</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {roles.map((r, i) => (
            <div key={i} className="p-7 rounded-2xl bg-white border hover:shadow-lg transition-shadow" style={{ borderColor: COLORS.line }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: COLORS.accentSoft, color: COLORS.accent }}>{r.icon}</div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: COLORS.ink }}>{r.title}</h3>
              <p className="text-sm" style={{ color: COLORS.ink2 }}>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ─── Full Feature Grid ────────────────────────────────────────────────────────
function FeatureGrid() {
  const fade = useFadeIn();
  const features = [
    { icon: <MessageSquare size={20} />, title: "Plain-English briefs", desc: "Search by describing the campaign, not filling forms." },
    { icon: <Globe size={20} />, title: "Live Instagram discovery", desc: "Pull real, current creator data." },
    { icon: <TrendingUp size={20} />, title: "Relevance ranking", desc: "Results sorted by fit to your brief." },
    { icon: <Zap size={20} />, title: "Next-hit prediction", desc: "Forecast a creator's upcoming performance." },
    { icon: <Shield size={20} />, title: "Fake-follower detection", desc: "Flag inflated or bot-driven audiences." },
    { icon: <Search size={20} />, title: "Audience & niche filters", desc: "Narrow by category, location, and size." },
    { icon: <Star size={20} />, title: "Creator shortlists", desc: "Save, tag, and compare candidates." },
    { icon: <FileText size={20} />, title: "In-app briefs", desc: "Send campaign details without email chains." },
    { icon: <Lock size={20} />, title: "Digital contracts", desc: "Agree terms and sign in-platform." },
    { icon: <CreditCard size={20} />, title: "Creator payouts", desc: "Pay talent directly, no spreadsheets." },
    { icon: <Eye size={20} />, title: "Campaign dashboard", desc: "See every campaign in one view." },
    { icon: <BarChart3 size={20} />, title: "Live performance tracking", desc: "Monitor results as they land." },
    { icon: <Layers size={20} />, title: "Multi-client management", desc: "Built for agency workflows." },
    { icon: <UserCheck size={20} />, title: "Role-based access", desc: "Agency, brand, creator, admin, super admin." },
    { icon: <Users size={20} />, title: "Creator profiles & history", desc: "Full context on every collaborator." },
    { icon: <Globe size={20} />, title: "Team collaboration", desc: "Bring your whole team into the workflow." },
  ];
  return (
    <Section id="pricing">
      <div ref={fade.ref} className={fade.className}>
        <div className="text-center mb-12">
          <h2 className="text-[28px] md:text-[40px] font-bold tracking-[-0.01em]" style={{ color: COLORS.ink }}>Everything inside Influencer Intel</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <div key={i} className="p-5 rounded-2xl border hover:shadow-md transition-shadow" style={{ borderColor: COLORS.line }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3" style={{ background: COLORS.accentSoft, color: COLORS.accent }}>{f.icon}</div>
              <h3 className="text-[15px] font-semibold mb-1" style={{ color: COLORS.ink }}>{f.title}</h3>
              <p className="text-sm" style={{ color: COLORS.ink2 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ─── Final CTA ────────────────────────────────────────────────────────────────
function FinalCTA() {
  const fade = useFadeIn();
  return (
    <Section bg="dark">
      <div ref={fade.ref} className={`text-center ${fade.className}`}>
        <h2 className="text-[28px] md:text-[40px] font-bold tracking-[-0.01em] text-white mb-4">Ready to run smarter campaigns?</h2>
        <p className="text-lg mb-8 opacity-70">Start discovering creators today — from your first brief to your first payout.</p>
        <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 mb-4">
          <input type="email" placeholder="Enter your work email" className="flex-1 px-5 py-3.5 rounded-[10px] text-base bg-white text-[#0A0A0A] border-0 outline-none" />
          <a href="https://influencer-intel-platform.vercel.app/" target="_blank" rel="noopener" className="px-6 py-3.5 rounded-[10px] font-semibold text-white text-base hover:scale-[1.02] transition-transform whitespace-nowrap" style={{ background: COLORS.accent }}>Start free</a>
        </div>
        <p className="text-xs opacity-50 mb-6">You agree to receive Influencer Intel product emails.</p>
        <a href="https://influencer-intel-platform.vercel.app/" target="_blank" rel="noopener" className="text-sm font-medium underline opacity-70 hover:opacity-100 transition">Book a demo</a>
        <p className="text-xs opacity-40 mt-4">Want to look around first? Agency demo: agency@gmail.com / agency</p>
      </div>
    </Section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const columns = [
    { title: "Product", links: ["Discover", "Predict", "Monitor", "Pricing", "What's new"] },
    { title: "Solutions", links: ["For agencies", "For brands", "For creators", "Enterprise"] },
    { title: "Resources", links: ["Blog", "Guides", "Help center", "Case studies"] },
    { title: "Company", links: ["About", "Careers", "Contact", "Status"] },
  ];
  return (
    <footer className="border-t py-14" style={{ borderColor: COLORS.line, background: COLORS.bgAlt }}>
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <p className="text-lg font-extrabold mb-3" style={{ color: COLORS.ink }}>Influencer Intel</p>
            <p className="text-sm" style={{ color: COLORS.ink2 }}>Discover, Predict, Monitor.</p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold mb-3" style={{ color: COLORS.ink }}>{col.title}</p>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}><a href="#" className="text-sm hover:underline" style={{ color: COLORS.ink2 }}>{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t pt-6 flex flex-col md:flex-row justify-between items-center gap-4" style={{ borderColor: COLORS.line }}>
          <p className="text-xs" style={{ color: COLORS.ink2 }}>&copy; 2026 Influencer Intel. All rights reserved.</p>
          <div className="flex gap-4 text-xs" style={{ color: COLORS.ink2 }}>
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Cookie preferences</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function InfluencerIntel() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" }}>
      <Navigation />
      <HeroSection />
      <TrustBar />
      <FeaturePillars />
      <Spotlight />
      <HowItWorks />
      <BuiltForTeams />
      <FeatureGrid />
      <FinalCTA />
      <Footer />
    </div>
  );
}
