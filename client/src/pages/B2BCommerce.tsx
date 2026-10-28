import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import SiteLayout from "@/components/SiteLayout";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Users,
  ShoppingCart,
  CreditCard,
  FileText,
  Package,
  Truck,
  BarChart3,
  Shield,
  Globe,
  ChevronRight,
  Star,
  TrendingUp,
  Layers,
  Target,
  Briefcase,
  Receipt,
  UserCheck,
  Settings,
  Warehouse,
  Clock,
} from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

/* ─── animation helpers ─────────────────────────────────────────────────── */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const A = "#0057FF";
const A2 = "#6C63FF";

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
    transition: { duration: 0.7, delay: i * 0.1, ease: EASE as any },
  },
});
const cascade = (i: number) => ({
  hidden: { opacity: 0, y: -40, scale: 0.9, rotateX: 30 },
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
  bg,
  id,
  children,
}: {
  bg: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-24" style={{ background: bg }} id={id}>
      {children}
    </section>
  );
}

/* ─── CountUp ──────────────────────────────────────────────────────────── */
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
      className="text-center"
      initial={spiral(index).hidden}
      whileInView={spiral(index).show}
      viewport={{ once: true }}
    >
      <div className="text-xl sm:text-3xl font-black mb-2" style={{ color: A }}>
        {value}
      </div>
      <div className="text-sm text-gray-500 font-medium">{label}</div>
    </motion.div>
  );
}

