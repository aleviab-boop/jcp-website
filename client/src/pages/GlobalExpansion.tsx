import { useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import SiteLayout from "@/components/SiteLayout";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  MapPin,
  CreditCard,
  Shield,
  BarChart3,
  Truck,
  Star,
  TrendingUp,
  Package,
  Users,
  RefreshCw,
  Zap,
  Languages,
  Building2,
  DollarSign,
  FileText,
} from "lucide-react";

/* ── Illustrative market workflow ──────────────────────────────────────────────── */
function GlobalHeroDashboard() {
  const steps = [
    ["Catalogue", "Select products and adapt local content."],
    ["Checkout", "Validate currency, payment and tax requirements."],
    ["Delivery", "Confirm coverage, returns and customer support."],
    ["Pilot", "Test the full order journey before expansion."],
  ];
  return (
    <div
      className="rounded-3xl p-6 border shadow-2xl bg-white"
      style={{ borderColor: "#0D948815" }}
    >
      <div className="flex items-start justify-between gap-3 mb-5">
        <div>
          <div className="font-bold text-sm text-[#141414]">
            Market launch checklist
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Illustrative workflow · not live activity
          </p>
        </div>
        <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-gray-100 text-gray-600">
          Example
        </span>
      </div>
      <div className="space-y-3">
        {steps.map(([title, description], index) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start gap-3 p-4 rounded-xl border border-gray-200 bg-gray-50"
          >
            <span
              className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
              style={{ color: "#0D9488", background: "#0D9488" + "10" }}
            >
              {index + 1}
            </span>
            <div>
              <div className="text-sm font-semibold text-[#141414]">
                {title}
              </div>
              <p className="text-xs text-gray-500 mt-1">{description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const spiral = (i: number) => ({
  hidden: {
    opacity: 0,
    scale: 0.65,
    rotate: (i % 2 === 0 ? -1 : 1) * (14 + i * 7),
    x: i % 3 === 0 ? -70 : i % 3 === 1 ? 0 : 70,
    y: 50 + i * 8,
  },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    x: 0,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.11, ease: EASE as any },
  },
});
const cascade = (i: number) => ({
  hidden: { opacity: 0, y: -50, scale: 0.88, rotateX: 35 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: { duration: 0.6, delay: i * 0.09, ease: EASE as any },
  },
});
const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE as any } },
};

// Accent: teal/emerald — global, trustworthy
const A = "#0D9488";
const A2 = "#10B981";

function Section({
  children,
  bg = "#FFFFFF",
  id,
}: {
  children: React.ReactNode;
  bg?: string;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.12 });
  return (
    <motion.section
      ref={ref}
      id={id}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.5 }}
      className="py-24"
      style={{ background: bg }}
    >
      {children}
    </motion.section>
  );
}

function CapabilityCard({
  value,
  label,
  index,
}: {
  value: string;
  label: string;
  index: number;
}) {
  return (
    <motion.div
      initial={spiral(index).hidden}
      whileInView={spiral(index).show}
      viewport={{ once: true }}
      className="text-center p-5 sm:p-8 rounded-2xl border"
      style={{ background: "#0D948806", borderColor: "#0D948820" }}
    >
      <div
        className="text-xl sm:text-3xl font-extrabold mb-2"
        style={{ color: "#0D9488" }}
      >
        {value}
      </div>
      <div className="text-gray-500 text-sm font-medium">{label}</div>
    </motion.div>
  );
}

const FEATURES = [
  {
    icon: Languages,
    title: "Local product content",
    desc: "Plan storefront language, product information and customer messages for the target audience. Include local editorial review in the rollout.",
  },
  {
    icon: DollarSign,
    title: "Market pricing",
    desc: "Define how prices, currency presentation and promotions should work in each market. Validate the selected checkout and payment configuration.",
  },
  {
    icon: FileText,
    title: "Tax and import requirements",
    desc: "Identify tax, invoice and import obligations with qualified local advisers. Map those requirements to the systems responsible for calculation and documentation.",
  },
  {
    icon: Truck,
    title: "International fulfilment",
    desc: "Plan shipping coverage, delivery promises and return destinations with the selected logistics providers. Test the connected order handoffs.",
  },
  {
    icon: CreditCard,
    title: "Payment planning",
    desc: "Evaluate locally relevant payment options against the providers available for your entity and market. Confirm settlement, refunds and contract requirements.",
  },
  {
    icon: Shield,
    title: "Data and operational review",
    desc: "Review customer data flows, access, hosting requirements and support responsibilities as part of market readiness. Validate applicable obligations with the appropriate specialists.",
  },
];

