import { Link, useParams } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import SiteLayout from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Tag,
  BarChart3,
  Loader2,
  User,
  Twitter,
  Linkedin,
  Link2,
  ChevronRight,
  ImageIcon,
} from "lucide-react";
import { useEffect, useRef, useState, useCallback } from "react";
import { toast } from "sonner";

// ── Table of Contents ──────────────────────────────────────────────────────────
interface TocItem {
  id: string;
  text: string;
  level: number;
}

function extractToc(html: string): TocItem[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");
  const headings = Array.from(doc.querySelectorAll("h2, h3"));
  return headings.map((h, i) => {
    const id = h.id || `section-${i}`;
    return { id, text: h.textContent || "", level: parseInt(h.tagName[1]) };
  });
}

function injectHeadingIds(html: string): string {
  let counter = 0;
  return html.replace(/<(h[23])([^>]*)>/gi, (_match, tag, attrs) => {
    if (/id=/i.test(attrs)) return `<${tag}${attrs}>`;
    const id = `section-${counter++}`;
    return `<${tag}${attrs} id="${id}">`;
  });
}

/**
 * Inject section images into HTML after each H2 whose text matches a key in sectionImages.
 * Images are inserted as a styled figure element immediately after the closing </h2>.
 */
function injectSectionImages(html: string, sectionImages: Record<string, string>): string {
  if (!sectionImages || Object.keys(sectionImages).length === 0) return html;

  return html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (fullMatch, attrs, innerText) => {
    const text = innerText.replace(/<[^>]+>/g, "").trim();
    const imageUrl = sectionImages[text];
    if (!imageUrl) return fullMatch;

    const figure = `<figure class="section-image-figure" style="margin:2rem auto 2.5rem;max-width:640px;border-radius:12px;overflow:hidden;"><img src="${imageUrl}" alt="${text}" loading="lazy" style="width:100%;max-height:360px;object-fit:cover;display:block;border-radius:12px;" /></figure>`;
    return `<h2${attrs}>${innerText}</h2>${figure}`;
  });
}

// ── Social Share ───────────────────────────────────────────────────────────────
function ShareButtons({ title }: { title: string }) {
  const url = typeof window !== "undefined" ? window.location.href : "";
  const encoded = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const copyLink = () => {
    navigator.clipboard.writeText(url).then(() => toast.success("Link copied!"));
  };

  return (
    <div className="flex flex-col gap-2 mt-4">
      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Share</p>
      <a
        href={`https://twitter.com/intent/tweet?url=${encoded}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <Twitter className="w-4 h-4" /> X / Twitter
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <Linkedin className="w-4 h-4" /> LinkedIn
      </a>
      <button
        onClick={copyLink}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
      >
        <Link2 className="w-4 h-4" /> Copy Link
      </button>
    </div>
  );
}

// ── Sticky Sidebar ─────────────────────────────────────────────────────────────
function ArticleSidebar({
  toc,
  post,
  activeId,
}: {
  toc: TocItem[];
  post: { title: string; publishedAt?: number | Date | null; author?: string | null; readTimeMinutes?: number | null };
  activeId: string;
}) {
  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <div className="sticky top-28 space-y-6">
        {/* TOC */}
        {toc.length > 0 && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
              Contents
            </p>
            <nav className="space-y-1">
              {toc.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`flex items-start gap-1.5 text-sm leading-snug transition-colors py-0.5 ${
                    item.level === 3 ? "pl-3" : ""
                  } ${
                    activeId === item.id
                      ? "text-[#0057FF] font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {activeId === item.id && (
                    <ChevronRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#0057FF]" />
                  )}
                  <span>{item.text}</span>
                </a>
              ))}
            </nav>
          </div>
        )}

        {/* Divider */}
        <div className="border-t border-border/40" />

        {/* Meta */}
        <div className="space-y-3">
          {post.publishedAt && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4 shrink-0" />
              <span>
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
          )}
          {post.readTimeMinutes && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4 shrink-0" />
              <span>{post.readTimeMinutes} min read</span>
            </div>
          )}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <User className="w-4 h-4 shrink-0" />
            <span>{post.author || "JioCommerce Team"}</span>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border/40" />

        {/* Share */}
        <ShareButtons title={post.title} />
      </div>
    </aside>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────
