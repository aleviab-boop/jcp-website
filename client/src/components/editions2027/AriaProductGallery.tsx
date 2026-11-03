import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Layers, Play } from "lucide-react";
import { Link } from "wouter";
import { productPages } from "@/content/productPages";
import type { ProductPageContent } from "@/content/productTypes";
import "./aria-product-gallery.css";

type GalleryProduct = Pick<
  ProductPageContent,
  "name" | "slug" | "category" | "description" | "features" | "workflow"
> & { href?: string };

// AI PIM: authorized Aria dossier reviewed 2 November 2026.
// B2B and Storefronts: authorized Aria dossiers reviewed 2 November 2026.
// Portfolio scope, not release timing.
const additionalProducts: GalleryProduct[] = [
  {
    slug: "ai-pim",
    name: "AI PIM",
    href: "/catalog-management",
    category: "AI product information management",
    description:
      "Turn images, incomplete spreadsheets and web research into product information. Build a taxonomy, enrich the details and prepare the copy and imagery for each marketplace.",
    features: [
      {
        title: "Enrichment from incomplete inputs",
        description:
          "Start with product images, a partially completed Excel sheet or information found through web search. Enrichment helps turn those inputs into fuller product records for the catalog team to review.",
      },
      {
        title: "Taxonomy from a prompt",
        description:
          "Describe the catalog structure you need to generate a taxonomy. Organize product information around categories and attributes, with duplicate detection helping the team identify repeated records.",
      },
      {
        title: "Product copy in your brand voice",
        description:
          "Generate product titles and descriptions using the brand's voice. Keep the product facts and the selling presentation together as the team reviews the enriched listing.",
      },
      {
        title: "Marketplace-ready data and images",
        description:
          "Apply marketplace-specific validations and image formats. Background removal and generation help prepare product imagery alongside the information required by each destination.",
      },
    ],
    workflow: [
      {
        title: "Bring the source material",
        description:
          "Begin with the available images, spreadsheet fields and researched product information. Identify the gaps that need enrichment before the record is ready for its selling channels.",
      },
      {
        title: "Structure and enrich",
        description:
          "Develop the taxonomy, enrich the product record, check for duplicates and prepare titles and descriptions in the brand's voice.",
      },
      {
        title: "Prepare each destination",
        description:
          "Review the resulting information and imagery against marketplace-specific requirements, including the required image format and background treatment.",
      },
    ],
  },
  {
    slug: "b2b-commerce",
    name: "B2B Commerce",
    href: "/solutions/b2b-commerce",
    category: "Business buying and account commerce",
    description:
      "Give business buyers a purchasing journey built around their account: customer memberships, catalogs, account pricing, bulk orders and quotes, with purchase-order extraction and conversational ordering.",
    features: [
      {
        title: "Catalogs and pricing by account",
        description:
          "Connect customer membership with the catalog and account pricing used for a business buyer. Ladder pricing supports the commercial context of larger purchases as the customer prepares an order.",
      },
      {
        title: "Bulk orders and quotations",
        description:
          "Support business purchases through bulk ordering and quote workflows. Keep the quantities and the commercial request together as the buyer prepares the purchase.",
      },
      {
        title: "More ways to start an order",
        description:
          "Extract purchase-order data from PDFs and images, or let buyers search, compare and order through natural language. These capabilities bring document-led and conversation-led requests into the business-ordering experience.",
      },
      {
        title: "Split-shipment handling",
        description:
          "Support a business order that needs to move in separate shipments. Carry the buying context beyond order entry into the shipment structure needed for fulfillment.",
      },
    ],
    workflow: [
      {
        title: "Set the buyer context",
        description:
          "Start with the business customer's membership, relevant catalog and account pricing so the purchase reflects the account relationship.",
      },
      {
        title: "Prepare the purchase",
        description:
          "Build a bulk order, work through a quotation, or use purchase-order extraction and conversational ordering to begin the request.",
      },
      {
        title: "Carry it into fulfillment",
        description:
          "Keep the business order connected to its shipment requirements, including split shipments when the purchase needs more than one fulfillment movement.",
      },
    ],
  },
  {
    slug: "storefronts",
    name: "Storefronts",
    href: "/multi-storefront",
    category: "Composable shopping experiences",
    description:
      "Build mobile-first storefronts around your brand and operating model: no-code themes, headless experiences, local commerce and multi-brand malls, with merchandising controls behind the shopping journey.",
    features: [
      {
        title: "Headless freedom and no-code themes",
        description:
          "Use a headless, composable foundation for custom experiences or a no-code theme editor to shape the storefront. Mobile-first presentation supports the shopper's journey across screens.",
      },
      {
        title: "Local commerce and routing",
        description:
          "Support quick-commerce journeys with hyperlocal serviceability and routing. Connect the storefront's local shopping context with the operating decisions required to serve the order.",
      },
      {
        title: "Multi-brand malls, unified checkout",
        description:
          "Bring multiple brands into a mall-style shopping experience with a unified checkout. Organize brand discovery and the purchase journey within the same commerce experience.",
      },
      {
        title: "Merchandising with business context",
        description:
          "Work with AI insights, dynamic ranking, smart bundling and regional pricing to shape the shopping experience. Native pixel tracking connects the storefront to its measurement setup.",
      },
    ],
    workflow: [
      {
        title: "Shape the storefront",
        description:
          "Choose the headless or no-code approach and prepare the mobile-first experience for a brand or a multi-brand mall.",
      },
      {
        title: "Set the shopping context",
        description:
          "Configure merchandising, bundles and regional pricing, alongside the serviceability context needed for local shopping journeys.",
      },
      {
        title: "Connect purchase and operations",
        description:
          "Carry the shopping journey into checkout and routing. Use the configured tracking setup to examine how shoppers move through the experience.",
      },
    ],
  },
];

