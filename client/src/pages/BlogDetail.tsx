import { Link, useParams } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import SiteLayout from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Streamdown } from "streamdown";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Tag,
  Share2,
  BarChart3,
  Loader2,
  User,
} from "lucide-react";

export default function BlogDetail() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug || "";

  const { data: post, isLoading, error } = trpc.content.getBlogPost.useQuery(
    { slug },
    { enabled: !!slug }
  );

  // ── SEO ──────────────────────────────────────────────────────────────────
  // Must be called unconditionally (before any early returns) to satisfy
  // React's Rules of Hooks. Derive values from post when available.
  const tags = post?.tags && Array.isArray(post.tags) ? (post.tags as string[]) : [];

  const seoTitle = (() => {
    if (!post) return "JCP Blog";
    if (post.metaTitle) return post.metaTitle.slice(0, 60);
    const base = `${post.title} — JCP Blog`;
    return base.length <= 60 ? base : `${post.title.slice(0, 54)}…`;
  })();

  const seoDescription = (() => {
    if (!post) return "Commerce insights and thought leadership from the Jio Commerce Platform team.";
    if (post.metaDescription) return post.metaDescription.slice(0, 160);
    if (post.excerpt) return post.excerpt.slice(0, 160);
    return `Read "${post.title}" on the JCP Blog — insights on commerce, retail technology, and AI-powered operations.`;
  })();

  const seoKeywords = [
    ...tags.map((t) => String(t).toLowerCase()),
    post?.category ? post.category.toLowerCase() : null,
    "jcp blog",
    "commerce insights",
    "retail technology",
  ]
    .filter(Boolean)
    .join(", ");

  // Hook called unconditionally — no early returns above this line
  useSEO({ title: seoTitle, description: seoDescription, keywords: seoKeywords });

  // ── Early returns (after all hooks) ──────────────────────────────────────
  if (isLoading) {
    return (
      <SiteLayout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#0057FF]" />
          <span className="ml-3 text-muted-foreground">Loading article...</span>
        </div>
      </SiteLayout>
    );
  }

  if (error || !post) {
    return (
      <SiteLayout>
        <div className="min-h-[60vh] flex flex-col items-center justify-center">
          <BarChart3 className="w-16 h-16 text-muted-foreground/30 mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">Article Not Found</h2>
          <p className="text-muted-foreground mb-6">The article you're looking for doesn't exist or has been removed.</p>
          <Link href="/blog">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Blog
            </Button>
          </Link>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative bg-[#F1F3FE] py-12 md:py-16">
        <div className="container">
          <Link href="/blog" className="inline-flex items-center text-sm text-[#555] hover:text-[#0057FF] mb-6 gap-1">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              {post.category && (
                <span className="text-xs font-medium text-[#0057FF] bg-white/90 px-3 py-1 rounded-full border border-[#0057FF]/20">
                  {post.category}
                </span>
              )}
              {post.publishedAt && (
                <span className="text-xs text-[#666] flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(post.publishedAt).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                </span>
              )}
              {post.readTimeMinutes && (
                <span className="text-xs text-[#666] flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {post.readTimeMinutes} min read
                </span>
              )}
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#141414] leading-tight mb-4">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="text-lg text-[#555] leading-relaxed">{post.excerpt}</p>
            )}
            <div className="flex items-center gap-4 mt-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#0057FF]/10 flex items-center justify-center">
                  <User className="w-4 h-4 text-[#0057FF]" />
                </div>
                <span className="text-sm text-[#333]">{post.author || "JioCommerce Team"}</span>
              </div>
              {post.seoScore && (
                <div className="flex items-center gap-2">
                  <div className="h-2 w-16 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${post.seoScore >= 70 ? "bg-green-500" : post.seoScore >= 40 ? "bg-yellow-500" : "bg-red-500"}`}
                      style={{ width: `${post.seoScore}%` }}
                    />
                  </div>
                  <span className="text-xs text-[#666]">SEO {post.seoScore}/100</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      {post.featuredImageUrl && (
        <section className="bg-background -mt-8 relative z-10">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <img
                src={post.featuredImageUrl}
                alt={post.title}
                className="w-full h-auto rounded-2xl shadow-xl border border-border/50 block"
              />
            </div>
          </div>
        </section>
      )}

      {/* Article Content */}
      <section className="py-12 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <article className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-foreground prose-a:no-underline prose-a:pointer-events-none prose-strong:text-foreground prose-li:text-muted-foreground">
              <Streamdown>{(post.htmlContent || post.content || "").replace(/<a\s[^>]*>(.*?)<\/a>/gi, "$1")}</Streamdown>
            </article>

            {/* Tags */}
            {tags.length > 0 && (
              <div className="mt-10 pt-6 border-t border-border/50">
                <div className="flex items-center gap-2 flex-wrap">
                  <Tag className="w-4 h-4 text-muted-foreground" />
                  {tags.map((tag) => (
                    <span key={tag} className="text-xs bg-secondary px-3 py-1 rounded-full text-muted-foreground hover:bg-secondary/80 transition-colors">
                      {String(tag)}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Share */}
            <div className="mt-6 pt-6 border-t border-border/50 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Share this article</span>
              <div className="flex gap-2">
                <Button variant="outline" className="gap-1" onClick={() => navigator.clipboard.writeText(window.location.href)}>
                  <Share2 className="w-3.5 h-3.5" /> Copy Link
                </Button>
              </div>
            </div>

            {/* SEO Metadata (visible for admin) */}
            {(post.metaTitle || post.metaDescription) && (
              <Card className="mt-8 border-[#0057FF]/20 bg-[#0057FF]/5">
                <CardContent className="p-4">
                  <h4 className="text-sm font-semibold text-[#0057FF] mb-2">SEO Metadata</h4>
                  {post.metaTitle && (
                    <p className="text-xs text-muted-foreground mb-1"><strong>Title:</strong> {post.metaTitle}</p>
                  )}
                  {post.metaDescription && (
                    <p className="text-xs text-muted-foreground"><strong>Description:</strong> {post.metaDescription}</p>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-[#0057FF]">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">Want More Insights?</h2>
          <p className="text-base leading-relaxed text-white/80 mb-8 max-w-2xl mx-auto">
            Explore our full library of commerce insights, technology deep-dives, and industry analysis.
          </p>
          <Link href="/blog">
            <Button className="bg-white text-[#0057FF] hover:bg-white/90 gap-2">
              Browse All Articles <ArrowLeft className="w-4 h-4 rotate-180" />
            </Button>
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