const CAPABILITY_AREAS = [
  { value: "Content", label: "Local product information" },
  { value: "Checkout", label: "Market requirements" },
  { value: "Delivery", label: "Service coverage" },
  { value: "Support", label: "Returns and assistance" },
];

const BENEFITS = [
  "Market-specific catalogue selection",
  "Local content and message review",
  "Currency and pricing decisions",
  "Payment and refund validation",
  "Tax and import responsibility mapping",
  "Delivery and return coverage checks",
  "Customer support readiness",
  "Phased rollout with market-level review",
];

const HOW_IT_WORKS = [
  {
    icon: Globe,
    step: "01",
    title: "Define the market scope",
    desc: "Choose the audience, selling entity, product range and service area. Identify legal, payment and logistics dependencies early.",
  },
  {
    icon: Package,
    step: "02",
    title: "Prepare local content",
    desc: "Review product information, pricing and customer communications for the target market and confirm who maintains each record.",
  },
  {
    icon: Truck,
    step: "03",
    title: "Validate connected services",
    desc: "Test the chosen payment and logistics connections, including unsuccessful payment, refund, shipment and return scenarios.",
  },
  {
    icon: BarChart3,
    step: "04",
    title: "Pilot before expanding",
    desc: "Launch a controlled scope, review customer and operational issues, and use that evidence to decide the next market or category.",
  },
];

const SCENARIOS = [
  {
    title: "First international storefront",
    description:
      "A brand starts with a selected assortment, reviews local product information and validates payment, shipping and returns before taking the first orders.",
  },
  {
    title: "Regional catalogue operations",
    description:
      "A retailer separates market availability and content responsibilities while keeping product identifiers consistent for reporting and support.",
  },
];

const FAQS = [
  {
    q: "How long does a new market launch take?",
    a: "The schedule depends on the selling entity, product rules, content, payments, logistics and connected systems. Set launch milestones after reviewing the market and integration dependencies.",
  },
  {
    q: "How should currency and pricing be planned?",
    a: "Decide whether the market uses locally set prices or a conversion policy. Validate displayed prices, settlement currency, refunds and provider charges with the selected payment arrangement.",
  },
  {
    q: "What changes for international B2B?",
    a: "Review buyer eligibility, purchase documents, payment terms, invoicing and delivery responsibilities for the target market. The required workflow should be assessed against both business policy and local requirements.",
  },
  {
    q: "What should the market readiness review cover?",
    a: "Compliance depends on the business, configuration, providers and jurisdiction. Review tax, privacy, consumer protection and data handling requirements with qualified advisers before launch.",
  },
];

