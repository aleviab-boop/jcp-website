import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Play,
} from "lucide-react";
import "./capability-atlas.css";

type Capability = { name: string; detail: string; visual: string };
type Product = {
  id: string;
  name: string;
  category: string;
  title: string;
  status: string;
  scope: string;
  href?: string;
  capabilities: Capability[];
};

// Capability-level selection from the dated evidence register. These are not
// presented as independently confirmed launches or universal availability.
const PRODUCTS: Product[] = [
  {
    id: "jiomart",
    name: "JioMart",
    category: "Shopping & fulfilment",
    title: "More of the shopping journey, connected.",
    status: "Live in the described deployment",
    scope:
      "JioMart implementation, October 2026. Newer UCP algorithms and growth journeys are separate work in progress.",
    href: "#feature-jiomart",
    capabilities: [
      {
        name: "Local pricing",
        detail:
          "Store-level prices let the shopping experience reflect the store serving the customer.",
        visual: "Price by store",
      },
      {
        name: "Relevant offers",
        detail:
          "Cohort-based promotions and fees support different commercial experiences for different customer groups.",
        visual: "Offer by audience",
      },
      {
        name: "Delivery promises",
        detail:
          "Dynamic delivery promises bring fulfilment context into the customer journey.",
        visual: "Promise by context",
      },
      {
        name: "Inventory & checkout",
        detail:
          "Unified inventory and checkout improvements connect product availability with the buying journey.",
        visual: "Available to order",
      },
      {
        name: "Customer care",
        detail: "Self-help and refunds extend the experience beyond checkout.",
        visual: "Help after checkout",
      },
      {
        name: "Promotions & discovery",
        detail:
          "Promo wallet and sponsored placements add new ways to surface offers and products.",
        visual: "Offers in reach",
      },
    ],
  },
  {
    id: "granary",
    name: "Granary",
    category: "Grocery planning",
    title: "A closer look at every stocking decision.",
    status: "Rollout & validation",
    scope:
      "Early trade-planning features deployed; integration work continues. Replenishment is in shadow validation. Planogram training and assortment testing are ongoing.",
    href: "#feature-planning",
    capabilities: [
      {
        name: "Trade planning",
        detail:
          "Bring event plans, planned quantities, vendor funding and approvals into the planning workflow.",
        visual: "Event → quantity → approval",
      },
      {
        name: "Explainable replenishment",
        detail:
          "Review replenishment recommendations and their explanations in shadow validation against store operations.",
        visual: "Recommendation + reason",
      },
      {
        name: "Self-service planograms",
        detail:
          "A live portal supports planogram work, with training and adoption underway. Store execution tooling remains in development.",
        visual: "Plan the shelf",
      },
      {
        name: "Category & assortment",
        detail:
          "Category planning and store-assortment review are in configuration and testing, with policy sign-off pending.",
        visual: "Category → store",
      },
    ],
  },
  {
    id: "ratio",
    name: "Ratio Packs",
    category: "Factory to distribution centre",
    title: "The pack is part of every handoff.",
    status: "First Performax rollout",
    scope:
      "Released October 2026 for factory-to-DC shipments. Pack creation in SAP and Impetus remains independent.",
    href: "#feature-ratio-packs",
    capabilities: [
      {
        name: "Pack creation",
        detail:
          "Create or import packs with their component composition captured at the start of the workflow.",
        visual: "S / M / L",
      },
      {
        name: "Demand & approvals",
        detail:
          "Purchase-requisition approvals and component demand support the pack-based workflow.",
        visual: "Demand → approval",
      },
      {
        name: "Production availability",
        detail:
          "IntelliMake carries pack production and availability into the factory workflow.",
        visual: "Production → ready",
      },
      {
        name: "Quality & scanning",
        detail:
          "IntelliPack supports quality checks and scanning before shipment.",
        visual: "Check → scan",
      },
      {
        name: "Shipment & receipt",
        detail:
          "Outer-box advance shipping notices and distribution-centre receipt continue the pack journey.",
        visual: "ASN → DC receipt",
      },
    ],
  },
  {
    id: "intellihq",
    name: "IntelliHQ",
    category: "Vendor collaboration",
    title: "Three teams. One vendor workflow.",
    status: "In production",
    scope:
      "Sourcing, compliance and quality workflow in production as of October 2026. Further integration and migration work remains.",
    href: "#feature-sourcing",
    capabilities: [
      {
        name: "Vendor onboarding",
        detail:
          "Sourcing teams manage vendor onboarding in the production workflow that replaced the previous system.",
        visual: "Sourcing review",
      },
      {
        name: "Compliance reviews",
        detail:
          "Compliance teams work through review requests alongside the vendor-onboarding process.",
        visual: "Compliance review",
      },
      {
        name: "Quality reviews",
        detail:
          "Quality teams use the same operational environment for their review requests.",
        visual: "Quality review",
      },
    ],
  },
  {
    id: "pulse",
    name: "Pulse Point",
    category: "Store operations",
    title: "The tools behind the daily store routine.",
    status: "Rolling out",
    scope:
      "Fashion Factory rollout: 262 stores and 279 users onboarded in the October announcement. Training and adoption are still progressing.",
    href: "#feature-store-ops",
    capabilities: [
      {
        name: "Tasks & delegation",
        detail:
          "Assign store work and delegate responsibilities to the people carrying it out.",
        visual: "Assign → delegate",
      },
      {
        name: "Geofenced execution",
        detail:
          "Location-aware execution supports work that needs to happen at the store.",
        visual: "At the store",
      },
      {
        name: "Checklist builder",
        detail:
          "Create checklists for repeatable store activities and capture responses.",
        visual: "A repeatable routine",
      },
      {
        name: "Survey builder",
        detail: "Build surveys to collect structured input from store teams.",
        visual: "Capture store feedback",
      },
    ],
  },
  {
    id: "impetus",
    name: "Impetus",
    category: "Product lifecycle",
    title: "Product development on its new home.",
    status: "Production migration",
    scope:
      "The August 2026 migration retired Centric PLM for the documented scope. This is an established platform capability featured in the edition.",
    href: "/products/impetus",
    capabilities: [
      {
        name: "Lifecycle migration",
        detail:
          "The migrated product-development lifecycle now runs on Impetus PLM.",
        visual: "Product development → Impetus",
      },
      {
        name: "Pack-based development",
        detail:
          "The subsequent Ratio Pack workflow adds pack creation and demand handoffs to the wider Impetus story.",
        visual: "Product → pack → demand",
      },
    ],
  },
  {
    id: "studio",
    name: "Fynd Studio",
    category: "AI content creation",
    title: "Product stories, made for motion.",
    status: "Indonesia market launch",
    scope:
      "The October 2026 Indonesia announcement covers AI product videos and brand films. This does not establish availability of all Create capabilities.",
    capabilities: [
      {
        name: "Product videos",
        detail:
          "The Studio market launch brings AI product-video creation into the content portfolio.",
        visual: "Product in motion",
      },
      {
        name: "Brand films",
        detail:
          "AI brand-film creation extends the launch beyond individual product videos.",
        visual: "A brand on screen",
      },
    ],
  },
  {
    id: "storeiq",
    name: "Store IQ",
    category: "Associate assistance",
    title: "Preview: a new partner on the shop floor.",
    status: "In development",
    scope:
      "October 2026 concept and planned store testing. This preview is not a claim of a launched or deployed product.",
    capabilities: [
      {
        name: "Product explanations",
        detail:
          "The proposed WhatsApp AI partner would help associates ask relevant questions and explain products.",
        visual: "Explain the product",
      },
      {
        name: "Compare & advise",
        detail:
          "The concept includes product differences and total-cost explanations to support customer conversations.",
        visual: "Compare the options",
      },
    ],
  },
];

