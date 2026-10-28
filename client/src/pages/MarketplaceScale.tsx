import { useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import SiteLayout from "@/components/SiteLayout";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Users,
  BarChart3,
  Zap,
  Store,
  CreditCard,
  Shield,
  TrendingUp,
  Package,
  Star,
  Layers,
  RefreshCw,
  Bell,
  ChevronRight,
  Award,
  Truck,
} from "lucide-react";

/* ── Illustrative marketplace workflow ─────────────────────────────────────────────────── */
function MarketplaceHeroDashboard() {
  const steps = [
    ["Onboard", "Review seller details and operating terms."],
    ["List", "Check product content and availability."],
    ["Fulfil", "Assign seller responsibilities for each order."],
    ["Reconcile", "Review fees, returns and settlement records."],
  ];
  return (
    <div
      className="rounded-3xl p-6 border shadow-2xl bg-white"
      style={{ borderColor: "#7C3AED15" }}
    >
      <div className="flex items-start justify-between gap-3 mb-5">
        <div>
          <div className="font-bold text-sm text-[#141414]">
            Seller-to-order workflow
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
              style={{ color: "#7C3AED", background: "#7C3AED" + "10" }}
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

// Accent colour for this page: violet/purple
const A = "#7C3AED";
const A2 = "#A855F7";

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
      style={{ background: "#7C3AED06", borderColor: "#7C3AED20" }}
    >
      <div
        className="text-xl sm:text-3xl font-extrabold mb-2"
        style={{ color: "#7C3AED" }}
      >
        {value}
      </div>
      <div className="text-gray-500 text-sm font-medium">{label}</div>
    </motion.div>
  );
}

const FEATURES = [
  {
    icon: Store,
    title: "Seller onboarding",
    desc: "Organise seller registration, business information and approval steps before a seller begins listing products.",
  },
  {
    icon: CreditCard,
    title: "Commission rules",
    desc: "Define how marketplace fees are calculated and how cancellations, returns and adjustments affect reconciliation.",
  },
  {
    icon: Package,
    title: "Catalogue governance",
    desc: "Set listing requirements for product attributes, images and availability. Assign review ownership when submitted content needs correction.",
  },
  {
    icon: BarChart3,
    title: "Seller reporting",
    desc: "Review order activity, fulfilment exceptions and returns by seller to guide operational follow-up.",
  },
  {
    icon: Shield,
    title: "Trust and review workflows",
    desc: "Document seller eligibility, policy checks and escalation responsibilities. Keep decisions about disputed orders visible to the relevant teams.",
  },
  {
    icon: Truck,
    title: "Fulfilment coordination",
    desc: "Connect seller locations, order routing and supported delivery services. Confirm serviceability and handoff rules before launch.",
  },
];

const CAPABILITY_AREAS = [
  { value: "Sellers", label: "Onboarding workflow" },
  { value: "Listings", label: "Catalogue governance" },
  { value: "Orders", label: "Seller responsibilities" },
  { value: "Fees", label: "Settlement planning" },
];

const BENEFITS = [
  "Seller registration and review",
  "Listing requirements by category",
  "Commission and adjustment rules",
  "Seller-level order visibility",
  "Return and dispute responsibilities",
  "Seller portal journey planning",
  "Supported logistics connections",
  "Reconciliation exception ownership",
];

const HOW_IT_WORKS = [
  {
    icon: Users,
    step: "01",
    title: "Define seller participation",
    desc: "Establish seller eligibility, required documents and approval ownership for the categories you plan to launch.",
  },
  {
    icon: Package,
    step: "02",
    title: "Prepare the catalogue",
    desc: "Map product attributes, seller offers and content review steps so listings meet your marketplace rules.",
  },
  {
    icon: CreditCard,
    step: "03",
    title: "Agree the money flow",
    desc: "Document commissions, refund adjustments and settlement responsibilities, including which payment systems participate.",
  },
  {
    icon: BarChart3,
    step: "04",
    title: "Pilot the full order cycle",
    desc: "Test a listing, purchase, shipment, return and reconciliation with a selected seller group before expanding participation.",
  },
];

