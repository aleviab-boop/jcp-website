import { useMemo, useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  X,
  BarChart3,
  Layers,
  Truck,
  ShoppingBag,
  Network,
} from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import { portfolioHub } from "@/content/commerceResources";

const icons = [BarChart3, Layers, Truck, ShoppingBag, Network];
const stageName = (id: string, title: string) =>
  id === "shared-capabilities" ? "Shared capabilities" : title;
const foundationLinks = [
  {
    title: "Composable architecture",
    href: "/platform/composable-commerce",
    text: "Connect the capabilities your business needs.",
  },
  {
    title: "APIs & integrations",
    href: "/modular-api",
    text: "Plan the connections with your existing systems.",
  },
  {
    title: "Extensions",
    href: "/extension-ecosystem",
    text: "Extend the workflows around your commerce platform.",
  },
  {
    title: "Implementation services",
    href: "/professional-services",
    text: "Bring the rollout from requirements to operation.",
  },
];

export default function Products() {
  const [query, setQuery] = useState("");
  const [stage, setStage] = useState("all");
  const groups = useMemo(
    () =>
      portfolioHub.groups
        .map(group => ({
          ...group,
          items: group.items.filter(
            item =>
              (stage === "all" || group.id === stage) &&
              `${item.title} ${item.description} ${group.title}`
                .toLowerCase()
                .includes(query.trim().toLowerCase())
          ),
        }))
        .filter(group => group.items.length),
    [query, stage]
  );
  const count = groups.reduce((sum, group) => sum + group.items.length, 0);
  const reset = () => {
    setQuery("");
    setStage("all");
  };

  return (
    <SiteLayout className="jcp-product-directory">
      <section className="dir-hero">
        <div className="dir-container dir-hero-grid">
          <div>
            <p className="dir-eyebrow">The JCP product directory</p>
            <h1>
              One portfolio.
              <br />
              <span>More possibilities.</span>
            </h1>
            <p className="dir-lead">
              Find the tools behind your next retail move. From understanding
              customers to creating products, running stores and connecting
              operations.
            </p>
            <a className="dir-primary" href="#product-directory">
              Find your product <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
          <nav className="dir-stage-map" aria-label="Explore portfolio stages">
            {portfolioHub.groups.map((group, index) => {
              const Icon = icons[index];
              return (
                <Link key={group.id} href={`/portfolio/${group.id}`}>
                  <span className="dir-map-number">0{index + 1}</span>
                  <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <strong>{stageName(group.id, group.title)}</strong>
                    <span>{group.description}</span>
                  </div>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </Link>
              );
            })}
          </nav>
        </div>
      </section>
      <section
        id="product-directory"
        className="dir-directory dir-container"
        aria-labelledby="directory-heading"
      >
        <div className="dir-toolbar-heading">
          <div>
            <p className="dir-eyebrow">Explore the full lineup</p>
            <h2 id="directory-heading">Built around the work you do.</h2>
          </div>
          <Link href="/portfolio">
            See how it all connects{" "}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="dir-search-wrap">
          <Search size={21} aria-hidden="true" />
          <label className="sr-only" htmlFor="product-search">
            Search JCP products
          </label>
          <input
            id="product-search"
            type="search"
            placeholder="Search products or capabilities"
            value={query}
            onChange={event => setQuery(event.target.value)}
            aria-controls="product-results"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear product search"
              onClick={() => setQuery("")}
            >
              <X size={18} aria-hidden="true" />
            </button>
          )}
        </div>
        <div
          className="dir-filters"
          role="group"
          aria-label="Filter products by retail stage"
        >
          <button
            type="button"
            aria-pressed={stage === "all"}
            onClick={() => setStage("all")}
          >
            All products
          </button>
          {portfolioHub.groups.map(group => (
            <button
              type="button"
              key={group.id}
              aria-pressed={stage === group.id}
              onClick={() => setStage(group.id)}
            >
              {stageName(group.id, group.title)}
            </button>
          ))}
        </div>
        <p className="dir-result-count" role="status" aria-live="polite">
          {count} {count === 1 ? "product" : "products"}
          {query.trim() ? ` matching “${query.trim()}”` : " to explore"}
        </p>
        <div id="product-results">
          {groups.map(group => (
            <section
              className="dir-group"
              key={group.id}
              aria-labelledby={`directory-${group.id}`}
            >
              <div className="dir-group-heading">
                <div>
                  <h3 id={`directory-${group.id}`}>
                    {stageName(group.id, group.title)}
                  </h3>
                  <p>{group.description}</p>
                </div>
                <Link href={`/portfolio/${group.id}`}>
                  Explore this stage <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
              <div className="dir-product-grid">
                {group.items.map(item => (
                  <Link
                    className="dir-product"
                    key={item.title}
                    href={item.href}
                  >
                    <div className="dir-product-top">
                      <span>{stageName(group.id, group.title)}</span>
                      <ArrowUpRight size={21} aria-hidden="true" />
                    </div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                    <span className="dir-product-action">
                      {item.linkLabel}
                      <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
          {!count && (
            <div className="dir-empty">
              <h3>No products match those filters.</h3>
              <p>
                Try a product name such as Horizon, or a capability such as
                automation.
              </p>
              <button type="button" onClick={reset}>
                Show all products <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </section>
      <section className="dir-foundations">
        <div className="dir-container">
          <p className="dir-eyebrow">Make the connections</p>
          <h2>The foundation behind your portfolio.</h2>
          <div className="dir-foundation-grid">
            {foundationLinks.map(link => (
              <Link key={link.href} href={link.href}>
                <ArrowUpRight size={22} aria-hidden="true" />
                <h3>{link.title}</h3>
                <p>{link.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="dir-help dir-container">
        <div>
          <p className="dir-eyebrow">Start with your business</p>
          <h2>Find the right combination.</h2>
          <p>
            Explore a workflow with our team and connect the products that fit
            your operation.
          </p>
        </div>
        <Link className="dir-primary" href="/contact-us">
          Talk to our team <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>
    </SiteLayout>
  );
}