export default function BlogDetail() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug || "";
  const contentRef = useRef<HTMLDivElement>(null);
  const [toc, setToc] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState("");
  const [processedHtml, setProcessedHtml] = useState("");
  const [sectionImages, setSectionImages] = useState<Record<string, string>>({});
  const [imagesGenerating, setImagesGenerating] = useState(false);

  const { data: post, isLoading, error } = trpc.content.getBlogPost.useQuery(
    { slug },
    { enabled: !!slug }
  );

  const generateSectionImagesMutation = trpc.content.generateSectionImages.useMutation({
    onSuccess: (data) => {
      if (data && Object.keys(data).length > 0) {
        setSectionImages(data as Record<string, string>);
      }
      setImagesGenerating(false);
    },
    onError: () => {
      setImagesGenerating(false);
    },
  });

  // ── SEO ──────────────────────────────────────────────────────────────────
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

  useSEO({ title: seoTitle, description: seoDescription, keywords: seoKeywords });

  // ── Process HTML: inject IDs + extract TOC ────────────────────────────────
  useEffect(() => {
    if (!post) return;
    const raw = (post.htmlContent || post.content || "").replace(/<a\s[^>]*>(.*?)<\/a>/gi, "$1");
    const withIds = injectHeadingIds(raw);
    setProcessedHtml(withIds);
    setToc(extractToc(withIds));

    // Load existing section images from DB
    if (post.sectionImages && Object.keys(post.sectionImages as Record<string, string>).length > 0) {
      setSectionImages(post.sectionImages as Record<string, string>);
    } else {
      // Trigger generation if no images exist yet
      setImagesGenerating(true);
      generateSectionImagesMutation.mutate({ slug: post.slug });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [post?.id]);

  // ── Inject section images into HTML when both are ready ───────────────────
  const finalHtml = useCallback(() => {
    if (!processedHtml) return "";
    return injectSectionImages(processedHtml, sectionImages);
  }, [processedHtml, sectionImages]);

  // ── Active TOC item via IntersectionObserver ──────────────────────────────
  useEffect(() => {
    if (!contentRef.current || toc.length === 0) return;
    const headings = contentRef.current.querySelectorAll("h2[id], h3[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [toc, processedHtml]);

  // ── Early returns ─────────────────────────────────────────────────────────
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
          <p className="text-muted-foreground mb-6">
            The article you're looking for doesn't exist or has been removed.
          </p>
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
    <SiteLayout relatedContent={{ title: post.title, description: post.excerpt }}>
      {/* ── Hero Header (WooCommerce-style: white bg, generous spacing) ──── */}
      <section className="bg-white pt-28 pb-10 md:pt-36 md:pb-14">
        <div className="max-w-[720px] mx-auto px-6">
          <Link
            href="/blog"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-[#0057FF] mb-8 gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>

          {post.category && (
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0057FF]">
                {post.category}
              </span>
            </div>
          )}

          <h1 className="text-[2.5rem] md:text-[3.25rem] lg:text-[3.75rem] font-extrabold tracking-tight text-[#141414] leading-[1.1] mb-8">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-xl md:text-[1.375rem] text-[#555] leading-[1.7] mb-10">{post.excerpt}</p>
          )}

          {/* Author + meta row */}
          <div className="flex items-center gap-4 flex-wrap text-sm text-muted-foreground border-t border-border/30 pt-6">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#0057FF] to-[#7C3AED] flex items-center justify-center text-white text-xs font-bold">
                {(post.author || "JC").slice(0, 2).toUpperCase()}
              </div>
              <span className="font-medium text-foreground">{post.author || "JioCommerce Team"}</span>
            </div>
            {post.publishedAt && (
              <span>
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            )}
            {post.readTimeMinutes && (
              <span>{post.readTimeMinutes} min read</span>
            )}
          </div>
        </div>
      </section>

      {/* ── Featured Image ────────────────────────────────────────────────── */}
      {post.featuredImageUrl && (
        <section className="bg-white pb-16 md:pb-20">
          <div className="max-w-[720px] mx-auto px-6">
            <img
              src={post.featuredImageUrl}
              alt={post.title}
              className="w-full h-auto rounded-xl shadow-lg block"
            />
          </div>
        </section>
      )}

      {/* ── Two-Column Article Layout (WooCommerce-style spacing) ─────────── */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-[1100px] mx-auto px-6">
          <div className="flex gap-16 items-start">
            {/* Left Sidebar */}
            <ArticleSidebar toc={toc} post={post} activeId={activeId} />

            {/* Article Content */}
            <div className="flex-1 min-w-0 max-w-[680px]">
              {/* Image generation status */}
              {imagesGenerating && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-10 bg-secondary/50 px-4 py-3 rounded-lg">
                  <ImageIcon className="w-4 h-4 animate-pulse text-[#0057FF]" />
                  <span>Generating section illustrations… this may take a moment.</span>
                </div>
              )}

              {/* Article body — WooCommerce-style generous spacing */}
              <div
                ref={contentRef}
                className="
                  prose prose-lg max-w-none
                  prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-[#141414]
                  [&_h2]:text-[1.75rem] [&_h2]:md:text-[2rem] [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:leading-[1.3]
                  [&_h3]:text-[1.375rem] [&_h3]:md:text-[1.5rem] [&_h3]:mt-8 [&_h3]:mb-2 [&_h3]:leading-[1.35]
                  [&_h4]:text-lg [&_h4]:mt-6 [&_h4]:mb-2
                  prose-p:text-[#3c3c3c] prose-p:text-[1.063rem] prose-p:leading-[1.8] prose-p:mb-4
                  prose-strong:text-[#141414] prose-strong:font-semibold
                  prose-li:text-[#3c3c3c] prose-li:text-[1.063rem] prose-li:leading-[1.8] prose-li:mb-2.5 prose-li:pl-1
                  prose-ul:my-4 prose-ol:my-4 prose-ul:pl-6 prose-ol:pl-6
                  [&_ul]:list-disc [&_ol]:list-decimal [&_ul_li::marker]:text-[#3c3c3c] [&_ul_li::marker]:text-base
                  [&_h2+figure]:mt-4 [&_h2+p]:mt-3 [&_h3+p]:mt-2 [&_h3+figure]:mt-3 [&_h3+ul]:mt-3 [&_h3+ol]:mt-3 [&_h2+ul]:mt-3 [&_h2+ol]:mt-3
                  [&_figure+p]:mt-5 [&_figure+h2]:mt-10 [&_figure+h3]:mt-8 [&_figure+ul]:mt-4 [&_figure+ol]:mt-4
                  [&_img+p]:mt-5 [&_img+h2]:mt-10 [&_img+h3]:mt-8 [&_img+ul]:mt-4 [&_img+ol]:mt-4
                  [&_figure]:my-6 [&_figure_img]:rounded-xl [&_figure_img]:shadow-md [&_figure_img]:max-h-[420px] [&_figure_img]:object-cover [&_figure_img]:mx-auto [&_figure_img]:w-full
                  prose-blockquote:border-l-4 prose-blockquote:border-[#0057FF] prose-blockquote:bg-[#f8f9ff] prose-blockquote:px-6 prose-blockquote:py-4 prose-blockquote:my-6 prose-blockquote:rounded-r-lg prose-blockquote:text-[#3c3c3c] prose-blockquote:not-italic prose-blockquote:text-base prose-blockquote:leading-[1.7]
                  prose-img:rounded-xl prose-img:shadow-md prose-img:my-6 prose-img:max-h-[420px] prose-img:object-cover prose-img:mx-auto prose-img:w-full
                  prose-code:bg-[#f5f5f5] prose-code:px-2 prose-code:py-1 prose-code:rounded prose-code:text-sm prose-code:text-[#333]
                  prose-a:text-[#0057FF] prose-a:no-underline hover:prose-a:underline
                "
                dangerouslySetInnerHTML={{ __html: finalHtml() }}
              />

              {/* Tags */}
              {tags.length > 0 && (
                <div className="mt-16 pt-8 border-t border-border/40">
                  <div className="flex items-center gap-3 flex-wrap">
                    <Tag className="w-4 h-4 text-muted-foreground" />
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-sm bg-[#f5f5f5] px-4 py-1.5 rounded-full text-[#555] hover:bg-[#eee] transition-colors"
                      >
                        {String(tag)}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Mobile share */}
              <div className="mt-8 pt-8 border-t border-border/40 lg:hidden">
                <ShareButtons title={post.title} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-[#f8f9ff] border-t border-border/20">
        <div className="max-w-[680px] mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#141414] mb-4">
            Want More Insights?
          </h2>
          <p className="text-lg leading-relaxed text-[#555] mb-10">
            Explore our full library of commerce insights, technology deep-dives, and industry analysis.
          </p>
          <Link href="/blog">
            <Button className="bg-[#0057FF] text-white hover:bg-[#0046cc] gap-2 px-8 py-3 text-base rounded-full">
              Browse All Articles <ArrowLeft className="w-4 h-4 rotate-180" />
            </Button>
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