export default function GlobalExpansion() {
  return (
    <SiteLayout>
      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden pt-24 pb-20"
        style={{
          background:
            "linear-gradient(135deg, #F0FDFA 0%, #FFFFFF 60%, #F7F8FA 100%)",
        }}
      >
        <motion.div
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${A}10 0%, transparent 70%)`,
            transform: "translate(30%, -30%)",
          }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${A2}08 0%, transparent 70%)`,
            transform: "translate(-30%, 30%)",
          }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                  style={{ background: `${A}10`, color: A }}
                >
                  <MapPin className="w-4 h-4" /> Global Expansion
                </span>
              </motion.div>
              <motion.h1
                className="font-serif text-5xl lg:text-6xl font-black leading-[1.05] mb-6"
                style={{ color: "#141414" }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
              >
                Sell everywhere,{" "}
                <span
                  style={{
                    background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  manage from one place
                </span>
              </motion.h1>
              <motion.p
                className="text-xl text-gray-500 leading-relaxed mb-8 max-w-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
              >
                Plan each new market around local content, checkout requirements
                and delivery coverage. Connect commerce workflows with the
                services and operating responsibilities your expansion needs.
              </motion.p>
              <motion.div
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
              >
                <Link href="/contact-us">
                  <motion.div
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Button
                      className="h-13 px-8 rounded-xl font-bold text-base shadow-lg"
                      style={{ background: A, color: "#fff" }}
                    >
                      Request a Demo <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </motion.div>
                </Link>
                <Link href="/case-studies">
                  <motion.div
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Button
                      variant="outline"
                      className="h-13 px-8 rounded-xl font-semibold text-base border-2"
                      style={{ borderColor: A, color: A }}
                    >
                      See Case Studies
                    </Button>
                  </motion.div>
                </Link>
              </motion.div>
              <motion.div
                className="flex flex-wrap gap-6 mt-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {[
                  "Local Content",
                  "Market Pricing",
                  "Payment Planning",
                  "Delivery Coverage",
                ].map(b => (
                  <div
                    key={b}
                    className="flex items-center gap-2 text-sm font-medium text-gray-500"
                  >
                    <CheckCircle2 className="w-4 h-4" style={{ color: A }} />{" "}
                    {b}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Hero visual — illustrative global dashboard */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            >
              <GlobalHeroDashboard />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CAPABILITY_AREAS ── */}
      <Section bg="#F7F8FA" id="metrics">
        <div className="container">
          <motion.div
            className="text-center mb-12"
            initial={fadeUp.hidden}
            whileInView={fadeUp.show}
            viewport={{ once: true }}
          >
            <span className="liquis-chapter-label block mb-3">
              Global Reach
            </span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Commerce without{" "}
              <span
                style={{
                  background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                borders
              </span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {CAPABILITY_AREAS.map((m, i) => (
              <CapabilityCard
                key={m.label}
                value={m.value}
                label={m.label}
                index={i}
              />
            ))}
          </div>
        </div>
      </Section>

      {/* ── HOW IT WORKS ── */}
      <Section bg="#FFFFFF" id="how-it-works">
        <div className="container">
          <motion.div
            className="text-center mb-14"
            initial={fadeUp.hidden}
            whileInView={fadeUp.show}
            viewport={{ once: true }}
          >
            <span className="liquis-chapter-label block mb-3">
              How It Works
            </span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Prepare your market{" "}
              <span
                style={{
                  background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                step by step
              </span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.step}
                  initial={cascade(i).hidden}
                  whileInView={cascade(i).show}
                  viewport={{ once: true, amount: 0.2 }}
                  className="relative p-7 rounded-2xl border group"
                  style={{ background: "#FFFFFF", borderColor: `${A}15` }}
                  whileHover={{
                    y: -10,
                    boxShadow: `0 24px 60px ${A}18`,
                    borderColor: A,
                  }}
                >
                  <div
                    className="text-5xl font-black mb-4 leading-none"
                    style={{ color: `${A}12` }}
                  >
                    {step.step}
                  </div>
                  <motion.div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${A}10` }}
                    whileHover={{
                      scale: 1.2,
                      rotate: 10,
                      background: `${A}20`,
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: A }} />
                  </motion.div>
                  <h3
                    className="font-bold text-base mb-2"
                    style={{ color: "#141414" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ── FEATURES ── */}
      <Section bg="#F7F8FA" id="features">
        <div className="container">
          <motion.div
            className="text-center mb-14"
            initial={fadeUp.hidden}
            whileInView={fadeUp.show}
            viewport={{ once: true }}
          >
            <span className="liquis-chapter-label block mb-3">
              Platform Capabilities
            </span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Everything for{" "}
              <span
                style={{
                  background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                cross-border commerce
              </span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={spiral(i).hidden}
                  whileInView={spiral(i).show}
                  viewport={{ once: true, amount: 0.2 }}
                  className="p-7 rounded-2xl border group"
                  style={{ background: "#FFFFFF", borderColor: `${A}10` }}
                  whileHover={{
                    y: -10,
                    scale: 1.02,
                    boxShadow: `0 24px 60px ${A}18`,
                    borderColor: A,
                  }}
                >
                  <motion.div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: `${A}10` }}
                    whileHover={{
                      scale: 1.2,
                      rotate: 12,
                      background: `${A}20`,
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: A }} />
                  </motion.div>
                  <h3
                    className="font-bold text-base mb-2"
                    style={{ color: "#141414" }}
                  >
                    {feat.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {feat.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ── BENEFITS ── */}
      <Section bg="#FFFFFF" id="benefits">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={fadeUp.hidden}
              whileInView={fadeUp.show}
              viewport={{ once: true }}
            >
              <span className="liquis-chapter-label block mb-4">Why JCP</span>
              <h2
                className="liquis-heading-lg mb-6"
                style={{ color: "#141414" }}
              >
                Global commerce is{" "}
                <span
                  style={{
                    background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  a connected effort
                </span>
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                A new market adds decisions about assortment, content, payment,
                delivery and customer support. Bring those decisions into a
                shared rollout plan and validate the full order journey before
                extending your reach.
              </p>
              <Link href="/contact-us">
                <motion.div
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex"
                >
                  <Button
                    className="h-12 px-8 rounded-xl font-bold"
                    style={{ background: A, color: "#fff" }}
                  >
                    Talk to a Specialist <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
              </Link>
            </motion.div>
            <div className="grid grid-cols-1 gap-3">
              {BENEFITS.map((b, i) => (
                <motion.div
                  key={b}
                  initial={cascade(i).hidden}
                  whileInView={cascade(i).show}
                  viewport={{ once: true, amount: 0.1 }}
                  className="flex items-center gap-3 p-4 rounded-xl border"
                  style={{ background: "#F7F8FA", borderColor: `${A}10` }}
                  whileHover={{ x: 6, borderColor: A, background: `${A}05` }}
                >
                  <CheckCircle2
                    className="w-5 h-5 flex-shrink-0"
                    style={{ color: A }}
                  />
                  <span
                    className="text-sm font-medium"
                    style={{ color: "#141414" }}
                  >
                    {b}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ── SCENARIOS ── */}
      <Section bg="#F7F8FA" id="scenarios">
        <div className="container">
          <motion.div
            className="text-center mb-12"
            initial={fadeUp.hidden}
            whileInView={fadeUp.show}
            viewport={{ once: true }}
          >
            <span className="liquis-chapter-label block mb-3">
              Illustrative Workflows
            </span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Plan around the operational handoffs
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {SCENARIOS.map((t, i) => (
              <motion.div
                key={t.title}
                initial={spiral(i).hidden}
                whileInView={spiral(i).show}
                viewport={{ once: true, amount: 0.2 }}
                className="p-8 rounded-2xl border"
                style={{ background: "#FFFFFF", borderColor: `${A}15` }}
                whileHover={{
                  y: -8,
                  boxShadow: `0 20px 50px ${A}15`,
                  borderColor: A,
                }}
              >
                <div className="text-xs font-semibold text-gray-500 mb-4">
                  Illustrative scenario
                </div>
                <p className="text-gray-600 leading-relaxed mb-5">
                  {t.description}
                </p>
                <div>
                  <div
                    className="font-bold text-sm"
                    style={{ color: "#141414" }}
                  >
                    {t.title}
                  </div>
                  <div className="text-xs text-gray-400">Planning example</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── FAQ ── */}
      <Section bg="#FFFFFF" id="faq">
        <div className="container max-w-3xl">
          <motion.div
            className="text-center mb-12"
            initial={fadeUp.hidden}
            whileInView={fadeUp.show}
            viewport={{ once: true }}
          >
            <span className="liquis-chapter-label block mb-3">FAQ</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Common questions
            </h2>
          </motion.div>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <motion.div
                key={faq.q}
                initial={cascade(i).hidden}
                whileInView={cascade(i).show}
                viewport={{ once: true, amount: 0.1 }}
                className="p-6 rounded-2xl border"
                style={{ background: "#F7F8FA", borderColor: `${A}10` }}
                whileHover={{ borderColor: A }}
              >
                <h3 className="font-bold mb-2" style={{ color: "#141414" }}>
                  {faq.q}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── CTA ── */}
      <section
        className="py-24 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${A} 0%, ${A2} 60%, #3B82F6 100%)`,
        }}
      >
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            background: [
              `linear-gradient(135deg, ${A} 0%, ${A2} 60%, #3B82F6 100%)`,
              `linear-gradient(225deg, ${A} 0%, #3B82F6 50%, ${A2} 100%)`,
              `linear-gradient(135deg, ${A} 0%, ${A2} 60%, #3B82F6 100%)`,
            ],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6 text-white/80 border border-white/20">
              Ready to go global?
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              Plan your next market with clarity
            </h2>
            <p className="text-white/70 text-xl max-w-xl mx-auto mb-10">
              Review your target market, connected services and operational
              dependencies with our team.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact-us">
                <motion.div
                  whileHover={{ scale: 1.06, y: -3 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <Button
                    className="bg-white font-bold px-10 h-14 rounded-xl shadow-xl text-base"
                    style={{ color: A }}
                  >
                    Request a Demo <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
              </Link>
              <Link href="/pricing">
                <motion.div
                  whileHover={{ scale: 1.06, y: -3 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <Button
                    variant="outline"
                    className="border-white/40 text-white hover:bg-white/10 font-semibold px-10 h-14 rounded-xl text-base"
                  >
                    View Pricing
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
