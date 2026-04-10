import React, { useMemo } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

/* ═══════════════════════════════════════════════════════════════════════════
   CDN BASE
   ═══════════════════════════════════════════════════════════════════════════ */
const CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ";

/* ═══════════════════════════════════════════════════════════════════════════
   EXTENSION DATA — icons from JioCommerce, Fynd, and partner brands
   ═══════════════════════════════════════════════════════════════════════════ */
interface ExtIcon {
  name: string;
  src: string;
  bg: string; // background color for the icon tile
}

const EXTENSIONS: ExtIcon[] = [
  // Payments
  { name: "Razorpay", src: `${CDN}/razorpay_98f0cf80.webp`, bg: "#1a3c6e" },
  { name: "PayU", src: `${CDN}/payu_e022bdbc.jpg`, bg: "#ffffff" },
  { name: "Stripe", src: `${CDN}/stripe_a721254c.jpeg`, bg: "#635bff" },
  { name: "Juspay", src: `${CDN}/juspay_3dcdad90.jpg`, bg: "#ffffff" },
  { name: "GoKwik", src: `${CDN}/gokwik_dbb0de85.png`, bg: "#ffffff" },

  // Logistics
  { name: "Shiprocket", src: `${CDN}/shiprocket_c08a3e3c.png`, bg: "#ffffff" },
  { name: "Delhivery", src: `${CDN}/delhivery_acb9641a.png`, bg: "#1a2744" },
  { name: "Unicommerce", src: `${CDN}/unicommerce_a9eb2ab7.png`, bg: "#0a4d6e" },

  // CRM & ERP
  { name: "Salesforce", src: `${CDN}/salesforce_f9488b54.png`, bg: "#00a1e0" },
  { name: "SAP", src: `${CDN}/sap_e95d9dda.png`, bg: "#ffffff" },
  { name: "Zoho", src: `${CDN}/zoho_f0991252.png`, bg: "#ffffff" },
  { name: "Freshdesk", src: `${CDN}/freshdesk_fbe3b55c.jpg`, bg: "#ffffff" },

  // Marketing & Analytics
  { name: "MoEngage", src: `${CDN}/moengage_4cfb2682.jpg`, bg: "#002b5c" },
  { name: "CleverTap", src: `${CDN}/clevertap_089a7bf4.jpeg`, bg: "#ffffff" },
  { name: "Google Analytics", src: `${CDN}/google-analytics_96b7aee9.png`, bg: "#ffffff" },
  { name: "Google Ads", src: `${CDN}/googleads_b1712895.png`, bg: "#ffffff" },
  { name: "Meta Ads", src: `${CDN}/meta-ads_f6d1aea7.png`, bg: "#ffffff" },
  { name: "Dynamic Yield", src: `${CDN}/dynamicyield_4fae9826.jpeg`, bg: "#ffffff" },

  // Marketplaces
  { name: "ONDC", src: `${CDN}/ondc_40e7f379.jpg`, bg: "#ffffff" },
  { name: "Flipkart", src: `${CDN}/flipkart_ebacc553.png`, bg: "#f8e71c" },
  { name: "Myntra", src: `${CDN}/myntra_2636106d.png`, bg: "#ffffff" },
  { name: "Amazon", src: `${CDN}/amazon_fe8dbdf1.png`, bg: "#ffffff" },
  { name: "Nykaa", src: `${CDN}/nykaa_cb0bff18.png`, bg: "#ffffff" },
  { name: "Tata CLiQ", src: `${CDN}/tatacliq_cd005a6c.png`, bg: "#ffffff" },

  // Messaging
  { name: "WhatsApp Business", src: `${CDN}/whatsapp-business_b3d8845f.webp`, bg: "#25d366" },
  { name: "Twilio", src: `${CDN}/twilio_23a42ed8.png`, bg: "#ffffff" },

  // Media & AI
  { name: "Algolia", src: `${CDN}/algolia_40ca1a7c.png`, bg: "#003dff" },
  { name: "PixelBin", src: `${CDN}/pixelbin_7c226c21.jpg`, bg: "#6c3bff" },
];

/* ═══════════════════════════════════════════════════════════════════════════
   SVG PLACEHOLDER ICONS — for extensions without real logos
   ═══════════════════════════════════════════════════════════════════════════ */
