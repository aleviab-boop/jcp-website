import { useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import SiteLayout from "@/components/SiteLayout";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Store,
  Smartphone,
  Monitor,
  ShoppingBag,
  RefreshCw,
  Users,
  BarChart3,
  Zap,
  Shield,
  Globe,
  ChevronRight,
  Star,
  Package,
  CreditCard,
  Bell,
  TrendingUp,
  Layers,
} from "lucide-react";

/* ── Illustrative workflow ──────────────────────────────────────────────────── */

function OmnichannelHeroCards() {
  const steps = [
    ["Browse", "Discover products on a storefront."],
    ["Check stock", "Use availability from connected locations."],
    ["Fulfil", "Route an order to its eligible fulfilment location."],
    ["Support", "Keep order context available for service teams."],
  ];
  return (
    <div className="space-y-3">
      <div className="flex items-start justify-between gap-3 mb-5">
        <div>
          <div className="font-bold text-sm text-[#141414]">
            Connected channel workflow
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
              style={{ color: "#0057FF", background: "#0057FF" + "10" }}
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

/* ── Animation helpers ─────────────────────────────────────────────────────── */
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

function Section({
  children,
  bg = "#FFFFFF",
  id,
  className = "",
}: {
  children: React.ReactNode;
  bg?: string;
  id?: string;
  className?: string;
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
      className={`py-24 ${className}`}
      style={{ background: bg }}
    >
      {children}
    </motion.section>
  );
}

/* ── Data ──────────────────────────────────────────────────────────────────── */
const FEATURES = [
  {
    icon: RefreshCw,
    title: "Inventory coordination",
    desc: "Connect channel stock updates with location availability and reservation rules. Review stock exceptions before they affect a customer order.",
  },
  {
    icon: Users,
    title: "Customer context",
    desc: "Bring supported customer records and order history into a shared view, with identity matching and consent considered in the design.",
  },
  {
    icon: ShoppingBag,
    title: "Store fulfilment",
    desc: "Connect online ordering with eligible store fulfilment workflows. Define pickup, shipment and return responsibilities for each participating location.",
  },
  {
    icon: CreditCard,
    title: "Pricing and promotions",
    desc: "Manage offer eligibility and channel pricing rules so teams can explain which promotions apply to a particular order.",
  },
  {
    icon: BarChart3,
    title: "Channel reporting",
    desc: "Compare order activity across connected channels and investigate differences in fulfilment, cancellations and returns.",
  },
  {
    icon: Bell,
    title: "Order communications",
    desc: "Map order milestones to customer notifications, with clear ownership of message content, delivery channels and exceptions.",
  },
];

const CAPABILITY_AREAS = [
  { value: "Stock", label: "Location availability" },
  { value: "Orders", label: "Fulfilment coordination" },
  { value: "Profiles", label: "Customer context" },
  { value: "Offers", label: "Channel eligibility" },
];

const BENEFITS = [
  "Channel stock and reservation rules",
  "Location-based order routing",
  "Customer identity and consent mapping",
  "Store pickup and handoff planning",
  "Order and return visibility",
  "Promotion eligibility across channels",
  "Existing-system integration assessment",
  "Phased channel rollout",
];

const HOW_IT_WORKS = [
  {
    icon: Store,
    step: "01",
    title: "Connect your channels",
    desc: "Map storefronts, store systems and inventory sources. Agree which system owns each record before configuring connections.",
  },
  {
    icon: RefreshCw,
    step: "02",
    title: "Coordinate stock updates",
    desc: "Define how reservations, sales, returns and transfers change available stock, including how failed updates are reconciled.",
  },
  {
    icon: Users,
    step: "03",
    title: "Bring customer context together",
    desc: "Match supported customer records and order history while preserving consent and access boundaries.",
  },
  {
    icon: BarChart3,
    step: "04",
    title: "Review the handoffs",
    desc: "Test purchase, fulfilment and return journeys across channels. Use exceptions to prioritise the next rollout phase.",
  },
];

const SCENARIOS = [
  {
    title: "Store pickup",
    description:
      "A shopper places an online order for collection. The store team checks availability, prepares the order and records the pickup handoff.",
  },
  {
    title: "Cross-channel service",
    description:
      "A customer contacts support about an online purchase. The service team uses order history and the return policy to explain the next step.",
  },
];

const FAQS = [
  {
    q: "Where should an omnichannel rollout start?",
    a: "Start with one customer journey, such as store pickup. Map the stock source, order owner, store task and customer communication, then test the handoff before extending it.",
  },
  {
    q: "How should store pickup and returns be planned?",
    a: "Confirm participating locations, reservation rules, pickup verification and return eligibility. Available workflows depend on the store systems and integrations selected for the deployment.",
  },
  {
    q: "Can we retain existing store systems?",
    a: "Assess their APIs, product identifiers, stock events and order interfaces first. Retaining a system depends on the available connection and operational requirements, rather than the hardware brand alone.",
  },
  {
    q: "How is inventory accuracy evaluated?",
    a: "Test sales, reservations, cancellations, returns and transfers against the source inventory records. Agree update expectations and an exception reconciliation process with the implementation team.",
  },
];

/* ── Animated count-up ─────────────────────────────────────────────────────── */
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
      style={{ background: "#0057FF06", borderColor: "#0057FF20" }}
    >
      <div
        className="text-xl sm:text-3xl font-extrabold mb-2"
        style={{ color: "#0057FF" }}
      >
        {value}
      </div>
      <div className="text-gray-500 text-sm font-medium">{label}</div>
    </motion.div>
  );
}