function ProductIllustration({
  product,
  active,
}: {
  product: Product;
  active: number;
}) {
  const cap = product.capabilities[active];
  return (
    <div
      className={`u27-atlas-art u27-atlas-art-${product.id}`}
      aria-hidden="true"
    >
      <div className="u27-atlas-art-label">
        <span>{product.name}</span>
        <span>{String(active + 1).padStart(2, "0")}</span>
      </div>
      {product.id === "jiomart" ? (
        <div className="u27-atlas-phone">
          <div className="u27-atlas-phone-top">
            JioMart<span>● ● ●</span>
          </div>
          <div className="u27-atlas-phone-banner">{cap.visual}</div>
          <div className="u27-atlas-groceries">
            <span>◒</span>
            <span>▥</span>
            <span>◓</span>
          </div>
          <div className="u27-atlas-receipt">
            <span>Store</span>
            <b>{active === 0 ? "Local price" : "Your selection"}</b>
            <span>Customer</span>
            <b>{active === 1 ? "Relevant offer" : "Shopping context"}</b>
            <span>Order</span>
            <b>{active === 4 ? "Help & refunds" : "Ready to continue"}</b>
          </div>
          <div className="u27-atlas-phone-bottom">
            {cap.name}
            <ChevronRight size={16} />
          </div>
        </div>
      ) : product.id === "granary" ? (
        <div className="u27-atlas-planning">
          <div className="u27-atlas-calendar">
            <span>PLAN</span>
            {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
              <b key={i} className={i === active + 1 ? "is-highlight" : ""}>
                {day}
              </b>
            ))}
          </div>
          <div className="u27-atlas-shelf">
            {Array.from({ length: 12 }, (_, i) => (
              <i
                key={i}
                style={{
                  height: `${35 + (i % 3) * 14}px`,
                  opacity: i % 4 === active ? 1 : 0.35,
                }}
              />
            ))}
          </div>
          <div className="u27-atlas-planning-note">
            <span>
              {active === 1 ? "SHADOW VALIDATION" : "PLANNING WORKSPACE"}
            </span>
            <strong>{cap.visual}</strong>
            <div className="u27-atlas-line" />
            <div className="u27-atlas-line short" />
          </div>
        </div>
      ) : product.id === "ratio" ? (
        <div className="u27-atlas-pack-scene">
          <div className="u27-atlas-pack">
            <div className="u27-atlas-pack-strip" />
            <b>
              RATIO
              <br />
              PACK
            </b>
            <div className="u27-atlas-sizes">
              <span>S</span>
              <span>M</span>
              <span>L</span>
            </div>
            <div className="u27-atlas-barcode" />
          </div>
          <div className="u27-atlas-route">
            {["Create", "Approve", "Make", "Check", "Receive"].map((s, i) => (
              <span key={s} className={i === active ? "is-highlight" : ""}>
                <i />
                {s}
              </span>
            ))}
          </div>
        </div>
      ) : product.id === "intellihq" ? (
        <div className="u27-atlas-vendor">
          <span className="u27-atlas-document-label">VENDOR PROFILE</span>
          <div className="u27-atlas-avatar">V</div>
          <strong>One shared review</strong>
          <div className="u27-atlas-line" />
          {["Sourcing", "Compliance", "Quality"].map((s, i) => (
            <div
              className={`u27-atlas-review ${active === i ? "is-highlight" : ""}`}
              key={s}
            >
              <span>{s}</span>
              {active === i ? <ArrowUpRight size={18} /> : <span>—</span>}
            </div>
          ))}
        </div>
      ) : product.id === "pulse" ? (
        <div className="u27-atlas-store">
          <div className="u27-atlas-store-roof">STORE OPS</div>
          <div className="u27-atlas-store-body">
            <span>{cap.visual}</span>
            {["Opening routine", "Team handover", "Store feedback"].map(
              (s, i) => (
                <div className="u27-atlas-task" key={s}>
                  <i>{i <= active ? <Check size={13} /> : null}</i>
                  <span>{s}</span>
                </div>
              )
            )}
            <div className="u27-atlas-location">
              <i />
              Store location
            </div>
          </div>
        </div>
      ) : product.id === "studio" ? (
        <div className="u27-atlas-film">
          <div className="u27-atlas-film-frame">
            <svg viewBox="0 0 220 150">
              <path
                d="M87 25h46l14 24-13 12v65H86V61L73 49z"
                fill="currentColor"
              />
              <path
                d="M97 25q13 24 26 0"
                fill="none"
                stroke="#f6f3ec"
                strokeWidth="3"
              />
            </svg>
            <Play size={24} />
            <span>{active === 0 ? "PRODUCT FILM" : "BRAND FILM"}</span>
          </div>
          <div className="u27-atlas-timeline">
            {Array.from({ length: 7 }, (_, i) => (
              <i key={i} style={{ opacity: 0.3 + i * 0.1 }} />
            ))}
            <b />
          </div>
        </div>
      ) : product.id === "storeiq" ? (
        <div className="u27-atlas-conversation">
          <span>STORE IQ / CONCEPT</span>
          <div className="u27-atlas-bubble">
            {active === 0
              ? "Help me explain this product."
              : "How do these two options compare?"}
          </div>
          <div className="u27-atlas-bubble answer">
            <strong>
              {active === 0
                ? "A clearer product conversation"
                : "Differences. Features. Total cost."}
            </strong>
            <div className="u27-atlas-line" />
            <div className="u27-atlas-line short" />
          </div>
          <div className="u27-atlas-chat-input">
            Ask about a product <ArrowUpRight size={17} />
          </div>
        </div>
      ) : (
        <div className="u27-atlas-lifecycle">
          <svg viewBox="0 0 300 190">
            <path
              d="M108 30h84l30 29-24 28-15-12v98h-66V75l-15 12-24-28z"
              fill="#e6e2d8"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M134 30q16 30 32 0M150 56v117"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4 5"
            />
            <circle cx="108" cy="30" r="5" fill="currentColor" />
            <circle cx="192" cy="30" r="5" fill="currentColor" />
            <circle cx="117" cy="173" r="5" fill="currentColor" />
          </svg>
          <span>{cap.visual}</span>
          <div className="u27-atlas-lifecycle-footer">
            <b>IMPETUS</b>
            <span>Product lifecycle</span>
          </div>
        </div>
      )}
      <span className="u27-atlas-art-caption">
        Capability illustration · sample interface
      </span>
    </div>
  );
}

