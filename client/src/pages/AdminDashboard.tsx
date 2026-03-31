import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import {
  Loader2, RefreshCw, CheckCircle, AlertCircle, Shield, Globe, BookOpen,
  Sparkles, Clock, TrendingUp, Eye, Trash2, Zap, Play, Pause, BarChart3,
  Newspaper, FileText, Layers, Settings, Users, Navigation, Home,
  ChevronRight, PlusCircle, Edit2, ArrowRight, Database, Activity,
  CheckCircle2, XCircle, ArrowUpCircle, Info, List, Search, Filter,
  LayoutDashboard, Bot, Tag, Link as LinkIcon, Save, X, ExternalLink, MessageSquare,
} from "lucide-react";
import { useState, useEffect } from "react";
import { BlogEditor, FeaturedImageUploader, SeoTipsPanel } from "@/components/BlogEditor";
import { toast } from "sonner";
import { Link } from "wouter";
import AdminNewsletter from "./AdminNewsletter";
import AdminSmartSchedule from "./AdminSmartSchedule";
import AdminHighlights from "./AdminHighlights";

// ─── Sidebar Nav Config ──────────────────────────────────────────────────────
const NAV_SECTIONS = [
  { id: "overview",    label: "Overview",        icon: LayoutDashboard },
  { id: "blogs",       label: "Blog Posts",       icon: Newspaper },
  { id: "pages",       label: "Dynamic Pages",    icon: Layers },
  { id: "homepage",    label: "Homepage Sections",icon: Home },
  { id: "nav",         label: "Navigation",       icon: Navigation },
  { id: "approvals",   label: "Approval Queue",   icon: CheckCircle2 },
  { id: "automation",  label: "Automation",       icon: Bot },
  { id: "topics",      label: "Content Topics",   icon: Tag },
  { id: "jobs",        label: "Job History",      icon: Activity },
  { id: "sources",     label: "Scraping Sources", icon: Database },
  { id: "users",       label: "Users",            icon: Users },
  { id: "config",      label: "System Config",    icon: Settings },
  { id: "updatelog",   label: "Update Log",       icon: MessageSquare },
  { id: "trustedbrands", label: "Trusted Brands",  icon: Globe },
  { id: "newsletter",    label: "Newsletter",       icon: Newspaper },
  { id: "smartschedule", label: "Smart Scheduling",  icon: Sparkles },
  { id: "highlights",    label: "Highlights",        icon: Sparkles },
];

// ─── Status Badge ────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    published: "bg-green-100 text-green-800 border-green-200",
    draft: "bg-gray-100 text-gray-700 border-gray-200",
    review: "bg-yellow-100 text-yellow-800 border-yellow-200",
    archived: "bg-red-100 text-red-700 border-red-200",
    active: "bg-green-100 text-green-800 border-green-200",
    completed: "bg-green-100 text-green-800 border-green-200",
    failed: "bg-red-100 text-red-800 border-red-200",
    running: "bg-blue-100 text-blue-800 border-blue-200",
    scheduled: "bg-purple-100 text-purple-800 border-purple-200",
    pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
    approved: "bg-green-100 text-green-800 border-green-200",
    rejected: "bg-red-100 text-red-800 border-red-200",
    in_review: "bg-blue-100 text-blue-800 border-blue-200",
    escalated: "bg-orange-100 text-orange-800 border-orange-200",
    auto_approved: "bg-emerald-100 text-emerald-800 border-emerald-200",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${map[status] ?? "bg-gray-100 text-gray-700 border-gray-200"}`}>
      {status.replace(/_/g, " ")}
    </span>
  );
}

// ─── Stat Card ───────────────────────────────────────────────────────────────
function StatCard({ label, value, sub, color = "text-foreground" }: { label: string; value: number | string; sub?: string; color?: string }) {
  return (
    <Card>
      <CardContent className="p-4">
        <p className={`text-3xl font-bold tabular-nums ${color}`}>{value}</p>
        <p className="text-sm font-medium mt-0.5">{label}</p>
        {sub && <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>}
      </CardContent>
    </Card>
  );
}

// ─── Section: Overview ───────────────────────────────────────────────────────
function OverviewSection({ onNavigate }: { onNavigate?: (section: string) => void }) {
  const statsQ = trpc.automation.stats.useQuery();
  const blogStatsQ = trpc.automation.blogStats.useQuery();
  const pageStatsQ = trpc.automation.pageStats.useQuery();
  const schedulerQ = trpc.automation.schedulerStatus.useQuery(undefined, { refetchInterval: 30000 });
  const approvalStatsQ = trpc.approval.stats.useQuery();

  const s = statsQ.data;
  const bs = blogStatsQ.data;
  const ps = pageStatsQ.data;
  const sch = schedulerQ.data;
  const as = approvalStatsQ.data;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-1">Platform Overview</h2>
        <p className="text-sm text-muted-foreground">Real-time status of all JioCommerce content systems</p>
      </div>

      {/* Scheduler status */}
      <Card className={`border-2 ${sch?.active ? "border-green-300 bg-green-50/50" : "border-red-200 bg-red-50/50"}`}>
        <CardContent className="p-4 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${sch?.active ? "bg-green-500 animate-pulse" : "bg-red-500"}`} />
            <div>
              <p className="font-semibold">{sch?.active ? "Daily Scheduler Running" : "Scheduler Stopped"}</p>
              <p className="text-xs text-muted-foreground">
                {sch?.isRunning ? "Cycle in progress..." : sch?.lastRunTime ? `Last run: ${new Date(sch.lastRunTime).toLocaleString()}` : "Never run"}
                {sch?.nextScheduledRun ? ` · Next: ${new Date(sch.nextScheduledRun).toLocaleString()}` : ""}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" className="gap-1.5 h-8" onClick={() => onNavigate?.("approvals")}>
              <CheckCircle2 className="w-3.5 h-3.5" /> Approvals {as?.pending ? <Badge className="ml-1 h-4 text-[10px]">{as.pending}</Badge> : null}
            </Button>
            <Link href="/" target="_blank">
              <Button size="sm" variant="ghost" className="gap-1.5 h-8">
                <ExternalLink className="w-3.5 h-3.5" /> View Site
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Stat grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <StatCard label="Total Blogs" value={bs?.total ?? 0} sub={`${bs?.published ?? 0} published`} color="text-blue-600" />
        <StatCard label="Blog Drafts" value={bs?.draft ?? 0} sub={`${bs?.review ?? 0} in review`} color="text-yellow-600" />
        <StatCard label="Dynamic Pages" value={ps?.totalPages ?? 0} sub={`${ps?.published ?? 0} live`} color="text-purple-600" />
        <StatCard label="Nav Items" value={ps?.navItems ?? 0} color="text-indigo-600" />
        <StatCard label="Pending Review" value={s?.pendingChanges ?? 0} color="text-orange-600" />
        <StatCard label="Approval Queue" value={as?.pending ?? 0} sub={`${as?.inReview ?? 0} in review`} color="text-red-600" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard label="Content Topics" value={bs?.topics ?? 0} sub={`${bs?.unusedTopics ?? 0} unused`} />
        <StatCard label="Avg SEO Score" value={bs?.avgSeoScore ?? 0} sub="out of 100" />
        <StatCard label="Avg Word Count" value={bs?.avgWordCount ?? 0} sub="per article" />
        <StatCard label="Jobs Run" value={s?.totalJobs ?? 0} sub={`${s?.completedJobs ?? 0} completed`} />
      </div>
    </div>
  );
}