/* ── Main component ────────────────────────────────────────────────────────── */
export default function OmnichannelRetail() {
  return (
    <SiteLayout>
      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden pt-24 pb-20"
        style={{
          background:
            "linear-gradient(135deg, #F0F0FE 0%, #FFFFFF 60%, #F7F8FA 100%)",
        }}
      >
        {/* Animated blobs */}
        <motion.div
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(54,53,241,0.08) 0%, transparent 70%)",
            transform: "translate(30%, -30%)",
          }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(100,100,255,0.06) 0%, transparent 70%)",
            transform: "translate(-30%, 30%)",
          }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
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
                  style={{
                    background: "rgba(54,53,241,0.08)",
                    color: "#0057FF",
                  }}
                >
                  <Store className="w-4 h-4" /> Omnichannel Retail
                </span>
              </motion.div>
              <motion.h1
                className="font-serif text-5xl lg:text-6xl font-black leading-[1.05] mb-6"
                style={{ color: "#141414" }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
              >
                One brand,{" "}
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, #0057FF 0%, #6464FF 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  every channel
                </span>
              </motion.h1>
              <motion.p
                className="text-xl text-gray-500 leading-relaxed mb-8 max-w-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
              >
                Connect online shopping and store operations through shared
                product, stock and order workflows. Give teams the context they
                need at each customer handoff.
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
                      style={{ background: "#0057FF", color: "#fff" }}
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
                      style={{ borderColor: "#0057FF", color: "#0057FF" }}
                    >
                      See Case Studies
                    </Button>
                  </motion.div>
                </Link>
              </motion.div>
              {/* Trust badges */}
              <motion.div
                className="flex flex-wrap gap-6 mt-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {[
                  "Channel Inventory",
                  "Customer Context",
                  "Store Fulfilment",
                  "Order Visibility",
                ].map(b => (
                  <div
                    key={b}
                    className="flex items-center gap-2 text-sm font-medium text-gray-500"
                  >
                    <CheckCircle2
                      className="w-4 h-4"
                      style={{ color: "#0057FF" }}
                    />{" "}
                    {b}
                  </div>
                ))}
              </motion.div>
            </div>
            {/* Hero visual — channel diagram */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            >
              <div
                className="relative rounded-3xl p-8 border shadow-2xl"
                style={{
                  background: "#FFFFFF",
                  borderColor: "rgba(54,53,241,0.1)",
                }}
              >
                {/* Central hub */}
                <div className="flex items-center justify-center mb-6">
                  <motion.div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-xl"
                    style={{
                      background:
                        "linear-gradient(135deg, #0057FF 0%, #6464FF 100%)",
                    }}
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Layers className="w-10 h-10 text-white" />
                  </motion.div>
                </div>
                <div className="text-center mb-6">
                  <div
                    className="font-bold text-lg"
                    style={{ color: "#141414" }}
                  >
                    JCP Commerce Hub
                  </div>
                  <div className="text-sm text-gray-400">
                    All channels, one platform
                  </div>
                </div>
                {/* Channel cards with looping active highlight */}
                <OmnichannelHeroCards />
              </div>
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
              Connected Operations
            </span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Bring your channels{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #0057FF 0%, #6464FF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                together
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
              From siloed to unified{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #0057FF 0%, #6464FF 100%)",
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
                  style={{
                    background: "#FFFFFF",
                    borderColor: "rgba(54,53,241,0.1)",
                  }}
                  whileHover={{
                    y: -10,
                    boxShadow: "0 24px 60px rgba(54,53,241,0.12)",
                    borderColor: "#0057FF",
                  }}
                >
                  <div
                    className="text-5xl font-black mb-4 leading-none"
                    style={{ color: "rgba(54,53,241,0.08)" }}
                  >
                    {step.step}
                  </div>
                  <motion.div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: "rgba(54,53,241,0.08)" }}
                    whileHover={{
                      scale: 1.2,
                      rotate: 10,
                      background: "rgba(54,53,241,0.15)",
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: "#0057FF" }} />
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
                  {i < HOW_IT_WORKS.length - 1 && (
                    <div
                      className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 z-10"
                      style={{ background: "rgba(54,53,241,0.2)" }}
                    />
                  )}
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
              Everything you need to{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #0057FF 0%, #6464FF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                unify retail
              </span>
            </h2>
          </motion.div>
          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            style={{ perspective: 1200 }}
          >
            {FEATURES.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={spiral(i).hidden}
                  whileInView={spiral(i).show}
                  viewport={{ once: true, amount: 0.2 }}
                  className="p-7 rounded-2xl border group"
                  style={{
                    background: "#FFFFFF",
                    borderColor: "rgba(54,53,241,0.08)",
                  }}
                  whileHover={{
                    y: -10,
                    scale: 1.02,
                    boxShadow: "0 24px 60px rgba(54,53,241,0.14)",
                    borderColor: "#0057FF",
                  }}
                >
                  <motion.div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: "rgba(54,53,241,0.08)" }}
                    whileHover={{
                      scale: 1.2,
                      rotate: 12,
                      background: "rgba(54,53,241,0.15)",
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: "#0057FF" }} />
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
                Built for the complexity of{" "}
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, #0057FF 0%, #6464FF 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  modern retail
                </span>
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                An omnichannel journey crosses storefronts, inventory systems
                and store teams. JCP helps organise those connections around the
                customer order, with stock rules, fulfilment ownership and
                exception handling made explicit.
              </p>
              <Link href="/contact-us">
                <motion.div
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex"
                >
                  <Button
                    className="h-12 px-8 rounded-xl font-bold"
                    style={{ background: "#0057FF", color: "#fff" }}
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
                  style={{
                    background: "#F7F8FA",
                    borderColor: "rgba(54,53,241,0.08)",
                  }}
                  whileHover={{
                    x: 6,
                    borderColor: "#0057FF",
                    background: "rgba(54,53,241,0.04)",
                  }}
                >
                  <CheckCircle2
                    className="w-5 h-5 flex-shrink-0"
                    style={{ color: "#0057FF" }}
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
                style={{
                  background: "#FFFFFF",
                  borderColor: "rgba(54,53,241,0.1)",
                }}
                whileHover={{
                  y: -8,
                  boxShadow: "0 20px 50px rgba(54,53,241,0.12)",
                  borderColor: "#0057FF",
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
                style={{
                  background: "#F7F8FA",
                  borderColor: "rgba(54,53,241,0.08)",
                }}
                whileHover={{ borderColor: "#0057FF" }}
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
          background:
            "linear-gradient(135deg, #0057FF 0%, #6464FF 60%, #8B5CF6 100%)",
        }}
      >
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            background: [
              "linear-gradient(135deg, #0057FF 0%, #6464FF 60%, #8B5CF6 100%)",
              "linear-gradient(225deg, #0057FF 0%, #8B5CF6 50%, #6464FF 100%)",
              "linear-gradient(135deg, #0057FF 0%, #6464FF 60%, #8B5CF6 100%)",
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
              Ready to unify your retail?
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              Start your omnichannel journey today
            </h2>
            <p className="text-white/70 text-xl max-w-xl mx-auto mb-10">
              Map your channels, system responsibilities and rollout priorities
              with our team.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact-us">
                <motion.div
                  whileHover={{ scale: 1.06, y: -3 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <Button
                    className="bg-white font-bold px-10 h-14 rounded-xl shadow-xl text-base"
                    style={{ color: "#0057FF" }}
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