const BOLTIC_FILM =
  "https://cdn.pixelbin.io/v2/falling-surf-7c8bb8/original/webflow-team/Boltic/Home/01_Workflow-New.mp4";

// Portfolio content comes from the structured, authorized Aria product review.
// These are capabilities to explore, separate from the dated edition inventory.
const AREAS = [
  {
    id: "build",
    label: "Build & connect",
    description: "Workflows, integrations and testing",
    slugs: ["boltic", "konnect", "ratl"],
  },
  {
    id: "create",
    label: "Create & visualize",
    description: "Design, media and immersive products",
    slugs: ["create", "pixelbin", "glamar"],
  },
  {
    id: "engage",
    label: "Understand & engage",
    description: "Agents, customer context and intelligence",
    slugs: ["kaily", "customer-platform", "ai-marketing", "retailvista"],
  },
  {
    id: "commerce",
    label: "Catalog & commerce",
    description: "Product information and business buying",
    slugs: ["storefronts", "ai-pim", "b2b-commerce"],
  },
];

function productsInArea(index: number): GalleryProduct[] {
  return AREAS[index].slugs.flatMap(slug => {
    const product =
      productPages.find(item => item.slug === slug) ??
      additionalProducts.find(item => item.slug === slug);
    return product ? [product] : [];
  });
}

