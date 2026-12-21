import { useEffect, useState } from "react";
import { Link } from "wouter";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Boxes,
  Brain,
  ChevronRight,
  Layers,
  Network,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import { portfolioHub } from "@/content/commerceResources";
import { useSEO } from "@/hooks/useSEO";

const CDN =
  "https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ";
const stageStories = [
  {
    icon: BarChart3,
    label: "Plan",
    heading: "See what comes next.\nKnow where to begin.",
    description:
      "Bring customer signals, store intelligence and business context into the decisions that shape your next collection, campaign or retail investment.",
    image: `${CDN}/ai-demand-forecasting-R8vS39VpBKrLd9ZnnU5hjK.webp`,
    alt: "Illustration of a connected retail analytics workspace",
    caption: "Customer understanding → Retail decisions",
    tags: ["Retail intelligence", "Customer profiles", "Campaign planning"],
  },
  {
    icon: Layers,
    label: "Buy & Make",
    heading: "Turn your next idea\ninto your next collection.",
    description:
      "Connect design and sourcing with the product information your channels need. Carry the details from the first concept through to a catalog ready to sell.",
    image: `${CDN}/channel-catalog-dCwZNo66oMfvLAdgqc9H22.webp`,
    alt: "Illustration of product catalog and merchandising workflows",
    caption: "Product creation → Commerce-ready catalogs",
    tags: ["Design & sourcing", "Product information", "Made-to-order"],
  },
  {
    icon: Truck,
    label: "Move",
    heading: "Keep every order\nmoving forward.",
    description:
      "Coordinate what happens after the sale. Connect order decisions, warehouse execution and delivery operations so teams can manage each handoff.",
    image: `${CDN}/wms-hero-76kiHQChUnMEtuPUE7t2e4.webp`,
    alt: "Illustration of warehouse inventory and fulfillment operations",
    caption: "Order orchestration → Fulfillment → Delivery",
    tags: ["Order management", "Warehouse operations", "Transport"],
  },
  {
    icon: ShoppingBag,
    label: "Sell",
    heading: "Meet your customers.\nOn every channel.",
    description:
      "Build the journeys your customers use, from online discovery and business buying to store checkout. Connect each experience with the operation behind it.",
    image: `${CDN}/channel-instore-PPChmsRRdLG8wjc38vnMSt.webp`,
    alt: "Illustration of connected in-store commerce",
    caption: "Online storefronts ↔ Connected stores",
    tags: ["Digital commerce", "In-store experiences", "Specialized retail"],
  },
];

const sharedIcons = [
  Network,
  Brain,
  Sparkles,
  Boxes,
  Layers,
  Brain,
  Boxes,
  Network,
  Layers,
];
const totalProducts = portfolioHub.groups.reduce(
  (total, group) => total + group.items.length,
  0
);

