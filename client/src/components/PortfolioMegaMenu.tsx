import { useId, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import type { NavigationMenuContent } from "@/content/navigationMenus";

interface PortfolioMegaMenuProps {
  content: NavigationMenuContent;
  mobile?: boolean;
  onNavigate: () => void;
}

const pathname = (path: string) =>
  path.split(/[?#]/)[0].replace(/\/+$/, "") || "/";

export default function PortfolioMegaMenu(props: PortfolioMegaMenuProps) {
  return (
    <MenuContent
      key={`${props.content.id}-${Boolean(props.mobile)}`}
      {...props}
    />
  );
}

function MenuContent({
  content,
  mobile = false,
  onNavigate,
}: PortfolioMegaMenuProps) {
  const [location] = useLocation();
  const [selectedId, setSelectedId] = useState(content.groups[0]?.id);
  const [expandedId, setExpandedId] = useState<string | null>(
    content.groups[0]?.id ?? null
  );
  const instanceId = useId();
  const selected =
    content.groups.find(group => group.id === selectedId) ?? content.groups[0];
  const current = (href: string) =>
    pathname(location) === pathname(href) ? ("page" as const) : undefined;
  const linksFor = (group: NavigationMenuContent["groups"][number]) => (
    <ul className="pm-links">
      {group.links.map(link => (
        <li key={`${link.href}-${link.label}`}>
          <Link
            href={link.href}
            onClick={onNavigate}
            aria-current={current(link.href)}
            className="pm-destination"
          >
            <span className="pm-link-copy">
              <span className="pm-link-label">{link.label}</span>
              <span className="pm-link-description">{link.description}</span>
            </span>
            <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
  const groupLink = (group: NavigationMenuContent["groups"][number]) => (
    <Link
      href={group.href}
      onClick={onNavigate}
      aria-current={current(group.href)}
      className="pm-group-link"
    >
      Explore {group.label} <ArrowRight size={15} aria-hidden="true" />
    </Link>
  );

  return (
    <div
      className={`jcp-portfolio-menu${mobile ? " is-mobile" : ""}`}
      data-menu-id={content.id}
    >
      <div className="pm-body">
        <div className="pm-rail">
          <div className="pm-intro">
            <p className="pm-eyebrow">{content.eyebrow}</p>
            <h2>{content.title}</h2>
            <p className="pm-intro-description">{content.description}</p>
          </div>
          {!mobile && (
            <div
              className="pm-categories"
              aria-label={`${content.id} categories`}
            >
              {content.groups.map((group, index) => (
                <button
                  type="button"
                  key={group.id}
                  data-menu-group={group.id}
                  id={`${instanceId}-category-${group.id}`}
                  aria-pressed={selected?.id === group.id}
                  aria-controls={`${instanceId}-panel`}
                  onClick={() => setSelectedId(group.id)}
                  className="pm-category"
                >
                  <span className="pm-category-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{group.label}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              ))}
            </div>
          )}
        </div>

        {mobile ? (
          <div className="pm-mobile-groups">
            {content.groups.map((group, index) => {
              const expanded = expandedId === group.id;
              const buttonId = `${instanceId}-category-${group.id}`;
              const panelId = `${instanceId}-panel-${group.id}`;
              return (
                <section className="pm-accordion" key={group.id}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      data-menu-group={group.id}
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      onClick={() => setExpandedId(expanded ? null : group.id)}
                    >
                      <span className="pm-category-number" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{group.label}</span>
                      <ChevronDown size={18} aria-hidden="true" />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    aria-labelledby={buttonId}
                    hidden={!expanded}
                    className="pm-accordion-content"
                  >
                    <p className="pm-group-description">{group.description}</p>
                    {linksFor(group)}
                    {groupLink(group)}
                  </div>
                </section>
              );
            })}
          </div>
        ) : selected ? (
          <section
            className="pm-main"
            id={`${instanceId}-panel`}
            aria-labelledby={`${instanceId}-category-${selected.id}`}
          >
            <div className="pm-group-heading">
              <div>
                <h3>{selected.label}</h3>
                <p className="pm-group-description">{selected.description}</p>
              </div>
              {groupLink(selected)}
            </div>
            {linksFor(selected)}
          </section>
        ) : null}

        <aside
          className="pm-feature"
          aria-labelledby={`${instanceId}-feature-title`}
        >
          <div className="pm-feature-mark" aria-hidden="true">
            <ArrowUpRight size={36} strokeWidth={1.2} />
          </div>
          <p className="pm-eyebrow">{content.feature.eyebrow}</p>
          <h3 id={`${instanceId}-feature-title`}>{content.feature.title}</h3>
          <p className="pm-feature-description">
            {content.feature.description}
          </p>
          <Link
            href={content.feature.href}
            aria-current={current(content.feature.href)}
            onClick={onNavigate}
            className="pm-feature-link"
          >
            {content.feature.label} <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </aside>
      </div>

      <div className="pm-footer">
        {[content.overview, content.secondary].map((link, index) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={current(link.href)}
            onClick={onNavigate}
            className={`pm-footer-link${index === 0 ? " pm-footer-primary" : ""}`}
          >
            <span>
              <span className="pm-link-label">{link.label}</span>
              <span className="pm-link-description">{link.description}</span>
            </span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
}
