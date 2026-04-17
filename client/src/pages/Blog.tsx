import { useState } from "react";
import { Link } from "wouter";
import SiteLayout from "@/components/SiteLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import {
  Search,
  BarChart3,
  Clock,
  Calendar,
  ArrowRight,
  Tag,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from "lucide-react";

/** Convert hyphenated-lowercase category to Title Case (e.g. "ai-commerce" → "AI Commerce") */
function toTitleCase(str: string): string {
  const acronyms = new Set(['ai', 'api', 'pos', 'crm', 'erp', 'ui', 'ux', 'seo', 'd2c', 'b2b', 'b2c']);
  return str
    .split('-')
    .map(word => acronyms.has(word.toLowerCase()) ? word.toUpperCase() : word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export default function Blog() {
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState<string | undefined>(undefined);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  const { data: blogData, isLoading } = trpc.content.getBlogPosts.useQuery({
    page,
    limit: 12,
    category,
    search: search || undefined,
  });

  const { data: categoriesData } = trpc.content.getBlogCategories.useQuery();

  const posts = blogData?.posts || [];
  const totalPages = blogData?.totalPages || 0;
  const total = blogData?.total || 0;
  const categories = categoriesData || [];

  const handleSearch = () => {
    setSearch(searchInput);
    setPage(1);
  };

  const featured = posts.length > 0 ? posts[0] : null;
  const gridPosts = posts.length > 1 ? posts.slice(1) : [];

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative bg-[#F1F3FE] py-16 md:py-20">
        <div className="container text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#0057FF]/10 border border-[#0057FF]/20 text-[#0057FF] mb-6">
            Blog & Insights
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4" style={{ color: '#141414' }}>
            Commerce Insights & Thought Leadership
          </h1>
          <p className="text-lg max-w-2xl mx-auto mb-8" style={{ color: '#555' }}>
            Stay ahead with the latest trends, strategies, and innovations in unified commerce, AI, and retail technology.
          </p>
          <div className="max-w-md mx-auto flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search articles..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="pl-10 bg-white border-gray-200 text-gray-900 placeholder:text-gray-400 h-11"
              />
            </div>
            <Button onClick={handleSearch} className="bg-[#0057FF] hover:bg-[#0041CC] text-white h-11">
              Search
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="border-b border-border/50 bg-background sticky top-0 z-10">
        <div className="container py-3">
          <div className="flex overflow-x-auto gap-1">
            <button
              onClick={() => { setCategory(undefined); setPage(1); }}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                !category ? "bg-[#0057FF] text-white" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              All {total > 0 && `(${total})`}
            </button>
            {categories.map((cat: any) => (
              <button
                key={cat.category}
                onClick={() => { setCategory(cat.category); setPage(1); }}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  category === cat.category ? "bg-[#0057FF] text-white" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {toTitleCase(cat.category)} ({cat.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-[#0057FF]" />
              <span className="ml-3 text-muted-foreground">Loading articles...</span>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-16">
              <BarChart3 className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No articles found</h3>
              <p className="text-muted-foreground mb-4">
                {search ? "Try a different search term." : "Blog posts will appear here once generated by the automation system."}
              </p>
              {(search || category) && (
                <Button variant="outline" onClick={() => { setSearch(""); setSearchInput(""); setCategory(undefined); }}>
                  Clear Filters
                </Button>
              )}
            </div>
          ) : (
            <>
              {/* Featured Post */}
              {featured && (
                <Link href={`/blog/${featured.slug}`}>
                  <Card className="mb-8 overflow-hidden !border-0 hover:shadow-lg transition-all group cursor-pointer !p-0 !gap-0" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)' }}>
                    <div className="grid md:grid-cols-2">
                      <div className="bg-gradient-to-br from-[#0057FF]/10 to-[#6464FF]/10 overflow-hidden relative" style={{ aspectRatio: '16/9', borderRadius: '0.75rem 0.75rem 0 0' }}>
                        {featured.featuredImageUrl ? (
                          <img src={featured.featuredImageUrl} alt={featured.title} className="absolute inset-0 w-full h-full object-cover block group-hover:scale-105 transition-transform duration-300" />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center"><BarChart3 className="w-16 h-16 text-[#0057FF]/30" /></div>
                        )}
                      </div>
                      <CardContent className="p-6 md:p-8 flex flex-col justify-center">
                        <div className="flex items-center gap-2 mb-3 flex-wrap">
                          <span className="text-xs font-medium text-[#0057FF] bg-[#0057FF]/10 px-2 py-0.5 rounded-full">
                            {toTitleCase(featured.category || 'Insights')}
                          </span>
                          {featured.publishedAt && (
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(featured.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                            </span>
                          )}
                          {featured.readTimeMinutes && (
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <Clock className="w-3 h-3" />{featured.readTimeMinutes} min
                            </span>
                          )}
                        </div>
                        <h2 className="text-xl md:text-2xl font-bold text-foreground mb-3 group-hover:text-[#0057FF] transition-colors">
                          {featured.title}
                        </h2>
                        <p className="text-muted-foreground mb-4">{featured.excerpt}</p>
                        {featured.tags && Array.isArray(featured.tags) && (featured.tags as string[]).length > 0 ? (
                          <div className="flex items-center gap-2 mb-4 flex-wrap">
                            {(featured.tags as string[]).slice(0, 4).map((tag: string) => (
                              <span key={String(tag)} className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded flex items-center gap-1">
                                <Tag className="w-3 h-3" />{String(tag)}
                              </span>
                            ))}
                          </div>
                        ) : null}
                        <span className="text-sm font-medium text-[#0057FF] flex items-center gap-1 group-hover:underline">
                          Read Full Article <ArrowRight className="w-4 h-4" />
                        </span>
                      </CardContent>
                    </div>
                  </Card>
                </Link>
              )}

              {/* Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gridPosts.map((post: any) => (
                  <Link key={post.id} href={`/blog/${post.slug}`}>
                    <Card className="group hover:shadow-lg transition-all duration-300 !border-0 overflow-hidden cursor-pointer h-full !p-0 !gap-0" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)' }}>
                      <div className="bg-gradient-to-br from-[#0057FF]/10 to-[#6464FF]/10 overflow-hidden relative" style={{ aspectRatio: '16/9', borderRadius: '0.75rem 0.75rem 0 0' }}>
                        {post.featuredImageUrl ? (
                          <img src={post.featuredImageUrl} alt={post.title} className="absolute inset-0 w-full h-full object-cover block group-hover:scale-105 transition-transform duration-300" />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center"><BarChart3 className="w-10 h-10 text-[#0057FF]/20" /></div>
                        )}
                      </div>
                      <CardContent className="p-5">
                        <div className="flex items-center gap-2 mb-3 flex-wrap">
                          <span className="text-xs font-medium text-[#0057FF] bg-[#0057FF]/10 px-2 py-0.5 rounded-full">
                            {toTitleCase(post.category || 'Insights')}
                          </span>
                          {post.publishedAt && (
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                            </span>
                          )}
                          {post.readTimeMinutes && (
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <Clock className="w-3 h-3" />{post.readTimeMinutes} min
                            </span>
                          )}
                        </div>
                        <h3 className="font-semibold text-foreground mb-2 group-hover:text-[#0057FF] transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{post.excerpt}</p>
                        {post.tags && Array.isArray(post.tags) && (post.tags as string[]).length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-3">
                            {(post.tags as string[]).slice(0, 3).map((tag: string) => (
                              <span key={tag} className="text-[10px] bg-secondary px-2 py-0.5 rounded-full text-muted-foreground">{tag}</span>
                            ))}
                          </div>
                        )}
                        <div className="flex items-center justify-between">
                          {post.seoScore && (
                            <div className="flex items-center gap-1 flex-1 mr-3">
                              <div className="h-1.5 flex-1 bg-secondary rounded-full overflow-hidden max-w-[80px]">
                                <div
                                  className={`h-full rounded-full ${post.seoScore >= 70 ? "bg-green-500" : post.seoScore >= 40 ? "bg-yellow-500" : "bg-red-500"}`}
                                  style={{ width: `${post.seoScore}%` }}
                                />
                              </div>
                              <span className="text-[10px] text-muted-foreground">SEO {post.seoScore}</span>
                            </div>
                          )}
                          <span className="text-xs font-medium text-[#0057FF] flex items-center gap-1 group-hover:underline">
                            Read <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-10">
                  <Button variant="outline" onClick={() => setPage(page - 1)} disabled={page <= 1}>
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                    const p = i + 1;
                    return (
                      <Button
                        key={p}
                        variant={page === p ? "default" : "outline"}
                        onClick={() => setPage(p)}
                        className={page === p ? "bg-[#0057FF] text-white" : ""}
                      >
                        {p}
                      </Button>
                    );
                  })}
                  <Button variant="outline" onClick={() => setPage(page + 1)} disabled={page >= totalPages}>
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 md:py-20 text-white" style={{ background: 'linear-gradient(135deg, #0057FF 0%, #3B82F6 50%, #6464FF 100%)' }}>
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">Never Miss an Update</h2>
          <p className="text-base leading-relaxed text-white/70 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for weekly insights on e-commerce trends, retail technology, and commerce innovation.
          </p>
          <div className="flex max-w-md mx-auto gap-2">
            <Input placeholder="Enter your email" className="bg-white/10 border-white/20 text-white placeholder:text-white/40" />
            <Button className="bg-white text-[#0057FF] hover:bg-white/90">Subscribe</Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
