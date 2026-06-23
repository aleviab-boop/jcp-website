import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import SiteLayout from "@/components/SiteLayout";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight, CheckCircle2, Blocks, Puzzle, Layers, Zap,
  RefreshCw, Shield, Globe, ChevronRight, Code2, Cpu,
  GitBranch, Package, Settings, TrendingUp, Unplug, Box,
  Workflow, Timer, Lock, BarChart3,
} from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

/* ─── animation helpers ─────────────────────────────────────────────────── */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const A = "#0057FF";
const A2 = "#6C63FF";

const spiral = (i: number) => ({
  hidden: { opacity: 0, scale: 0.65, rotate: (i % 2 === 0 ? -1 : 1) * (14 + i * 7), x: (i % 3 === 0 ? -70 : i % 3 === 1 ? 0 : 70), y: 50 + i * 8 },
  show: { opacity: 1, scale: 1, rotate: 0, x: 0, y: 0, transition: { duration: 0.7, delay: i * 0.1, ease: EASE as any } },
});
const cascade = (i: number) => ({
  hidden: { opacity: 0, y: -40, scale: 0.9, rotateX: 30 },
  show: { opacity: 1, y: 0, scale: 1, rotateX: 0, transition: { duration: 0.6, delay: i * 0.09, ease: EASE as any } },
});
const fadeUp = { hidden: { opacity: 0, y: 36 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE as any } } };

function Section({ bg, id, children }: { bg: string; id?: string; children: React.ReactNode }) {
  return <section className="py-24" style={{ background: bg }} id={id}>{children}</section>;
}

/* ─── Hero animated component — composable stack builder ──────────────── */
function ComposableHeroStack() {
  const MODULES = [
    { name: "Catalog", color: "#0057FF", status: "Active" },
    { name: "Cart & Checkout", color: "#6C63FF", status: "Active" },
    { name: "Payments", color: "#10B981", status: "Active" },
    { name: "Search (AI)", color: "#F59E0B", status: "Active" },
    { name: "Inventory", color: "#8B5CF6", status: "Active" },
    { name: "Loyalty", color: "#EC4899", status: "Swappable" },
    { name: "CMS", color: "#06B6D4", status: "Swappable" },
    { name: "OMS", color: "#EF4444", status: "Active" },
  ];
  const [highlightIdx, setHighlightIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setHighlightIdx(v => (v + 1) % MODULES.length), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm font-bold" style={{ color: "#141414" }}>Commerce Stack</div>
        <div className="text-xs px-2 py-1 rounded-full font-semibold" style={{ background: `${A}10`, color: A }}>Composable</div>
      </div>
      {MODULES.map((mod, i) => (
        <motion.div key={mod.name}
          className="flex items-center justify-between p-3 rounded-xl border text-sm"
          animate={{
            borderColor: i === highlightIdx ? mod.color : "#E5E7EB",
            background: i === highlightIdx ? `${mod.color}08` : "#FAFAFA",
            scale: i === highlightIdx ? 1.03 : 1,
            x: i === highlightIdx ? 4 : 0,
          }}
          transition={{ duration: 0.4 }}>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full" style={{ background: mod.color }} />
            <span className="font-semibold text-xs" style={{ color: "#141414" }}>{mod.name}</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold"
            style={{
              background: mod.status === "Active" ? "#10B98115" : "#F59E0B15",
              color: mod.status === "Active" ? "#10B981" : "#F59E0B",
            }}>
            {mod.status}
          </span>
        </motion.div>
      ))}
      <motion.div className="mt-3 p-3 rounded-xl border-2 border-dashed text-center text-xs text-gray-400 font-medium"
        style={{ borderColor: "#D1D5DB" }}
        animate={{ borderColor: ["#D1D5DB", A, "#D1D5DB"] }}
        transition={{ duration: 3, repeat: Infinity }}>
        + Add or swap any module
      </motion.div>
    </div>
  );
}

/* ─── Images ───────────────────────────────────────────────────────────── */
const IMAGES = {
  hero: "/manus-storage/composable-hero-developer_0048fe05.jpg",
  team: "/manus-storage/composable-startup-team_1b7ca5a0.jpg",
  office: "/manus-storage/composable-modern-office_1fb2dcdb.jpg",
};

