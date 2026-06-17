import { useRef, useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import SiteLayout from "@/components/SiteLayout";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  ArrowRight, CheckCircle2, Brain, Zap, Eye, MessageSquare,
  Search, Package, ShoppingCart, Shield, Globe, ChevronRight,
  Star, TrendingUp, RefreshCw, Layers, Target, BarChart3,
  Cpu, Database, Activity, GitBranch, Bot, Sparkles,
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

/* ─── CountUp ──────────────────────────────────────────────────────────── */
function CountUp({ target, suffix, prefix = "", label, index }: { target: number; suffix: string; prefix?: string; label: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const dur = 1800;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setCount(parseFloat((target * ease).toFixed(target % 1 !== 0 ? 1 : 0)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target]);
  return (
    <motion.div ref={ref} initial={spiral(index).hidden} animate={inView ? spiral(index).show : spiral(index).hidden}
      className="text-center p-8 rounded-2xl border"
      style={{ background: `${A}06`, borderColor: `${A}20` }}
      whileHover={{ y: -8, boxShadow: `0 20px 50px ${A}25`, borderColor: A }}>
      <div className="text-5xl font-extrabold mb-2 tabular-nums" style={{ color: A }}>{prefix}{count}{suffix}</div>
      <div className="text-sm text-gray-500 font-medium">{label}</div>
    </motion.div>
  );
}

/* ─── Live Agent Simulation (Hero) ─────────────────────────────────────── */
function AgentHeroSimulation() {
  const AGENTS = [
    { name: "ZIP", domain: "Conversational Commerce", status: "active", metric: "88%", metricLabel: "Engagement" },
    { name: "JIIA", domain: "Multimodal Shopping", status: "active", metric: "40M+", metricLabel: "Images" },
    { name: "Web Grounding", domain: "Catalog Autonomy", status: "active", metric: "89%", metricLabel: "Accuracy" },
  ];
  const [activeAgent, setActiveAgent] = useState(0);
  const [actions, setActions] = useState([
    { id: 1, agent: "ZIP", action: "Resolved shopping query", time: "2s ago" },
    { id: 2, agent: "JIIA", action: "Indexed product bundle", time: "5s ago" },
    { id: 3, agent: "Web Grounding", action: "Enriched 12 SKUs", time: "8s ago" },
  ]);

  useEffect(() => {
    const id = setInterval(() => setActiveAgent(p => (p + 1) % 3), 3000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const ACTIONS_POOL = [
      { agent: "ZIP", action: "Guided purchase completion" },
      { agent: "ZIP", action: "Resolved style query" },
      { agent: "ZIP", action: "Compared 4 products" },
      { agent: "JIIA", action: "Matched visual intent" },
      { agent: "JIIA", action: "Created shoppable bundle" },
      { agent: "JIIA", action: "Indexed 200 images" },
      { agent: "Web Grounding", action: "Filled 332 attributes" },
      { agent: "Web Grounding", action: "Enriched electronics SKU" },
      { agent: "Web Grounding", action: "Verified product specs" },
    ];
    const id = setInterval(() => {
      const pick = ACTIONS_POOL[Math.floor(Math.random() * ACTIONS_POOL.length)];
      setActions(prev => [{ id: Date.now(), ...pick, time: "now" }, ...prev.slice(0, 2)]);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative rounded-3xl p-6 border shadow-2xl" style={{ background: "#FFFFFF", borderColor: `${A}10` }}>
      {/* Agent status row */}
      <div className="flex gap-3 mb-5">
        {AGENTS.map((agent, i) => (
          <motion.div key={agent.name}
            className="flex-1 p-3 rounded-xl border text-center"
            style={{ borderColor: i === activeAgent ? A : `${A}15`, background: i === activeAgent ? `${A}06` : "#FAFAFA" }}
            animate={{ scale: i === activeAgent ? 1.02 : 1 }}
            transition={{ duration: 0.3 }}>
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <motion.div className="w-2 h-2 rounded-full"
                style={{ background: "#10B981" }}
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }} />
              <span className="text-[10px] font-bold" style={{ color: "#141414" }}>{agent.name}</span>
            </div>
            <div className="text-lg font-extrabold tabular-nums" style={{ color: A }}>{agent.metric}</div>
            <div className="text-[9px] text-gray-400">{agent.metricLabel}</div>
          </motion.div>
        ))}
      </div>

      {/* Central orchestrator */}
      <div className="flex items-center justify-center mb-5">
        <motion.div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg"
          style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)` }}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
          <Bot className="w-7 h-7 text-white" />
        </motion.div>
      </div>
      <div className="text-center mb-4">
        <div className="text-xs font-bold" style={{ color: "#141414" }}>Agent Orchestrator</div>
        <div className="text-[10px] text-gray-400">3 agents active · 700K+ orders/day</div>
      </div>

      {/* Live action feed */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 mb-2">
          <Activity className="w-3 h-3" style={{ color: A }} />
          <span className="text-[10px] font-bold" style={{ color: "#141414" }}>Live Actions</span>
          <motion.span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full ml-auto"
            style={{ background: "#10B98115", color: "#059669" }}
            animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
            LIVE
          </motion.span>
        </div>
        <AnimatePresence mode="popLayout">
          {actions.map((a) => (
            <motion.div key={a.id}
              initial={{ opacity: 0, x: -20, height: 0 }}
              animate={{ opacity: 1, x: 0, height: "auto" }}
              exit={{ opacity: 0, x: 20, height: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2 p-2 rounded-lg border"
              style={{ borderColor: `${A}10`, background: "#FAFAFA" }}>
              <div className="w-5 h-5 rounded flex items-center justify-center" style={{ background: `${A}10` }}>
                <Bot className="w-3 h-3" style={{ color: A }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-semibold truncate" style={{ color: "#141414" }}>{a.action}</div>
                <div className="text-[9px] text-gray-400">{a.agent} · {a.time}</div>
              </div>
              <CheckCircle2 className="w-3 h-3 text-emerald-500 flex-shrink-0" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ─── Content arrays ───────────────────────────────────────────────────── */
const METRICS = [
  { value: 88, suffix: "%", label: "Agent Engagement (ZIP)" },
  { value: 10.7, suffix: "%", prefix: "+", label: "Revenue per Search (Vertex)" },
  { value: 89, suffix: "%", label: "Catalog Accuracy (Web Grounding)" },
  { value: 40, suffix: "M+", label: "Images Indexed (JIIA)" },
];

const AGENTS_DATA = [
  {
    name: "ZIP",
    subtitle: "Conversational Commerce Agent",
    body: "ZIP handles the entire shopping journey on AJIO through natural language. It searches, recommends, compares, and guides 2.6M+ SKUs from 12.4K sellers — achieving 88% positive engagement without human handoff.",
    metrics: ["88% engagement", "2.6M+ SKUs", "100% catalog coverage"],
    icon: MessageSquare,
    color: "#6366F1",
  },
  {
    name: "JIIA",
    subtitle: "Multimodal Shopping Agent",
    body: "JIIA uses Gemini's multimodal pipeline to understand product intent from images, text, and context simultaneously. It indexes 40M+ catalog images on JioMart, converting visual intent into shoppable bundles in a single step.",
    metrics: ["40M+ images", "Intent → bundle", "Google Cloud Next '26"],
    icon: Eye,
    color: "#8B5CF6",
  },
  {
    name: "Web Grounding",
    subtitle: "Autonomous Catalog Agent",
    body: "The Web Grounding agent crawls the open web to enrich product catalogs autonomously. It fills 332 of 382 attributes per SKU with 89% accuracy — collapsing 40 hours of manual work per 1,000 SKUs into 2 minutes.",
    metrics: ["40hr → 2min", "89% accuracy", "3 brands live"],
    icon: Globe,
    color: "#0057FF",
  },
];

const HOW_IT_WORKS = [
  { step: "01", title: "Perceive", desc: "Agents continuously ingest signals: search queries, click patterns, inventory changes, customer messages, and catalog gaps. They build real-time understanding of the commerce ecosystem.", icon: Eye },
  { step: "02", title: "Reason", desc: "Using Gemini and Vertex AI, agents evaluate options against business rules, customer preferences, and historical outcomes. They reason about trade-offs, not just pattern-match.", icon: Brain },
  { step: "03", title: "Act", desc: "Agents execute: re-ranking search results, enriching catalog entries, responding to customer queries, or flagging anomalies for human review. All actions are logged, auditable, and reversible.", icon: Zap },
  { step: "04", title: "Learn", desc: "Every interaction feeds back into the agent's context. ZIP improves fashion intent. JIIA refines bundle accuracy. Web Grounding sharpens extraction. The system compounds.", icon: RefreshCw },
];

const USE_CASES = [
  { title: "Search & Discovery", desc: "Vertex Search agents re-rank results in real time based on shopper intent, inventory availability, and margin targets. +7.4–10.7% revenue per search.", icon: Search },
  { title: "Catalog & Content", desc: "Web Grounding agents autonomously enrich product listings — extracting attributes, generating descriptions, and filling gaps from the open web. 89% accuracy.", icon: Database },
  { title: "Customer Engagement", desc: "ZIP and JIIA handle conversational commerce — from product discovery to purchase completion — without human handoff. 88% positive engagement.", icon: MessageSquare },
  { title: "Merchandising & Pricing", desc: "Agents analyze demand signals, competitor pricing, and inventory levels to recommend optimal pricing and assortment decisions in real time.", icon: TrendingUp },
  { title: "Operations & Fulfillment", desc: "Intelligent routing agents determine the optimal fulfillment node for each order based on proximity, stock levels, SLA requirements, and delivery cost.", icon: Package },
  { title: "Quality & Compliance", desc: "Monitoring agents continuously scan catalog content for policy violations, incorrect attributes, and pricing anomalies — flagging issues before they reach customers.", icon: Shield },
];

const CASE_STUDIES = [
  { brand: "AJIO", agent: "ZIP", industry: "Fashion & Lifestyle", quote: "ZIP delivers conversational AI shopping with 88% positive engagement across 100% of AJIO's 2.6M+ SKU catalog from 12.4K sellers.", metrics: ["88% engagement", "2.6M+ SKUs", "12.4K sellers"] },
  { brand: "Tira Beauty", agent: "Vertex Search", industry: "Beauty & Wellness", quote: "Vertex Search drove +7.4% revenue per search on Tira in 71 days of A/B testing. Zero-result queries dropped 53% and CTR rose 23%.", metrics: ["+7.4% revenue/search", "2.5× AOV uplift", "−53% zero-results"] },
  { brand: "Netmeds", agent: "Vertex Search + Web Grounding", industry: "Health & Pharma", quote: "Vertex Search on Netmeds drove +10.7% revenue per search in 80 days of A/B testing. Web Grounding auto-fills 332 of 382 attributes per SKU.", metrics: ["+10.7% revenue/search", "89% accuracy", "40hr → 2min"] },
  { brand: "Reliance Digital", agent: "Web Grounding", industry: "Consumer Electronics", quote: "Web Grounding on Reliance Digital delivered 35–40% faster enrichment, 75% first-pass auto-fill, and 50–64% throughput gain on the same team size.", metrics: ["75% auto-fill", "50–64% throughput", "Same team size"] },
];

const COMPARISON = [
  { feature: "Operates without per-task human input", agentic: true, traditional: false, rules: false },
  { feature: "Handles multi-step workflows end-to-end", agentic: true, traditional: false, rules: false },
  { feature: "Escalates intelligently at defined boundaries", agentic: true, traditional: false, rules: false },
  { feature: "Reasons about trade-offs", agentic: true, traditional: "partial", rules: false },
  { feature: "Multimodal understanding (text + image + context)", agentic: true, traditional: "partial", rules: false },
  { feature: "Learns from every interaction", agentic: true, traditional: true, rules: false },
  { feature: "Operates across 100+ brands simultaneously", agentic: true, traditional: false, rules: false },
  { feature: "Real-time decisioning at 350K/hr peak", agentic: true, traditional: false, rules: false },
  { feature: "Auditable action logs", agentic: true, traditional: "partial", rules: true },
  { feature: "Reversible actions", agentic: true, traditional: false, rules: true },
  { feature: "Scoped permissions per agent", agentic: true, traditional: false, rules: true },
];

const FAQS = [
  { q: "What is agentic commerce?", a: "Agentic commerce refers to AI systems that autonomously operate commerce functions — search, cataloging, customer service, pricing, and fulfillment — without requiring human input for each action. Unlike traditional AI that waits for prompts, agentic systems perceive their environment, reason about options, and execute decisions within governed boundaries." },
  { q: "How is this different from chatbots or AI assistants?", a: "Chatbots respond to questions. AI assistants help humans complete tasks. Agentic systems operate independently — they perceive context, make decisions, and take action across the commerce stack. ZIP doesn't just answer questions about products; it understands shopping intent, searches the catalog, compares options, and guides the purchase — all autonomously." },
  { q: "What level of autonomy do JCP agents have?", a: "JCP agents operate at L4 autonomy — they handle end-to-end workflows within their domain (search, catalog, customer engagement) and escalate to humans only at defined boundaries. They don't require per-task approval but operate within scoped permissions and business rules." },
  { q: "Are the agents live in production?", a: "Yes. ZIP is live on AJIO (88% engagement, 2.6M+ SKUs). JIIA is live on JioMart (40M+ images). Web Grounding is live on Netmeds, Reliance Digital, and Tira. Vertex Search is live across 5 channels. These are not demos or pilots — they handle production traffic daily." },
  { q: "What foundation models power the agents?", a: "JCP agents run on Google Cloud's Vertex AI platform, using Gemini multimodal models for understanding, Vertex Search for retrieval, and custom embeddings for domain-specific reasoning. The platform is model-agnostic at the orchestration layer, allowing model upgrades without agent redesign." },
  { q: "How do you ensure agent safety and governance?", a: "Every agent action is logged, auditable, and reversible. Agents operate within scoped permissions — ZIP can search and recommend but cannot modify pricing. Web Grounding can enrich attributes but cannot publish without review. Human escalation boundaries are defined per agent and per brand." },
  { q: "Can agents operate across multiple brands simultaneously?", a: "Yes — this is JCP's unique advantage. Because 100+ brands share a single platform, agents learn from the entire ecosystem. A search pattern discovered on Tira Beauty improves results on Netmeds. A catalog enrichment model trained on Reliance Digital applies to all electronics brands. Scale creates compounding intelligence." },
];

/* ─── Images ───────────────────────────────────────────────────────────── */
const IMG_AGENTS = "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/agentic-commerce-agents-ktRG5YRs5mieVjvVDkDcAZ.webp";
const IMG_GOVERNANCE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/agentic-commerce-governance-5QX9vCq7ZKNU4P9BEc3afA.webp";
const IMG_SCALE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/agentic-commerce-scale-EnGsHLVMqbrNjoWZd7Yiqg.webp";

/* ─── Main component ──────────────────────────────────────────────────── */
export default function AgenticCommerce() {
  useSEO({
    title: "Agentic Commerce Platform | Jio Commerce Platform",
    description: "AI agents that autonomously operate search, catalog, and customer engagement across 100+ enterprise brands. Production-proven on 700K+ orders/day.",
    keywords: "agentic commerce, AI agents for commerce, autonomous commerce, commerce AI platform, JCP agentic AI",
  });

  return (
    <SiteLayout>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden pt-24 pb-20"
        style={{ background: "linear-gradient(135deg, #F5F3FF 0%, #FFFFFF 55%, #EEF2FF 100%)" }}>
        {/* Animated blobs */}
        <motion.div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, ${A}12 0%, transparent 70%)`, transform: "translate(35%, -35%)" }}
          animate={{ scale: [1, 1.12, 1], rotate: [0, 15, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, ${A2}10 0%, transparent 70%)`, transform: "translate(-35%, 35%)" }}
          animate={{ scale: [1, 1.18, 1] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 3 }} />

        {/* Neural dots */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 16 }).map((_, i) => (
            <motion.div key={i} className="absolute w-1.5 h-1.5 rounded-full"
              style={{ background: `${A}${i % 2 === 0 ? "30" : "18"}`, left: `${5 + i * 5.8}%`, top: `${10 + (i * 19) % 80}%` }}
              animate={{ y: [0, -18, 0], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }} />
          ))}
        </div>

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                  style={{ background: `${A}10`, color: A }}>
                  <Bot className="w-4 h-4" /> Agentic Commerce
                </span>
              </motion.div>
              <motion.h1 className="font-serif text-5xl lg:text-6xl font-black leading-[1.05] mb-6" style={{ color: "#141414" }}
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: EASE }}>
                AI that doesn't just recommend.{" "}
                <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  It operates.
                </span>
              </motion.h1>
              <motion.p className="text-xl text-gray-500 leading-relaxed mb-8 max-w-lg"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease: EASE }}>
                JCP deploys autonomous AI agents that manage search, catalog, and customer interactions across 100+ enterprise brands — not as a roadmap item, but in production today. 700K+ orders per day, shaped by agents that think, act, and learn.
              </motion.p>
              <motion.div className="flex flex-wrap gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3, ease: EASE }}>
                <Link href="/contact-us">
                  <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Button className="h-13 px-8 rounded-xl font-bold text-base shadow-lg" style={{ background: A, color: "#fff" }}>
                      Talk to Us <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </motion.div>
                </Link>
                <a href="#case-studies">
                  <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Button variant="outline" className="h-13 px-8 rounded-xl font-semibold text-base border-2" style={{ borderColor: A, color: A }}>
                      See Agents in Action
                    </Button>
                  </motion.div>
                </a>
              </motion.div>
              {/* Trust badges */}
              <motion.div className="flex flex-wrap gap-6 mt-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                {["88% Agent Engagement", "40M+ Images Indexed", "Google Cloud Next '26"].map((b) => (
                  <div key={b} className="flex items-center gap-2 text-sm font-medium text-gray-500">
                    <CheckCircle2 className="w-4 h-4" style={{ color: A }} /> {b}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Hero right — live agent simulation */}
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2, ease: EASE }}>
              <AgentHeroSimulation />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── DEFINITION BLOCK ── */}
      <Section bg="#FFFFFF" id="definition">
        <div className="container max-w-4xl">
          <motion.div initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}
            className="p-10 rounded-3xl border relative overflow-hidden"
            style={{ borderColor: `${A}15`, background: `linear-gradient(135deg, ${A}03 0%, ${A2}03 100%)` }}>
            <div className="absolute top-4 left-6 text-6xl font-serif" style={{ color: `${A}15` }}>"</div>
            <blockquote className="text-xl lg:text-2xl font-medium leading-relaxed mb-6 pl-6" style={{ color: "#141414" }}>
              <strong>Agentic commerce</strong> is the shift from AI that assists to AI that autonomously operates. Where traditional AI tools wait for instructions, agentic systems perceive context, make decisions, and execute actions across the commerce stack — without human intervention at every step.
            </blockquote>
            <p className="text-gray-500 leading-relaxed pl-6">
              JCP's agents operate at L4 autonomy — they handle end-to-end workflows, escalating to humans only at defined boundaries. This isn't a demo. It's live across Reliance Retail's 100+ brands.
            </p>
          </motion.div>
        </div>
      </Section>

      {/* ── THREE AGENTS ── */}
      <Section bg="#F7F8FA" id="agents">
        <div className="container">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Production Agents</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Three agents. Live in production.{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Measurable outcomes.
              </span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto mt-4">
              Each agent operates autonomously within its domain, continuously learning from millions of daily interactions across Reliance Retail's commerce ecosystem.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {AGENTS_DATA.map((agent, i) => {
              const Icon = agent.icon;
              return (
                <motion.div key={agent.name} initial={spiral(i).hidden} whileInView={spiral(i).show} viewport={{ once: true, amount: 0.2 }}
                  className="p-8 rounded-2xl border group relative overflow-hidden"
                  style={{ background: "#FFFFFF", borderColor: `${agent.color}20` }}
                  whileHover={{ y: -12, boxShadow: `0 24px 60px ${agent.color}18`, borderColor: agent.color }}>
                  {/* Glow */}
                  <div className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity"
                    style={{ background: `radial-gradient(circle, ${agent.color} 0%, transparent 70%)`, transform: "translate(30%, -30%)" }} />
                  <motion.div className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: `${agent.color}12` }}
                    whileHover={{ scale: 1.15, rotate: 10 }}>
                    <Icon className="w-7 h-7" style={{ color: agent.color }} />
                  </motion.div>
                  <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: agent.color }}>{agent.name}</div>
                  <h3 className="font-bold text-lg mb-3" style={{ color: "#141414" }}>{agent.subtitle}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-5">{agent.body}</p>
                  <div className="flex flex-wrap gap-2">
                    {agent.metrics.map((m) => (
                      <span key={m} className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                        style={{ background: `${agent.color}10`, color: agent.color }}>{m}</span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Agents illustration */}
          <motion.div className="mt-14 rounded-3xl overflow-hidden border shadow-lg" style={{ borderColor: `${A}10` }}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <img src={IMG_AGENTS} alt="Three AI agents operating across commerce functions" className="w-full h-auto" loading="lazy" />
          </motion.div>
        </div>
      </Section>

      {/* ── HOW AGENTS WORK ── */}
      <Section bg="#FFFFFF" id="how-it-works">
        <div className="container">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Agent Architecture</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              From perception to action —{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                how agents operate
              </span>
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto mt-4">
              Unlike rule-based automation, JCP agents perceive their environment, reason about options, and take action within governed boundaries.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div key={step.step} initial={cascade(i).hidden} whileInView={cascade(i).show} viewport={{ once: true, amount: 0.2 }}
                  className="relative p-7 rounded-2xl border group"
                  style={{ background: "#FFFFFF", borderColor: `${A}10` }}
                  whileHover={{ y: -10, boxShadow: `0 24px 60px ${A}12`, borderColor: A }}>
                  <div className="text-5xl font-black mb-4 leading-none" style={{ color: `${A}08` }}>{step.step}</div>
                  <motion.div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${A}08` }}
                    whileHover={{ scale: 1.2, rotate: 10, background: `${A}15` }}>
                    <Icon className="w-6 h-6" style={{ color: A }} />
                  </motion.div>
                  <h3 className="font-bold text-base mb-2" style={{ color: "#141414" }}>{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                  {i < HOW_IT_WORKS.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 z-10" style={{ background: `${A}20` }} />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ── METRICS ── */}
      <Section bg="#F7F8FA" id="metrics">
        <div className="container">
          <motion.div className="text-center mb-12" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Production Metrics</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Agentic commerce{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>in numbers</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto mt-4">
              Real metrics from agents operating across Reliance Retail's commerce ecosystem.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {METRICS.map((m, i) => <CountUp key={m.label} target={m.value} suffix={m.suffix} prefix={m.prefix} label={m.label} index={i} />)}
          </div>
        </div>
      </Section>

      {/* ── COMPARISON TABLE ── */}
      <Section bg="#FFFFFF" id="comparison">
        <div className="container">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Agentic vs Traditional</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              From AI-assisted to{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>AI-operated</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto mt-4">
              Traditional AI tools wait for prompts. Agentic systems perceive, decide, and act — continuously.
            </p>
          </motion.div>
          <motion.div className="rounded-2xl border overflow-hidden shadow-sm" style={{ borderColor: `${A}15` }}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: EASE }}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ background: `${A}06` }}>
                    <th className="text-left p-4 font-bold" style={{ color: "#141414" }}>Capability</th>
                    <th className="text-center p-4 font-bold" style={{ color: A }}>JCP Agentic</th>
                    <th className="text-center p-4 font-bold text-gray-500">Traditional AI</th>
                    <th className="text-center p-4 font-bold text-gray-500">Rule-Based</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row, i) => (
                    <tr key={row.feature} className="border-t" style={{ borderColor: `${A}08` }}>
                      <td className="p-4 text-gray-600">{row.feature}</td>
                      <td className="p-4 text-center">
                        {row.agentic === true && <CheckCircle2 className="w-5 h-5 mx-auto text-emerald-500" />}
                      </td>
                      <td className="p-4 text-center">
                        {row.traditional === true && <CheckCircle2 className="w-5 h-5 mx-auto text-emerald-500" />}
                        {row.traditional === "partial" && <span className="text-xs font-semibold text-amber-500">Partial</span>}
                        {row.traditional === false && <span className="text-gray-300">—</span>}
                      </td>
                      <td className="p-4 text-center">
                        {row.rules === true && <CheckCircle2 className="w-5 h-5 mx-auto text-emerald-500" />}
                        {row.rules === false && <span className="text-gray-300">—</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* ── USE CASES ── */}
      <Section bg="#F7F8FA" id="use-cases">
        <div className="container">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Where Agents Operate</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Agents across the{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>commerce stack</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto mt-4">
              JCP agents don't live in a silo. They operate across every layer of commerce — from the moment a shopper searches to the moment an order is fulfilled.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {USE_CASES.map((uc, i) => {
              const Icon = uc.icon;
              return (
                <motion.div key={uc.title} initial={spiral(i).hidden} whileInView={spiral(i).show} viewport={{ once: true, amount: 0.2 }}
                  className="p-7 rounded-2xl border group"
                  style={{ background: "#FFFFFF", borderColor: `${A}08` }}
                  whileHover={{ y: -10, scale: 1.02, boxShadow: `0 24px 60px ${A}14`, borderColor: A }}>
                  <motion.div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: `${A}08` }}
                    whileHover={{ scale: 1.2, rotate: 12, background: `${A}15` }}>
                    <Icon className="w-6 h-6" style={{ color: A }} />
                  </motion.div>
                  <h3 className="font-bold text-base mb-2" style={{ color: "#141414" }}>{uc.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{uc.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ── CASE STUDIES ── */}
      <Section bg="#FFFFFF" id="case-studies">
        <div className="container">
          <motion.div className="text-center mb-14" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">Agents in Production</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Real agents. Real brands.{" "}
              <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Real outcomes.</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6">
            {CASE_STUDIES.map((cs, i) => (
              <motion.div key={cs.brand} initial={cascade(i).hidden} whileInView={cascade(i).show} viewport={{ once: true, amount: 0.2 }}
                className="p-8 rounded-2xl border relative overflow-hidden"
                style={{ background: "#FAFBFF", borderColor: `${A}12` }}
                whileHover={{ y: -8, boxShadow: `0 20px 50px ${A}12`, borderColor: A }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${A}10` }}>
                    <Sparkles className="w-5 h-5" style={{ color: A }} />
                  </div>
                  <div>
                    <div className="font-bold text-sm" style={{ color: "#141414" }}>{cs.brand}</div>
                    <div className="text-[11px] text-gray-400">{cs.industry} · {cs.agent}</div>
                  </div>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-5 italic">"{cs.quote}"</p>
                <div className="flex flex-wrap gap-2">
                  {cs.metrics.map((m) => (
                    <span key={m} className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                      style={{ background: `${A}08`, color: A }}>{m}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── PLATFORM / GOVERNANCE ── */}
      <Section bg="#F7F8FA" id="platform">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
              <div className="rounded-3xl overflow-hidden border shadow-lg" style={{ borderColor: `${A}10` }}>
                <img src={IMG_GOVERNANCE} alt="AI governance dashboard with human-in-the-loop controls" className="w-full h-auto" loading="lazy" />
              </div>
            </motion.div>
            <motion.div initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
              <span className="liquis-chapter-label block mb-4">Agentic Infrastructure</span>
              <h2 className="liquis-heading-lg mb-6" style={{ color: "#141414" }}>
                Built on Google Cloud.{" "}
                <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Governed by design.</span>
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                JCP's agentic layer runs on Vertex AI and Gemini foundation models, with enterprise-grade governance built in — not bolted on.
              </p>
              <div className="space-y-4">
                {[
                  { title: "Foundation models, not fine-tuned toys", desc: "Gemini multimodal, Vertex Search, and custom embeddings power each agent. No single point of model failure." },
                  { title: "Governed autonomy", desc: "Each agent has scoped permissions, audit trails, and human escalation boundaries. Full compliance with enterprise data policies." },
                  { title: "Shared context across 100+ brands", desc: "Agents learn from the entire Reliance Retail ecosystem. A pattern discovered on Tira improves search on Netmeds. Scale creates intelligence." },
                ].map((p, i) => (
                  <motion.div key={p.title} initial={cascade(i).hidden} whileInView={cascade(i).show} viewport={{ once: true, amount: 0.1 }}
                    className="flex gap-3 p-4 rounded-xl border"
                    style={{ background: "#FFFFFF", borderColor: `${A}10` }}
                    whileHover={{ x: 6, borderColor: A }}>
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: A }} />
                    <div>
                      <div className="font-bold text-sm mb-1" style={{ color: "#141414" }}>{p.title}</div>
                      <div className="text-sm text-gray-500 leading-relaxed">{p.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <Link href="/ai-for-commerce">
                <motion.div className="inline-flex mt-8" whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}>
                  <Button className="h-12 px-8 rounded-xl font-bold" style={{ background: A, color: "#fff" }}>
                    Explore the Platform <ChevronRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
              </Link>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ── SCALE VISUAL ── */}
      <Section bg="#FFFFFF" id="scale">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
              <span className="liquis-chapter-label block mb-4">Enterprise Scale</span>
              <h2 className="liquis-heading-lg mb-6" style={{ color: "#141414" }}>
                Proven at{" "}
                <span style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>billion-order scale</span>
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                JCP's agentic commerce platform processes 700K+ orders daily across 100+ brands in 15+ countries. The agents don't slow down at scale — they get smarter.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "700K+", label: "Orders/day" },
                  { value: "100+", label: "Brands" },
                  { value: "15+", label: "Countries" },
                  { value: "350K/hr", label: "Peak decisions" },
                ].map((s, i) => (
                  <motion.div key={s.label} initial={cascade(i).hidden} whileInView={cascade(i).show} viewport={{ once: true, amount: 0.2 }}
                    className="p-4 rounded-xl border text-center"
                    style={{ background: `${A}04`, borderColor: `${A}12` }}
                    whileHover={{ y: -4, borderColor: A }}>
                    <div className="text-2xl font-extrabold mb-1" style={{ color: A }}>{s.value}</div>
                    <div className="text-xs text-gray-500">{s.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
              <div className="rounded-3xl overflow-hidden border shadow-lg" style={{ borderColor: `${A}10` }}>
                <img src={IMG_SCALE} alt="Global scale operations with AI agents" className="w-full h-auto" loading="lazy" />
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ── FAQ ── */}
      <Section bg="#F7F8FA" id="faq">
        <div className="container max-w-3xl">
          <motion.div className="text-center mb-12" initial={fadeUp.hidden} whileInView={fadeUp.show} viewport={{ once: true }}>
            <span className="liquis-chapter-label block mb-3">FAQ</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>Common questions</h2>
          </motion.div>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <motion.div key={faq.q} initial={cascade(i).hidden} whileInView={cascade(i).show} viewport={{ once: true, amount: 0.1 }}
                className="p-6 rounded-2xl border"
                style={{ background: "#FFFFFF", borderColor: `${A}08` }}
                whileHover={{ borderColor: A }}>
                <h3 className="font-bold mb-2" style={{ color: "#141414" }}>{faq.q}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── CTA ── */}
      <section className="py-24 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${A} 0%, ${A2} 60%, #8B5CF6 100%)` }}>
        <motion.div className="absolute inset-0 pointer-events-none"
          animate={{ background: [`linear-gradient(135deg, ${A} 0%, ${A2} 60%, #8B5CF6 100%)`, `linear-gradient(225deg, ${A} 0%, #8B5CF6 50%, ${A2} 100%)`, `linear-gradient(135deg, ${A} 0%, ${A2} 60%, #8B5CF6 100%)`] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
        <div className="container relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6 text-white/80 border border-white/20">
              Ready to go agentic?
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              Your commerce should operate itself.
            </h2>
            <p className="text-white/70 text-xl max-w-xl mx-auto mb-10">
              See how JCP's agentic commerce platform can transform your operations from human-dependent to AI-operated — with governance, scale, and measurable outcomes.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact-us">
                <motion.div whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scale: 0.96 }}>
                  <Button className="bg-white font-bold px-10 h-14 rounded-xl shadow-xl text-base" style={{ color: A }}>
                    Request a Demo <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
              </Link>
              <Link href="/ai-for-commerce">
                <motion.div whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scale: 0.96 }}>
                  <Button variant="outline" className="border-white/40 text-white hover:bg-white/10 font-semibold px-10 h-14 rounded-xl text-base">
                    Read the AI Playbook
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