const SCENARIOS = [
  {
    title: "Category-led marketplace",
    description:
      "A specialist retailer introduces partner sellers in a new category. The first pilot checks listing quality, seller fulfilment and return ownership.",
  },
  {
    title: "Seller reconciliation",
    description:
      "A marketplace operations team reviews an order with a partial return, checks the applicable fee rules and investigates the settlement adjustment.",
  },
];

const FAQS = [
  {
    q: "What should we decide before onboarding sellers?",
    a: "Define seller eligibility, listing standards, fulfilment responsibility, customer support ownership and settlement terms. These decisions shape the configuration and connected systems.",
  },
  {
    q: "Can commission policies vary by seller or category?",
    a: "Describe the fee rules and adjustment cases your business needs, then validate them against the selected commission configuration. Include cancellations and partial returns in the test cases.",
  },
  {
    q: "How should seller risk be managed?",
    a: "Agree the checks, review queues and escalation owners for your marketplace. Risk policies and legal review remain business responsibilities; do not rely on an assumed automatic approval or suspension process.",
  },
  {
    q: "Can a marketplace serve business buyers?",
    a: "A business marketplace needs account eligibility, buyer-specific catalogues, order quantities and invoicing requirements. Evaluate those workflows alongside the seller model and payment arrangements.",
  },
];

export default function MarketplaceScale() {
  return (
    <SiteLayout>
      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden pt-24 pb-20"
        style={{
          background:
            "linear-gradient(135deg, #F5F3FF 0%, #FFFFFF 60%, #F7F8FA 100%)",
        }}
      >
        <motion.div
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${A}12 0%, transparent 70%)`,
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
                  <Globe className="w-4 h-4" /> Marketplace Scale
                </span>
              </motion.div>
              <motion.h1
                className="font-serif text-5xl lg:text-6xl font-black leading-[1.05] mb-6"
                style={{ color: "#141414" }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
              >
                Power your{" "}
                <span
                  style={{
                    background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  marketplace at any scale
                </span>
              </motion.h1>
              <motion.p
                className="text-xl text-gray-500 leading-relaxed mb-8 max-w-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
              >
                Build a marketplace around clear seller participation, catalogue
                standards and order responsibilities. Connect the listing,
                fulfilment and reconciliation workflows your operating model
                needs.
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
                  "Seller Onboarding",
                  "Catalogue Rules",
                  "Order Coordination",
                  "Reconciliation",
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
            {/* Hero visual — illustrative marketplace dashboard */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            >
              <MarketplaceHeroDashboard />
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
              Marketplace Operations
            </span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              The workflows behind{" "}
              <span
                style={{
                  background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                marketplace success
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
              Launch your marketplace{" "}
              <span
                style={{
                  background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                in four steps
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
              Everything to run a{" "}
              <span
                style={{
                  background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                world-class marketplace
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
                Infrastructure built for{" "}
                <span
                  style={{
                    background: `linear-gradient(135deg, ${A} 0%, ${A2} 100%)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  marketplace complexity
                </span>
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Marketplace operations depend on coordinated work between
                sellers, customers and the platform team. Define those
                responsibilities around product listings, order handoffs,
                returns and settlement exceptions.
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
              Connect sellers, orders and fulfilment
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
          background: `linear-gradient(135deg, ${A} 0%, ${A2} 60%, #0057FF 100%)`,
        }}
      >
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            background: [
              `linear-gradient(135deg, ${A} 0%, ${A2} 60%, #0057FF 100%)`,
              `linear-gradient(225deg, ${A} 0%, #0057FF 50%, ${A2} 100%)`,
              `linear-gradient(135deg, ${A} 0%, ${A2} 60%, #0057FF 100%)`,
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
              Ready to build your marketplace?
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              Launch your marketplace on JCP
            </h2>
            <p className="text-white/70 text-xl max-w-xl mx-auto mb-10">
              Define your seller model, launch categories and operational
              responsibilities, then plan a focused marketplace pilot.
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