/* ─── Hero animated component ──────────────────────────────────────────── */
function B2BHeroDashboard() {
  const steps = [
    ["Account", "Confirm buyer eligibility and catalogue access."],
    ["Order", "Review item quantities and agreed prices."],
    ["Fulfilment", "Coordinate available stock and shipment handoffs."],
    ["Reconciliation", "Match order, invoice and payment records."],
  ];
  return (
    <div className="space-y-3">
      <div className="mb-4">
        <div className="text-sm font-bold text-[#141414]">
          Business order workflow
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Illustrative workflow · not live customer orders
        </p>
      </div>
      {steps.map(([title, description], index) => (
        <motion.div
          key={title}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex gap-3 p-4 rounded-xl border bg-gray-50"
        >
          <Building2 className="w-4 h-4 shrink-0 mt-0.5 text-blue-600" />
          <div>
            <div className="font-semibold text-sm">{title}</div>
            <p className="text-xs text-gray-500 mt-1">{description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ─── Images ───────────────────────────────────────────────────────────── */
const IMAGES = {
  hero: "/manus-storage/b2b-hero-boardroom_4818da88.webp",
  kirana: "/manus-storage/b2b-kirana-digital_7d66d5c6.jpg",
  warehouse: "/manus-storage/b2b-warehouse-tablet_ab42e1fd.jpg",
  meeting: "/manus-storage/b2b-business-meeting_27660fee.jpg",
};

/* ─── Data ─────────────────────────────────────────────────────────────── */
const CAPABILITIES = [
  {
    icon: Building2,
    title: "Business accounts",
    desc: "Organise business buyers and their catalogue access around the relationships your wholesale team manages.",
  },
  {
    icon: FileText,
    title: "Buyer-specific catalogues",
    desc: "Present the relevant assortment and agreed pricing to eligible business accounts.",
  },
  {
    icon: ShoppingCart,
    title: "Bulk ordering",
    desc: "Support business purchases with product quantities and an ordering journey suited to repeat wholesale demand.",
  },
  {
    icon: CreditCard,
    title: "Payment arrangements",
    desc: "Map the approved payment methods and account terms to the buyer journey. Confirm credit and collections responsibilities with finance.",
  },
  {
    icon: Receipt,
    title: "Invoice handoffs",
    desc: "Connect order records with the systems responsible for invoicing and reconciliation. Validate required tax fields for your selling entity.",
  },
  {
    icon: UserCheck,
    title: "Assisted purchasing",
    desc: "Plan how sales teams help buyers prepare orders, review product requirements and resolve account questions.",
  },
  {
    icon: Truck,
    title: "Shipment coordination",
    desc: "Coordinate order preparation and shipment records, including fulfilment across available stock locations.",
  },
  {
    icon: Shield,
    title: "Purchase review",
    desc: "Define the review responsibilities for account access, commercial terms and orders that need business approval.",
  },
  {
    icon: BarChart3,
    title: "Account-level review",
    desc: "Use order history and account context to review repeat purchases, fulfilment exceptions and service needs.",
  },
];

const USE_CASES = [
  {
    icon: Package,
    title: "Kirana and FMCG distribution",
    desc: "Give business buyers a digital catalogue and ordering journey, with product quantities and fulfilment responsibilities defined for the distribution model.",
    stat: "Wholesale ordering",
  },
  {
    icon: Warehouse,
    title: "Enterprise purchasing",
    desc: "Organise account eligibility, catalogue access and purchase handoffs for business buyers.",
    stat: "Account-led purchasing",
  },
  {
    icon: Globe,
    title: "International wholesale",
    desc: "Plan buyer requirements, order documentation and delivery responsibilities for the selected market.",
    stat: "Market planning",
  },
  {
    icon: Briefcase,
    title: "Franchise and dealer networks",
    desc: "Present the relevant assortment and commercial terms to participating franchise or dealer accounts.",
    stat: "Partner ordering",
  },
  {
    icon: Target,
    title: "D2C and B2B channels",
    desc: "Define which product and stock records are shared and which account, price and order rules differ between channels.",
    stat: "Channel coordination",
  },
  {
    icon: Clock,
    title: "Repeat wholesale purchases",
    desc: "Use purchase history and agreed assortment to make recurring business purchases easier to prepare and review.",
    stat: "Reorder planning",
  },
];

const FAQS = [
  {
    q: "Can we plan B2B and D2C together?",
    a: "Yes. Identify the catalogue and stock records to share, then define the account eligibility, pricing and purchase journey for business buyers. Validate the chosen workflows during implementation.",
  },
  {
    q: "How should payment terms be configured?",
    a: "Start with the terms approved by your finance team. Confirm which system owns account balances, credit decisions, invoice records and collections before connecting the buyer checkout.",
  },
  {
    q: "How do we assess an ERP connection?",
    a: "Map product identifiers, account data, stock, orders and invoice records to the source system. Confirm connector availability and test updates, failures and reconciliation for your specific ERP.",
  },
  {
    q: "What needs approval in a B2B order?",
    a: "This depends on the purchasing policy. Define which users can place orders, which commercial exceptions need review and how approval decisions reach the team responsible for fulfilment.",
  },
  {
    q: "What should a bulk-order pilot include?",
    a: "Use representative product codes, quantities and account prices. Test unavailable items, minimum quantities and order corrections so buyers understand what can be submitted.",
  },
  {
    q: "Who owns invoice and tax requirements?",
    a: "The selling business and its finance advisers determine the requirements. Confirm the invoicing system, required fields and reconciliation process for the relevant entity and jurisdiction.",
  },
  {
    q: "Where should a distributor start?",
    a: "Choose a buyer group and product assortment, confirm commercial terms, then test ordering through shipment and reconciliation before expanding to more accounts.",
  },
];

/* ═══════════════════════════════════════════════════════════════════════════ */
export default function B2BCommerce() {
  useSEO({
    title: "B2B Commerce Platform | JioCommerce",
    description:
      "Connect business buyers with relevant catalogues, account pricing, bulk ordering and fulfilment workflows.",
    keywords:
      "B2B commerce, wholesale platform, trade credit, bulk ordering, kirana distribution, enterprise procurement, B2B ecommerce India",
  });

  return (
    <SiteLayout>
      {/* ── HERO ── */}
      <section
        className="relative pt-32 pb-24 overflow-hidden"
        style={{ background: "#FFFFFF" }}
      >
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
                  style={{ background: "rgba(54,53,241,0.08)", color: A }}
                >
                  <Building2 className="w-4 h-4" /> B2B Commerce
                </span>
              </motion.div>
              <motion.h1
                className="font-serif text-5xl lg:text-6xl font-black leading-[1.05] mb-6"
                style={{ color: "#141414" }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
              >
                Wholesale at{" "}
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, #0057FF 0%, #6464FF 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  digital speed
                </span>
              </motion.h1>
              <motion.p
                className="text-xl text-gray-500 leading-relaxed mb-8 max-w-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
              >
                Connect business buyers with relevant catalogues, agreed pricing
                and bulk ordering. Coordinate the account, order and fulfilment
                workflows behind each wholesale purchase.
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
                <a href="#use-cases">
                  <motion.div
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Button
                      variant="outline"
                      className="h-13 px-8 rounded-xl font-semibold text-base border-2"
                      style={{ borderColor: A, color: A }}
                    >
                      See Use Cases
                    </Button>
                  </motion.div>
                </a>
              </motion.div>
              <motion.div
                className="flex flex-wrap gap-6 mt-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {[
                  "Business Accounts",
                  "Account Pricing",
                  "Bulk Orders",
                  "Shipment Coordination",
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
            {/* Hero visual — B2B order dashboard */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            >
              <div
                className="relative rounded-3xl p-6 border shadow-2xl"
                style={{
                  background: "#FFFFFF",
                  borderColor: "rgba(54,53,241,0.1)",
                }}
              >
                <B2BHeroDashboard />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── REAL IMAGE SECTION ── */}
      <Section bg="#F7F8FA" id="overview">
        <div className="container">
          <motion.div
            className="text-center mb-12"
            initial={fadeUp.hidden}
            whileInView={fadeUp.show}
            viewport={{ once: true }}
          >
            <span className="liquis-chapter-label block mb-3">
              Built for Business Buyers
            </span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              The buying experience your B2B customers{" "}
              <span style={{ color: A }}>actually want</span>
            </h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Business buyers need clear product availability, relevant pricing
              and a practical ordering journey. Connect those needs with the
              account and fulfilment responsibilities of your wholesale team.
            </p>
          </motion.div>
          <motion.div
            className="rounded-3xl overflow-hidden shadow-xl max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <img
              src={IMAGES.hero}
              alt="Indian business professionals in boardroom discussing B2B commerce strategy"
              className="w-full h-[400px] object-cover"
            />
          </motion.div>
        </div>
      </Section>

      {/* ── METRICS ── */}
      <Section bg="#FFFFFF" id="metrics">
        <div className="container">
          <motion.div
            className="text-center mb-14"
            initial={fadeUp.hidden}
            whileInView={fadeUp.show}
            viewport={{ once: true }}
          >
            <span className="liquis-chapter-label block mb-3">Scale</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Connect the business buying journey
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <CapabilityCard
              value="Accounts"
              label="Business buyer access"
              index={0}
            />
            <CapabilityCard
              value="Catalogues"
              label="Relevant product assortments"
              index={1}
            />
            <CapabilityCard
              value="Orders"
              label="Wholesale purchase workflow"
              index={2}
            />
            <CapabilityCard
              value="Shipments"
              label="Fulfilment handoffs"
              index={3}
            />
          </div>
        </div>
      </Section>

      {/* ── CAPABILITIES GRID ── */}
      <Section bg="#F7F8FA" id="capabilities">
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
              Everything a B2B buyer needs,{" "}
              <span style={{ color: A }}>nothing they don't</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <motion.div
                  key={cap.title}
                  className="p-6 rounded-2xl border bg-white hover:shadow-lg transition-shadow"
                  style={{ borderColor: "rgba(54,53,241,0.08)" }}
                  initial={spiral(i).hidden}
                  whileInView={spiral(i).show}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ borderColor: A, y: -4 }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${A}10` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: A }} />
                  </div>
                  <h3
                    className="font-bold text-base mb-2"
                    style={{ color: "#141414" }}
                  >
                    {cap.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {cap.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ── KIRANA IMAGE + CONTENT ── */}
      <Section bg="#FFFFFF" id="kirana">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              className="rounded-3xl overflow-hidden shadow-xl"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <img
                src={IMAGES.kirana}
                alt="Digital kirana store in India adopting B2B commerce"
                className="w-full h-[360px] object-cover"
              />
            </motion.div>
            <motion.div
              initial={fadeUp.hidden}
              whileInView={fadeUp.show}
              viewport={{ once: true }}
            >
              <span className="liquis-chapter-label block mb-3">
                India-First
              </span>
              <h2
                className="liquis-heading-lg mb-6"
                style={{ color: "#141414" }}
              >
                Digitizing India's{" "}
                <span style={{ color: A }}>wholesale backbone</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                Wholesale distribution depends on accurate product information,
                agreed commercial terms and reliable order handoffs. Give kirana
                buyers a digital path to place orders while keeping fulfilment
                and finance responsibilities clear.
              </p>
              <div className="space-y-4">
                {[
                  "Buyer access to the relevant product assortment",
                  "Order quantities and account-specific pricing",
                  "Finance ownership of payment terms and reconciliation",
                  "Stock and shipment handoffs across connected systems",
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <CheckCircle2
                      className="w-5 h-5 mt-0.5 flex-shrink-0"
                      style={{ color: A }}
                    />
                    <span className="text-sm text-gray-600">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ── USE CASES ── */}
      <Section bg="#F7F8FA" id="use-cases">
        <div className="container">
          <motion.div
            className="text-center mb-14"
            initial={fadeUp.hidden}
            whileInView={fadeUp.show}
            viewport={{ once: true }}
          >
            <span className="liquis-chapter-label block mb-3">Use Cases</span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              From kirana to enterprise,{" "}
              <span style={{ color: A }}>one platform</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {USE_CASES.map((uc, i) => {
              const Icon = uc.icon;
              return (
                <motion.div
                  key={uc.title}
                  className="p-6 rounded-2xl border bg-white"
                  style={{ borderColor: "rgba(54,53,241,0.08)" }}
                  initial={cascade(i).hidden}
                  whileInView={cascade(i).show}
                  viewport={{ once: true, amount: 0.1 }}
                  whileHover={{
                    borderColor: A,
                    y: -4,
                    boxShadow: "0 12px 40px rgba(0,87,255,0.08)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                    style={{ background: `${A}10` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: A }} />
                  </div>
                  <h3
                    className="font-bold text-base mb-2"
                    style={{ color: "#141414" }}
                  >
                    {uc.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-3">
                    {uc.desc}
                  </p>
                  <div
                    className="text-xs font-semibold px-3 py-1 rounded-full inline-block"
                    style={{ background: `${A}08`, color: A }}
                  >
                    {uc.stat}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ── WAREHOUSE IMAGE + FULFILLMENT ── */}
      <Section bg="#FFFFFF" id="fulfillment">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={fadeUp.hidden}
              whileInView={fadeUp.show}
              viewport={{ once: true }}
            >
              <span className="liquis-chapter-label block mb-3">
                Fulfillment
              </span>
              <h2
                className="liquis-heading-lg mb-6"
                style={{ color: "#141414" }}
              >
                B2B fulfillment that{" "}
                <span style={{ color: A }}>scales with demand</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                Coordinate stock availability, order preparation and shipment
                records across participating locations. Define how split
                fulfilment, missing items and shipment exceptions reach the
                buyer and support teams.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Stock location", value: "Source" },
                  { label: "Order preparation", value: "Pick" },
                  { label: "Shipment handoff", value: "Dispatch" },
                  { label: "Exception handling", value: "Review" },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    className="p-4 rounded-xl border text-center"
                    style={{
                      borderColor: "rgba(54,53,241,0.08)",
                      background: "#F7F8FA",
                    }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="text-2xl font-black" style={{ color: A }}>
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              className="rounded-3xl overflow-hidden shadow-xl"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <img
                src={IMAGES.warehouse}
                alt="Indian warehouse workers using tablet for B2B order management"
                className="w-full h-[360px] object-cover"
              />
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ── COMPARISON ── */}
      <Section bg="#F7F8FA" id="comparison">
        <div className="container max-w-4xl">
          <motion.div
            className="text-center mb-14"
            initial={fadeUp.hidden}
            whileInView={fadeUp.show}
            viewport={{ once: true }}
          >
            <span className="liquis-chapter-label block mb-3">
              Why JCP for B2B
            </span>
            <h2 className="liquis-heading-lg" style={{ color: "#141414" }}>
              Plan the <span style={{ color: A }}>operating handoffs</span>
            </h2>
          </motion.div>
          <motion.div
            className="rounded-2xl border overflow-hidden bg-white"
            style={{ borderColor: "rgba(54,53,241,0.1)" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ background: "#F7F8FA" }}>
                    <th
                      className="text-left p-4 font-bold"
                      style={{ color: "#141414" }}
                    >
                      Capability
                    </th>
                    <th
                      className="text-center p-4 font-bold"
                      style={{ color: A }}
                    >
                      Define
                    </th>
                    <th className="text-center p-4 font-bold text-gray-400">
                      Validate
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    [
                      "Buyer access",
                      "Account eligibility",
                      "Catalogue visibility",
                    ],
                    [
                      "Commercial terms",
                      "Pricing ownership",
                      "Price and quantity rules",
                    ],
                    [
                      "Purchase review",
                      "Approval responsibilities",
                      "Exception handoffs",
                    ],
                    [
                      "Fulfilment",
                      "Stock and shipment owners",
                      "Split and partial orders",
                    ],
                    [
                      "Finance",
                      "Invoice and payment records",
                      "Reconciliation cases",
                    ],
                  ].map(([feature, definition, validation]) => (
                    <tr
                      key={feature}
                      className="border-t"
                      style={{ borderColor: "rgba(54,53,241,0.06)" }}
                    >
                      <td className="p-4 text-gray-600">{feature}</td>
                      <td className="p-4 text-center text-gray-600">
                        {definition}
                      </td>
                      <td className="p-4 text-center text-gray-600">
                        {validation}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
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
              Ready to go B2B?
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              Plan your business buying experience
            </h2>
            <p className="text-white/70 text-xl max-w-xl mx-auto mb-10">
              Bring your buyer groups, catalogue requirements and order
              workflows to a focused discussion with our team.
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
                    View Pricing <ChevronRight className="ml-2 w-5 h-5" />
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
