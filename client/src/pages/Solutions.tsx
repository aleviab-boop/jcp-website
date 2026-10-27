import { useId, useState } from "react";
import { Link } from "wouter";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
} from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import { solutionNavigation } from "@/content/navigationMenus";
import { solutionJourneys } from "@/content/solutionJourneys";

const industries = solutionNavigation.groups.find(
  group => group.id === "industries"
)!;
const platform = solutionNavigation.groups.find(
  group => group.id === "platform-integrations"
)!;

export default function Solutions() {
  const [selectedId, setSelectedId] = useState(solutionJourneys[0].id);
  const selected =
    solutionJourneys.find(journey => journey.id === selectedId) ??
    solutionJourneys[0];
  const instanceId = useId();
  const resultId = `${instanceId}-result`;

  return (
    <SiteLayout className="jcp-solutions-hub">
      <section className="sh-hero">
        <div className="sh-hero-image" aria-hidden="true" />
        <div className="sh-container sh-hero-content">
          <nav className="sh-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page">Solutions</span>
          </nav>
          <div className="sh-hero-copy">
            <p className="sh-eyebrow">Commerce, shaped around your business</p>
            <h1>
              Start with the
              <br />
              way you sell.
            </h1>
            <p className="sh-hero-description">
              Your customers, channels and operating model define the work. Find
              a connected starting point for the commerce experience you want to
              build.
            </p>
            <a className="sh-button sh-button-white" href="#solution-finder">
              Find your starting point{" "}
              <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
          <div className="sh-hero-bottom">
            <p>
              From the buying journey
              <br />
              <strong>to the work behind it.</strong>
            </p>
            <div className="sh-hero-shortcuts">
              <a href="#solution-industries">
                Explore by industry{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href="#solution-platform">
                Plan your platform <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="solution-finder"
        className="sh-finder"
        aria-labelledby="solution-finder-title"
      >
        <div className="sh-container">
          <div className="sh-section-heading">
            <div>
              <p className="sh-eyebrow">A practical place to begin</p>
              <h2 id="solution-finder-title">
                What comes next
                <br />
                for your business?
              </h2>
            </div>
            <p>
              Choose a goal to explore a suggested workflow and the capabilities
              behind it. Use the questions to shape your own requirements.
            </p>
          </div>
          <div className="sh-finder-layout">
            <div className="sh-goals" aria-label="Choose a business goal">
              {solutionJourneys.map((journey, index) => (
                <button
                  key={journey.id}
                  id={`${instanceId}-goal-${journey.id}`}
                  type="button"
                  data-solution-id={journey.id}
                  aria-pressed={selected.id === journey.id}
                  aria-controls={resultId}
                  onClick={() => setSelectedId(journey.id)}
                >
                  <span className="sh-goal-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{journey.label}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              ))}
              <p className="sh-finder-note">
                More than one goal in mind? Start with one journey, then explore
                the connections around it.
              </p>
            </div>
            <section
              className="sh-result"
              id={resultId}
              aria-labelledby={`${instanceId}-result-title`}
            >
              <p className="sr-only" role="status">
                Showing the suggested starting point for {selected.label}.
              </p>
              <div className="sh-result-intro">
                <p className="sh-eyebrow">Suggested starting point</p>
                <h3 id={`${instanceId}-result-title`}>{selected.headline}</h3>
                <p className="sh-result-description">{selected.description}</p>
              </div>
              <div className="sh-workflow">
                <p className="sh-small-heading">An illustrative journey</p>
                <ol>
                  {selected.steps.map((step, index) => (
                    <li key={step}>
                      <span aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p>{step}</p>
                      {index < selected.steps.length - 1 && (
                        <ArrowRight size={16} aria-hidden="true" />
                      )}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="sh-result-details">
                <div className="sh-products">
                  <h4 className="sh-small-heading">Capabilities to explore</h4>
                  <ul>
                    {selected.products.map(product => (
                      <li key={product.href}>
                        <Link href={product.href} className="sh-product-link">
                          <span>
                            <strong>{product.label}</strong>
                            <span>{product.description}</span>
                          </span>
                          <ArrowUpRight size={18} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <aside
                  className="sh-considerations"
                  aria-labelledby={`${instanceId}-questions`}
                >
                  <h4
                    id={`${instanceId}-questions`}
                    className="sh-small-heading"
                  >
                    Questions for your evaluation
                  </h4>
                  <ul>
                    {selected.considerations.map(question => (
                      <li key={question}>
                        <Check size={15} aria-hidden="true" />
                        <span>{question}</span>
                      </li>
                    ))}
                  </ul>
                </aside>
              </div>
              <div className="sh-result-footer">
                <Link href={selected.href} className="sh-button sh-button-blue">
                  Explore this solution{" "}
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <span>Build from your requirements.</span>
              </div>
            </section>
          </div>
        </div>
      </section>

      <section
        id="solution-industries"
        className="sh-industries"
        aria-labelledby="solution-industries-title"
      >
        <div className="sh-container">
          <div className="sh-section-heading">
            <div>
              <p className="sh-eyebrow">The detail depends on your category</p>
              <h2 id="solution-industries-title">
                Different products.
                <br />
                Different priorities.
              </h2>
            </div>
            <p>
              Collections, ingredients, freshness and specifications create
              different demands. Explore the workflows that matter in your
              industry.
            </p>
          </div>
          <div className="sh-industry-grid">
            {industries.links.map((industry, index) => (
              <Link
                key={industry.href}
                href={industry.href}
                className="sh-industry-link"
              >
                <span className="sh-industry-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{industry.label}</h3>
                  <p>{industry.description}</p>
                  <span className="sh-text-link">
                    Explore the industry{" "}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        id="solution-platform"
        className="sh-platform"
        aria-labelledby="solution-platform-title"
      >
        <div className="sh-container sh-platform-layout">
          <div className="sh-platform-intro">
            <p className="sh-eyebrow">The foundation behind the experience</p>
            <h2 id="solution-platform-title">
              Make the
              <br />
              connections count.
            </h2>
            <p>
              Bring the customer journey and your operating systems into the
              same conversation. Plan the architecture, data handoffs and
              implementation around the work.
            </p>
            <Link href="/architecture" className="sh-text-link">
              Explore the architecture{" "}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="sh-platform-links">
            {platform.links.map(link => (
              <Link key={link.href} href={link.href}>
                <span>
                  <h3>{link.label}</h3>
                  <p>{link.description}</p>
                </span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        className="sh-evaluation"
        aria-labelledby="solution-evaluation-title"
      >
        <div className="sh-container sh-evaluation-layout">
          <div>
            <p className="sh-eyebrow">Turn exploration into a plan</p>
            <h2 id="solution-evaluation-title">
              Bring your real
              <br />
              workflows to the table.
            </h2>
            <p>
              Define the scenarios, integrations and acceptance criteria that
              matter to your teams. Then evaluate the platform against them.
            </p>
          </div>
          <div className="sh-evaluation-actions">
            <Link
              href="/resources/commerce-platform-evaluation"
              className="sh-button sh-button-blue"
            >
              Read the evaluation guide{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/contact-us" className="sh-text-link">
              Talk through your requirements{" "}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