/* ─── Data ─────────────────────────────────────────────────────────────── */
const PRINCIPLES = [
  { icon: Blocks, title: "Best-of-Breed Components", desc: "Choose the best solution for each commerce function — search, payments, CMS, OMS — and assemble them into your ideal stack." },
  { icon: Unplug, title: "Swap Without Replatforming", desc: "Outgrow a component? Replace it without touching the rest. No vendor lock-in, no 18-month migration projects." },
  { icon: Workflow, title: "Orchestration Layer", desc: "JCP's orchestration engine connects components via events and APIs. Add, remove, or upgrade services without downtime." },
  { icon: Timer, title: "Phased Modernization", desc: "Migrate incrementally. Replace one legacy system at a time while keeping operations running. No big-bang cutover required." },
];

const ADVANTAGES = [
  { icon: TrendingUp, title: "Lower Total Cost of Ownership", desc: "Pay only for capabilities you use. No bloated license fees for features you'll never touch.", metric: "40% lower TCO vs. monolithic suites" },
  { icon: Zap, title: "Faster Time to Market", desc: "Pre-built commerce modules with clean APIs mean new features ship in days, not quarters.", metric: "3x faster feature delivery" },
  { icon: Shield, title: "Reduced Risk", desc: "Incremental changes mean smaller blast radius. Roll back a single module without affecting the entire platform.", metric: "Zero full-platform outages" },
  { icon: GitBranch, title: "Team Autonomy", desc: "Frontend, backend, and ops teams work independently on their own services. No monolith bottlenecks.", metric: "Independent deployments per team" },
  { icon: Globe, title: "Global Flexibility", desc: "Different markets need different stacks. Compose region-specific architectures while sharing core commerce logic.", metric: "15+ country configurations" },
  { icon: Lock, title: "No Vendor Lock-In", desc: "Every component communicates via open standards. Switch providers without rewriting integrations.", metric: "Open API contracts" },
];

const STACK_LAYERS = [
  { layer: "Experience", components: ["Headless Storefront", "Mobile App", "POS", "Social Commerce", "Marketplace"], color: "#0057FF" },
  { layer: "Commerce Logic", components: ["Catalog", "Pricing", "Cart", "Checkout", "Promotions", "Subscriptions"], color: "#6C63FF" },
  { layer: "Operations", components: ["OMS", "Inventory", "Fulfillment", "Returns", "Payments"], color: "#8B5CF6" },
  { layer: "Intelligence", components: ["Search AI", "Recommendations", "Personalization", "Analytics"], color: "#10B981" },
  { layer: "Foundation", components: ["Identity", "Events", "Storage", "CDN", "Security"], color: "#F59E0B" },
];

const FAQS = [
  { q: "How is composable different from headless?", a: "Headless decouples the frontend from the backend. Composable goes further — it decouples every commerce function (search, payments, OMS, etc.) so each can be independently selected, deployed, and replaced. Headless is one aspect of composable architecture." },
  { q: "Do I need to build everything from scratch?", a: "No. JCP provides production-ready modules for every commerce function. You can use them as-is, customize them, or swap individual modules with third-party alternatives. It's composition, not construction." },
  { q: "How does this differ from the Modular API page?", a: "The Modular API page covers the technical interface — endpoints, webhooks, SDKs. Composable Commerce is the architectural philosophy: how you assemble, swap, and evolve your entire commerce stack over time using those APIs." },
  { q: "Can I migrate incrementally from a monolith?", a: "Yes. The strangler-fig pattern lets you replace one capability at a time. Start with search or checkout, prove value, then progressively decompose the monolith without disrupting operations." },
  { q: "What about data consistency across services?", a: "JCP's event bus ensures eventual consistency across all composed services. Critical paths (inventory, payments) use synchronous orchestration for strong consistency where it matters." },
  { q: "Is composable more expensive to maintain?", a: "The opposite. You eliminate license costs for unused features, reduce integration maintenance with standardized APIs, and avoid expensive replatforming cycles. Teams report 40% lower TCO over 3 years." },
  { q: "How do I know which modules to start with?", a: "JCP offers a composability assessment that maps your current architecture, identifies high-impact modules to decompose first, and provides a phased roadmap. Most brands start with search or checkout." },
];