export default function CapabilityAtlas() {
  const [selected, setSelected] = useState(0);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const product = PRODUCTS[selected];
  const capability = product.capabilities[active];
  return (
    <section
      className="u27-atlas"
      id="capabilities"
      aria-labelledby="capability-atlas-title"
    >
      <header className="u27-atlas-heading">
        <div>
          <span className="u27-atlas-kicker">THE CAPABILITY INDEX</span>
          <h2 id="capability-atlas-title">
            There’s more
            <br />
            inside every product.
          </h2>
        </div>
        <p>
          Explore the features, workflows and previews behind this edition.
          Select a product. Then get into the details.
          <ArrowDownRight size={32} />
        </p>
      </header>
      <div className="u27-atlas-layout">
        <nav className="u27-atlas-rail" aria-label="Choose a product">
          {PRODUCTS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected === index}
              aria-controls="capability-atlas-panel"
              onClick={() => {
                setSelected(index);
                setActive(0);
              }}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.name}</strong>
              <small>{item.capabilities.length}</small>
              <ArrowUpRight size={18} />
            </button>
          ))}
        </nav>
        <div className="u27-atlas-panel" id="capability-atlas-panel">
          <div className="u27-atlas-product-meta">
            <span>{product.category}</span>
            <span>{product.status}</span>
          </div>
          <h3>{product.title}</h3>
          <div className="u27-atlas-content">
            <div className="u27-atlas-capabilities">
              <div
                className="u27-atlas-capability-buttons"
                aria-label={`${product.name} capabilities`}
              >
                {product.capabilities.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    aria-pressed={active === index}
                    aria-controls="capability-atlas-detail"
                    onClick={() => setActive(index)}
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {item.name}
                    <ChevronRight size={16} />
                  </button>
                ))}
              </div>
              <div
                className="u27-atlas-detail"
                id="capability-atlas-detail"
                aria-live="polite"
              >
                <h4>{capability.name}</h4>
                <p>{capability.detail}</p>
              </div>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                className="u27-atlas-visual"
                key={`${product.id}-${active}`}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.2 }}
              >
                <ProductIllustration product={product} active={active} />
              </motion.div>
            </AnimatePresence>
          </div>
          <footer className="u27-atlas-scope">
            <p>{product.scope}</p>
            {product.href && (
              <a href={product.href}>
                {product.href.startsWith("#")
                  ? "Explore the demonstration"
                  : "Explore Impetus"}
                <ArrowUpRight size={17} />
              </a>
            )}
          </footer>
        </div>
      </div>
    </section>
  );
}