interface SvgExtIcon {
  name: string;
  emoji: string;
  bg: string;
  color: string;
}

const SVG_EXTENSIONS: SvgExtIcon[] = [
  { name: "Loyalty Engine", emoji: "🎯", bg: "#ff6b35", color: "#fff" },
  { name: "AR Try-On", emoji: "👓", bg: "#8b5cf6", color: "#fff" },
  { name: "Gamification", emoji: "🎮", bg: "#ec4899", color: "#fff" },
  { name: "Reviews", emoji: "⭐", bg: "#f59e0b", color: "#fff" },
  { name: "Size Guide", emoji: "📏", bg: "#06b6d4", color: "#fff" },
  { name: "Bulk Upload", emoji: "📦", bg: "#10b981", color: "#fff" },
  { name: "Tax Engine", emoji: "🧾", bg: "#6366f1", color: "#fff" },
  { name: "Fraud Shield", emoji: "🛡️", bg: "#ef4444", color: "#fff" },
  { name: "SEO Tools", emoji: "🔍", bg: "#14b8a6", color: "#fff" },
  { name: "Email Marketing", emoji: "📧", bg: "#8b5cf6", color: "#fff" },
  { name: "SMS Gateway", emoji: "💬", bg: "#3b82f6", color: "#fff" },
  { name: "Inventory Sync", emoji: "🔄", bg: "#f97316", color: "#fff" },
  { name: "Returns Portal", emoji: "↩️", bg: "#64748b", color: "#fff" },
  { name: "Live Commerce", emoji: "📹", bg: "#dc2626", color: "#fff" },
  { name: "Coupons", emoji: "🏷️", bg: "#a855f7", color: "#fff" },
  { name: "Warehouse", emoji: "🏭", bg: "#78716c", color: "#fff" },
  { name: "Chatbot", emoji: "🤖", bg: "#0ea5e9", color: "#fff" },
  { name: "Analytics+", emoji: "📊", bg: "#22c55e", color: "#fff" },
  { name: "A/B Testing", emoji: "🧪", bg: "#e11d48", color: "#fff" },
  { name: "Subscriptions", emoji: "🔁", bg: "#7c3aed", color: "#fff" },
  { name: "Wishlist", emoji: "❤️", bg: "#f43f5e", color: "#fff" },
  { name: "Gift Cards", emoji: "🎁", bg: "#059669", color: "#fff" },
  { name: "Multi-Currency", emoji: "💱", bg: "#0284c7", color: "#fff" },
  { name: "Translations", emoji: "🌐", bg: "#4f46e5", color: "#fff" },
  { name: "PDF Invoice", emoji: "📄", bg: "#475569", color: "#fff" },
  { name: "Social Proof", emoji: "🔥", bg: "#ea580c", color: "#fff" },
  { name: "Product Bundles", emoji: "📦", bg: "#16a34a", color: "#fff" },
  { name: "Referrals", emoji: "🤝", bg: "#2563eb", color: "#fff" },
  { name: "Checkout+", emoji: "🛒", bg: "#9333ea", color: "#fff" },
  { name: "Store Locator", emoji: "📍", bg: "#dc2626", color: "#fff" },
  { name: "Push Notify", emoji: "🔔", bg: "#f59e0b", color: "#fff" },
  { name: "Abandoned Cart", emoji: "🛒", bg: "#7c3aed", color: "#fff" },
];

/* ═══════════════════════════════════════════════════════════════════════════
   TILE COMPONENT
   ═══════════════════════════════════════════════════════════════════════════ */
function IconTile({ ext }: { ext: ExtIcon }) {
  return (
    <div
      className="flex-shrink-0 w-[60px] h-[60px] sm:w-[68px] sm:h-[68px] md:w-[76px] md:h-[76px] rounded-2xl overflow-hidden flex items-center justify-center shadow-lg shadow-black/20 border border-white/10"
      style={{ backgroundColor: ext.bg }}
      title={ext.name}
    >
      <img
        src={ext.src}
        alt={ext.name}
        className="w-[80%] h-[80%] object-contain"
        loading="lazy"
      />
    </div>
  );
}

