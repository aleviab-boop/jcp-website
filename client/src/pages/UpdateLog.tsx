import { useState, useMemo } from "react";
import { trpc } from "@/lib/trpc";
import SiteLayout from "@/components/SiteLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Search,
  Calendar,
  Tag,
  ExternalLink,
  Users,
  ChevronDown,
  ChevronUp,
  Slack,
  Zap,
  Package,
  Shield,
  BarChart2,
  Cpu,
  ShoppingCart,
  Boxes,
  Store,
  CreditCard,
  Globe,
  Layers,
} from "lucide-react";

// ─── Brand Logo Registry ────────────────────────────────────────────────────

const BRAND_LOGOS: Record<string, { logo: string; url?: string; invert?: boolean }> = {
  "Boltic":          { logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/boltic-icon_91dc2963_27a2a707.webp",  url: "https://www.boltic.io",    invert: true },
  "Kaily":           { logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/kaily-icon_293374cd.svg",   url: "https://www.kaily.ai",    invert: true },
  "Pixelbin":        { logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/pixelbin-logo_8b4af3d7_55bbe520.webp", url: "https://www.pixelbin.io", invert: true },
  "Magic Canvas":    { logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/pixelbin-logo_8b4af3d7_55bbe520.webp", url: "https://www.pixelbin.io", invert: true },
  "JCP":             { logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/fynd-logo_2f3dbca6_3ef857ab.webp",    invert: true },
  "JioCommerce":     { logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/fynd-logo_2f3dbca6_3ef857ab.webp",    invert: true },
  "Theme Editor":    { logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/fynd-logo_2f3dbca6_3ef857ab.webp",    invert: true },
  "Order Management":{ logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/fynd-logo_2f3dbca6_3ef857ab.webp",    invert: true },
  "Retail Account":  { logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/fynd-logo_2f3dbca6_3ef857ab.webp",    invert: true },
};

function ProductBadge({ product, size = "sm" }: { product: string; size?: "sm" | "md" }) {
  const brand = BRAND_LOGOS[product];
  const h = size === "md" ? "h-4" : "h-3";
  const px = size === "md" ? "px-3 py-1.5" : "px-2.5 py-1";
  const text = size === "md" ? "text-xs" : "text-xs";
  const inner = (
    <span
      className={`inline-flex items-center gap-1.5 ${px} rounded-full ${text} font-medium bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 transition-colors`}
    >
      {brand ? (
        <img
          src={brand.logo}
          alt={product}
          className={`${h} w-auto object-contain ${brand.invert ? "brightness-0 invert opacity-70" : ""}`}
        />
      ) : null}
      {product}
    </span>
  );
  if (brand?.url) {
    return (
      <a href={brand.url} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
        {inner}
      </a>
    );
  }
  return inner;
}

// ─── Category config ─────────────────────────────────────────────────────────

const CATEGORY_CONFIG: Record<
  string,
  { icon: React.ElementType; color: string; bg: string }
> = {
  "AI & ML":            { icon: Cpu,         color: "text-purple-400",  bg: "bg-purple-500/10 border-purple-500/20" },
  "API & Integrations": { icon: Layers,       color: "text-blue-400",    bg: "bg-blue-500/10 border-blue-500/20" },
  "Security":           { icon: Shield,       color: "text-red-400",     bg: "bg-red-500/10 border-red-500/20" },
  "Billing & Plans":    { icon: CreditCard,   color: "text-yellow-400",  bg: "bg-yellow-500/10 border-yellow-500/20" },
  "Analytics":          { icon: BarChart2,    color: "text-green-400",   bg: "bg-green-500/10 border-green-500/20" },
  "UI/UX":              { icon: Zap,          color: "text-pink-400",    bg: "bg-pink-500/10 border-pink-500/20" },
  "Order Management":   { icon: ShoppingCart, color: "text-orange-400",  bg: "bg-orange-500/10 border-orange-500/20" },
  "Inventory":          { icon: Boxes,        color: "text-teal-400",    bg: "bg-teal-500/10 border-teal-500/20" },
  "In-Store Commerce":  { icon: Store,        color: "text-indigo-400",  bg: "bg-indigo-500/10 border-indigo-500/20" },
  "Performance":        { icon: Globe,        color: "text-cyan-400",    bg: "bg-cyan-500/10 border-cyan-500/20" },
  "Product Update":     { icon: Package,      color: "text-slate-400",   bg: "bg-slate-500/10 border-slate-500/20" },
};

function getCategoryConfig(category: string) {
  return CATEGORY_CONFIG[category] ?? CATEGORY_CONFIG["Product Update"];
}

// ─── Types ───────────────────────────────────────────────────────────────────

interface UpdateEntry {
  id: number;
  title: string;
  summary: string;
  fullContent: string;
  displayTitle: string | null;
  displaySummary: string | null;
  category: string;
  product: string | null;
  author: string;
  team: unknown;
  links: unknown;
  tags: unknown;
  publishedAt: Date;
  slackPermalink: string | null;
  version: string | null;
}

// ─── Entry Card ───────────────────────────────────────────────────────────────

function EntryCard({
  entry,
  onOpen,
}: {
  entry: UpdateEntry;
  onOpen: (e: UpdateEntry) => void;
}) {
  const cfg = getCategoryConfig(entry.category);
  const Icon = cfg.icon;
  const date = new Date(entry.publishedAt);
  const tags = Array.isArray(entry.tags) ? (entry.tags as string[]) : [];
  const links = Array.isArray(entry.links)
    ? (entry.links as { label: string; url: string }[])
    : [];
  const isNew = (Date.now() - date.getTime()) < 7 * 24 * 60 * 60 * 1000;

  return (
    <div
      className="group relative bg-[#1a2035] border border-white/5 rounded-2xl p-6 hover:border-white/15 hover:bg-[#1e2540] transition-all duration-300 cursor-pointer"
      onClick={() => onOpen(entry)}
    >
      {/* Timeline dot */}
      <div className="absolute -left-[25px] top-7 w-3 h-3 rounded-full bg-[#0ea5e9] border-2 border-[#0d1321] group-hover:scale-125 transition-transform" />

      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {/* Category + date */}
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${cfg.bg} ${cfg.color}`}
            >
              <Icon className="w-3 h-3" />
              {entry.category}
            </span>
            {entry.product && <ProductBadge product={entry.product} />}
            {isNew && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 animate-pulse">
                ✦ New
              </span>
            )}
            <span className="text-xs text-white/40 ml-auto flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {date.toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-white font-semibold text-base leading-snug mb-2 group-hover:text-[#0ea5e9] transition-colors line-clamp-2">
            {entry.displayTitle || entry.title}
          </h3>

          {/* Summary */}
          <p className="text-white/55 text-sm leading-relaxed line-clamp-3 mb-3">
            {entry.displaySummary || entry.summary}
          </p>

          {/* Tags + link */}
          <div className="flex items-center gap-2 flex-wrap">
            {tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 text-xs text-white/40 bg-white/5 px-2 py-0.5 rounded-full"
              >
                <Tag className="w-2.5 h-2.5" />
                {tag}
              </span>
            ))}
            {links.length > 0 && (
              <a
                href={links[0].url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 text-xs text-[#0ea5e9] hover:underline ml-auto"
              >
                <ExternalLink className="w-3 h-3" />
                {links[0].label || "View"}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
        <span className="text-xs text-white/35 flex items-center gap-1">
          <Slack className="w-3 h-3" />
          Synced from Slack
        </span>
        {entry.slackPermalink && (
          <a
            href={entry.slackPermalink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-xs text-white/30 hover:text-purple-400 flex items-center gap-1 transition-colors"
          >
            <Slack className="w-3 h-3" />
            Slack
          </a>
        )}
      </div>
    </div>
  );
}

// ─── Detail Modal ─────────────────────────────────────────────────────────────

function EntryModal({
  entry,
  onClose,
}: {
  entry: UpdateEntry | null;
  onClose: () => void;
}) {
  if (!entry) return null;
  const cfg = getCategoryConfig(entry.category);
  const Icon = cfg.icon;
  const date = new Date(entry.publishedAt);
  const team = Array.isArray(entry.team)
    ? (entry.team as { role: string; name: string }[])
    : [];
  const links = Array.isArray(entry.links)
    ? (entry.links as { label: string; url: string }[])
    : [];
  const tags = Array.isArray(entry.tags) ? (entry.tags as string[]) : [];

  return (
    <Dialog open={!!entry} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto bg-[#0d1321] border-white/10 text-white">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${cfg.bg} ${cfg.color}`}
            >
              <Icon className="w-3 h-3" />
              {entry.category}
            </span>
            {entry.product && <ProductBadge product={entry.product} />}
            <span className="text-xs text-white/40 ml-auto">
              {date.toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
          <DialogTitle className="text-white text-xl leading-snug">
            {entry.displayTitle || entry.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5 mt-2">
          {/* AI-rewritten summary */}
          {(entry.displaySummary || entry.summary) && (
            <p className="text-white/75 text-sm leading-relaxed">
              {entry.displaySummary || entry.summary}
            </p>
          )}
          {/* Full raw content (collapsible) */}
          <div className="bg-white/5 rounded-xl p-4 text-sm text-white/55 leading-relaxed whitespace-pre-wrap max-h-56 overflow-y-auto">
            {entry.fullContent}
          </div>

          {links.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-2 flex items-center gap-1">
                <ExternalLink className="w-3.5 h-3.5" /> Links
              </h4>
              <div className="flex flex-wrap gap-2">
                {links.map((l, i) => (
                  <a
                    key={i}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#0ea5e9] hover:underline flex items-center gap-1 bg-[#0ea5e9]/10 border border-[#0ea5e9]/20 rounded-full px-3 py-1"
                  >
                    <ExternalLink className="w-3 h-3" />
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          )}

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((t) => (
                <span
                  key={t}
                  className="text-xs text-white/40 bg-white/5 px-2 py-0.5 rounded-full flex items-center gap-1"
                >
                  <Tag className="w-2.5 h-2.5" />
                  {t}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between pt-2 border-t border-white/5">
            <span className="text-xs text-white/35 flex items-center gap-1">
              <Slack className="w-3 h-3" />
              Synced from Slack #general
            </span>
            {entry.slackPermalink && (
              <a
                href={entry.slackPermalink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors"
              >
                <Slack className="w-3.5 h-3.5" />
                View in Slack
              </a>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function UpdateLog() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedEntry, setSelectedEntry] = useState<UpdateEntry | null>(null);
  const [showAll, setShowAll] = useState(false);

  const { data, isLoading } = trpc.updateLog.list.useQuery(
    {
      limit: 100,
      offset: 0,
      category: activeCategory ?? undefined,
      search: search.trim() || undefined,
    },
    { refetchInterval: 30000 }
  );

  const entries = (data?.entries ?? []) as UpdateEntry[];
  const categories = data?.categories ?? [];
  const total = data?.total ?? 0;

  // Group by month/year for timeline
  const grouped = useMemo(() => {
    const map = new Map<string, UpdateEntry[]>();
    for (const e of entries) {
      const key = new Date(e.publishedAt).toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric",
      });
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(e);
    }
    return map;
  }, [entries]);

  const groupKeys = Array.from(grouped.keys());
  const visibleKeys = showAll ? groupKeys : groupKeys.slice(0, 3);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0d1321] via-[#0f1a2e] to-[#0d1321] pt-24 pb-16 border-b border-white/5">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-[#4a154b]/20 border border-[#4a154b]/30 rounded-full px-4 py-1.5 mb-6">
            <Slack className="w-4 h-4 text-[#e01e5a]" />
            <span className="text-sm text-white/70">
              Auto-synced from Slack #general
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Product Update Log
          </h1>
          <p className="text-white/55 text-lg max-w-2xl mx-auto mb-8">
            Every release note, feature launch, and platform improvement —
            sourced directly from our engineering team's Slack announcements.
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 text-sm">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{total}</div>
              <div className="text-white/40">Release Notes</div>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="text-center">
              <div className="text-2xl font-bold text-white">
                {categories.length}
              </div>
              <div className="text-white/40">Categories</div>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="text-center">
              <div className="text-2xl font-bold text-[#0ea5e9]">Live</div>
              <div className="text-white/40">Auto-synced</div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky filter bar */}
      <section className="bg-[#0d1321]/95 border-b border-white/5 sticky top-0 z-20 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <Input
                placeholder="Search release notes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#0ea5e9]/50 h-9 text-sm"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setActiveCategory(null)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  activeCategory === null
                    ? "bg-[#0ea5e9] text-white"
                    : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white"
                }`}
              >
                All
              </button>
              {categories.map((cat) => {
                const cfg = getCategoryConfig(cat);
                return (
                  <button
                    key={cat}
                    onClick={() =>
                      setActiveCategory(activeCategory === cat ? null : cat)
                    }
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all border ${
                      activeCategory === cat
                        ? `${cfg.bg} ${cfg.color} border-current`
                        : "bg-white/5 text-white/50 border-white/10 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-[#0d1321] min-h-screen py-12">
        <div className="max-w-3xl mx-auto px-6">
          {isLoading ? (
            <div className="space-y-6">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-40 bg-white/5 rounded-2xl" />
              ))}
            </div>
          ) : entries.length === 0 ? (
            <div className="text-center py-24">
              <Slack className="w-12 h-12 text-white/20 mx-auto mb-4" />
              <h3 className="text-white/60 text-lg font-medium mb-2">
                No release notes yet
              </h3>
              <p className="text-white/35 text-sm mb-4">
                Sync from Slack to pull the latest release notes from #general.
              </p>
              <p className="text-white/25 text-xs">
                Admins can trigger a sync from Admin Dashboard → Automation →
                "Sync Slack Release Notes".
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {visibleKeys.map((monthKey) => {
                const monthEntries = grouped.get(monthKey) ?? [];
                return (
                  <div key={monthKey}>
                    {/* Month header */}
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-2 h-2 rounded-full bg-[#0ea5e9]" />
                      <h2 className="text-sm font-semibold text-white/50 uppercase tracking-widest">
                        {monthKey}
                      </h2>
                      <div className="flex-1 h-px bg-white/5" />
                      <span className="text-xs text-white/25">
                        {monthEntries.length} update
                        {monthEntries.length !== 1 ? "s" : ""}
                      </span>
                    </div>

                    {/* Cards with timeline line */}
                    <div className="relative pl-6 border-l border-white/10 space-y-4">
                      {monthEntries.map((entry) => (
                        <EntryCard
                          key={entry.id}
                          entry={entry}
                          onOpen={setSelectedEntry}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}

              {groupKeys.length > 3 && (
                <div className="text-center pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setShowAll(!showAll)}
                    className="bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white gap-2"
                  >
                    {showAll ? (
                      <>
                        <ChevronUp className="w-4 h-4" /> Show Less
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4" /> Load Older Updates (
                        {groupKeys.length - 3} more months)
                      </>
                    )}
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <EntryModal
        entry={selectedEntry}
        onClose={() => setSelectedEntry(null)}
      />
    </SiteLayout>
  );
}
