import { Link, useLocation } from "wouter";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  ChevronRight,
  Layers,
  Network,
  Plus,
  ShoppingBag,
  Truck,
} from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import { getProductPage } from "@/content/productPages";
import { getPortfolioSection } from "@/content/portfolioSections";
import type { ProductPageContent } from "@/content/productTypes";
import { useSEO } from "@/hooks/useSEO";
import NotFound from "./NotFound";

const stageIcons = {
  plan: BarChart3,
  "buy-and-make": Layers,
  move: Truck,
  sell: ShoppingBag,
  "shared-capabilities": Network,
};
const navigation = [
  { id: "overview", label: "Overview" },
  { id: "capabilities", label: "Capabilities" },
  { id: "workflow", label: "How it works" },
  { id: "use-cases", label: "Use cases" },
  { id: "questions", label: "Questions" },
];

/** A product-specific illustration of the workflow, not a software screenshot. */
function WorkflowVisual({ product }: { product: ProductPageContent }) {
  const Icon = stageIcons[product.section];
  return (
    <figure className="pd-visual" aria-labelledby="product-visual-title">
      <div className="pd-visual-top">
        <span className="pd-visual-symbol">
          <Icon size={25} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <span>{product.visual.label}</span>
        <span className="pd-visual-brand" aria-hidden="true">
          JCP
        </span>
      </div>
      <h2 id="product-visual-title">{product.visual.title}</h2>
      <ol className="pd-visual-steps">
        {product.visual.steps.map((step, index) => (
          <li key={`${index}-${step}`}>
            <span className="pd-visual-index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{step}</span>
            <ArrowDown size={17} aria-hidden="true" />
          </li>
        ))}
      </ol>
      <div className="pd-visual-result">
        <ArrowUpRight size={23} aria-hidden="true" />
        <div>
          <span>The next step</span>
          <strong>{product.visual.result}</strong>
        </div>
      </div>
      <figcaption>
        <span aria-hidden="true" />
        Illustrative workflow
      </figcaption>
    </figure>
  );
}

export default function ProductDetail() {
  const [location] = useLocation();
  const slug = /^\/products\/([^/]+)\/?$/.exec(location)?.[1];
  const product = slug ? getProductPage(slug) : undefined;
  return product ? (
    <ProductPage key={product.slug} product={product} />
  ) : (
    <NotFound />
  );
}