/* ═══════════════════════════════════════════════════════════════════════════ */
export default function ComposableCommerce() {
  useSEO({
    title: "Composable Commerce Platform | JioCommerce",
    description: "Assemble your ideal commerce stack from best-of-breed components. Swap modules without replatforming. Lower TCO, faster innovation, zero vendor lock-in.",
    keywords: "composable commerce, MACH architecture, best of breed, headless commerce, modular commerce platform, commerce components",
  });

  return (
    <SiteLayout>
      {/* ── HERO ── */}
      <section className="relative pt-32 pb-24 overflow-hidden" style={{ background: "#FFFFFF" }}>
        <motion.div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(108,99,255,0.07) 0%, transparent 70%)", transform: "translate(-30%, -30%)" }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(54,53,241,0.06) 0%, transparent 70%)", transform: "translate(30%, 30%)" }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.8, 0.4] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }} />

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                  style={{ background: "rgba(108,99,255,0.08)", color: A2 }}>
                  <Blocks className="w-4 h-4" /> Composable Commerce
                </span>
              </motion.div>
              <motion.h1 className="font-serif text-5xl lg:text-6xl font-black leading-[1.05] mb-6" style={{ color: "#141414" }}
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: EASE }}>
                Your stack,{" "}
                <span style={{ background: "linear-gradient(135deg, #6C63FF 0%, #0057FF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  your rules
                </span>
              </motion.h1>
              <motion.p className="text-xl text-gray-500 leading-relaxed mb-8 max-w-lg"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease: EASE }}>
                Assemble best-of-breed commerce components into your ideal architecture. Swap any module without replatforming. Evolve at your pace, not your vendor's roadmap.
              </motion.p>
              <motion.div className="flex flex-wrap gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3, ease: EASE }}>
                <Link href="/contact-us">
                  <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Button className="h-13 px-8 rounded-xl font-bold text-base shadow-lg" style={{ background: A, color: "#fff" }}>
                      Get Architecture Assessment <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </motion.div>
                </Link>
                <a href="#stack">
                  <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Button variant="outline" className="h-13 px-8 rounded-xl font-semibold text-base border-2" style={{ borderColor: A, color: A }}>
                      Explore the Stack
                    </Button>
                  </motion.div>
                </a>
              </motion.div>
              <motion.div className="flex flex-wrap gap-6 mt-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                {["MACH Certified", "Open APIs", "Event-Driven", "Cloud-Native"].map((b) => (
                  <div key={b} className="flex items-center gap-2 text-sm font-medium text-gray-500">
                    <CheckCircle2 className="w-4 h-4" style={{ color: A }} /> {b}
                  </div>
                ))}
              </motion.div>
            </div>
            {/* Hero visual — composable stack builder */}
            <motion.div className="relative" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2, ease: EASE }}>
              <div className="relative rounded-3xl p-6 border shadow-2xl" style={{ background: "#FFFFFF", borderColor: "rgba(108,99,255,0.1)" }}>
                <ComposableHeroStack />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── REAL IMAGE SECTION ── */}
      <Section bg="#F7F8FA" id="overview">
        <div className="container">
          <motion.div className="text-center mb-12" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">The Composable Advantage</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Stop replatforming.{" "}
              <span style={{ color: A }}>Start composing.</span>
            </h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Monolithic platforms force you into 3-year cycles of painful migrations. Composable architecture lets you evolve continuously — replacing one capability at a time while keeping operations running.
            </p>
          </motion.div>
          <motion.div className="rounded-3xl overflow-hidden shadow-xl max-w-4xl mx-auto" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <img src={IMAGES.hero} alt="Indian developer working on composable commerce architecture at dual monitors" className="w-full h-[400px] object-cover" />
          </motion.div>
        </div>
      </Section>

      {/* ── PRINCIPLES ── */}
      <Section bg="#FFFFFF" id="principles">
        <div className="container">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Core Principles</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              How composable commerce{" "}
              <span style={{ color: A }}>works</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            {PRINCIPLES.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div key={p.title} className="flex gap-5 p-6 rounded-2xl border bg-white"
                  style={{ borderColor: "rgba(54,53,241,0.08)" }}
                  initial={cascade(i).hidden} whileInView={cascade(i).show} viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ borderColor: A, y: -3 }}>
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${A}10` }}>
                    <Icon className="w-7 h-7" style={{ color: A }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ color: "#141414" }}>{p.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ── STACK VISUALIZATION ── */}
      <Section bg="#F7F8FA" id="stack">
        <div className="container max-w-4xl">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Architecture</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              The JCP composable{" "}
              <span style={{ color: A }}>stack</span>
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              Five layers, each independently composable. Use JCP modules or bring your own.
            </p>
          </motion.div>
          <div className="space-y-4">
            {STACK_LAYERS.map((layer, i) => (
              <motion.div key={layer.layer} className="rounded-2xl border p-5 bg-white"
                style={{ borderColor: `${layer.color}30` }}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5, ease: EASE }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 rounded-full" style={{ background: layer.color }} />
                  <span className="font-bold text-sm" style={{ color: "#141414" }}>{layer.layer} Layer</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {layer.components.map((comp) => (
                    <span key={comp} className="text-xs px-3 py-1.5 rounded-lg font-medium"
                      style={{ background: `${layer.color}10`, color: layer.color }}>
                      {comp}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── ADVANTAGES ── */}
      <Section bg="#FFFFFF" id="advantages">
        <div className="container">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Business Impact</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Why enterprises choose{" "}
              <span style={{ color: A }}>composable</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ADVANTAGES.map((adv, i) => {
              const Icon = adv.icon;
              return (
                <motion.div key={adv.title} className="p-6 rounded-2xl border bg-white"
                  style={{ borderColor: "rgba(54,53,241,0.08)" }}
                  initial={spiral(i).hidden} whileInView={spiral(i).show} viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ borderColor: A, y: -4, boxShadow: "0 12px 40px rgba(0,87,255,0.08)" }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: `${A}10` }}>
                    <Icon className="w-6 h-6" style={{ color: A }} />
                  </div>
                  <h3 className="font-bold text-base mb-2" style={{ color: "#141414" }}>{adv.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-3">{adv.desc}</p>
                  <div className="text-xs font-semibold px-3 py-1 rounded-full inline-block" style={{ background: `${A}08`, color: A }}>
                    {adv.metric}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ── TEAM IMAGE + MIGRATION PATH ── */}
      <Section bg="#F7F8FA" id="migration">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div className="rounded-3xl overflow-hidden shadow-xl" initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
              <img src={IMAGES.team} alt="Indian startup team collaborating on composable commerce implementation" className="w-full h-[360px] object-cover" />
            </motion.div>
            <motion.div initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
              <span className="liquis-chapter-label block mb-3">Migration Path</span>
              <h2 className="liquis-heading-lg mb-6" style={{ color: "#141414" }}>
                From monolith to composable{" "}
                <span style={{ color: A }}>without the big bang</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                The strangler-fig pattern lets you decompose your legacy platform one service at a time. No 18-month replatforming projects. No business disruption.
              </p>
              <div className="space-y-5">
                {[
                  { step: "1", title: "Assess", desc: "Map your current architecture. Identify high-impact modules to decompose first." },
                  { step: "2", title: "Compose", desc: "Replace one capability (usually search or checkout) with a composable module." },
                  { step: "3", title: "Validate", desc: "Run the new module alongside legacy. Compare performance, cost, and velocity." },
                  { step: "4", title: "Expand", desc: "Progressively decompose remaining services. Each iteration reduces legacy surface area." },
                ].map((item, i) => (
                  <motion.div key={item.step} className="flex items-start gap-4" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm text-white" style={{ background: A }}>
                      {item.step}
                    </div>
                    <div>
                      <div className="font-bold text-sm" style={{ color: "#141414" }}>{item.title}</div>
                      <div className="text-sm text-gray-500">{item.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ── COMPARISON: MONOLITH vs COMPOSABLE ── */}
      <Section bg="#FFFFFF" id="comparison">
        <div className="container max-w-4xl">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Comparison</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Monolithic vs.{" "}
              <span style={{ color: A }}>composable</span>
            </h2>
          </motion.div>
          <motion.div className="rounded-2xl border overflow-hidden bg-white" style={{ borderColor: "rgba(54,53,241,0.1)" }}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: EASE }}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ background: "#F7F8FA" }}>
                    <th className="text-left p-4 font-bold" style={{ color: "#141414" }}>Dimension</th>
                    <th className="text-center p-4 font-bold text-gray-400">Monolithic Suite</th>
                    <th className="text-center p-4 font-bold" style={{ color: A }}>JCP Composable</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Time to add new feature", "3-6 months", "Days to weeks"],
                    ["Vendor lock-in", "High (proprietary)", "None (open APIs)"],
                    ["Upgrade cycle", "Forced annual upgrades", "Continuous, per-module"],
                    ["TCO over 3 years", "Higher (unused features)", "40% lower"],
                    ["Team autonomy", "Shared monolith bottleneck", "Independent services"],
                    ["Failure blast radius", "Entire platform", "Single module"],
                    ["Customization depth", "Limited by platform", "Unlimited (own code)"],
                    ["Multi-market flexibility", "One-size-fits-all", "Per-region composition"],
                  ].map(([dim, mono, comp], i) => (
                    <tr key={i} className="border-t" style={{ borderColor: "rgba(54,53,241,0.06)" }}>
                      <td className="p-4 font-medium text-gray-700">{dim}</td>
                      <td className="p-4 text-center text-gray-400">{mono}</td>
                      <td className="p-4 text-center font-semibold" style={{ color: A }}>{comp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* ── OFFICE IMAGE + DEVELOPER EXPERIENCE ── */}
      <Section bg="#F7F8FA" id="dx">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
              <span className="liquis-chapter-label block mb-3">Developer Experience</span>
              <h2 className="liquis-heading-lg mb-6" style={{ color: "#141414" }}>
                Built for teams that{" "}
                <span style={{ color: A }}>ship fast</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                JCP's composable architecture gives engineering teams the autonomy they need. Each service has its own repo, CI/CD pipeline, and deployment lifecycle.
              </p>
              <div className="space-y-4">
                {[
                  "Independent deployments — ship without coordinating across teams",
                  "Type-safe SDKs for every module (TypeScript, Python, Java)",
                  "Event-driven architecture with guaranteed delivery",
                  "Local development environment that mirrors production",
                  "Comprehensive API documentation with interactive playground",
                ].map((item, i) => (
                  <motion.div key={i} className="flex items-start gap-3" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                    <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: A }} />
                    <span className="text-sm text-gray-600">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div className="rounded-3xl overflow-hidden shadow-xl" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
              <img src={IMAGES.office} alt="Indian professionals working in modern tech office on composable commerce" className="w-full h-[360px] object-cover" />
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ── FAQ ── */}
      <Section bg="#FFFFFF" id="faq">
        <div className="container max-w-3xl">
          <motion.div className="text-center mb-12" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">FAQ</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>Common questions</h2>
          </motion.div>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <motion.div key={faq.q} initial={cascade(i).hidden} whileInView={cascade(i).show} viewport={{ once: true, amount: 0.1 }}
                className="p-6 rounded-2xl border"
                style={{ background: "#F7F8FA", borderColor: "rgba(54,53,241,0.08)" }}
                whileHover={{ borderColor: A }}>
                <h3 className="font-bold mb-2" style={{ color: "#141414" }}>{faq.q}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── CTA ── */}
      <section className="py-24 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #6C63FF 0%, #0057FF 60%, #8B5CF6 100%)" }}>
        <motion.div className="absolute inset-0 pointer-events-none"
          animate={{ background: ["linear-gradient(135deg, #6C63FF 0%, #0057FF 60%, #8B5CF6 100%)", "linear-gradient(225deg, #6C63FF 0%, #8B5CF6 50%, #0057FF 100%)", "linear-gradient(135deg, #6C63FF 0%, #0057FF 60%, #8B5CF6 100%)"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
        <div className="container relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6 text-white/80 border border-white/20">
              Ready to go composable?
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              Build the commerce stack you actually need
            </h2>
            <p className="text-white/70 text-xl max-w-xl mx-auto mb-10">
              Get a free architecture assessment. We'll map your current stack and show you the fastest path to composable.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact-us">
                <motion.div whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scale: 0.96 }}>
                  <Button className="bg-white font-bold px-10 h-14 rounded-xl shadow-xl text-base" style={{ color: A }}>
                    Get Assessment <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
              </Link>
              <Link href="/platform/modular-api">
                <motion.div whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scale: 0.96 }}>
                  <Button variant="outline" className="border-white/40 text-white hover:bg-white/10 font-semibold px-10 h-14 rounded-xl text-base">
                    Explore APIs <ChevronRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </SiteLayout>
  );
}
