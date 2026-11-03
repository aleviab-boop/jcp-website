import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  Play,
  ShoppingBag,
  Tag,
  Truck,
} from "lucide-react";
import { Link } from "wouter";
import RatioPackDemo from "./RatioPackDemo";
import {
  TradePlanningDemo,
  StoreTasksDemo,
  VendorReviewDemo,
} from "./OperationsDemos";
import "./product-showcase.css";

function Feature({
  id,
  number,
  product,
  status,
  title,
  copy,
  benefit,
  scope,
  children,
  tone = "paper",
  reverse = false,
}: {
  id: string;
  number: string;
  product: string;
  status: string;
  title: ReactNode;
  copy: string;
  benefit: string;
  scope: string;
  children: ReactNode;
  tone?: string;
  reverse?: boolean;
}) {
  const reduced = useReducedMotion();
  return (
    <section
      id={id}
      className={`u27-feature u27-feature-${tone} ${reverse ? "u27-feature-reverse" : ""}`}
      aria-labelledby={`${id}-title`}
    >
      <div className="u27-feature-top">
        <span>
          {number} / {product}
        </span>
        <span className="u27-feature-status">
          <i />
          {status}
        </span>
      </div>
      <div className="u27-feature-grid">
        <div className="u27-feature-copy">
          <h3 id={`${id}-title`}>{title}</h3>
          <p>{copy}</p>
          <div className="u27-feature-benefit">
            <ArrowUpRight size={20} />
            <p>{benefit}</p>
          </div>
          <p className="u27-feature-scope">{scope}</p>
        </div>
        <motion.div
          className="u27-feature-media"
          initial={reduced ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}

const SHOPPING = [
  {
    label: "Store-level prices",
    icon: MapPin,
    heading: "The price follows the store.",
    description:
      "Choose a store to see how a product price can vary with the shopping location.",
    choices: ["Store A", "Store B"],
    values: ["₹120", "₹110"],
    kind: "Product price",
  },
  {
    label: "Cohort offers",
    icon: Tag,
    heading: "An offer for the right audience.",
    description:
      "Change the customer cohort to see a targeted offer appear for an eligible shopper.",
    choices: ["Eligible cohort", "Other shoppers"],
    values: ["10% offer", "Regular price"],
    kind: "Promotion eligibility",
  },
  {
    label: "Delivery promises",
    icon: Truck,
    heading: "A promise that reflects context.",
    description:
      "Switch the order context to see the delivery promise change with fulfilment conditions.",
    choices: ["Context A", "Context B"],
    values: ["20–30 min", "30–40 min"],
    kind: "Illustrative delivery promise",
  },
];
function JioMartDemo() {
  const [feature, setFeature] = useState(0);
  const [choice, setChoice] = useState(0);
  const [period, setPeriod] = useState(1);
  const item = SHOPPING[feature];
  const Icon = item.icon;
  const reduced = useReducedMotion();
  return (
    <div className="u27-shop-demo">
      <div className="u27-demo-label">
        <span>JIOMART ON JCP</span>
        <span>Feature illustration · Sample data</span>
      </div>
      <div
        className="u27-shop-tabs"
        role="group"
        aria-label="Explore JioMart features"
      >
        {SHOPPING.map((item, index) => (
          <button
            key={item.label}
            aria-pressed={feature === index}
            onClick={() => {
              setFeature(index);
              setChoice(0);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="u27-shop-preview">
        <div className="u27-shop-explanation">
          <Icon size={25} />
          <h4>{item.heading}</h4>
          <p>{item.description}</p>
          <div
            className="u27-shop-context"
            role="group"
            aria-label="Change shopping context"
          >
            {item.choices.map((label, index) => (
              <button
                key={label}
                aria-pressed={choice === index}
                onClick={() => setChoice(index)}
              >
                {label}
                {choice === index && <Check size={13} />}
              </button>
            ))}
          </div>
        </div>
        <div className="u27-shop-screen" aria-live="polite">
          <div className="u27-shop-screen-top">
            <ShoppingBag size={19} />
            <span>Shopping preview</span>
          </div>
          <div className="u27-shop-product">
            <ShoppingBag size={66} strokeWidth={1} />
          </div>
          <p>Sample grocery item</p>
          <span>{item.kind}</span>
          <motion.strong
            key={`${feature}-${choice}`}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {item.values[choice]}
          </motion.strong>
          <div className="u27-shop-screen-note">
            {item.choices[choice]}
            <Check size={15} />
          </div>
        </div>
      </div>
      <div className="u27-shop-proof">
        <div>
          <span className="u27-eyebrow">ALSO IMPROVED / APP PERFORMANCE</span>
          <p>Home-screen P90 load time</p>
        </div>
        <div className="u27-shop-metric" aria-live="polite">
          <strong>
            {period ? "1.02" : "1.60"}
            <small>s</small>
          </strong>
          <div role="group" aria-label="Compare reported load times">
            <button aria-pressed={!period} onClick={() => setPeriod(0)}>
              Jul
            </button>
            <ArrowRight size={14} />
            <button aria-pressed={!!period} onClick={() => setPeriod(1)}>
              Sep
            </button>
          </div>
        </div>
      </div>
      <p className="u27-demo-footnote">
        Reported July–September 2026; JioMart status report, 7 October. This
        measurement is separate from the sample shopping illustration.
      </p>
    </div>
  );
}
function HorizonFilm() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="u27-horizon-film">
      {playing ? (
        <iframe
          src="https://www.youtube-nocookie.com/embed/HVvU_5_x-oc?autoplay=1&rel=0"
          title="Fynd Horizon product demo"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          className="u27-film-cover"
          onClick={() => setPlaying(true)}
          aria-label="Watch the Horizon product film"
        >
          <span className="u27-film-top">
            HORIZON<span>PRODUCT FILM / 02:58</span>
          </span>
          <div className="u27-film-mirror">
            <span>
              Virtual
              <br />
              try-on.
            </span>
            <i />
            <div>
              <Play size={22} fill="currentColor" />
              Watch the demo
            </div>
          </div>
          <span className="u27-film-bottom">
            A closer look at the in-store experience
            <ArrowUpRight size={20} />
          </span>
        </button>
      )}
      <a
        href="https://www.youtube.com/watch?v=HVvU_5_x-oc"
        target="_blank"
        rel="noreferrer"
      >
        Open the original Fynd demo
        <ArrowUpRight size={14} />
      </a>
    </div>
  );
}
export default function ProductShowcase() {
  return (
    <div className="u27-product-showcase" id="showcase">
      <header className="u27-showcase-intro">
        <span className="u27-eyebrow">THE SHOWCASE / EDITION 01</span>
        <div>
          <h2>
            Here’s what
            <br />
            we’ve been building.
          </h2>
          <p>
            New workflows. Expanded capabilities.
            <br />
            Explore the products and try the features.
          </p>
        </div>
        <nav aria-label="Featured products">
          {[
            { id: "ratio-packs", label: "Ratio Packs" },
            { id: "jiomart", label: "JioMart" },
            { id: "planning", label: "Granary" },
            { id: "store-ops", label: "Pulse Point" },
            { id: "sourcing", label: "IntelliHQ" },
            { id: "horizon", label: "Horizon" },
          ].map((item, index) => (
            <a key={item.id} href={`#feature-${item.id}`}>
              <span>0{index + 1}</span>
              {item.label}
              <ArrowUpRight size={14} />
            </a>
          ))}
        </nav>
      </header>
      <Feature
        id="feature-ratio-packs"
        number="01"
        product="IMPETUS · INTELLIMAKE · INTELLIPACK"
        status="Rolling out"
        title={
          <>
            One pack.
            <br />
            Every handoff.
          </>
        }
        copy="Create ratio packs, approve component demand, track production and carry pack details through quality checks to distribution-centre receipt."
        benefit="Pack information stays visible across the factory-to-DC workflow."
        scope="Released 16 October. First rollout: Performax, factory-to-DC shipments. SAP and Impetus pack creation remain separate."
        tone="blue"
      >
        <RatioPackDemo />
      </Feature>
      <Feature
        id="feature-jiomart"
        number="02"
        product="JIOMART ON JCP"
        status="Available in JioMart"
        title={
          <>
            Same app.
            <br />
            More relevant
            <br />
            shopping.
          </>
        }
        copy="Store-level prices. Offers for customer cohorts. Delivery promises that reflect the shopping context. Explore the capabilities behind the JioMart experience."
        benefit="Business teams can tailor the offer to the store and the shopper."
        scope="Live in the reviewed JioMart implementation. The pricing, offers and timings in the feature illustration are examples."
        reverse
      >
        <JioMartDemo />
      </Feature>
      <Feature
        id="feature-planning"
        number="03"
        product="GRANARY / TRADE PLANNING"
        status="Rolling out"
        title={
          <>
            Plan the event.
            <br />
            Bring the details.
          </>
        }
        copy="Bring event quantities, vendor funding and approvals into the trade-planning workflow. Explore how each part contributes to a plan."
        benefit="Planning teams can capture the commercial details and approvals together."
        scope="Initial features deployed. Further builds and integrations continue; automatic promotion activation is not presented as live."
        tone="sand"
      >
        <TradePlanningDemo />
      </Feature>
      <Feature
        id="feature-store-ops"
        number="04"
        product="PULSE POINT / STORE-OPS 360"
        status="Rolling out"
        title={
          <>
            Assign it.
            <br />
            Check it.
            <br />
            Follow it through.
          </>
        }
        copy="Delegate store tasks, guide execution with checklists and capture follow-up with surveys. Try assigning a task and completing its checklist."
        benefit="Store teams get a structured way to assign work and record execution."
        scope="Fashion Factory rollout: 262 stores, 279 users onboarded, reported 9 October. Training and adoption continue; these are not active-usage counts."
        reverse
      >
        <StoreTasksDemo />
      </Feature>
      <Feature
        id="feature-sourcing"
        number="05"
        product="INTELLIHQ / VENDOR ONBOARDING"
        status="Available in deployed scope"
        title={
          <>
            Three teams.
            <br />
            One onboarding
            <br />
            workflow.
          </>
        }
        copy="Sourcing, Compliance and Quality teams now handle vendor onboarding and review requests on IntelliHQ. Explore the work each team brings to the process."
        benefit="Participating teams handle onboarding and review requests in a shared production platform."
        scope="Production replacement reported 21 October. Some integrations and migration work remain in progress."
        tone="sand"
      >
        <VendorReviewDemo />
      </Feature>
      <aside className="u27-plm-note">
        <span className="u27-eyebrow">ALSO IN PRODUCTION / IMPETUS PLM</span>
        <h3>
          Product development,
          <br />
          now on Impetus.
        </h3>
        <div>
          <p>
            The product-development lifecycle migrated to Impetus and the
            previous Centric PLM was retired in the reported scope.
          </p>
          <Link href="/products/impetus">
            Explore Impetus
            <ArrowUpRight size={17} />
          </Link>
          <small>Production migration · August 2026</small>
        </div>
      </aside>
      <Feature
        id="feature-horizon"
        number="06"
        product="HORIZON / IN-STORE VIRTUAL TRY-ON"
        status="Preview"
        title={
          <>
            See the style.
            <br />
            Try the experience.
          </>
        }
        copy="Watch the Horizon product demo to explore virtual try-on in the store. A working demonstration of a new way to discover apparel."
        benefit="Shoppers can explore how a style could look as part of the discovery experience."
        scope="Demonstration and proof-of-concept stage. Broad store deployment is not established."
        tone="dark"
      >
        <HorizonFilm />
      </Feature>
    </div>
  );
}