function CapabilityExhibit({ product }: { product: GalleryProduct }) {
  const [capability, setCapability] = useState(0);
  const [stage, setStage] = useState(0);
  const [playingFilm, setPlayingFilm] = useState(false);
  const reduced = useReducedMotion();
  const activeFeature = product.features[capability];
  const activeStage = product.workflow[stage];
  const name = product.name.replace(/^JCP /, "");

  return (
    <motion.div
      className="u27-aria-exhibit"
      initial={reduced ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? undefined : { opacity: 0, y: -6 }}
      transition={{ duration: 0.2 }}
    >
      <div className="u27-aria-product-header">
        <div>
          <span className="u27-aria-overline">{product.category}</span>
          <h3>{name}</h3>
        </div>
        <Link
          href={product.href ?? `/products/${product.slug}`}
          className="u27-aria-product-link"
        >
          Explore {name} <ArrowUpRight size={18} />
        </Link>
      </div>
      <p className="u27-aria-product-description">{product.description}</p>

      <div className="u27-aria-capabilities">
        <div className="u27-aria-capability-index">
          <span className="u27-aria-overline">Inside the product</span>
          <div role="group" aria-label={`${name} capabilities`}>
            {product.features.map((feature, index) => (
              <button
                key={feature.title}
                aria-pressed={capability === index}
                onClick={() => setCapability(index)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {feature.title}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <div className="u27-aria-capability-detail" aria-live="polite">
          <div className="u27-aria-detail-top">
            <Layers size={24} strokeWidth={1.4} />
            <span>
              {String(capability + 1).padStart(2, "0")} /{" "}
              {String(product.features.length).padStart(2, "0")}
            </span>
          </div>
          <motion.div
            key={capability}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <h4>{activeFeature.title}</h4>
            <p>{activeFeature.description}</p>
          </motion.div>
          <span className="u27-aria-detail-category">{product.category}</span>
        </div>
      </div>

      <div className="u27-aria-workflow">
        <div className="u27-aria-workflow-heading">
          <span className="u27-aria-overline">Follow the workflow</span>
          <span>Illustrative sequence</span>
        </div>
        <div
          className="u27-aria-workflow-stages"
          role="group"
          aria-label={`${name} workflow stages`}
        >
          {product.workflow.map((item, index) => (
            <button
              key={item.title}
              aria-pressed={stage === index}
              onClick={() => setStage(index)}
            >
              <span className="u27-aria-stage-dot">
                {index < stage ? (
                  <Check size={15} />
                ) : (
                  String(index + 1).padStart(2, "0")
                )}
              </span>
              <span>{item.title}</span>
              {index < product.workflow.length - 1 && (
                <ArrowRight className="u27-aria-stage-arrow" size={17} />
              )}
            </button>
          ))}
        </div>
        <p className="u27-aria-stage-description" aria-live="polite">
          {activeStage.description}
        </p>
      </div>

      {product.slug === "boltic" && (
        <div className="u27-aria-product-film">
          <div className="u27-aria-film-heading">
            <span>Product film · From Editions 2025</span>
            <a href={BOLTIC_FILM} target="_blank" rel="noreferrer">
              Open original <ArrowUpRight size={14} />
            </a>
          </div>
          {playingFilm ? (
            <video
              src={BOLTIC_FILM}
              controls
              autoPlay
              playsInline
              aria-label="Boltic workflow product film from Editions 2025"
            />
          ) : (
            <button onClick={() => setPlayingFilm(true)}>
              <span className="u27-aria-film-play">
                <Play size={19} fill="currentColor" />
              </span>
              <span>
                <strong>See Boltic workflows in action.</strong>
                <small>Watch the original product film</small>
              </span>
              <ArrowUpRight size={22} />
            </button>
          )}
        </div>
      )}
    </motion.div>
  );
}

export default function AriaProductGallery() {
  const [area, setArea] = useState(0);
  const [productIndex, setProductIndex] = useState(0);
  const products = productsInArea(area);
  const product = products[productIndex] ?? products[0];
  if (!product) return null;

  return (
    <section
      className={`u27-aria-gallery u27-aria-${AREAS[area].id}`}
      id="wider-platform"
      aria-labelledby="u27-aria-title"
    >
      <header className="u27-aria-heading">
        <span className="u27-aria-overline">The product collection</span>
        <h2 id="u27-aria-title">
          Explore the
          <br />
          wider platform.
        </h2>
        <div className="u27-aria-intro">
          <p>
            Go deeper into the tools behind the work. Open a product, explore
            its capabilities and follow the workflow.
          </p>
          <span>Product capabilities · Explore availability with the team</span>
        </div>
      </header>

      <div
        className="u27-aria-area-selector"
        role="group"
        aria-label="Explore platform categories"
      >
        {AREAS.map((item, index) => (
          <button
            key={item.id}
            aria-pressed={area === index}
            onClick={() => {
              setArea(index);
              setProductIndex(0);
            }}
          >
            <span className="u27-aria-area-number">0{index + 1}</span>
            <span>
              <strong>{item.label}</strong>
              <small>{item.description}</small>
            </span>
            <ArrowUpRight size={22} />
          </button>
        ))}
      </div>

      <div className="u27-aria-browser">
        <div
          className="u27-aria-product-selector"
          role="group"
          aria-label={`${AREAS[area].label} products`}
        >
          <span className="u27-aria-overline">Choose a product</span>
          {products.map((item, index) => (
            <button
              key={item.slug}
              aria-pressed={product.slug === item.slug}
              onClick={() => setProductIndex(index)}
            >
              <span>
                <strong>{item.name.replace(/^JCP /, "")}</strong>
                <small>{item.category}</small>
              </span>
              <ArrowRight size={17} />
            </button>
          ))}
          <Link className="u27-aria-directory-link" href="/products">
            Full product directory <ArrowUpRight size={15} />
          </Link>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <CapabilityExhibit key={product.slug} product={product} />
        </AnimatePresence>
      </div>
    </section>
  );
}