function ProductPage({ product }: { product: ProductPageContent }) {
  const section = getPortfolioSection(product.section);
  const StageIcon = stageIcons[product.section];
  const [leadFeature, ...supportingFeatures] = product.features;
  useSEO({
    title: `${product.name} | JioCommerce`,
    description: product.description,
    keywords: `${product.name}, ${product.category}, JioCommerce, retail technology`,
  });

  return (
    <SiteLayout
      className="jcp-product-detail"
      relatedContent={{ title: product.name, description: product.description }}
    >
      <section className="pd-hero" aria-labelledby="product-heading">
        <div className="pd-container">
          <nav className="pd-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
                <ChevronRight size={12} aria-hidden="true" />
              </li>
              <li>
                <Link href="/portfolio">Portfolio</Link>
                <ChevronRight size={12} aria-hidden="true" />
              </li>
              <li>
                <Link href={`/portfolio/${product.section}`}>
                  {section?.title ?? product.category}
                </Link>
                <ChevronRight size={12} aria-hidden="true" />
              </li>
              <li aria-current="page">{product.name}</li>
            </ol>
          </nav>
          <div className="pd-hero-grid">
            <div className="pd-hero-copy">
              <p className="pd-eyebrow pd-eyebrow-light">
                <span className="pd-product-mark">
                  <StageIcon size={17} aria-hidden="true" />
                </span>
                {product.name}
              </p>
              <h1 id="product-heading">{product.headline}</h1>
              <p className="pd-hero-description">{product.description}</p>
              <div className="pd-actions">
                <Link
                  className="pd-button pd-button-primary"
                  href="/contact-us"
                >
                  Talk to the team
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
                <a
                  className="pd-text-link pd-text-link-light"
                  href="#capabilities"
                >
                  Explore capabilities
                  <ArrowDown size={16} aria-hidden="true" />
                </a>
              </div>
              <div className="pd-hero-category">
                <span>Part of the JCP portfolio</span>
                <Link href={`/portfolio/${product.section}`}>
                  {section?.title ?? product.category}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <WorkflowVisual product={product} />
          </div>
        </div>
      </section>

      <section className="pd-audience" aria-label="Who this is for">
        <div className="pd-container pd-audience-inner">
          <span className="pd-audience-label">
            For the teams behind the work
          </span>
          <ul>
            {product.audience.map(audience => (
              <li key={audience}>{audience}</li>
            ))}
          </ul>
        </div>
      </section>

      <nav className="pd-page-nav" aria-label="On this product page">
        <div className="pd-container">
          <ul>
            {navigation.map(item => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
          <Link href="/portfolio">
            Explore the portfolio
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </nav>

      <section
        id="overview"
        className="pd-story pd-container"
        aria-labelledby="product-story-heading"
      >
        <div>
          <p className="pd-eyebrow">{product.category}</p>
          <h2 id="product-story-heading">{product.story.title}</h2>
        </div>
        <div className="pd-story-body">
          <span className="pd-story-rule" aria-hidden="true" />
          <p>{product.story.body}</p>
        </div>
      </section>

      <section
        id="capabilities"
        className="pd-capabilities"
        aria-labelledby="product-capabilities-heading"
      >
        <div className="pd-container">
          <div className="pd-section-heading">
            <p className="pd-eyebrow">Inside {product.name}</p>
            <h2 id="product-capabilities-heading">What you can do.</h2>
          </div>
          <div className="pd-feature-spread">
            {leadFeature && (
              <article className="pd-lead-feature">
                <div className="pd-lead-feature-top">
                  <StageIcon size={36} strokeWidth={1.3} aria-hidden="true" />
                  <span>01 / Capability</span>
                </div>
                <div>
                  <h3>{leadFeature.title}</h3>
                  <p>{leadFeature.description}</p>
                </div>
                <Link href="/contact-us">
                  Explore your use case
                  <ArrowUpRight size={19} aria-hidden="true" />
                </Link>
              </article>
            )}
            <div className="pd-supporting-features">
              {supportingFeatures.map((feature, index) => (
                <article key={feature.title}>
                  <span className="pd-feature-number" aria-hidden="true">
                    {String(index + 2).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="workflow"
        className="pd-workflow pd-container"
        aria-labelledby="product-workflow-heading"
      >
        <div className="pd-section-heading pd-section-heading-split">
          <div>
            <p className="pd-eyebrow">The product in practice</p>
            <h2 id="product-workflow-heading">How it works.</h2>
          </div>
          <p>
            Follow the decisions and handoffs that bring {product.name} into
            your operation.
          </p>
        </div>
        <ol className="pd-workflow-list">
          {product.workflow.map((step, index) => (
            <li key={step.title}>
              <div className="pd-workflow-marker">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span className="pd-workflow-line" aria-hidden="true" />
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="use-cases"
        className="pd-use-cases"
        aria-labelledby="product-use-cases-heading"
      >
        <div className="pd-container pd-use-cases-grid">
          <div className="pd-use-cases-intro">
            <p className="pd-eyebrow pd-eyebrow-light">In your working day</p>
            <h2 id="product-use-cases-heading">Where it fits.</h2>
            <p>
              Start with the situation your team needs to address. Then map the
              capabilities and connections around it.
            </p>
            <div className="pd-use-cases-signature" aria-hidden="true">
              <StageIcon size={51} strokeWidth={1} />
              <span>{product.name}</span>
            </div>
          </div>
          <div className="pd-use-case-list">
            {product.useCases.map((useCase, index) => (
              <article key={useCase.title}>
                <span aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{useCase.title}</h3>
                  <p>{useCase.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="questions"
        className="pd-questions pd-container"
        aria-labelledby="product-questions-heading"
      >
        <div className="pd-questions-intro">
          <p className="pd-eyebrow">A little more detail</p>
          <h2 id="product-questions-heading">Your questions, answered.</h2>
          <p>Explore what {product.name} could mean for your team.</p>
          <Link className="pd-text-link" href="/contact-us">
            Ask our team
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="pd-faq-list">
          {product.faqs.map(faq => (
            <details key={faq.question}>
              <summary>
                <span>{faq.question}</span>
                <Plus size={20} aria-hidden="true" />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="pd-cta" aria-labelledby="product-cta-heading">
        <div className="pd-container pd-cta-grid">
          <div>
            <p className="pd-eyebrow pd-eyebrow-light">Your next step</p>
            <h2 id="product-cta-heading">
              Bring your workflow.
              <br />
              Let’s build from there.
            </h2>
            <p>
              Talk through {product.name}, your existing systems and the scope
              that fits your business.
            </p>
          </div>
          <Link className="pd-button pd-button-white" href="/contact-us">
            Talk to our team
            <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
