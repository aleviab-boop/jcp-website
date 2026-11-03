import { useMemo, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { Link } from "wouter";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  editions2027Updates,
  editionStatusNote,
  type ChapterId,
} from "@/content/editions2027";
import "./release-explorer.css";

const filters: { id: ChapterId | "all"; label: string }[] = [
  { id: "all", label: "All updates" },
  { id: "plan", label: "Plan" },
  { id: "make", label: "Buy & make" },
  { id: "move", label: "Move" },
  { id: "sell", label: "Sell & serve" },
];

export default function ReleaseExplorer() {
  const [query, setQuery] = useState("");
  const [chapter, setChapter] = useState<ChapterId | "all">("all");
  const results = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return editions2027Updates.filter(update => {
      const text = [
        update.title,
        update.product,
        update.summary,
        update.detail,
        update.impact,
        ...update.tags,
      ]
        .join(" ")
        .toLowerCase();
      return (
        (chapter === "all" || update.chapter === chapter) &&
        terms.every(term => text.includes(term))
      );
    });
  }, [query, chapter]);

  const clearFilters = () => {
    setQuery("");
    setChapter("all");
  };

  return (
    <section
      className="u27-releases"
      id="updates"
      aria-labelledby="u27-release-heading"
    >
      <div className="u27-releases-inner">
        <header className="u27-releases-header">
          <div>
            <p className="u27-releases-eyebrow">The release index</p>
            <h2 id="u27-release-heading">
              What shipped.
              <br />
              What changed.
            </h2>
          </div>
          <p className="u27-releases-intro">
            Production migrations, product releases and rollout milestones, with
            the operational change and availability behind each update.
          </p>
        </header>

        <div className="u27-releases-controls">
          <div className="u27-releases-search">
            <Search size={20} aria-hidden="true" />
            <label className="sr-only" htmlFor="u27-release-search">
              Search edition updates
            </label>
            <input
              id="u27-release-search"
              type="search"
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Find a product, release or impact"
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                className="u27-releases-search-clear"
                onClick={() => setQuery("")}
                aria-label="Clear search"
              >
                <X size={18} aria-hidden="true" />
              </button>
            )}
          </div>
          <div
            className="u27-releases-filters"
            role="group"
            aria-label="Filter updates by journey stage"
          >
            {filters.map(filter => (
              <button
                key={filter.id}
                type="button"
                aria-pressed={chapter === filter.id}
                onClick={() => setChapter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="u27-releases-list-meta">
          <p role="status" aria-live="polite" aria-atomic="true">
            {results.length} {results.length === 1 ? "update" : "updates"}
            {chapter !== "all"
              ? ` · ${filters.find(filter => filter.id === chapter)?.label}`
              : " to explore"}
          </p>
          {(query || chapter !== "all") && (
            <button type="button" onClick={clearFilters}>
              Clear filters <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="u27-releases-list">
          {results.map(update => (
            <Dialog key={update.id}>
              <DialogTrigger asChild>
                <button
                  className="u27-releases-row"
                  type="button"
                  aria-label={`Explore ${update.title}`}
                >
                  <span className="u27-releases-number" aria-hidden="true">
                    {String(editions2027Updates.indexOf(update) + 1).padStart(
                      2,
                      "0"
                    )}
                  </span>
                  <span className="u27-releases-copy">
                    <span className="u27-releases-product">
                      {update.product}
                    </span>
                    <span className="u27-releases-title">{update.title}</span>
                    <span className="u27-releases-summary">
                      {update.summary}
                    </span>
                  </span>
                  <span
                    className="u27-releases-status"
                    data-status={update.status}
                  >
                    <span aria-hidden="true" />
                    {update.status}
                  </span>
                  <span className="u27-releases-arrow" aria-hidden="true">
                    <ArrowRight size={22} />
                  </span>
                </button>
              </DialogTrigger>
              <DialogContent className="u27-release-dialog">
                <p className="u27-release-dialog-product">{update.product}</p>
                <DialogTitle className="u27-release-dialog-title">
                  {update.title}
                </DialogTitle>
                <DialogDescription className="u27-release-dialog-summary">
                  {update.summary}
                </DialogDescription>
                <div
                  className="u27-release-dialog-status"
                  data-status={update.status}
                >
                  <span aria-hidden="true" />
                  {update.status}
                </div>
                <div className="u27-release-dialog-impact">
                  <h3 className="u27-release-dialog-product">What changed</h3>
                  <p className="u27-release-dialog-detail">{update.impact}</p>
                </div>
                <p className="u27-release-dialog-detail">{update.detail}</p>
                <ul className="u27-release-dialog-tags" aria-label="Topics">
                  {update.tags.map(tag => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                {update.href && (
                  <Link href={update.href} className="u27-release-dialog-link">
                    Explore the product{" "}
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                )}
              </DialogContent>
            </Dialog>
          ))}
          {results.length === 0 && (
            <div className="u27-releases-empty">
              <h3>No updates found.</h3>
              <p>Try another word or browse all product updates.</p>
              <button type="button" onClick={clearFilters}>
                Show all updates <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
        <p className="u27-releases-note">{editionStatusNote}</p>
      </div>
    </section>
  );
}