export default function Portfolio() {
  const [activeStage, setActiveStage] = useState("");
  useSEO({
    title: `${portfolioHub.title} | JCP`,
    description: portfolioHub.description,
    keywords:
      "JCP portfolio, retail technology, commerce operations, retail AI, JioCommerce products",
  });

  useEffect(() => {
    const updateStage = () => {
      const current = portfolioHub.groups
        .filter(group => {
          const element = document.getElementById(group.id);
          return element && element.getBoundingClientRect().top <= 190;
        })
        .at(-1);
      setActiveStage(current?.id ?? "");
    };
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateStage);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    updateStage();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <SiteLayout className="jcp-portfolio">
      <section className="pf-hero" aria-labelledby="portfolio-heading">
        <div className="pf-hero-grid pf-container">
          <div className="pf-hero-copy">
            <p className="pf-eyebrow pf-eyebrow-light">
              <span /> The JioCommerce portfolio
            </p>
            <h1 id="portfolio-heading">
              Every stage of retail.
              <br />
              <span>Connected.</span>
            </h1>
            <p className="pf-hero-description">
              From the first idea to the final delivery. Bring planning, product
              creation, commerce and operations together with JCP.
            </p>
            <div className="pf-actions">
              <a className="pf-button pf-button-blue" href="#plan">
                Explore the portfolio <ArrowDown size={18} aria-hidden="true" />
              </a>
              <Link className="pf-hero-link" href="/contact-us">
                Talk to our team <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div className="pf-hero-facts">
              <span>
                <strong>{totalProducts}</strong> portfolio capabilities
              </span>
              <span>
                <strong>4</strong> retail stages
              </span>
              <span>
                <strong>1</strong> connected vision
              </span>
            </div>
          </div>
          <div
            className="pf-ecosystem"
            aria-label="Planning, products, fulfillment and selling connected through JCP"
          >
            <div className="pf-ecosystem-lines" aria-hidden="true" />
            <div className="pf-orbit-card pf-orbit-plan">
              <BarChart3 aria-hidden="true" />
              <span>01 / Plan</span>
              <strong>
                Understand.
                <br />
                Decide. Grow.
              </strong>
              <div className="pf-signal-bars" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="pf-orbit-card pf-orbit-create">
              <Layers aria-hidden="true" />
              <span>02 / Buy & Make</span>
              <strong>
                Bring ideas
                <br />
                to life.
              </strong>
              <div className="pf-swatch-row" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="pf-orbit-card pf-orbit-move">
              <Truck aria-hidden="true" />
              <span>03 / Move</span>
              <strong>
                Connect every
                <br />
                handoff.
              </strong>
              <div className="pf-delivery-path" aria-hidden="true">
                <i />
                <b />
                <i />
                <b />
                <i />
              </div>
            </div>
            <div className="pf-orbit-card pf-orbit-sell">
              <ShoppingBag aria-hidden="true" />
              <span>04 / Sell</span>
              <strong>
                Every channel.
                <br />
                Every customer.
              </strong>
              <div className="pf-channel-labels" aria-hidden="true">
                <span>Online</span>
                <span>In store</span>
              </div>
            </div>
            <div className="pf-ecosystem-core" aria-hidden="true">
              <span>JCP</span>
              <small>Intelligence + automation</small>
            </div>
          </div>
        </div>
        <div className="pf-hero-bottom pf-container">
          <span>Built around the way retail works</span>
          <span>
            Explore the complete portfolio{" "}
            <ArrowDown size={15} aria-hidden="true" />
          </span>
        </div>
      </section>

      <nav className="pf-stage-nav" aria-label="Portfolio stages">
        <div className="pf-container pf-stage-nav-inner">
          <span className="pf-nav-label">The portfolio</span>
          {portfolioHub.groups.map((group, index) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              aria-current={activeStage === group.id ? "location" : undefined}
            >
              <span className="pf-nav-number">0{index + 1}</span>
              {index === 4 ? "Shared capabilities" : group.title}
              <span className="pf-nav-count">{group.items.length}</span>
            </a>
          ))}
        </div>
      </nav>

      <section className="pf-intro pf-container">
        <p className="pf-eyebrow">A portfolio. A bigger picture.</p>
        <div>
          <h2>
            Great retail happens
            <br />
            <span>between the systems.</span>
          </h2>
          <p>
            The insight that shapes an assortment. The product detail that helps
            a sale. The order that reaches the right store. Explore the
            technology that connects those moments.
          </p>
        </div>
      </section>

      {portfolioHub.groups.slice(0, 4).map((group, index) => {
        const story = stageStories[index];
        const Icon = story.icon;
        return (
          <section
            key={group.id}
            id={group.id}
            className={`pf-stage pf-stage-${index} ${index % 2 ? "pf-stage-reverse" : ""}`}
            aria-labelledby={`${group.id}-heading`}
          >
            <div className="pf-container">
              <div className="pf-story-grid">
                <div className="pf-story-copy">
                  <p className="pf-eyebrow">
                    <span className="pf-stage-index">0{index + 1}</span>
                    {story.label}
                  </p>
                  <h2 id={`${group.id}-heading`}>{story.heading}</h2>
                  <p className="pf-story-description">{story.description}</p>
                  <div className="pf-story-tags">
                    {story.tags.map(tag => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <Link
                    className="pf-section-link"
                    href={`/portfolio/${group.id}`}
                  >
                    Explore {group.title}{" "}
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </div>
                <figure className="pf-story-visual">
                  <img
                    src={story.image}
                    alt={story.alt}
                    loading="lazy"
                    width="1200"
                    height="750"
                  />
                  <figcaption>
                    <Icon size={18} aria-hidden="true" />
                    <span>{story.caption}</span>
                  </figcaption>
                </figure>
              </div>
              <div className="pf-products-heading">
                <span>Explore {group.title.toLowerCase()}</span>
                <span>{group.items.length} capabilities</span>
              </div>
              <div
                className={`pf-product-list ${group.items.length > 4 ? "pf-product-list-wide" : ""}`}
              >
                {group.items.map(item => (
                  <Link
                    className="pf-product"
                    href={item.href}
                    key={item.title}
                    aria-label={`${item.title}: ${item.linkLabel}`}
                  >
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                      <span className="pf-product-action">
                        {item.linkLabel}
                      </span>
                    </div>
                    <ArrowUpRight size={21} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section
        id="shared-capabilities"
        className="pf-shared"
        aria-labelledby="shared-capabilities-heading"
      >
        <div className="pf-container">
          <div className="pf-shared-heading">
            <div>
              <p className="pf-eyebrow pf-eyebrow-light">
                05 / Across the operation
              </p>
              <h2 id="shared-capabilities-heading">
                More connected.
                <br />
                <span>More capable.</span>
              </h2>
            </div>
            <p>
              Intelligence, content and automation are part of the whole retail
              journey. Give your teams capabilities they can use across every
              stage.
            </p>
          </div>
          <Link
            className="pf-section-link"
            href="/portfolio/shared-capabilities"
          >
            Explore shared capabilities{" "}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <div className="pf-shared-grid">
            {portfolioHub.groups[4].items.map((item, index) => {
              const Icon = sharedIcons[index];
              return (
                <Link
                  className="pf-shared-product"
                  href={item.href}
                  key={item.title}
                  aria-label={`${item.title}: ${item.linkLabel}`}
                >
                  <Icon
                    className="pf-shared-icon"
                    size={25}
                    aria-hidden="true"
                  />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <span>
                      {item.linkLabel}{" "}
                      <ArrowRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="pf-next pf-container"
        aria-labelledby="portfolio-next-heading"
      >
        <div>
          <p className="pf-eyebrow">Make it your portfolio</p>
          <h2 id="portfolio-next-heading">
            Start with your business.
            <br />
            Build the right combination.
          </h2>
          <p>
            Map your workflows, choose the capabilities that matter and plan how
            they connect with the systems you already use.
          </p>
        </div>
        <div className="pf-resource-links">
          {[
            {
              title: "Evaluate your commerce platform",
              label: "A practical buying guide",
              href: "/resources/commerce-platform-evaluation",
            },
            {
              title: "Map your integrations",
              label: "Plan the connections",
              href: "/resources/commerce-integration-planning",
            },
            {
              title: "Find your industry workflow",
              label: "Start with your retail model",
              href: "/resources",
            },
          ].map((resource, index) => (
            <Link key={resource.href} href={resource.href}>
              <span className="pf-resource-number">0{index + 1}</span>
              <div>
                <small>{resource.label}</small>
                <h3>{resource.title}</h3>
              </div>
              <ArrowUpRight size={22} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="pf-cta">
        <div className="pf-container">
          <p className="pf-eyebrow pf-eyebrow-light">
            Your next chapter in commerce
          </p>
          <h2>
            Bring your ambition.
            <br />
            Let’s build what’s next.
          </h2>
          <p>
            Explore the JCP capabilities, integrations and delivery scope that
            fit your business.
          </p>
          <Link className="pf-button pf-button-white" href="/contact-us">
            Discuss your requirements{" "}
            <ChevronRight size={20} aria-hidden="true" />
          </Link>
        </div>
        <span className="pf-cta-ring pf-cta-ring-one" aria-hidden="true" />
        <span className="pf-cta-ring pf-cta-ring-two" aria-hidden="true" />
      </section>
    </SiteLayout>
  );
}