function SvgTile({ ext }: { ext: SvgExtIcon }) {
  return (
    <div
      className="flex-shrink-0 w-[60px] h-[60px] sm:w-[68px] sm:h-[68px] md:w-[76px] md:h-[76px] rounded-2xl overflow-hidden flex items-center justify-center shadow-lg shadow-black/20 border border-white/10"
      style={{ backgroundColor: ext.bg }}
      title={ext.name}
    >
      <span className="text-2xl sm:text-3xl">{ext.emoji}</span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   MARQUEE ROW — infinite horizontal scroll
   ═══════════════════════════════════════════════════════════════════════════ */
function MarqueeRow({
  items,
  direction = "left",
  speed = 40,
  blur = false,
}: {
  items: (ExtIcon | SvgExtIcon)[];
  direction?: "left" | "right";
  speed?: number;
  blur?: boolean;
}) {
  // Double the items for seamless loop
  const doubled = useMemo(() => [...items, ...items], [items]);
  const totalWidth = items.length * 88; // approximate width per tile + gap

  return (
    <div
      className={`relative overflow-hidden ${blur ? "opacity-40 blur-[1px]" : ""}`}
      style={{ maskImage: "linear-gradient(to right, transparent, black 4%, black 96%, transparent)" }}
    >
      <motion.div
        className="flex gap-3 sm:gap-4"
        animate={{
          x: direction === "left" ? [0, -totalWidth] : [-totalWidth, 0],
        }}
        transition={{
          x: {
            duration: speed,
            repeat: Infinity,
            ease: "linear",
          },
        }}
      >
        {doubled.map((ext, i) =>
          "src" in ext ? (
            <IconTile key={`${ext.name}-${i}`} ext={ext as ExtIcon} />
          ) : (
            <SvgTile key={`${ext.name}-${i}`} ext={ext as SvgExtIcon} />
          )
        )}
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   BUILD ROWS — distribute icons across 5 rows with alternating directions
   ═══════════════════════════════════════════════════════════════════════════ */
function buildRows() {
  const all: (ExtIcon | SvgExtIcon)[] = [...EXTENSIONS, ...SVG_EXTENSIONS];
  // Shuffle deterministically
  const shuffled = [...all].sort((a, b) => a.name.localeCompare(b.name));

  const rowCount = 5;
  const rows: (ExtIcon | SvgExtIcon)[][] = Array.from({ length: rowCount }, () => []);

  shuffled.forEach((item, i) => {
    rows[i % rowCount].push(item);
  });

  return rows;
}

/* ═══════════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════════════════════════ */
export function ExtensionEcosystem() {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const rows = useMemo(() => buildRows(), []);

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden py-20 md:py-28"
      style={{
        background: "linear-gradient(180deg, #020617 0%, #0a0f1e 40%, #0a0f1e 60%, #020617 100%)",
      }}
    >
      {/* Content overlay — text on top-left */}
      <div className="relative z-10 container mx-auto px-4 mb-12 md:mb-16">
        <motion.div
          className="max-w-xl"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-xs font-medium text-blue-300 tracking-wider uppercase">
              Extension Ecosystem
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.1] mb-5 tracking-tight">
            Extensions for
            <br />
            anything else
          </h2>

          <p className="text-base sm:text-lg text-slate-400 leading-relaxed mb-8 max-w-md">
            JCP offers all the essentials out of the box, but if your business calls for something extra
            you have the{" "}
            <Link
              href="/extension-ecosystem"
              className="text-blue-400 hover:text-blue-300 underline underline-offset-4 transition-colors"
            >
              JCP Extension Marketplace
            </Link>
            — with 300+ commerce extensions for whatever specialised features you might need.
          </p>

          <Link
            href="/extension-ecosystem"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 px-5 py-2.5 rounded-lg transition-colors"
          >
            Explore all extensions
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>

      {/* Scrolling icon grid */}
      <div className="relative z-0 space-y-3 sm:space-y-4">
        {rows.map((row, i) => (
          <MarqueeRow
            key={i}
            items={row}
            direction={i % 2 === 0 ? "left" : "right"}
            speed={35 + i * 5}
            blur={i === 0 || i === rows.length - 1}
          />
        ))}
      </div>

      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 pointer-events-none z-[5]">
        {/* Top fade */}
        <div
          className="absolute top-0 left-0 right-0 h-32"
          style={{ background: "linear-gradient(to bottom, #020617, transparent)" }}
        />
        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32"
          style={{ background: "linear-gradient(to top, #020617, transparent)" }}
        />
      </div>
    </section>
  );
}
