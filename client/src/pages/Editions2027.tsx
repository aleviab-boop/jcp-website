import { useEffect, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { Link } from "wouter";
import { useReducedMotion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useSEO } from "@/hooks/useSEO";
import InteractiveHero from "@/components/editions2027/InteractiveHero";
import ProductShowcase from "@/components/editions2027/ProductShowcase";
import CapabilityAtlas from "@/components/editions2027/CapabilityAtlas";
import AriaProductGallery from "@/components/editions2027/AriaProductGallery";
import ReleaseExplorer from "@/components/editions2027/ReleaseExplorer";
import { editions2027Updates } from "@/content/editions2027";
import "./editions2027.css";

const CHAPTERS = [
  { label: "Plan", target: "feature-planning" },
  { label: "Buy & make", target: "feature-sourcing" },
  { label: "Move", target: "feature-ratio-packs" },
  { label: "Sell & serve", target: "feature-jiomart" },
  { label: "Platform", target: "wider-platform" },
];
export default function Editions2027() {
  useSEO({
    title: "JioCommerce Editions 2027 | Explore the latest product releases",
    description:
      "Explore product releases across planning, sourcing, production, fulfilment and retail. See JioCommerce capabilities in action in the 2027 Edition.",
    keywords:
      "JioCommerce, Editions 2027, product releases, end to end commerce",
  });
  const reducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  useEffect(() => {
    const previous = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = reducedMotion
      ? "auto"
      : "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = previous;
    };
  }, [reducedMotion]);
  useEffect(() => {
    const sectionChapters: Record<string, number> = {
      "feature-planning": 0,
      "feature-sourcing": 1,
      "feature-ratio-packs": 2,
      "feature-jiomart": 3,
      "feature-store-ops": 3,
      "feature-horizon": 3,
      "wider-platform": 4,
    };
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            setActive(sectionChapters[entry.target.id] ?? null);
          }
      },
      { rootMargin: "-15% 0px -55% 0px", threshold: 0 }
    );
    Object.keys(sectionChapters).forEach(id => {
      const target = document.getElementById(id);
      if (target) observer.observe(target);
    });
    return () => observer.disconnect();
  }, []);
  function explore(index: number) {
    setActive(index);
    document.getElementById(CHAPTERS[index].target)?.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
      block: "start",
    });
  }
  return (
    <div className="u27-page u27-showcase-page">
      <a className="u27-skip" href="#showcase">
        Skip to the product showcase
      </a>
      <header className="u27-header">
        <div className="u27-brand-group">
          <Link href="/" className="u27-brand" aria-label="JioCommerce home">
            JioCommerce
          </Link>
          <span className="u27-edition-label">EDITIONS 2027</span>
        </div>
        <nav className="u27-header-links" aria-label="Edition navigation">
          <a href="#capabilities">Explore the features</a>
          <a href="#updates">All updates</a>
          <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
            <DialogTrigger
              className="u27-menu-button"
              aria-label="Open edition menu"
            >
              <Menu size={21} />
            </DialogTrigger>
            <DialogContent className="u27-menu-dialog">
              <DialogTitle>The 2027 Edition.</DialogTitle>
              <DialogDescription>
                Explore the products. See the work.
              </DialogDescription>
              <div className="u27-menu-links">
                {[
                  { href: "#capabilities", label: "Inside the products" },
                  { href: "#showcase", label: "Featured releases" },
                  ...CHAPTERS.map(item => ({
                    href: `#${item.target}`,
                    label: item.label,
                  })),
                  { href: "#feature-horizon", label: "Horizon product film" },
                  { href: "#updates", label: "Every update" },
                ].map(item => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={event => {
                      event.preventDefault();
                      setMenuOpen(false);
                      const target = document.querySelector(item.href);
                      window.setTimeout(
                        () =>
                          target?.scrollIntoView({
                            behavior: reducedMotion ? "instant" : "smooth",
                          }),
                        100
                      );
                    }}
                  >
                    {item.label}
                    <ArrowUpRight />
                  </a>
                ))}
                <Link href="/editions">
                  Previous editions
                  <ArrowUpRight />
                </Link>
              </div>
            </DialogContent>
          </Dialog>
        </nav>
      </header>
      <main>
        <InteractiveHero onExplore={explore} />
        <nav className="u27-journey-nav" aria-label="Browse product showcases">
          <span className="u27-eyebrow">EXPLORE THE WORK</span>
          <div>
            {CHAPTERS.map((chapter, index) => (
              <button
                key={chapter.target}
                aria-pressed={active === index}
                onClick={() => explore(index)}
              >
                <span className="u27-nav-dot" />
                {chapter.label}
              </button>
            ))}
          </div>
          <a href="#updates">
            All {editions2027Updates.length} updates
            <ArrowUpRight size={15} />
          </a>
        </nav>
        <CapabilityAtlas />
        <ProductShowcase />
        <AriaProductGallery />
        <ReleaseExplorer />
        <section className="u27-closing">
          <div className="u27-eyebrow">JIOCOMMERCE / EDITIONS 2027</div>
          <h2>
            See it working.
            <br />
            <span>In your business.</span>
          </h2>
          <div className="u27-closing-bottom">
            <p>
              Go deeper with a product walkthrough.
              <br />
              Talk capabilities, integrations and deployment with the team.
            </p>
            <Link className="u27-pill u27-pill-light" href="/demo">
              Book a product demo
              <ArrowUpRight size={19} />
            </Link>
          </div>
        </section>
      </main>
      <footer className="u27-footer">
        <Link href="/" className="u27-brand">
          JioCommerce
        </Link>
        <span>Editions 2027 / First edition / 26 December 2026</span>
        <div>
          <Link href="/editions">Previous editions</Link>
          <Link href="/privacy-policy">Privacy</Link>
          <a href="#unfolded-title">
            Back to top
            <ArrowUpRight size={15} />
          </a>
        </div>
      </footer>
    </div>
  );
}
