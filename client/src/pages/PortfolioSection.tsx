import { Link, useLocation } from "wouter";
import { useEffect, useRef } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
} from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import { portfolioHub } from "@/content/commerceResources";
import {
  getPortfolioSection,
  portfolioSections,
} from "@/content/portfolioSections";
import { useSEO } from "@/hooks/useSEO";
import NotFound from "./NotFound";

export default function PortfolioSection() {
  const [location] = useLocation();
  const section = getPortfolioSection(
    location.split("/").filter(Boolean).at(-1) || ""
  );
  return section ? (
    <SectionPage key={section.id} section={section} />
  ) : (
    <NotFound />
  );
}

function SectionPage({
  section,
}: {
  section: NonNullable<ReturnType<typeof getPortfolioSection>>;
}) {
  const sectionNav = useRef<HTMLDivElement>(null);
  const topics: Record<string, string> = {
    plan: "retail planning",
    "buy-and-make": "product creation",
    move: "fulfillment",
    sell: "selling across channels",
    "shared-capabilities": "shared capabilities",
  };
  const capabilityHeadings: Record<string, string> = {
    plan: "Capabilities for smarter planning.",
    "buy-and-make": "Product creation, connected.",
    move: "Keep fulfillment connected.",
    sell: "Capabilities for every channel.",
    "shared-capabilities": "Tools that work across your business.",
  };
  useEffect(() => {
    const nav = sectionNav.current;
    if (!nav) return;
    const revealCurrent = () => {
      const active = nav.querySelector<HTMLElement>('[aria-current="page"]');
      if (!active || nav.scrollWidth <= nav.clientWidth) return;
      const item = active.getBoundingClientRect();
      const container = nav.getBoundingClientRect();
      nav.scrollLeft +=
        item.left - container.left - (nav.clientWidth - item.width) / 2;
    };
    revealCurrent();
    const resize = new ResizeObserver(revealCurrent);
    resize.observe(nav);
    return () => resize.disconnect();
  }, [section.id]);
  const group = portfolioHub.groups.find(group => group.id === section.id)!;
  const index = portfolioSections.findIndex(item => item.id === section.id);
  useSEO({
    title: `${section.title} | JioCommerce Portfolio`,
    description: section.description,
    image: section.image,
    keywords: `JioCommerce, JCP, ${section.title}, retail technology`,
  });

  return (
    <SiteLayout className="jcp-portfolio jcp-portfolio-section">
      <section className="pf-hero ps-hero">
        <div className="pf-container">
          <nav className="ps-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link href="/portfolio">Portfolio</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page">{section.title}</span>
          </nav>
          <div className="ps-hero-grid">
            <div>
              <p className="pf-eyebrow pf-eyebrow-light">
                0{index + 1} / {section.title}
              </p>
              <h1>{section.headline}</h1>
              <p className="pf-hero-description">{section.description}</p>
              <div className="pf-actions">
                <a className="pf-button pf-button-blue" href="#capabilities">
                  Explore capabilities{" "}
                  <ArrowDown size={18} aria-hidden="true" />
                </a>
                <Link className="pf-hero-link" href="/contact-us">
                  Talk to our team <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <figure className="ps-hero-visual">
              <img
                src={section.image}
                alt={section.alt}
                width="1200"
                height="750"
                fetchPriority="high"
              />
              <figcaption>
                <span>{section.eyebrow}</span>
                <strong>{group.items.length} connected capabilities</strong>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <nav className="pf-stage-nav ps-page-nav" aria-label="Portfolio sections">
        <div ref={sectionNav} className="pf-container pf-stage-nav-inner">
          <Link href="/portfolio" className="ps-all-link">
            Full portfolio
          </Link>
          {portfolioSections.map((item, itemIndex) => (
            <Link
              key={item.id}
              href={`/portfolio/${item.id}`}
              aria-current={item.id === section.id ? "page" : undefined}
            >
              <span className="pf-nav-number">0{itemIndex + 1}</span>
              {item.title}
            </Link>
          ))}
        </div>
      </nav>

      <section
        className="ps-workflow pf-container"
        aria-labelledby="workflow-heading"
      >
        <div className="ps-section-heading">
          <p className="pf-eyebrow">From intent to execution</p>
          <h2 id="workflow-heading">How the work connects.</h2>
          <p>
            Follow the decisions, information and handoffs that bring{" "}
            {topics[section.id]} into your retail operation.
          </p>
        </div>
        <ol className="ps-workflow-list">
          {section.workflow.map((step, stepIndex) => (
            <li key={step.title}>
              <span className="ps-step-number">0{stepIndex + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              <ArrowRight size={24} aria-hidden="true" />
            </li>
          ))}
        </ol>
      </section>

      <section
        id="capabilities"
        className="ps-capabilities"
        aria-labelledby="capabilities-heading"
      >
        <div className="pf-container">
          <div className="ps-section-heading">
            <p className="pf-eyebrow">Build your combination</p>
            <h2 id="capabilities-heading">{capabilityHeadings[section.id]}</h2>
            <p>{group.description}</p>
          </div>
          <div className="ps-capability-grid">
            {group.items.map((item, itemIndex) => (
              <Link
                key={item.title}
                href={item.href}
                className="ps-capability"
                aria-label={`${item.title}: ${item.linkLabel}`}
              >
                <span className="ps-capability-top">
                  <span>{String(itemIndex + 1).padStart(2, "0")}</span>
                  <ArrowUpRight size={24} aria-hidden="true" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="ps-capability-action">
                  {item.linkLabel}
                  <ArrowRight size={16} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        className="ps-planning pf-container"
        aria-labelledby="planning-heading"
      >
        <div className="ps-planning-copy">
          <p className="pf-eyebrow">Start with your operation</p>
          <h2 id="planning-heading">
            A clearer brief.
            <br />A better starting point.
          </h2>
          <p>
            Bring the teams, systems and real scenarios that define your
            business. Use these questions to shape the scope together.
          </p>
          <Link href="/contact-us" className="ps-text-link">
            Discuss your requirements{" "}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ul className="ps-checklist">
          {section.considerations.map(item => (
            <li key={item}>
              <Check size={20} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="ps-faq pf-container"
        aria-labelledby="questions-heading"
      >
        <div className="ps-section-heading">
          <p className="pf-eyebrow">A little more detail</p>
          <h2 id="questions-heading">Questions about {topics[section.id]}.</h2>
        </div>
        <div className="ps-faq-list">
          {section.faqs.map(faq => (
            <article key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="ps-guides" aria-labelledby="guides-heading">
        <div className="pf-container">
          <p className="pf-eyebrow">Plan your next step</p>
          <h2 id="guides-heading">Put the ideas to work.</h2>
          <div className="ps-guide-links">
            {section.relatedResources.map(resource => (
              <Link key={resource.href} href={resource.href}>
                <span>{resource.label}</span>
                <ArrowUpRight size={24} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