// ─── Section: Blog Posts ─────────────────────────────────────────────────────
function BlogsSection() {
  const [filter, setFilter] = useState<string | undefined>(undefined);
  const [search, setSearch] = useState("");
  const [editBlog, setEditBlog] = useState<any>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [createForm, setCreateForm] = useState({ title: "", slug: "", excerpt: "", content: "", category: "", author: "JioCommerce Team", status: "draft" as const, featuredImage: "" });

  const blogsQ = trpc.automation.listBlogs.useQuery({ limit: 100, status: filter as any });
  const blogStatsQ = trpc.automation.blogStats.useQuery();

  const updateStatus = trpc.automation.updateBlogStatus.useMutation({ onSuccess: () => { toast.success("Status updated"); blogsQ.refetch(); blogStatsQ.refetch(); } });
  const deleteBlog = trpc.automation.deleteBlog.useMutation({ onSuccess: () => { toast.success("Blog deleted"); blogsQ.refetch(); blogStatsQ.refetch(); } });
  const updateBlog = trpc.automation.updateBlog.useMutation({ onSuccess: () => { toast.success("Blog updated"); setEditBlog(null); blogsQ.refetch(); } });
  const createBlog = trpc.automation.createBlog.useMutation({ onSuccess: () => { toast.success("Blog created"); setShowCreate(false); blogsQ.refetch(); blogStatsQ.refetch(); } });
  const triggerGen = trpc.automation.triggerBlogGeneration.useMutation({ onSuccess: (d) => { toast.success(d.message); setTimeout(() => blogsQ.refetch(), 8000); } });

  const blogs = (blogsQ.data ?? []).filter((b: any) =>
    !search || b.title?.toLowerCase().includes(search.toLowerCase()) || b.category?.toLowerCase().includes(search.toLowerCase())
  );

  const bs = blogStatsQ.data;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold">Blog Posts</h2>
          <p className="text-sm text-muted-foreground">{bs?.total ?? 0} total · {bs?.published ?? 0} published · {bs?.draft ?? 0} drafts</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button size="sm" variant="outline" onClick={() => triggerGen.mutate({ count: 3, autoPublish: false })} disabled={triggerGen.isPending} className="gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> AI Generate (3)
          </Button>
          <Button size="sm" onClick={() => setShowCreate(true)} className="gap-1.5">
            <PlusCircle className="w-3.5 h-3.5" /> New Post
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search blogs..." value={search} onChange={e => setSearch(e.target.value)} className="pl-8 h-9" />
        </div>
        <Select value={filter ?? "all"} onValueChange={v => setFilter(v === "all" ? undefined : v)}>
          <SelectTrigger className="w-36 h-9"><SelectValue placeholder="Filter status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="review">In Review</SelectItem>
            <SelectItem value="published">Published</SelectItem>
            <SelectItem value="archived">Archived</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Blog list */}
      {blogsQ.isLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin" /></div>
      ) : blogs.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            <Newspaper className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p className="font-medium">No blog posts yet</p>
            <p className="text-xs mt-1">Click "AI Generate" to create posts automatically, or "New Post" to write manually.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {blogs.map((blog: any) => (
            <Card key={blog.id} className="hover:shadow-sm transition-shadow">
              <CardContent className="p-4 flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <StatusBadge status={blog.status} />
                    {blog.category && <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded">{blog.category}</span>}
                    {blog.isAutoGenerated && <span className="text-xs text-purple-600 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded">AI</span>}
                  </div>
                  <p className="font-medium text-sm truncate">{blog.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{blog.excerpt}</p>
                  <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                    <span>{blog.wordCount ?? 0} words</span>
                    <span>{blog.readTimeMinutes ?? 0} min read</span>
                    <span>SEO: {blog.seoScore ?? 0}/100</span>
                    <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {blog.status === "draft" && (
                    <Button size="sm" variant="ghost" className="h-7 text-xs gap-1 text-green-700 hover:bg-green-50"
                      onClick={() => updateStatus.mutate({ id: blog.id, status: "published" })}>
                      <CheckCircle className="w-3.5 h-3.5" /> Publish
                    </Button>
                  )}
                  {blog.status === "published" && (
                    <Button size="sm" variant="ghost" className="h-7 text-xs gap-1 text-yellow-700 hover:bg-yellow-50"
                      onClick={() => updateStatus.mutate({ id: blog.id, status: "draft" })}>
                      <Eye className="w-3.5 h-3.5" /> Unpublish
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => setEditBlog(blog)}>
                    <Edit2 className="w-3.5 h-3.5" />
                  </Button>
                  <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-destructive hover:bg-destructive/10"
                    onClick={() => { if (confirm("Delete this blog post?")) deleteBlog.mutate({ id: blog.id }); }}>
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Edit Dialog */}
      {editBlog && (
        <Dialog open onOpenChange={() => setEditBlog(null)}>
          <DialogContent className="max-w-5xl w-[95vw] max-h-[95vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Blog Post</DialogTitle>
              <DialogDescription>Update the blog post content and metadata.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-2">
              {/* Metadata row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="col-span-2 md:col-span-4">
                  <Label>Title</Label>
                  <Input defaultValue={editBlog.title} onChange={e => setEditBlog({ ...editBlog, title: e.target.value })} className="mt-1 text-base font-medium" placeholder="Blog post title" />
                </div>
                <div>
                  <Label>Slug</Label>
                  <Input defaultValue={editBlog.slug} onChange={e => setEditBlog({ ...editBlog, slug: e.target.value })} className="mt-1" />
                </div>
                <div>
                  <Label>Category</Label>
                  <Input defaultValue={editBlog.category ?? ""} onChange={e => setEditBlog({ ...editBlog, category: e.target.value })} className="mt-1" placeholder="e.g. Commerce, AI" />
                </div>
                <div>
                  <Label>Author</Label>
                  <Input defaultValue={editBlog.author ?? ""} onChange={e => setEditBlog({ ...editBlog, author: e.target.value })} className="mt-1" />
                </div>
                <div>
                  <Label>Status</Label>
                  <Select value={editBlog.status} onValueChange={v => setEditBlog({ ...editBlog, status: v })}>
                    <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="review">Review</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                      <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="col-span-2 md:col-span-4">
                  <Label>Excerpt / Meta Description</Label>
                  <Textarea defaultValue={editBlog.excerpt ?? ""} onChange={e => setEditBlog({ ...editBlog, excerpt: e.target.value })} className="mt-1" rows={2} placeholder="A brief summary shown in search results and blog listings (100-160 chars)" />
                </div>
              </div>

              {/* Two-column: editor + sidebar */}
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-4">
                <div className="space-y-2">
                  <Label>Content</Label>
                  <BlogEditor
                    value={editBlog.content ?? ""}
                    onChange={v => setEditBlog((b: any) => ({ ...b, content: v }))}
                    title={editBlog.title ?? ""}
                    excerpt={editBlog.excerpt ?? ""}
                    minHeight={420}
                  />
                </div>
                <div className="space-y-4">
                  <FeaturedImageUploader
                    value={editBlog.featuredImage ?? ""}
                    onChange={url => setEditBlog((b: any) => ({ ...b, featuredImage: url }))}
                  />
                  <SeoTipsPanel
                    title={editBlog.title ?? ""}
                    content={editBlog.content ?? ""}
                    excerpt={editBlog.excerpt ?? ""}
                  />
                  {/* ─── SEO Editor ─────────────────────────────── */}
                  <div className="rounded-xl border border-[#3635F1]/20 bg-[#3635F1]/5 p-3 space-y-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-[#3635F1] uppercase tracking-wide">SEO Override</span>
                      <span className="text-[10px] text-muted-foreground">Leave blank to use auto-derived values</span>
                    </div>

                    {/* Meta Title */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <Label className="text-xs font-medium">Meta Title</Label>
                        <span className={`text-[10px] tabular-nums ${
                          (editBlog.metaTitle?.length ?? 0) === 0 ? "text-muted-foreground" :
                          (editBlog.metaTitle?.length ?? 0) < 30 ? "text-amber-500" :
                          (editBlog.metaTitle?.length ?? 0) <= 60 ? "text-green-600" : "text-red-500"
                        }`}>{editBlog.metaTitle?.length ?? 0}/60</span>
                      </div>
                      <Input
                        value={editBlog.metaTitle ?? ""}
                        onChange={e => setEditBlog({ ...editBlog, metaTitle: e.target.value.slice(0, 60) })}
                        className="h-8 text-xs"
                        placeholder={`Auto: "${(editBlog.title ?? "").slice(0, 50)} — JCP Blog"`}
                      />
                      <div className="h-1 rounded-full bg-muted overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            (editBlog.metaTitle?.length ?? 0) < 30 ? "bg-amber-400" :
                            (editBlog.metaTitle?.length ?? 0) <= 60 ? "bg-green-500" : "bg-red-500"
                          }`}
                          style={{ width: `${Math.min(100, ((editBlog.metaTitle?.length ?? 0) / 60) * 100)}%` }}
                        />
                      </div>
                    </div>

                    {/* Meta Description */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <Label className="text-xs font-medium">Meta Description</Label>
                        <span className={`text-[10px] tabular-nums ${
                          (editBlog.metaDescription?.length ?? 0) === 0 ? "text-muted-foreground" :
                          (editBlog.metaDescription?.length ?? 0) < 50 ? "text-amber-500" :
                          (editBlog.metaDescription?.length ?? 0) <= 160 ? "text-green-600" : "text-red-500"
                        }`}>{editBlog.metaDescription?.length ?? 0}/160</span>
                      </div>
                      <Textarea
                        value={editBlog.metaDescription ?? ""}
                        onChange={e => setEditBlog({ ...editBlog, metaDescription: e.target.value.slice(0, 160) })}
                        className="text-xs resize-none"
                        rows={2}
                        placeholder={`Auto: post excerpt (first 160 chars)`}
                      />
                      <div className="h-1 rounded-full bg-muted overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            (editBlog.metaDescription?.length ?? 0) < 50 ? "bg-amber-400" :
                            (editBlog.metaDescription?.length ?? 0) <= 160 ? "bg-green-500" : "bg-red-500"
                          }`}
                          style={{ width: `${Math.min(100, ((editBlog.metaDescription?.length ?? 0) / 160) * 100)}%` }}
                        />
                      </div>
                    </div>

                    {/* Keywords */}
                    <div className="space-y-1">
                      <Label className="text-xs font-medium">Keywords</Label>
                      <Input
                        value={Array.isArray(editBlog.keywords) ? editBlog.keywords.join(", ") : (editBlog.keywords ?? "")}
                        onChange={e => setEditBlog({ ...editBlog, keywords: e.target.value.split(",").map((k: string) => k.trim()).filter(Boolean) })}
                        className="h-8 text-xs"
                        placeholder="comma-separated, e.g. omnichannel, AI retail, JCP"
                      />
                      {Array.isArray(editBlog.keywords) && editBlog.keywords.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {(editBlog.keywords as string[]).map((kw: string) => (
                            <span key={kw} className="text-[10px] bg-[#3635F1]/10 text-[#3635F1] px-2 py-0.5 rounded-full">{kw}</span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Google SERP Preview */}
                    {(editBlog.metaTitle || editBlog.title) && (
                      <div className="rounded-lg border border-border/50 bg-background p-2.5 space-y-0.5">
                        <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">Search Preview</div>
                        <div className="text-[13px] font-medium text-blue-600 leading-tight truncate">
                          {editBlog.metaTitle || `${(editBlog.title ?? "").slice(0, 54)} — JCP Blog`}
                        </div>
                        <div className="text-[10px] text-green-700">jiocommerce-weqayzpd.manus.space/blog/{editBlog.slug}</div>
                        <div className="text-[11px] text-muted-foreground leading-snug line-clamp-2">
                          {editBlog.metaDescription || editBlog.excerpt || "No description set."}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditBlog(null)}>Cancel</Button>
              <Button onClick={() => updateBlog.mutate({ id: editBlog.id, title: editBlog.title, slug: editBlog.slug, excerpt: editBlog.excerpt, content: editBlog.content, category: editBlog.category, author: editBlog.author, status: editBlog.status, metaTitle: editBlog.metaTitle || undefined, metaDescription: editBlog.metaDescription || undefined, keywords: Array.isArray(editBlog.keywords) ? editBlog.keywords : undefined, featuredImageUrl: editBlog.featuredImage })} disabled={updateBlog.isPending}>
                {updateBlog.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />} Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Create Dialog */}
      {showCreate && (
        <Dialog open onOpenChange={() => setShowCreate(false)}>
          <DialogContent className="max-w-5xl w-[95vw] max-h-[95vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Blog Post</DialogTitle>
              <DialogDescription>Write your blog post with the rich editor below. Drag & drop images directly into the editor.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-2">
              {/* Metadata row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="col-span-2 md:col-span-4">
                  <Label>Title *</Label>
                  <Input
                    value={createForm.title}
                    onChange={e => setCreateForm(f => ({ ...f, title: e.target.value, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") }))}
                    className="mt-1 text-base font-medium"
                    placeholder="Enter a compelling blog title..."
                  />
                </div>
                <div>
                  <Label>Slug *</Label>
                  <Input value={createForm.slug} onChange={e => setCreateForm(f => ({ ...f, slug: e.target.value }))} className="mt-1" placeholder="url-friendly-slug" />
                </div>
                <div>
                  <Label>Category</Label>
                  <Input value={createForm.category} onChange={e => setCreateForm(f => ({ ...f, category: e.target.value }))} className="mt-1" placeholder="e.g. Commerce, AI, Retail" />
                </div>
                <div>
                  <Label>Author</Label>
                  <Input value={createForm.author} onChange={e => setCreateForm(f => ({ ...f, author: e.target.value }))} className="mt-1" />
                </div>
                <div>
                  <Label>Status</Label>
                  <Select value={createForm.status} onValueChange={v => setCreateForm(f => ({ ...f, status: v as any }))}>
                    <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="review">Review</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="col-span-2 md:col-span-4">
                  <Label>Excerpt / Meta Description</Label>
                  <Textarea
                    value={createForm.excerpt}
                    onChange={e => setCreateForm(f => ({ ...f, excerpt: e.target.value }))}
                    className="mt-1"
                    rows={2}
                    placeholder="A brief summary shown in search results and blog listings (100-160 chars)"
                  />
                </div>
              </div>

              {/* Two-column: editor + sidebar */}
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-4">
                <div className="space-y-2">
                  <Label>Content *</Label>
                  <BlogEditor
                    value={createForm.content}
                    onChange={v => setCreateForm(f => ({ ...f, content: v }))}
                    title={createForm.title}
                    excerpt={createForm.excerpt}
                    minHeight={420}
                  />
                </div>
                <div className="space-y-4">
                  <FeaturedImageUploader
                    value={createForm.featuredImage}
                    onChange={url => setCreateForm(f => ({ ...f, featuredImage: url }))}
                  />
                  <SeoTipsPanel
                    title={createForm.title}
                    content={createForm.content}
                    excerpt={createForm.excerpt}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
              <Button
                onClick={() => createBlog.mutate(createForm)}
                disabled={createBlog.isPending || !createForm.title || !createForm.slug || !createForm.content}
              >
                {createBlog.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <PlusCircle className="w-4 h-4 mr-2" />} Create Post
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

// ─── Section: Dynamic Pages ──────────────────────────────────────────────────
function PagesSection() {
  const [editPage, setEditPage] = useState<any>(null);
  const pagesQ = trpc.automation.listPages.useQuery({ limit: 100 });
  const pageStatsQ = trpc.automation.pageStats.useQuery();

  const updateStatus = trpc.automation.updatePageStatus.useMutation({ onSuccess: () => { toast.success("Status updated"); pagesQ.refetch(); pageStatsQ.refetch(); } });
  const deletePage = trpc.automation.deletePage.useMutation({ onSuccess: () => { toast.success("Page deleted"); pagesQ.refetch(); pageStatsQ.refetch(); } });
  const updatePage = trpc.automation.updatePage.useMutation({ onSuccess: () => { toast.success("Page updated"); setEditPage(null); pagesQ.refetch(); } });
  const genPages = trpc.automation.generateLandingPages.useMutation({ onSuccess: (d) => { toast.success(`${d.pagesCreated} pages created`); pagesQ.refetch(); pageStatsQ.refetch(); } });
  const refreshPages = trpc.automation.refreshPages.useMutation({ onSuccess: (d) => { toast.success(`${d.refreshed} pages refreshed`); pagesQ.refetch(); } });

  const ps = pageStatsQ.data;
  const pages = pagesQ.data ?? [];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold">Dynamic Pages</h2>
          <p className="text-sm text-muted-foreground">{ps?.totalPages ?? 0} total · {ps?.published ?? 0} live · {ps?.navItems ?? 0} nav items</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button size="sm" variant="outline" onClick={() => refreshPages.mutate()} disabled={refreshPages.isPending} className="gap-1.5">
            <RefreshCw className={`w-3.5 h-3.5 ${refreshPages.isPending ? "animate-spin" : ""}`} /> Refresh All
          </Button>
          <Button size="sm" onClick={() => genPages.mutate()} disabled={genPages.isPending} className="gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Generate New Pages
          </Button>
        </div>
      </div>

      {pagesQ.isLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin" /></div>
      ) : pages.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            <Layers className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p className="font-medium">No dynamic pages yet</p>
            <p className="text-xs mt-1">Click "Generate New Pages" to create landing pages from scraped content.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {pages.map((page: any) => (
            <Card key={page.id} className="hover:shadow-sm transition-shadow">
              <CardContent className="p-4 flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <StatusBadge status={page.status} />
                    <span className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded">{page.navCategory}</span>
                    {page.isAutoGenerated && <span className="text-xs text-purple-600 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded">AI</span>}
                  </div>
                  <p className="font-medium text-sm">{page.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">/{page.slug}</p>
                  {page.heroSubtitle && <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{page.heroSubtitle}</p>}
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {page.status === "draft" && (
                    <Button size="sm" variant="ghost" className="h-7 text-xs gap-1 text-green-700 hover:bg-green-50"
                      onClick={() => updateStatus.mutate({ id: page.id, status: "published" })}>
                      <CheckCircle className="w-3.5 h-3.5" /> Publish
                    </Button>
                  )}
                  {page.status === "published" && (
                    <Button size="sm" variant="ghost" className="h-7 text-xs gap-1 text-yellow-700 hover:bg-yellow-50"
                      onClick={() => updateStatus.mutate({ id: page.id, status: "draft" })}>
                      Unpublish
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => setEditPage(page)}>
                    <Edit2 className="w-3.5 h-3.5" />
                  </Button>
                  <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-destructive hover:bg-destructive/10"
                    onClick={() => { if (confirm("Delete this page?")) deletePage.mutate({ id: page.id }); }}>
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Edit Dialog */}
      {editPage && (
        <Dialog open onOpenChange={() => setEditPage(null)}>
          <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Dynamic Page</DialogTitle>
            </DialogHeader>
            <div className="space-y-3 py-2">
              <div>
                <Label>Title</Label>
                <Input defaultValue={editPage.title} onChange={e => setEditPage({ ...editPage, title: e.target.value })} className="mt-1" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Hero Title</Label>
                  <Input defaultValue={editPage.heroTitle ?? ""} onChange={e => setEditPage({ ...editPage, heroTitle: e.target.value })} className="mt-1" />
                </div>
                <div>
                  <Label>Hero Highlight</Label>
                  <Input defaultValue={editPage.heroHighlight ?? ""} onChange={e => setEditPage({ ...editPage, heroHighlight: e.target.value })} className="mt-1" />
                </div>
              </div>
              <div>
                <Label>Hero Subtitle</Label>
                <Textarea defaultValue={editPage.heroSubtitle ?? ""} onChange={e => setEditPage({ ...editPage, heroSubtitle: e.target.value })} className="mt-1" rows={2} />
              </div>
              <div>
                <Label>Hero Badge</Label>
                <Input defaultValue={editPage.heroBadge ?? ""} onChange={e => setEditPage({ ...editPage, heroBadge: e.target.value })} className="mt-1" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Meta Title</Label>
                  <Input defaultValue={editPage.metaTitle ?? ""} onChange={e => setEditPage({ ...editPage, metaTitle: e.target.value })} className="mt-1" />
                </div>
                <div>
                  <Label>Status</Label>
                  <Select value={editPage.status} onValueChange={v => setEditPage({ ...editPage, status: v })}>
                    <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="review">Review</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                      <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label>Meta Description</Label>
                <Textarea defaultValue={editPage.metaDescription ?? ""} onChange={e => setEditPage({ ...editPage, metaDescription: e.target.value })} className="mt-1" rows={2} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditPage(null)}>Cancel</Button>
              <Button onClick={() => updatePage.mutate({ id: editPage.id, title: editPage.title, heroTitle: editPage.heroTitle, heroHighlight: editPage.heroHighlight, heroSubtitle: editPage.heroSubtitle, heroBadge: editPage.heroBadge, metaTitle: editPage.metaTitle, metaDescription: editPage.metaDescription, status: editPage.status })} disabled={updatePage.isPending}>
                {updatePage.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />} Save
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

// ─── Section: Homepage Sections ──────────────────────────────────────────────
function HomepageSection() {
  const [editSection, setEditSection] = useState<any>(null);
  const sectionsQ = trpc.automation.getHomepageSections.useQuery();
  const refreshHP = trpc.automation.refreshHomepage.useMutation({ onSuccess: (d) => { toast.success(`${d.sectionsUpdated} sections refreshed`); sectionsQ.refetch(); } });
  const updateSection = trpc.automation.updateHomepageSection.useMutation({ onSuccess: () => { toast.success("Section updated"); setEditSection(null); sectionsQ.refetch(); } });

  const sections = sectionsQ.data ?? [];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold">Homepage Sections</h2>
          <p className="text-sm text-muted-foreground">Manage dynamic homepage content sections</p>
        </div>
        <Button size="sm" variant="outline" onClick={() => refreshHP.mutate()} disabled={refreshHP.isPending} className="gap-1.5">
          <RefreshCw className={`w-3.5 h-3.5 ${refreshHP.isPending ? "animate-spin" : ""}`} /> AI Refresh All
        </Button>
      </div>

      {sectionsQ.isLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin" /></div>
      ) : sections.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            <Home className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p className="font-medium">No homepage sections yet</p>
            <p className="text-xs mt-1">Click "AI Refresh All" to generate homepage sections from scraped content.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {sections.map((sec: any) => (
            <Card key={sec.id} className={`border-2 ${sec.isActive ? "border-border" : "border-dashed border-muted"}`}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono bg-secondary px-2 py-0.5 rounded">{sec.sectionKey}</span>
                      <span className="text-xs text-muted-foreground">{sec.sectionType}</span>
                    </div>
                    <p className="font-medium text-sm mt-1">{sec.title ?? "(no title)"}</p>
                    {sec.subtitle && <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{sec.subtitle}</p>}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full ${sec.isActive ? "bg-green-500" : "bg-gray-300"}`} />
                    <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => setEditSection({ ...sec, contentJsonStr: JSON.stringify(sec.contentJson, null, 2) })}>
                      <Edit2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
                {sec.lastRefreshedAt && (
                  <p className="text-xs text-muted-foreground">Last refreshed: {new Date(sec.lastRefreshedAt).toLocaleString()}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Edit Dialog */}
      {editSection && (
        <Dialog open onOpenChange={() => setEditSection(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Section: {editSection.sectionKey}</DialogTitle>
            </DialogHeader>
            <div className="space-y-3 py-2">
              <div>
                <Label>Title</Label>
                <Input defaultValue={editSection.title ?? ""} onChange={e => setEditSection({ ...editSection, title: e.target.value })} className="mt-1" />
              </div>
              <div>
                <Label>Subtitle</Label>
                <Textarea defaultValue={editSection.subtitle ?? ""} onChange={e => setEditSection({ ...editSection, subtitle: e.target.value })} className="mt-1" rows={2} />
              </div>
              <div>
                <Label>Position</Label>
                <Input type="number" defaultValue={editSection.position ?? 0} onChange={e => setEditSection({ ...editSection, position: parseInt(e.target.value) })} className="mt-1 w-24" />
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={editSection.isActive} onCheckedChange={v => setEditSection({ ...editSection, isActive: v })} />
                <Label>Active (visible on homepage)</Label>
              </div>
              <div>
                <Label>Content JSON</Label>
                <Textarea
                  defaultValue={editSection.contentJsonStr}
                  onChange={e => setEditSection({ ...editSection, contentJsonStr: e.target.value })}
                  className="mt-1 font-mono text-xs"
                  rows={10}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditSection(null)}>Cancel</Button>
              <Button onClick={() => {
                let contentJson = editSection.contentJson;
                try { contentJson = JSON.parse(editSection.contentJsonStr); } catch {}
                updateSection.mutate({ sectionKey: editSection.sectionKey, title: editSection.title, subtitle: editSection.subtitle, isActive: editSection.isActive, position: editSection.position, contentJson });
              }} disabled={updateSection.isPending}>
                {updateSection.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />} Save
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

// ─── Section: Navigation ─────────────────────────────────────────────────────
function NavigationSection() {
  const [showCreate, setShowCreate] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);
  const [createForm, setCreateForm] = useState({ label: "", href: "", category: "platform" as const, description: "", position: 0, isVisible: true });

  const navQ = trpc.automation.getNavItems.useQuery();
  const syncNav = trpc.automation.syncNav.useMutation({ onSuccess: (d) => { toast.success(`Nav synced: ${d.added} added, ${d.removed} removed`); navQ.refetch(); } });
  const createNav = trpc.automation.createNavItem.useMutation({ onSuccess: () => { toast.success("Nav item created"); setShowCreate(false); navQ.refetch(); } });
  const updateNav = trpc.automation.updateNavItem.useMutation({ onSuccess: () => { toast.success("Nav item updated"); setEditItem(null); navQ.refetch(); } });
  const deleteNav = trpc.automation.deleteNavItem.useMutation({ onSuccess: () => { toast.success("Nav item deleted"); navQ.refetch(); } });

  const items = navQ.data ?? [];
  const categories = ["platform", "solutions", "resources", "editions", "company", "top_level"] as const;
  const grouped = categories.reduce((acc, cat) => {
    acc[cat] = items.filter((i: any) => i.category === cat);
    return acc;
  }, {} as Record<string, any[]>);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold">Navigation Items</h2>
          <p className="text-sm text-muted-foreground">{items.length} total items across {categories.length} categories</p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => syncNav.mutate()} disabled={syncNav.isPending} className="gap-1.5">
            <RefreshCw className={`w-3.5 h-3.5 ${syncNav.isPending ? "animate-spin" : ""}`} /> Sync Nav
          </Button>
          <Button size="sm" onClick={() => setShowCreate(true)} className="gap-1.5">
            <PlusCircle className="w-3.5 h-3.5" /> Add Item
          </Button>
        </div>
      </div>

      {navQ.isLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin" /></div>
      ) : (
        <div className="space-y-4">
          {categories.map(cat => {
            const catItems = grouped[cat] ?? [];
            if (catItems.length === 0) return null;
            return (
              <Card key={cat}>
                <CardHeader className="py-3 px-4">
                  <CardTitle className="text-sm capitalize">{cat.replace("_", " ")} <span className="text-muted-foreground font-normal">({catItems.length})</span></CardTitle>
                </CardHeader>
                <CardContent className="px-4 pb-4 space-y-1.5">
                  {catItems.sort((a: any, b: any) => (a.position ?? 0) - (b.position ?? 0)).map((item: any) => (
                    <div key={item.id} className={`flex items-center justify-between p-2 rounded-md border ${item.isVisible ? "bg-background" : "bg-muted/50 opacity-60"}`}>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{item.label}</span>
                          {item.isAutoGenerated && <span className="text-xs text-purple-600 bg-purple-50 border border-purple-200 px-1.5 py-0.5 rounded">AI</span>}
                          {!item.isVisible && <span className="text-xs text-muted-foreground">hidden</span>}
                        </div>
                        <p className="text-xs text-muted-foreground">{item.href}</p>
                        {item.description && <p className="text-xs text-muted-foreground line-clamp-1">{item.description}</p>}
                      </div>
                      <div className="flex items-center gap-1">
                        <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => setEditItem(item)}>
                          <Edit2 className="w-3.5 h-3.5" />
                        </Button>
                        <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-destructive hover:bg-destructive/10"
                          onClick={() => { if (confirm("Delete this nav item?")) deleteNav.mutate({ id: item.id }); }}>
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            );
          })}
          {items.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                <Navigation className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p className="font-medium">No nav items yet</p>
                <p className="text-xs mt-1">Click "Sync Nav" to auto-generate from dynamic pages, or "Add Item" to create manually.</p>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Create Dialog */}
      {showCreate && (
        <Dialog open onOpenChange={() => setShowCreate(false)}>
          <DialogContent className="max-w-md">
            <DialogHeader><DialogTitle>Add Nav Item</DialogTitle></DialogHeader>
            <div className="space-y-3 py-2">
              <div>
                <Label>Label *</Label>
                <Input value={createForm.label} onChange={e => setCreateForm(f => ({ ...f, label: e.target.value }))} className="mt-1" />
              </div>
              <div>
                <Label>URL/Path *</Label>
                <Input value={createForm.href} onChange={e => setCreateForm(f => ({ ...f, href: e.target.value }))} className="mt-1" placeholder="/platform/feature" />
              </div>
              <div>
                <Label>Category</Label>
                <Select value={createForm.category} onValueChange={v => setCreateForm(f => ({ ...f, category: v as any }))}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {categories.map(c => <SelectItem key={c} value={c}>{c.replace("_", " ")}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Description</Label>
                <Input value={createForm.description} onChange={e => setCreateForm(f => ({ ...f, description: e.target.value }))} className="mt-1" />
              </div>
              <div>
                <Label>Position</Label>
                <Input type="number" value={createForm.position} onChange={e => setCreateForm(f => ({ ...f, position: parseInt(e.target.value) || 0 }))} className="mt-1 w-24" />
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={createForm.isVisible} onCheckedChange={v => setCreateForm(f => ({ ...f, isVisible: v }))} />
                <Label>Visible in navigation</Label>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
              <Button onClick={() => createNav.mutate(createForm)} disabled={createNav.isPending || !createForm.label || !createForm.href}>
                {createNav.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <PlusCircle className="w-4 h-4 mr-2" />} Add
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Edit Dialog */}
      {editItem && (
        <Dialog open onOpenChange={() => setEditItem(null)}>
          <DialogContent className="max-w-md">
            <DialogHeader><DialogTitle>Edit Nav Item</DialogTitle></DialogHeader>
            <div className="space-y-3 py-2">
              <div>
                <Label>Label</Label>
                <Input defaultValue={editItem.label} onChange={e => setEditItem({ ...editItem, label: e.target.value })} className="mt-1" />
              </div>
              <div>
                <Label>URL/Path</Label>
                <Input defaultValue={editItem.href} onChange={e => setEditItem({ ...editItem, href: e.target.value })} className="mt-1" />
              </div>
              <div>
                <Label>Description</Label>
                <Input defaultValue={editItem.description ?? ""} onChange={e => setEditItem({ ...editItem, description: e.target.value })} className="mt-1" />
              </div>
              <div>
                <Label>Position</Label>
                <Input type="number" defaultValue={editItem.position ?? 0} onChange={e => setEditItem({ ...editItem, position: parseInt(e.target.value) || 0 })} className="mt-1 w-24" />
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={editItem.isVisible} onCheckedChange={v => setEditItem({ ...editItem, isVisible: v })} />
                <Label>Visible in navigation</Label>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditItem(null)}>Cancel</Button>
              <Button onClick={() => updateNav.mutate({ id: editItem.id, label: editItem.label, href: editItem.href, description: editItem.description, position: editItem.position, isVisible: editItem.isVisible })} disabled={updateNav.isPending}>
                {updateNav.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />} Save
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

// ─── Section: Approvals ──────────────────────────────────────────────────────
function ApprovalsSection() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Approval Queue</h2>
          <p className="text-sm text-muted-foreground">Review and approve AI-generated content before publishing</p>
        </div>

      </div>
      <ApprovalsInline />
    </div>
  );
}

function ApprovalsInline() {
  const workflowsQ = trpc.approval.list.useQuery({ status: "pending" as any, limit: 20, offset: 0 });
  const statsQ = trpc.approval.stats.useQuery();
  const advanceMut = trpc.approval.advance.useMutation({ onSuccess: () => { toast.success("Updated"); workflowsQ.refetch(); statsQ.refetch(); } });

  const items = workflowsQ.data?.items ?? [];
  const stats = statsQ.data;

  return (
    <div className="space-y-3">
      {stats && (
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {[
            { label: "Pending", value: stats.pending, color: "text-yellow-600" },
            { label: "In Review", value: stats.inReview, color: "text-blue-600" },
            { label: "Approved", value: stats.approved, color: "text-green-600" },
            { label: "Rejected", value: stats.rejected, color: "text-red-600" },
            { label: "Escalated", value: stats.escalated, color: "text-orange-600" },
            { label: "Auto-Approved", value: stats.autoApproved, color: "text-emerald-600" },
          ].map(s => (
            <Card key={s.label}>
              <CardContent className="p-3 text-center">
                <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {workflowsQ.isLoading ? (
        <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin" /></div>
      ) : items.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            <CheckCircle2 className="w-10 h-10 mx-auto mb-2 opacity-20" />
            <p className="font-medium">No pending approvals</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {items.map((w: any) => (
            <Card key={w.id}>
              <CardContent className="p-4 flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <StatusBadge status={w.status} />
                    <span className="text-xs text-muted-foreground">{w.stage?.replace(/_/g, " ")}</span>
                    {w.qualityScore && <span className="text-xs font-medium">Quality: {w.qualityScore}/100</span>}
                  </div>
                  <p className="text-sm font-medium">{w.changeSummary ?? `Change #${w.changeId}`}</p>
                  {w.aiSummary && <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{w.aiSummary}</p>}
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <Button size="sm" className="h-7 text-xs gap-1 bg-green-600 hover:bg-green-700"
                    onClick={() => advanceMut.mutate({ workflowId: w.id, action: "approve" as any })}>
                    <CheckCircle className="w-3.5 h-3.5" /> Approve
                  </Button>
                  <Button size="sm" variant="destructive" className="h-7 text-xs gap-1"
                    onClick={() => advanceMut.mutate({ workflowId: w.id, action: "reject" as any })}>
                    <XCircle className="w-3.5 h-3.5" /> Reject
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Section: Automation ─────────────────────────────────────────────────────
function ScrapeRefreshPanel() {
  const [result, setResult] = useState<any>(null);
  const [options, setOptions] = useState({ generatePosts: true, postsToGenerate: 3, autoPublish: false, refreshHomepage: true, syncNav: true });

  const scrapeRefresh = trpc.automation.scrapeAndRefreshAll.useMutation({
    onSuccess: (d) => {
      setResult(d);
      toast.success(d.summary);
    },
    onError: (e) => toast.error(e.message),
  });

  const scrapeOnly = trpc.automation.triggerScrapeOnly.useMutation({
    onSuccess: (d) => {
      toast.success(d.summary);
      setResult({ steps: d.sources.map((s: any) => ({ step: s.name, status: s.errors > 0 ? 'error' : 'ok', detail: `${s.pages} pages scraped` })), summary: d.summary });
    },
    onError: (e) => toast.error(e.message),
  });

  const isRunning = scrapeRefresh.isPending || scrapeOnly.isPending;

  return (
    <Card className="border-2 border-jio-blue/30 bg-gradient-to-br from-jio-navy/5 to-jio-blue/5 shadow-md">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Globe className="w-5 h-5 text-jio-blue" />
          Scrape &amp; Refresh All
          <Badge variant="secondary" className="ml-auto text-xs">Manual Trigger</Badge>
        </CardTitle>
        <CardDescription className="text-xs">
          Scrapes JioCommerce, Fynd, Shopify, BigCommerce &amp; all configured sources for fresh content, then extracts topics, generates blog posts, refreshes homepage, and syncs navigation.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Options */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={options.generatePosts} onChange={e => setOptions(o => ({ ...o, generatePosts: e.target.checked }))} className="w-4 h-4 accent-jio-blue" />
            <span>Generate Blog Posts</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={options.refreshHomepage} onChange={e => setOptions(o => ({ ...o, refreshHomepage: e.target.checked }))} className="w-4 h-4 accent-jio-blue" />
            <span>Refresh Homepage</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={options.syncNav} onChange={e => setOptions(o => ({ ...o, syncNav: e.target.checked }))} className="w-4 h-4 accent-jio-blue" />
            <span>Sync Navigation</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={options.autoPublish} onChange={e => setOptions(o => ({ ...o, autoPublish: e.target.checked }))} className="w-4 h-4 accent-jio-blue" />
            <span>Auto-Publish Posts</span>
          </label>
          {options.generatePosts && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Posts to generate:</span>
              <select value={options.postsToGenerate} onChange={e => setOptions(o => ({ ...o, postsToGenerate: Number(e.target.value) }))} className="text-xs border rounded px-2 py-1 bg-background">
                {[1,2,3,5,7,10].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 flex-wrap">
          <Button
            onClick={() => scrapeRefresh.mutate(options)}
            disabled={isRunning}
            className="gap-2 bg-jio-blue hover:bg-jio-blue/90 text-white font-semibold px-5"
          >
            {scrapeRefresh.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Globe className="w-4 h-4" />}
            {scrapeRefresh.isPending ? "Running pipeline…" : "Scrape & Refresh All"}
          </Button>
          <Button
            variant="outline"
            onClick={() => scrapeOnly.mutate()}
            disabled={isRunning}
            className="gap-2"
          >
            {scrapeOnly.isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
            Scrape Sources Only
          </Button>
        </div>

        {/* Live results */}
        {result && (
          <div className="mt-2 space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Pipeline Results</p>
            <div className="space-y-1.5">
              {result.steps?.map((s: any, i: number) => (
                <div key={i} className={`flex items-start gap-2 text-xs rounded-md px-3 py-2 ${
                  s.status === 'ok' ? 'bg-green-50 text-green-800 border border-green-200' :
                  s.status === 'error' ? 'bg-red-50 text-red-800 border border-red-200' :
                  'bg-gray-50 text-gray-600 border border-gray-200'
                }`}>
                  {s.status === 'ok' ? <CheckCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" /> :
                   s.status === 'error' ? <XCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" /> :
                   <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />}
                  <span><strong>{s.step}:</strong> {s.detail}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground pt-1 border-t">{result.summary}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function AutomationSection() {
  const schedulerQ = trpc.automation.schedulerStatus.useQuery(undefined, { refetchInterval: 10000 });
  const statsQ = trpc.automation.stats.useQuery();
  const changesQ = trpc.automation.pendingChanges.useQuery({ limit: 20 });

  const triggerManual = trpc.automation.triggerManualRun.useMutation({ onSuccess: () => { toast.success("Full cycle triggered"); } });
  const triggerBlog = trpc.automation.triggerWeeklyBlogCycle.useMutation({ onSuccess: () => { toast.success("Blog cycle triggered"); } });
  const triggerBlogGen = trpc.automation.triggerBlogGeneration.useMutation({ onSuccess: (d) => { toast.success(d.message); } });
  const extractTopics = trpc.automation.extractTopics.useMutation({ onSuccess: (d) => { toast.success(`${d.topicsExtracted} topics extracted`); } });
  const refreshHP = trpc.automation.refreshHomepage.useMutation({ onSuccess: (d) => { toast.success(`${d.sectionsUpdated} sections updated`); } });
  const genPages = trpc.automation.generateLandingPages.useMutation({ onSuccess: (d) => { toast.success(`${d.pagesCreated} pages created`); } });
  const syncNav = trpc.automation.syncNav.useMutation({ onSuccess: (d) => { toast.success(`Nav synced: ${d.added} added`); } });
  const startSched = trpc.automation.startScheduler.useMutation({ onSuccess: () => { toast.success("Scheduler started"); schedulerQ.refetch(); } });
  const stopSched = trpc.automation.stopScheduler.useMutation({ onSuccess: () => { toast.success("Scheduler stopped"); schedulerQ.refetch(); } });
  const seedSources = trpc.automation.seedSources.useMutation({ onSuccess: (d) => { toast.success(`Sources seeded: ${d.seeded} added, ${d.existing} existing`); } });
  const seedDefaults = trpc.automation.seedDefaults.useMutation({ onSuccess: (d) => { toast.success(d.message || 'Defaults seeded!'); } });
  const publishChange = trpc.automation.publishChange.useMutation({ onSuccess: () => { toast.success("Change published"); changesQ.refetch(); } });
  const rejectChange = trpc.automation.rejectChange.useMutation({ onSuccess: () => { toast.success("Change rejected"); changesQ.refetch(); } });
  const syncSlack = trpc.updateLog.syncFromSlack.useMutation({ onSuccess: (d) => { toast.success(d.message); } });
  const triggerMondayBlog = trpc.automation.triggerMondayBlogCycle.useMutation({ onSuccess: () => { toast.success("Monday blog cycle triggered"); schedulerQ.refetch(); } });
  const triggerMonthlyContent = trpc.automation.triggerMonthlyContentRefresh.useMutation({ onSuccess: () => { toast.success("Monthly content refresh triggered"); schedulerQ.refetch(); } });
  const triggerFridaySlack = trpc.automation.triggerFridaySlackSync.useMutation({ onSuccess: () => { toast.success("Friday Slack sync triggered"); schedulerQ.refetch(); } });
  const sch = schedulerQ.data;;
  const s = statsQ.data;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Automation Control Center</h2>
        <p className="text-sm text-muted-foreground">Control all automated content pipelines and scheduling</p>
      </div>

      {/* Primary Scrape & Refresh trigger */}
      <ScrapeRefreshPanel />

      {/* Scheduler Card */}
      <Card className={`border-2 ${sch?.active ? "border-green-300" : "border-orange-200"}`}>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <div className={`w-2.5 h-2.5 rounded-full ${sch?.active ? "bg-green-500 animate-pulse" : "bg-orange-400"}`} />
            Daily Scheduler
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
            <div><p className="text-muted-foreground text-xs">Status</p><p className="font-medium">{sch?.active ? "Active" : "Stopped"}</p></div>
            <div><p className="text-muted-foreground text-xs">Currently</p><p className="font-medium">{sch?.isRunning ? "Running..." : "Idle"}</p></div>
            <div><p className="text-muted-foreground text-xs">Last Run</p><p className="font-medium text-xs">{sch?.lastRunTime ? new Date(sch.lastRunTime).toLocaleString() : "Never"}</p></div>
            <div><p className="text-muted-foreground text-xs">Next Run</p><p className="font-medium text-xs">{sch?.nextScheduledRun ? new Date(sch.nextScheduledRun).toLocaleString() : "Not scheduled"}</p></div>
          </div>
          <Separator />
          <div className="flex gap-2 flex-wrap">
            {sch?.active ? (
              <Button size="sm" variant="outline" onClick={() => stopSched.mutate()} disabled={stopSched.isPending} className="gap-1.5">
                <Pause className="w-3.5 h-3.5" /> Stop Scheduler
              </Button>
            ) : (
              <Button size="sm" onClick={() => startSched.mutate()} disabled={startSched.isPending} className="gap-1.5">
                <Play className="w-3.5 h-3.5" /> Start Scheduler
              </Button>
            )}
            <Button size="sm" variant="secondary" onClick={() => triggerManual.mutate()} disabled={triggerManual.isPending} className="gap-1.5">
              <Zap className="w-3.5 h-3.5" /> Run Full Cycle Now
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Time-Based Schedules */}
      <div>
        <h3 className="font-semibold mb-3">Time-Based Schedules</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Monday Blog */}
          <Card className="border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Newspaper className="w-4 h-4 text-blue-500" />
                Monday Blog Generation
              </CardTitle>
              <CardDescription className="text-xs">Every Monday at 09:00 IST — topics, 5 posts, refresh stale</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div><p className="text-muted-foreground">Last Run</p><p className="font-medium">{sch?.mondayBlogSync?.lastRunTime ? new Date(sch.mondayBlogSync.lastRunTime).toLocaleString() : "Never"}</p></div>
                <div><p className="text-muted-foreground">Next Run</p><p className="font-medium">{sch?.mondayBlogSync?.nextRun ? new Date(sch.mondayBlogSync.nextRun).toLocaleString() : "Not scheduled"}</p></div>
              </div>
              <Button size="sm" variant="outline" className="w-full gap-1.5" onClick={() => triggerMondayBlog.mutate()} disabled={triggerMondayBlog.isPending}>
                {triggerMondayBlog.isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />} Run Now
              </Button>
            </CardContent>
          </Card>

          {/* Friday Slack Sync */}
          <Card className="border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-green-500" />
                Friday Slack Sync
              </CardTitle>
              <CardDescription className="text-xs">Every Friday at 09:00 IST — sync #general, AI-rewrite new entries</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div><p className="text-muted-foreground">Last Run</p><p className="font-medium">{sch?.fridaySlackSync?.lastRunTime ? new Date(sch.fridaySlackSync.lastRunTime).toLocaleString() : "Never"}</p></div>
                <div><p className="text-muted-foreground">Next Run</p><p className="font-medium">{sch?.fridaySlackSync?.nextRun ? new Date(sch.fridaySlackSync.nextRun).toLocaleString() : "Not scheduled"}</p></div>
              </div>
              <Button size="sm" variant="outline" className="w-full gap-1.5" onClick={() => triggerFridaySlack.mutate()} disabled={triggerFridaySlack.isPending}>
                {triggerFridaySlack.isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />} Run Now
              </Button>
            </CardContent>
          </Card>

          {/* Monthly Content Refresh */}
          <Card className="border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-purple-500" />
                Monthly Content Refresh
              </CardTitle>
              <CardDescription className="text-xs">1st of every month at 02:00 IST — full site scrape, homepage, pages, nav</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div><p className="text-muted-foreground">Last Run</p><p className="font-medium">{sch?.monthlyContentRefresh?.lastRunTime ? new Date(sch.monthlyContentRefresh.lastRunTime).toLocaleString() : "Never"}</p></div>
                <div><p className="text-muted-foreground">Next Run</p><p className="font-medium">{sch?.monthlyContentRefresh?.nextRun ? new Date(sch.monthlyContentRefresh.nextRun).toLocaleString() : "Not scheduled"}</p></div>
              </div>
              <Button size="sm" variant="outline" className="w-full gap-1.5" onClick={() => triggerMonthlyContent.mutate()} disabled={triggerMonthlyContent.isPending}>
                {triggerMonthlyContent.isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />} Run Now
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Manual Triggers */}
      <div>
        <h3 className="font-semibold mb-3">Manual Triggers</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { label: "Generate 3 Blog Posts", desc: "AI-generate 3 new blog articles", icon: Newspaper, action: () => triggerBlogGen.mutate({ count: 3, autoPublish: false }), loading: triggerBlogGen.isPending },
            { label: "Generate 5 Blog Posts", desc: "AI-generate 5 new blog articles", icon: Newspaper, action: () => triggerBlogGen.mutate({ count: 5, autoPublish: false }), loading: triggerBlogGen.isPending },
            { label: "Extract Topics", desc: "Mine competitor content for topics", icon: Tag, action: () => extractTopics.mutate(), loading: extractTopics.isPending },
            { label: "Weekly Blog Cycle", desc: "Topics + generation + refresh", icon: RefreshCw, action: () => triggerBlog.mutate(), loading: triggerBlog.isPending },
            { label: "Refresh Homepage", desc: "AI-refresh all homepage sections", icon: Home, action: () => refreshHP.mutate(), loading: refreshHP.isPending },
            { label: "Generate Landing Pages", desc: "Create pages from scraped content", icon: Layers, action: () => genPages.mutate(), loading: genPages.isPending },
            { label: "Sync Navigation", desc: "Sync nav items with dynamic pages", icon: Navigation, action: () => syncNav.mutate(), loading: syncNav.isPending },
            { label: "Seed Defaults", desc: "Seed sources, topics, config & homepage", icon: Database, action: () => seedDefaults.mutate(), loading: seedDefaults.isPending },
            { label: "Seed Sources Only", desc: "Add default scraping sources only", icon: Database, action: () => seedSources.mutate(), loading: seedSources.isPending },
            { label: "Sync Slack Release Notes", desc: "Pull latest release notes from #general", icon: MessageSquare, action: () => syncSlack.mutate({ limit: 100 }), loading: syncSlack.isPending },
          ].map(item => (
            <Card key={item.label} className="hover:shadow-sm transition-shadow cursor-pointer" onClick={item.action}>
              <CardContent className="p-4 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  {item.loading ? <Loader2 className="w-4 h-4 animate-spin text-primary" /> : <item.icon className="w-4 h-4 text-primary" />}
                </div>
                <div>
                  <p className="font-medium text-sm">{item.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Pending Changes */}
      <div>
        <h3 className="font-semibold mb-3">Pending Content Changes <span className="text-muted-foreground font-normal text-sm">({changesQ.data?.length ?? 0})</span></h3>
        {changesQ.isLoading ? (
          <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin" /></div>
        ) : (changesQ.data ?? []).length === 0 ? (
          <Card><CardContent className="py-8 text-center text-muted-foreground text-sm">No pending changes</CardContent></Card>
        ) : (
          <div className="space-y-2">
            {(changesQ.data ?? []).map((change: any) => (
              <Card key={change.id}>
                <CardContent className="p-4 flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <StatusBadge status={change.status} />
                      <span className="text-xs text-muted-foreground">{change.changeType?.replace(/_/g, " ")}</span>
                      {change.changePercentage && <span className="text-xs font-medium">{parseFloat(change.changePercentage).toFixed(1)}% changed</span>}
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">{change.newContent?.substring(0, 200)}</p>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <Button size="sm" className="h-7 text-xs gap-1 bg-green-600 hover:bg-green-700"
                      onClick={() => publishChange.mutate({ changeId: change.id })}>
                      <CheckCircle className="w-3.5 h-3.5" /> Approve
                    </Button>
                    <Button size="sm" variant="destructive" className="h-7 text-xs gap-1"
                      onClick={() => rejectChange.mutate({ changeId: change.id })}>
                      <XCircle className="w-3.5 h-3.5" /> Reject
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Section: Topics ─────────────────────────────────────────────────────────
function TopicsSection() {
  const topicsQ = trpc.automation.listTopics.useQuery();
  const deleteTopic = trpc.automation.deleteTopic.useMutation({ onSuccess: () => { toast.success("Topic deleted"); topicsQ.refetch(); } });
  const extractTopics = trpc.automation.extractTopics.useMutation({ onSuccess: (d) => { toast.success(`${d.topicsExtracted} topics extracted`); topicsQ.refetch(); } });

  const topics = topicsQ.data ?? [];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold">Content Topics</h2>
          <p className="text-sm text-muted-foreground">{topics.length} topics · {topics.filter((t: any) => !t.isUsed).length} unused</p>
        </div>
        <Button size="sm" onClick={() => extractTopics.mutate()} disabled={extractTopics.isPending} className="gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> Extract New Topics
        </Button>
      </div>

      {topicsQ.isLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin" /></div>
      ) : topics.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            <Tag className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p className="font-medium">No topics yet</p>
            <p className="text-xs mt-1">Click "Extract New Topics" to mine competitor content for blog ideas.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {topics.map((topic: any) => (
            <Card key={topic.id} className={`hover:shadow-sm transition-shadow ${topic.isUsed ? "opacity-60" : ""}`}>
              <CardContent className="p-3 flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {topic.category && <span className="text-xs bg-secondary px-2 py-0.5 rounded">{topic.category}</span>}
                    {topic.isUsed && <span className="text-xs text-green-600 bg-green-50 border border-green-200 px-2 py-0.5 rounded">Used</span>}
                    <span className="text-xs text-muted-foreground">Score: {topic.relevanceScore}</span>
                  </div>
                  <p className="text-sm font-medium line-clamp-2">{topic.topic}</p>
                  {topic.source && <p className="text-xs text-muted-foreground mt-0.5">Source: {topic.source}</p>}
                </div>
                <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-destructive hover:bg-destructive/10 shrink-0"
                  onClick={() => { if (confirm("Delete this topic?")) deleteTopic.mutate({ id: topic.id }); }}>
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Section: Jobs ───────────────────────────────────────────────────────────
function JobsSection() {
  const jobsQ = trpc.automation.recentJobs.useQuery({ limit: 50 }, { refetchInterval: 5000 });
  const jobs = jobsQ.data ?? [];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div>
            <h2 className="text-xl font-bold">Job History</h2>
            <p className="text-sm text-muted-foreground">Recent automation job executions</p>
          </div>
          <span className="flex items-center gap-1.5 text-xs font-medium text-green-600 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            LIVE
          </span>
        </div>
        <Button size="sm" variant="outline" onClick={() => jobsQ.refetch()} disabled={jobsQ.isFetching} className="gap-1.5">
          <RefreshCw className={`w-3.5 h-3.5 ${jobsQ.isFetching ? "animate-spin" : ""}`} /> Refresh
        </Button>
      </div>

      {jobsQ.isLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin" /></div>
      ) : jobs.length === 0 ? (
        <Card><CardContent className="py-12 text-center text-muted-foreground">No jobs run yet</CardContent></Card>
      ) : (
        <div className="space-y-2">
          {jobs.map((job: any) => {
            const durationMs = job.completedAt ? new Date(job.completedAt).getTime() - new Date(job.createdAt).getTime() : null;
            const durationLabel = durationMs !== null ? (durationMs < 1000 ? `${durationMs}ms` : `${(durationMs / 1000).toFixed(1)}s`) : null;
            return (
              <Card key={job.id} className={job.status === "failed" ? "border-red-200" : job.status === "running" ? "border-blue-200" : ""}>
                <CardContent className="p-3 flex items-center justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                      <StatusBadge status={job.status} />
                      {job.actor && (
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide ${
                          job.actor === "scheduler" ? "bg-blue-100 text-blue-700 border border-blue-200" :
                          job.actor === "admin" ? "bg-amber-100 text-amber-700 border border-amber-200" :
                          "bg-slate-100 text-slate-600 border border-slate-200"
                        }`}>{job.actor}</span>
                      )}
                      <span className="text-sm font-semibold truncate">
                        {job.actionType || job.jobType?.replace(/_/g, " ")}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
                      <span>{new Date(job.createdAt).toLocaleString()}</span>
                      {durationLabel && (
                        <span className="text-green-600 font-medium">⏱ {durationLabel}</span>
                      )}
                      {job.status === "running" && (
                        <span className="flex items-center gap-1 text-blue-600">
                          <Loader2 className="w-3 h-3 animate-spin" /> In progress…
                        </span>
                      )}
                      {job.errorMessage && (
                        <span className="text-red-600 truncate max-w-[280px]">{job.errorMessage}</span>
                      )}
                    </div>
                  </div>
                  {job.summary && typeof job.summary === "object" && Object.keys(job.summary as object).length > 0 && (
                    <div className="text-xs text-muted-foreground shrink-0 text-right space-y-0.5">
                      {Object.entries(job.summary as Record<string, unknown>).slice(0, 3).map(([k, v]) => (
                        <div key={k}><span className="text-slate-400">{k}:</span> <span className="font-medium">{String(v)}</span></div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Section: Sources ────────────────────────────────────────────────────────
function SourcesSection() {
  const [showCreate, setShowCreate] = useState(false);
  const [createForm, setCreateForm] = useState({ name: "", sourceType: "other" as const, baseUrl: "", frequency: "daily" as const });
  const sourcesQ = trpc.automation.sources.useQuery();
  const createSource = trpc.automation.createSource.useMutation({ onSuccess: () => { toast.success("Source created"); setShowCreate(false); sourcesQ.refetch(); } });
  const updateSource = trpc.automation.updateSource.useMutation({ onSuccess: () => { toast.success("Source updated"); sourcesQ.refetch(); } });
  const deleteSource = trpc.automation.deleteSource.useMutation({ onSuccess: () => { toast.success("Source deleted"); sourcesQ.refetch(); } });
  const seedSources = trpc.automation.seedSources.useMutation({ onSuccess: (d) => { toast.success(`${d.seeded} sources seeded`); sourcesQ.refetch(); } });
  const seedDefaultsSrc = trpc.automation.seedDefaults.useMutation({ onSuccess: (d) => { toast.success(d.message || 'Defaults seeded!'); sourcesQ.refetch(); } });

  const sources = sourcesQ.data ?? [];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold">Scraping Sources</h2>
          <p className="text-sm text-muted-foreground">{sources.length} sources configured</p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => seedDefaultsSrc.mutate()} disabled={seedDefaultsSrc.isPending} className="gap-1.5">
              <Database className="w-3.5 h-3.5" /> Seed Defaults
            </Button>       <Button size="sm" onClick={() => setShowCreate(true)} className="gap-1.5">
            <PlusCircle className="w-3.5 h-3.5" /> Add Source
          </Button>
        </div>
      </div>

      {sourcesQ.isLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin" /></div>
      ) : sources.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            <Database className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p className="font-medium">No scraping sources</p>
            <p className="text-xs mt-1">Click "Seed Defaults" to add JioCommerce, Fynd, Shopify, and other sources.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {sources.map((source: any) => (
            <Card key={source.id}>
              <CardContent className="p-4 flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <StatusBadge status={source.isActive ? "active" : "draft"} />
                    <span className="text-xs bg-secondary px-2 py-0.5 rounded">{source.sourceType}</span>
                    <span className="text-xs text-muted-foreground">{source.frequency}</span>
                  </div>
                  <p className="font-medium text-sm">{source.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{source.baseUrl}</p>
                  {source.lastScrapedAt && <p className="text-xs text-muted-foreground">Last scraped: {new Date(source.lastScrapedAt).toLocaleString()}</p>}
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Switch
                    checked={source.isActive}
                    onCheckedChange={v => updateSource.mutate({ id: source.id, isActive: v })}
                    className="scale-75"
                  />
                  <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-destructive hover:bg-destructive/10"
                    onClick={() => { if (confirm("Delete this source?")) deleteSource.mutate({ id: source.id }); }}>
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {showCreate && (
        <Dialog open onOpenChange={() => setShowCreate(false)}>
          <DialogContent className="max-w-md">
            <DialogHeader><DialogTitle>Add Scraping Source</DialogTitle></DialogHeader>
            <div className="space-y-3 py-2">
              <div>
                <Label>Name *</Label>
                <Input value={createForm.name} onChange={e => setCreateForm(f => ({ ...f, name: e.target.value }))} className="mt-1" />
              </div>
              <div>
                <Label>Type</Label>
                <Select value={createForm.sourceType} onValueChange={v => setCreateForm(f => ({ ...f, sourceType: v as any }))}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["jiocommerce", "fynd", "shopify", "bigcommerce", "woocommerce", "other"].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Base URL *</Label>
                <Input value={createForm.baseUrl} onChange={e => setCreateForm(f => ({ ...f, baseUrl: e.target.value }))} className="mt-1" placeholder="https://example.com" />
              </div>
              <div>
                <Label>Frequency</Label>
                <Select value={createForm.frequency} onValueChange={v => setCreateForm(f => ({ ...f, frequency: v as any }))}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
              <Button onClick={() => createSource.mutate(createForm)} disabled={createSource.isPending || !createForm.name || !createForm.baseUrl}>
                {createSource.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <PlusCircle className="w-4 h-4 mr-2" />} Add
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

// ─── Section: Users ──────────────────────────────────────────────────────────
function UsersSection() {
  const usersQ = trpc.automation.listUsers.useQuery();
  const updateRole = trpc.automation.updateUserRole.useMutation({ onSuccess: () => { toast.success("Role updated"); usersQ.refetch(); } });

  const users = usersQ.data ?? [];

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold">Users</h2>
        <p className="text-sm text-muted-foreground">{users.length} registered users</p>
      </div>

      {usersQ.isLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin" /></div>
      ) : users.length === 0 ? (
        <Card><CardContent className="py-12 text-center text-muted-foreground">No users yet</CardContent></Card>
      ) : (
        <div className="space-y-2">
          {users.map((user: any) => (
            <Card key={user.id}>
              <CardContent className="p-4 flex items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="font-medium text-sm">{user.name ?? "Unknown"}</p>
                    <StatusBadge status={user.role} />
                  </div>
                  <p className="text-xs text-muted-foreground">{user.email ?? user.openId}</p>
                  <p className="text-xs text-muted-foreground">Joined: {new Date(user.createdAt).toLocaleDateString()} · Last sign-in: {new Date(user.lastSignedIn).toLocaleDateString()}</p>
                </div>
                <Select value={user.role} onValueChange={v => updateRole.mutate({ userId: user.id, role: v as any })}>
                  <SelectTrigger className="w-24 h-8 text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="user">User</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Section: Update Log ────────────────────────────────────────────────────
function UpdateLogSection() {
  const [limit, setLimit] = useState(50);
  const utils = trpc.useUtils();
  const listQ = trpc.updateLog.adminList.useQuery({ limit, offset: 0 });
  const autoPublishQ = trpc.updateLog.getAutoPublish.useQuery();
  const syncMut = trpc.updateLog.syncFromSlack.useMutation({
    onSuccess: (d) => {
      toast.success(d.message);
      listQ.refetch();
    },
    onError: (e) => toast.error(e.message),
  });
  const toggleMut = trpc.updateLog.togglePublish.useMutation({
    onSuccess: () => { toast.success("Visibility updated"); listQ.refetch(); },
  });
  const deleteMut = trpc.updateLog.delete.useMutation({
    onSuccess: () => { toast.success("Entry deleted"); listQ.refetch(); },
  });
  const setAutoPublishMut = trpc.updateLog.setAutoPublish.useMutation({
    onSuccess: (d) => {
      toast.success(d.autoPublish ? "Auto-publish enabled — new Slack entries will be published immediately." : "Auto-publish disabled — new Slack entries will be saved as drafts.");
      utils.updateLog.getAutoPublish.invalidate();
    },
    onError: (e) => toast.error(e.message),
  });

  const entries = listQ.data?.entries ?? [];
  const autoPublish = autoPublishQ.data?.autoPublish ?? true;

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">Update Log</h2>
          <p className="text-sm text-muted-foreground">Sync release notes from Slack #general and manage what's visible on the public Update Log page.</p>
        </div>
        <Button
          onClick={() => syncMut.mutate({ limit: 100 })}
          disabled={syncMut.isPending}
          className="gap-2 shrink-0 bg-[#4a154b] hover:bg-[#611f69] text-white"
        >
          {syncMut.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <MessageSquare className="w-4 h-4" />}
          {syncMut.isPending ? "Syncing..." : "Sync from Slack #general"}
        </Button>
      </div>

      {/* ── Auto-publish toggle card ─────────────────────────────────────── */}
      <Card className="border-border">
        <CardContent className="p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-semibold">Auto-Publish Synced Entries</span>
                <Badge
                  variant={autoPublish ? "default" : "secondary"}
                  className={autoPublish ? "bg-green-100 text-green-800 border-green-200" : "bg-amber-100 text-amber-800 border-amber-200"}
                >
                  {autoPublish ? "Enabled" : "Disabled"}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {autoPublish
                  ? "New entries synced from Slack are automatically published and visible on the public Update Log page."
                  : "New entries synced from Slack are saved as drafts. You must manually publish each entry before it appears publicly."}
              </p>
            </div>
            <Switch
              checked={autoPublish}
              disabled={autoPublishQ.isLoading || setAutoPublishMut.isPending}
              onCheckedChange={(checked) => setAutoPublishMut.mutate({ autoPublish: checked })}
              className="shrink-0"
            />
          </div>
        </CardContent>
      </Card>

      {syncMut.data && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-green-800 text-sm">
              <CheckCircle className="w-4 h-4" />
              <span className="font-medium">{syncMut.data.message}</span>
            </div>
            {syncMut.data.newEntries.length > 0 && (
              <div className="mt-2 text-xs text-green-700">
                New entries: {syncMut.data.newEntries.slice(0, 5).join(" · ")}
                {syncMut.data.newEntries.length > 5 && ` +${syncMut.data.newEntries.length - 5} more`}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">All Entries ({entries.length})</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => listQ.refetch()} className="gap-1">
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {listQ.isLoading ? (
            <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin" /></div>
          ) : entries.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <MessageSquare className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p className="text-sm">No entries yet. Click "Sync from Slack #general" to pull release notes.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {entries.map((entry: any) => (
                <div key={entry.id} className="flex items-start gap-3 p-3 rounded-lg border hover:bg-muted/30 transition-colors">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <StatusBadge status={entry.isPublished ? "published" : "draft"} />
                      <Badge variant="outline" className="text-xs">{entry.category}</Badge>
                      {entry.product && <Badge variant="secondary" className="text-xs">{entry.product}</Badge>}
                      <span className="text-xs text-muted-foreground ml-auto">
                        {new Date(entry.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </span>
                    </div>
                    <p className="text-sm font-medium line-clamp-1">{entry.title}</p>
                    <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{entry.summary}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 px-2 text-xs"
                      onClick={() => toggleMut.mutate({ id: entry.id, isPublished: !entry.isPublished })}
                      disabled={toggleMut.isPending}
                    >
                      {entry.isPublished ? <XCircle className="w-3.5 h-3.5 text-orange-500" /> : <CheckCircle className="w-3.5 h-3.5 text-green-500" />}
                      {entry.isPublished ? "Unpublish" : "Publish"}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 px-2 text-red-500 hover:text-red-700"
                      onClick={() => { if (confirm("Delete this entry?")) deleteMut.mutate({ id: entry.id }); }}
                      disabled={deleteMut.isPending}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="bg-[#4a154b]/5 border-[#4a154b]/20">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <MessageSquare className="w-5 h-5 text-[#4a154b] mt-0.5 shrink-0" />
            <div className="text-sm">
              <p className="font-medium text-[#4a154b] mb-1">How it works</p>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Clicking "Sync from Slack #general" fetches the latest messages from your Slack workspace's #general channel,
                uses AI to identify and parse release notes, and stores them in the database.
                The <strong>Auto-Publish</strong> toggle controls whether synced entries go live immediately or are held as drafts for review.
                Only entries marked as <strong>Published</strong> appear on the public <a href="/update-log" target="_blank" className="underline">Update Log page</a>.
                Sync regularly or enable the daily scheduler to auto-sync every 24 hours.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Section: System Config ──────────────────────────────────────────────────
function ConfigSection() {
  const [editKey, setEditKey] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [newKey, setNewKey] = useState("");
  const [newValue, setNewValue] = useState("");
  const [newDesc, setNewDesc] = useState("");

  const configQ = trpc.automation.getFullConfig.useQuery();
  const setConfig = trpc.automation.setConfig.useMutation({ onSuccess: () => { toast.success("Config saved"); setEditKey(null); configQ.refetch(); } });

  const configs = configQ.data ?? [];

  // Preset config keys for quick setup
  const PRESETS = [
    { key: "scheduler_enabled", value: "true", desc: "Enable daily automation scheduler" },
    { key: "refresh_interval_hours", value: "24", desc: "Hours between refresh cycles" },
    { key: "auto_publish_threshold", value: "85", desc: "Quality score threshold for auto-publish (0-100)" },
    { key: "blog_posts_per_week", value: "5", desc: "Number of blog posts to generate per week" },
    { key: "blog_auto_publish", value: "false", desc: "Auto-publish generated blog posts" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">System Configuration</h2>
        <p className="text-sm text-muted-foreground">Manage all system configuration keys and values</p>
      </div>

      {/* Preset Quick Setup */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Quick Setup Presets</CardTitle>
          <CardDescription>Apply common configuration presets</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {PRESETS.map(preset => {
            const existing = configs.find((c: any) => c.configKey === preset.key);
            return (
              <div key={preset.key} className="flex items-center justify-between p-2 rounded-md border bg-background">
                <div>
                  <p className="text-sm font-mono font-medium">{preset.key}</p>
                  <p className="text-xs text-muted-foreground">{preset.desc}</p>
                  {existing && <p className="text-xs text-blue-600 mt-0.5">Current: {existing.configValue}</p>}
                </div>
                <Button size="sm" variant="outline" className="h-7 text-xs gap-1"
                  onClick={() => setConfig.mutate({ key: preset.key, value: preset.value, description: preset.desc })}>
                  {existing ? "Reset" : "Apply"} ({preset.value})
                </Button>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* All Config Keys */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">All Config Keys ({configs.length})</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {configQ.isLoading ? (
            <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin" /></div>
          ) : configs.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">No config keys yet. Apply presets above to get started.</p>
          ) : (
            configs.map((cfg: any) => (
              <div key={cfg.id} className="flex items-start justify-between p-2 rounded-md border bg-background gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-mono font-medium">{cfg.configKey}</p>
                  {cfg.description && <p className="text-xs text-muted-foreground">{cfg.description}</p>}
                  {editKey === cfg.configKey ? (
                    <div className="flex items-center gap-2 mt-2">
                      <Input value={editValue} onChange={e => setEditValue(e.target.value)} className="h-7 text-sm font-mono" />
                      <Button size="sm" className="h-7 text-xs" onClick={() => setConfig.mutate({ key: cfg.configKey, value: editValue })} disabled={setConfig.isPending}>
                        <Save className="w-3.5 h-3.5" />
                      </Button>
                      <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={() => setEditKey(null)}>
                        <X className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  ) : (
                    <p className="text-sm font-mono text-blue-600 mt-0.5">{cfg.configValue}</p>
                  )}
                </div>
                {editKey !== cfg.configKey && (
                  <Button size="sm" variant="ghost" className="h-7 w-7 p-0 shrink-0"
                    onClick={() => { setEditKey(cfg.configKey); setEditValue(cfg.configValue ?? ""); }}>
                    <Edit2 className="w-3.5 h-3.5" />
                  </Button>
                )}
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Add New Key */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Add Custom Config Key</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <Label className="text-xs">Key</Label>
              <Input value={newKey} onChange={e => setNewKey(e.target.value)} className="mt-1 font-mono text-sm" placeholder="my_config_key" />
            </div>
            <div>
              <Label className="text-xs">Value</Label>
              <Input value={newValue} onChange={e => setNewValue(e.target.value)} className="mt-1 font-mono text-sm" placeholder="value" />
            </div>
            <div>
              <Label className="text-xs">Description</Label>
              <Input value={newDesc} onChange={e => setNewDesc(e.target.value)} className="mt-1 text-sm" placeholder="Optional description" />
            </div>
          </div>
          <Button size="sm" className="mt-3 gap-1.5" onClick={() => { setConfig.mutate({ key: newKey, value: newValue, description: newDesc }); setNewKey(""); setNewValue(""); setNewDesc(""); }} disabled={setConfig.isPending || !newKey || !newValue}>
            <PlusCircle className="w-3.5 h-3.5" /> Add Config Key
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Section: Trusted Brands ───────────────────────────────────────────────
function TrustedBrandsSection() {
  const [editBrand, setEditBrand] = useState<any>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [addForm, setAddForm] = useState({ name: "", logoUrl: "", websiteUrl: "", displayOrder: 0 });

  const brandsQ = trpc.trustedBrands.listAll.useQuery();
  const upsert = trpc.trustedBrands.upsert.useMutation({ onSuccess: () => { toast.success("Brand saved"); setEditBrand(null); setShowAdd(false); brandsQ.refetch(); } });
  const deleteBrand = trpc.trustedBrands.delete.useMutation({ onSuccess: () => { toast.success("Brand deleted"); brandsQ.refetch(); } });
  const toggleActive = trpc.trustedBrands.toggleActive.useMutation({ onSuccess: () => brandsQ.refetch() });

  const brands = brandsQ.data ?? [];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold">Trusted Brands</h2>
          <p className="text-sm text-muted-foreground">{brands.length} brands · {brands.filter((b: any) => b.isActive).length} active · shown in homepage marquee &amp; ecosystem grid</p>
        </div>
        <Button size="sm" onClick={() => setShowAdd(true)} className="gap-1.5">
          <PlusCircle className="w-3.5 h-3.5" /> Add Brand
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {brands.map((brand: any) => (
          <Card key={brand.id} className={`relative group ${!brand.isActive ? 'opacity-50' : ''}`}>
            <CardContent className="p-3 flex flex-col items-center gap-2">
              {brand.logoUrl ? (
                <img src={brand.logoUrl} alt={brand.name} className="h-8 w-auto max-w-[80px] object-contain" />
              ) : (
                <div className="h-8 flex items-center justify-center">
                  <Globe className="w-6 h-6 text-muted-foreground" />
                </div>
              )}
              <p className="text-xs font-semibold text-center leading-tight truncate w-full text-center">{brand.name}</p>
              <div className="flex items-center gap-1 w-full justify-center">
                <Switch
                  checked={!!brand.isActive}
                  onCheckedChange={(v) => toggleActive.mutate({ id: brand.id, isActive: v })}
                  className="scale-75"
                />
                <Button size="sm" variant="ghost" className="h-6 w-6 p-0" onClick={() => setEditBrand({ ...brand })}>
                  <Edit2 className="w-3 h-3" />
                </Button>
                <Button size="sm" variant="ghost" className="h-6 w-6 p-0 text-destructive hover:text-destructive" onClick={() => { if (confirm(`Delete ${brand.name}?`)) deleteBrand.mutate({ id: brand.id }); }}>
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Brand Dialog */}
      {showAdd && (
        <Dialog open onOpenChange={() => setShowAdd(false)}>
          <DialogContent>
            <DialogHeader><DialogTitle>Add Trusted Brand</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <div><Label>Brand Name *</Label><Input value={addForm.name} onChange={e => setAddForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Myntra" className="mt-1" /></div>
              <div><Label>Logo URL</Label><Input value={addForm.logoUrl} onChange={e => setAddForm(f => ({ ...f, logoUrl: e.target.value }))} placeholder="https://cdn.example.com/logo.png" className="mt-1" /></div>
              <div><Label>Website URL</Label><Input value={addForm.websiteUrl} onChange={e => setAddForm(f => ({ ...f, websiteUrl: e.target.value }))} placeholder="https://myntra.com" className="mt-1" /></div>
              <div><Label>Display Order</Label><Input type="number" value={addForm.displayOrder} onChange={e => setAddForm(f => ({ ...f, displayOrder: parseInt(e.target.value) || 0 }))} className="mt-1 w-24" /></div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
              <Button onClick={() => upsert.mutate({ name: addForm.name, logoUrl: addForm.logoUrl || null, websiteUrl: addForm.websiteUrl || null, displayOrder: addForm.displayOrder, isActive: true })} disabled={!addForm.name || upsert.isPending}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Edit Brand Dialog */}
      {editBrand && (
        <Dialog open onOpenChange={() => setEditBrand(null)}>
          <DialogContent>
            <DialogHeader><DialogTitle>Edit Brand: {editBrand.name}</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <div><Label>Brand Name *</Label><Input value={editBrand.name} onChange={e => setEditBrand((b: any) => ({ ...b, name: e.target.value }))} className="mt-1" /></div>
              <div><Label>Logo URL</Label><Input value={editBrand.logoUrl ?? ""} onChange={e => setEditBrand((b: any) => ({ ...b, logoUrl: e.target.value }))} placeholder="https://cdn.example.com/logo.png" className="mt-1" /></div>
              {editBrand.logoUrl && <img src={editBrand.logoUrl} alt="preview" className="h-10 object-contain" />}
              <div><Label>Website URL</Label><Input value={editBrand.websiteUrl ?? ""} onChange={e => setEditBrand((b: any) => ({ ...b, websiteUrl: e.target.value }))} className="mt-1" /></div>
              <div><Label>Display Order</Label><Input type="number" value={editBrand.displayOrder ?? 0} onChange={e => setEditBrand((b: any) => ({ ...b, displayOrder: parseInt(e.target.value) || 0 }))} className="mt-1 w-24" /></div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditBrand(null)}>Cancel</Button>
              <Button onClick={() => upsert.mutate({ id: editBrand.id, name: editBrand.name, logoUrl: editBrand.logoUrl || null, websiteUrl: editBrand.websiteUrl || null, displayOrder: editBrand.displayOrder ?? 0, isActive: !!editBrand.isActive })} disabled={!editBrand.name || upsert.isPending}>Save Changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

// ─── Newsletter Section ─────────────────────────────────────────────────────
function NewsletterSection() {
  return <AdminNewsletter />;
}

// ─── Main Admin Dashboard ────────────────────────────────────────────────────
export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const [activeSection, setActiveSection] = useState("overview");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f172a]">
        <Card className="w-full max-w-md border-white/10 bg-white/5 text-white">
          <CardHeader className="text-center pb-2">
            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center mx-auto mb-3">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <CardTitle className="text-white text-xl">Admin Dashboard</CardTitle>
            <CardDescription className="text-white/60">Sign in with your Manus account to access the admin panel.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 pt-2">
            <a href={getLoginUrl()} className="block">
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white gap-2">
                <Shield className="w-4 h-4" /> Sign In to Access Admin
              </Button>
            </a>
            <Link href="/"><Button variant="ghost" className="w-full text-white/60 hover:text-white hover:bg-white/10">← Back to Site</Button></Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive"><Shield className="w-5 h-5" /> Access Denied</CardTitle>
            <CardDescription>You need admin privileges to access this dashboard. Contact the site owner to get admin access.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/"><Button variant="outline" className="w-full">Back to Site</Button></Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentNav = NAV_SECTIONS.find(n => n.id === activeSection);

  const sectionComponents: Record<string, React.ReactNode> = {
    overview: <OverviewSection onNavigate={setActiveSection} />,
    blogs: <BlogsSection />,
    pages: <PagesSection />,
    homepage: <HomepageSection />,
    nav: <NavigationSection />,
    approvals: <ApprovalsSection />,
    automation: <AutomationSection />,
    topics: <TopicsSection />,
    jobs: <JobsSection />,
    sources: <SourcesSection />,
    users: <UsersSection />,
    config: <ConfigSection />,
    updatelog: <UpdateLogSection />,
    trustedbrands: <TrustedBrandsSection />,
    newsletter: <NewsletterSection />,
    smartschedule: <AdminSmartSchedule />,
    highlights: <AdminHighlights />,
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-60 shrink-0 border-r bg-card flex flex-col h-screen sticky top-0">
        {/* Logo */}
        <div className="px-4 py-4 border-b">
          <Link href="/">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center text-white font-bold text-xs">JC</div>
              <div>
                <p className="text-sm font-bold leading-tight">JioCommerce</p>
                <p className="text-[10px] text-muted-foreground leading-tight">Admin Dashboard</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {NAV_SECTIONS.map(item => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors text-left ${
                  isActive
                    ? "bg-primary text-primary-foreground font-medium"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-4 py-3 border-t">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
              {user.name?.charAt(0) ?? "A"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate">{user.name ?? "Admin"}</p>
              <p className="text-[10px] text-muted-foreground">Administrator</p>
            </div>
          </div>
          <div className="flex gap-1.5 mt-2">
            <Link href="/" className="flex-1">
              <Button variant="ghost" size="sm" className="w-full h-7 text-xs gap-1">
                <Globe className="w-3.5 h-3.5" /> Site
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="sm"
              className="flex-1 h-7 text-xs gap-1"
              onClick={() => setActiveSection("approvals")}
            >
              <CheckCircle2 className="w-3.5 h-3.5" /> Approvals
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-6 py-6">
          {sectionComponents[activeSection] ?? <OverviewSection />}
        </div>
      </main>
    </div>
  );
}
