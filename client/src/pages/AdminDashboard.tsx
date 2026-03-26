import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Loader2, RefreshCw, CheckCircle, AlertCircle, Shield, ArrowRight,
  Newspaper, FileText, Layers, Zap, Play, Pause, BarChart3,
  Globe, BookOpen, Sparkles, Clock, TrendingUp, Eye, Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Link } from "wouter";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [selectedTab, setSelectedTab] = useState("overview");

  // ─── Core Queries ─────────────────────────────────────────────────
  const statsQuery = trpc.automation.stats.useQuery();
  const jobsQuery = trpc.automation.recentJobs.useQuery({ limit: 10 });
  const changesQuery = trpc.automation.pendingChanges.useQuery({ limit: 20 });
  const sourcesQuery = trpc.automation.sources.useQuery();
  const schedulerQuery = trpc.automation.schedulerStatus.useQuery(undefined, { refetchInterval: 30000 });

  // ─── Blog & Content Queries ───────────────────────────────────────
  const blogStatsQuery = trpc.automation.blogStats.useQuery();
  const blogsQuery = trpc.automation.listBlogs.useQuery({ limit: 20 });
  const pageStatsQuery = trpc.automation.pageStats.useQuery();
  const pagesQuery = trpc.automation.listPages.useQuery({ limit: 20 });

  // ─── Mutations ────────────────────────────────────────────────────
  const triggerCycleMutation = trpc.automation.triggerCycle.useMutation({
    onSuccess: () => { toast.success("Automation cycle triggered"); statsQuery.refetch(); jobsQuery.refetch(); },
    onError: (e) => toast.error(`Failed: ${e.message}`),
  });
  const publishChangeMutation = trpc.automation.publishChange.useMutation({
    onSuccess: () => { toast.success("Change published"); changesQuery.refetch(); statsQuery.refetch(); },
    onError: (e) => toast.error(`Failed: ${e.message}`),
  });
  const rejectChangeMutation = trpc.automation.rejectChange.useMutation({
    onSuccess: () => { toast.success("Change rejected"); changesQuery.refetch(); },
    onError: (e) => toast.error(`Failed: ${e.message}`),
  });
  const triggerManualRun = trpc.automation.triggerManualRun.useMutation({
    onSuccess: () => { toast.success("Full daily cycle triggered (running in background)"); },
    onError: (e) => toast.error(`Failed: ${e.message}`),
  });
  const startScheduler = trpc.automation.startScheduler.useMutation({
    onSuccess: () => { toast.success("Scheduler started"); schedulerQuery.refetch(); },
    onError: (e) => toast.error(`Failed: ${e.message}`),
  });
  const stopScheduler = trpc.automation.stopScheduler.useMutation({
    onSuccess: () => { toast.success("Scheduler stopped"); schedulerQuery.refetch(); },
    onError: (e) => toast.error(`Failed: ${e.message}`),
  });

  // Blog mutations
  const triggerBlogGen = trpc.automation.triggerBlogGeneration.useMutation({
    onSuccess: (d) => { toast.success(d.message); setTimeout(() => { blogsQuery.refetch(); blogStatsQuery.refetch(); }, 5000); },
    onError: (e) => toast.error(`Failed: ${e.message}`),
  });
  const triggerWeeklyBlog = trpc.automation.triggerWeeklyBlogCycle.useMutation({
    onSuccess: (d) => { toast.success(d.message); },
    onError: (e) => toast.error(`Failed: ${e.message}`),
  });
  const extractTopics = trpc.automation.extractTopics.useMutation({
    onSuccess: (d) => { toast.success(`${d.topicsExtracted} topics extracted`); blogStatsQuery.refetch(); },
    onError: (e) => toast.error(`Failed: ${e.message}`),
  });
  const refreshBlogs = trpc.automation.refreshBlogs.useMutation({
    onSuccess: (d) => { toast.success(`${d.refreshed} blogs refreshed`); blogsQuery.refetch(); },
    onError: (e) => toast.error(`Failed: ${e.message}`),
  });
  const updateBlogStatus = trpc.automation.updateBlogStatus.useMutation({
    onSuccess: () => { toast.success("Blog status updated"); blogsQuery.refetch(); blogStatsQuery.refetch(); },
    onError: (e) => toast.error(`Failed: ${e.message}`),
  });
  const deleteBlog = trpc.automation.deleteBlog.useMutation({
    onSuccess: () => { toast.success("Blog deleted"); blogsQuery.refetch(); blogStatsQuery.refetch(); },
    onError: (e) => toast.error(`Failed: ${e.message}`),
  });

  // Content mutations
  const refreshHomepage = trpc.automation.refreshHomepage.useMutation({
    onSuccess: (d) => { toast.success(`${d.sectionsUpdated} homepage sections updated`); },
    onError: (e) => toast.error(`Failed: ${e.message}`),
  });
  const generatePages = trpc.automation.generateLandingPages.useMutation({
    onSuccess: (d) => { toast.success(`${d.pagesCreated} pages created, ${d.navItemsAdded} nav items added`); pagesQuery.refetch(); pageStatsQuery.refetch(); },
    onError: (e) => toast.error(`Failed: ${e.message}`),
  });
  const refreshPages = trpc.automation.refreshPages.useMutation({
    onSuccess: (d) => { toast.success(`${d.refreshed} pages refreshed`); pagesQuery.refetch(); },
    onError: (e) => toast.error(`Failed: ${e.message}`),
  });
  const syncNav = trpc.automation.syncNav.useMutation({
    onSuccess: (d) => { toast.success(`Nav synced: ${d.added} added, ${d.removed} removed`); },
    onError: (e) => toast.error(`Failed: ${e.message}`),
  });
  const updatePageStatus = trpc.automation.updatePageStatus.useMutation({
    onSuccess: () => { toast.success("Page status updated"); pagesQuery.refetch(); pageStatsQuery.refetch(); },
    onError: (e) => toast.error(`Failed: ${e.message}`),
  });
  const deletePage = trpc.automation.deletePage.useMutation({
    onSuccess: () => { toast.success("Page deleted"); pagesQuery.refetch(); pageStatsQuery.refetch(); },
    onError: (e) => toast.error(`Failed: ${e.message}`),
  });

  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Shield className="w-5 h-5" /> Access Denied</CardTitle>
            <CardDescription>You need admin privileges to access this dashboard.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  const scheduler = schedulerQuery.data;
  const blogStats = blogStatsQuery.data;
  const pageStats = pageStatsQuery.data;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Automation Command Center</h1>
              <p className="text-muted-foreground mt-1">Full autonomous control over content, blogs, pages, and scraping</p>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/admin/approvals">
                <Button variant="outline" size="sm" className="gap-1.5">
                  <Shield className="w-4 h-4" /> Approval Queue
                </Button>
              </Link>
              <Link href="/">
                <Button variant="ghost" size="sm" className="gap-1.5">
                  <Globe className="w-4 h-4" /> View Site
                </Button>
              </Link>
            </div>
          </div>

          {/* Scheduler Status Bar */}
          <div className="mt-4 flex items-center gap-4 p-3 rounded-lg bg-secondary/50 border border-border/50">
            <div className="flex items-center gap-2">
              <div className={`w-2.5 h-2.5 rounded-full ${scheduler?.active ? "bg-green-500 animate-pulse" : "bg-red-500"}`} />
              <span className="text-sm font-medium">{scheduler?.active ? "Scheduler Active" : "Scheduler Stopped"}</span>
            </div>
            <span className="text-xs text-muted-foreground">|</span>
            <span className="text-xs text-muted-foreground">
              {scheduler?.isRunning ? "Currently running..." : scheduler?.lastRunTime ? `Last run: ${new Date(scheduler.lastRunTime).toLocaleString()}` : "Never run"}
            </span>
            <span className="text-xs text-muted-foreground">|</span>
            <span className="text-xs text-muted-foreground">
              Next: {scheduler?.nextScheduledRun ? new Date(scheduler.nextScheduledRun).toLocaleString() : "Not scheduled"}
            </span>
            <span className="text-xs text-muted-foreground">|</span>
            <span className="text-xs text-muted-foreground">
              Blog: {scheduler?.blogEngine?.nextRun ? new Date(scheduler.blogEngine.nextRun).toLocaleString() : "Not scheduled"}
            </span>
            <div className="ml-auto flex gap-2">
              {scheduler?.active ? (
                <Button size="sm" variant="outline" onClick={() => stopScheduler.mutate()} disabled={stopScheduler.isPending} className="h-7 text-xs gap-1">
                  <Pause className="w-3 h-3" /> Stop
                </Button>
              ) : (
                <Button size="sm" onClick={() => startScheduler.mutate()} disabled={startScheduler.isPending} className="h-7 text-xs gap-1">
                  <Play className="w-3 h-3" /> Start
                </Button>
              )}
              <Button size="sm" variant="secondary" onClick={() => triggerManualRun.mutate()} disabled={triggerManualRun.isPending} className="h-7 text-xs gap-1">
                <Zap className="w-3 h-3" /> Run Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Quick Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 mb-6">
          <Card className="col-span-1">
            <CardContent className="p-3 text-center">
              <p className="text-2xl font-bold text-jio-blue">{statsQuery.data?.totalJobs || 0}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">Pages Scraped</p>
            </CardContent>
          </Card>
          <Card className="col-span-1">
            <CardContent className="p-3 text-center">
              <p className="text-2xl font-bold text-yellow-600">{statsQuery.data?.pendingChanges || 0}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">Pending Review</p>
            </CardContent>
          </Card>
          <Card className="col-span-1">
            <CardContent className="p-3 text-center">
              <p className="text-2xl font-bold text-green-600">{statsQuery.data?.completedJobs || 0}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">Success Rate</p>
            </CardContent>
          </Card>
          <Card className="col-span-1">
            <CardContent className="p-3 text-center">
              <p className="text-2xl font-bold text-purple-600">{blogStats?.total || 0}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">Blog Posts</p>
            </CardContent>
          </Card>
          <Card className="col-span-1">
            <CardContent className="p-3 text-center">
              <p className="text-2xl font-bold text-emerald-600">{blogStats?.published || 0}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">Published Blogs</p>
            </CardContent>
          </Card>
          <Card className="col-span-1">
            <CardContent className="p-3 text-center">
              <p className="text-2xl font-bold text-orange-600">{blogStats?.avgSeoScore || 0}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">Avg SEO Score</p>
            </CardContent>
          </Card>
          <Card className="col-span-1">
            <CardContent className="p-3 text-center">
              <p className="text-2xl font-bold text-teal-600">{pageStats?.totalPages || 0}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">Dynamic Pages</p>
            </CardContent>
          </Card>
          <Card className="col-span-1">
            <CardContent className="p-3 text-center">
              <p className="text-2xl font-bold text-indigo-600">{sourcesQuery.data?.length || 0}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">Active Sources</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="mb-4 flex-wrap h-auto gap-1">
            <TabsTrigger value="overview" className="gap-1.5"><BarChart3 className="w-3.5 h-3.5" /> Overview</TabsTrigger>
            <TabsTrigger value="blogs" className="gap-1.5"><Newspaper className="w-3.5 h-3.5" /> Blog Engine</TabsTrigger>
            <TabsTrigger value="pages" className="gap-1.5"><Layers className="w-3.5 h-3.5" /> Dynamic Pages</TabsTrigger>
            <TabsTrigger value="pending" className="gap-1.5"><AlertCircle className="w-3.5 h-3.5" /> Pending</TabsTrigger>
            <TabsTrigger value="jobs" className="gap-1.5"><Clock className="w-3.5 h-3.5" /> Jobs</TabsTrigger>
            <TabsTrigger value="sources" className="gap-1.5"><Globe className="w-3.5 h-3.5" /> Sources</TabsTrigger>
          </TabsList>

          {/* ═══ Overview Tab ═══ */}
          <TabsContent value="overview">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                  <CardDescription>Trigger automation pipelines manually</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="h-auto py-3 flex-col gap-1.5" onClick={() => triggerManualRun.mutate()} disabled={triggerManualRun.isPending}>
                      <Zap className="w-5 h-5 text-jio-blue" />
                      <span className="text-xs">Full Daily Cycle</span>
                    </Button>
                    <Button variant="outline" className="h-auto py-3 flex-col gap-1.5" onClick={() => triggerWeeklyBlog.mutate()} disabled={triggerWeeklyBlog.isPending}>
                      <BookOpen className="w-5 h-5 text-purple-600" />
                      <span className="text-xs">Weekly Blog Cycle</span>
                    </Button>
                    <Button variant="outline" className="h-auto py-3 flex-col gap-1.5" onClick={() => refreshHomepage.mutate()} disabled={refreshHomepage.isPending}>
                      <RefreshCw className="w-5 h-5 text-emerald-600" />
                      <span className="text-xs">Refresh Homepage</span>
                    </Button>
                    <Button variant="outline" className="h-auto py-3 flex-col gap-1.5" onClick={() => generatePages.mutate()} disabled={generatePages.isPending}>
                      <Layers className="w-5 h-5 text-orange-600" />
                      <span className="text-xs">Generate Pages</span>
                    </Button>
                    <Button variant="outline" className="h-auto py-3 flex-col gap-1.5" onClick={() => syncNav.mutate()} disabled={syncNav.isPending}>
                      <Globe className="w-5 h-5 text-teal-600" />
                      <span className="text-xs">Sync Navigation</span>
                    </Button>
                    <Button variant="outline" className="h-auto py-3 flex-col gap-1.5" onClick={() => extractTopics.mutate()} disabled={extractTopics.isPending}>
                      <Sparkles className="w-5 h-5 text-yellow-600" />
                      <span className="text-xs">Extract Topics</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Pipeline Status */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Autonomous Pipeline</CardTitle>
                  <CardDescription>Current state of all automation systems</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    {[
                      { label: "Web Scraper", status: scheduler?.active ? "active" : "stopped", detail: `${sourcesQuery.data?.length || 0} sources` },
                      { label: "Homepage Refresh", status: scheduler?.active ? "active" : "stopped", detail: "Daily" },
                      { label: "Landing Page Generator", status: scheduler?.active ? "active" : "stopped", detail: `${pageStats?.totalPages || 0} pages` },
                      { label: "Blog Engine", status: scheduler?.active ? "active" : "stopped", detail: `${blogStats?.total || 0} posts, weekly` },
                      { label: "Navigation Sync", status: scheduler?.active ? "active" : "stopped", detail: `${pageStats?.navItems || 0} items` },
                      { label: "Content Approval", status: "active", detail: `${statsQuery.data?.pendingChanges || 0} pending` },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-secondary/30 border border-border/30">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-2 h-2 rounded-full ${item.status === "active" ? "bg-green-500" : "bg-red-500"}`} />
                          <span className="text-sm font-medium">{item.label}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{item.detail}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ═══ Blog Engine Tab ═══ */}
          <TabsContent value="blogs">
            <div className="space-y-6">
              {/* Blog Stats */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {[
                  { label: "Total Posts", value: blogStats?.total || 0, color: "text-foreground" },
                  { label: "Published", value: blogStats?.published || 0, color: "text-green-600" },
                  { label: "In Review", value: blogStats?.review || 0, color: "text-yellow-600" },
                  { label: "Avg SEO", value: blogStats?.avgSeoScore || 0, color: "text-jio-blue" },
                  { label: "Unused Topics", value: blogStats?.unusedTopics || 0, color: "text-purple-600" },
                ].map((stat, i) => (
                  <Card key={i}>
                    <CardContent className="p-3 text-center">
                      <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                      <p className="text-[10px] text-muted-foreground">{stat.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Blog Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2"><Newspaper className="w-5 h-5" /> Blog Generation Controls</CardTitle>
                  <CardDescription>Generate, refresh, and manage AI-powered blog posts</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-3 mb-6">
                    <Button onClick={() => triggerBlogGen.mutate({ count: 3, autoPublish: true })} disabled={triggerBlogGen.isPending} className="gap-1.5">
                      {triggerBlogGen.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                      Generate 3 Posts
                    </Button>
                    <Button variant="outline" onClick={() => triggerBlogGen.mutate({ count: 1, autoPublish: false })} disabled={triggerBlogGen.isPending} className="gap-1.5">
                      <FileText className="w-4 h-4" /> Generate 1 (Draft)
                    </Button>
                    <Button variant="outline" onClick={() => extractTopics.mutate()} disabled={extractTopics.isPending} className="gap-1.5">
                      <TrendingUp className="w-4 h-4" /> Extract Topics
                    </Button>
                    <Button variant="outline" onClick={() => refreshBlogs.mutate()} disabled={refreshBlogs.isPending} className="gap-1.5">
                      <RefreshCw className="w-4 h-4" /> Refresh Stale Posts
                    </Button>
                    <Button variant="secondary" onClick={() => triggerWeeklyBlog.mutate()} disabled={triggerWeeklyBlog.isPending} className="gap-1.5">
                      <Zap className="w-4 h-4" /> Full Weekly Cycle
                    </Button>
                  </div>

                  {/* Blog List */}
                  {blogsQuery.isLoading ? (
                    <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin" /></div>
                  ) : blogsQuery.data && blogsQuery.data.length > 0 ? (
                    <div className="space-y-3">
                      {blogsQuery.data.map((blog: any) => (
                        <div key={blog.id} className="border rounded-lg p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <Badge variant={blog.status === "published" ? "default" : blog.status === "review" ? "secondary" : "outline"} className="text-[10px]">
                                  {blog.status}
                                </Badge>
                                {blog.isAutoGenerated && <Badge variant="outline" className="text-[10px] border-purple-300 text-purple-600">AI Generated</Badge>}
                                {blog.category && <Badge variant="outline" className="text-[10px]">{blog.category}</Badge>}
                              </div>
                              <h3 className="font-semibold text-sm truncate">{blog.title}</h3>
                              <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{blog.excerpt}</p>
                              <div className="flex items-center gap-3 mt-2 text-[10px] text-muted-foreground">
                                <span>SEO: {blog.seoScore || 0}/100</span>
                                <span>{blog.wordCount || 0} words</span>
                                <span>{blog.readTimeMinutes || 0} min read</span>
                                <span>{blog.geoRelevance || "global"}</span>
                                <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <Link href={`/blog/${blog.slug}`}>
                                <Button size="sm" variant="ghost" className="h-7 w-7 p-0"><Eye className="w-3.5 h-3.5" /></Button>
                              </Link>
                              {blog.status !== "published" && (
                                <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-green-600" onClick={() => updateBlogStatus.mutate({ id: blog.id, status: "published" })}>
                                  <CheckCircle className="w-3.5 h-3.5" />
                                </Button>
                              )}
                              {blog.status === "published" && (
                                <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-yellow-600" onClick={() => updateBlogStatus.mutate({ id: blog.id, status: "archived" })}>
                                  <Pause className="w-3.5 h-3.5" />
                                </Button>
                              )}
                              <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-destructive" onClick={() => { if (confirm("Delete this blog post?")) deleteBlog.mutate({ id: blog.id }); }}>
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Newspaper className="w-12 h-12 mx-auto mb-3 opacity-20" />
                      <p className="font-medium">No blog posts yet</p>
                      <p className="text-xs mt-1">Click "Generate 3 Posts" to create your first AI-powered blog articles</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ═══ Dynamic Pages Tab ═══ */}
          <TabsContent value="pages">
            <div className="space-y-6">
              {/* Page Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { label: "Total Pages", value: pageStats?.totalPages || 0, color: "text-foreground" },
                  { label: "Published", value: pageStats?.published || 0, color: "text-green-600" },
                  { label: "Draft", value: pageStats?.draft || 0, color: "text-yellow-600" },
                  { label: "Nav Items", value: pageStats?.navItems || 0, color: "text-jio-blue" },
                ].map((stat, i) => (
                  <Card key={i}>
                    <CardContent className="p-3 text-center">
                      <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                      <p className="text-[10px] text-muted-foreground">{stat.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Page Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2"><Layers className="w-5 h-5" /> Landing Page Management</CardTitle>
                  <CardDescription>Auto-generated pages from scraped content, published under appropriate navigation headers</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-3 mb-6">
                    <Button onClick={() => generatePages.mutate()} disabled={generatePages.isPending} className="gap-1.5">
                      {generatePages.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                      Generate New Pages
                    </Button>
                    <Button variant="outline" onClick={() => refreshPages.mutate()} disabled={refreshPages.isPending} className="gap-1.5">
                      <RefreshCw className="w-4 h-4" /> Refresh Existing
                    </Button>
                    <Button variant="outline" onClick={() => syncNav.mutate()} disabled={syncNav.isPending} className="gap-1.5">
                      <Globe className="w-4 h-4" /> Sync Navigation
                    </Button>
                    <Button variant="outline" onClick={() => refreshHomepage.mutate()} disabled={refreshHomepage.isPending} className="gap-1.5">
                      <RefreshCw className="w-4 h-4" /> Refresh Homepage
                    </Button>
                  </div>

                  {/* Pages List */}
                  {pagesQuery.isLoading ? (
                    <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin" /></div>
                  ) : pagesQuery.data && pagesQuery.data.length > 0 ? (
                    <div className="space-y-3">
                      {pagesQuery.data.map((page: any) => (
                        <div key={page.id} className="border rounded-lg p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <Badge variant={page.status === "published" ? "default" : "outline"} className="text-[10px]">{page.status}</Badge>
                                {page.navCategory && <Badge variant="outline" className="text-[10px] capitalize">{page.navCategory}</Badge>}
                                {page.isAutoGenerated && <Badge variant="outline" className="text-[10px] border-purple-300 text-purple-600">Auto</Badge>}
                              </div>
                              <h3 className="font-semibold text-sm">{page.title}</h3>
                              <p className="text-xs text-muted-foreground mt-1">/page/{page.slug}</p>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <Link href={`/page/${page.slug}`}>
                                <Button size="sm" variant="ghost" className="h-7 w-7 p-0"><Eye className="w-3.5 h-3.5" /></Button>
                              </Link>
                              {page.status !== "published" && (
                                <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-green-600" onClick={() => updatePageStatus.mutate({ id: page.id, status: "published" })}>
                                  <CheckCircle className="w-3.5 h-3.5" />
                                </Button>
                              )}
                              <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-destructive" onClick={() => { if (confirm("Delete this page?")) deletePage.mutate({ id: page.id }); }}>
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Layers className="w-12 h-12 mx-auto mb-3 opacity-20" />
                      <p className="font-medium">No dynamic pages yet</p>
                      <p className="text-xs mt-1">Click "Generate New Pages" to auto-create landing pages from scraped content</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ═══ Pending Changes Tab ═══ */}
          <TabsContent value="pending">
            <Card>
              <CardHeader>
                <CardTitle>Pending Changes</CardTitle>
                <CardDescription>Review and approve content changes before publishing</CardDescription>
              </CardHeader>
              <CardContent>
                {changesQuery.isLoading ? (
                  <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin" /></div>
                ) : changesQuery.data && changesQuery.data.length > 0 ? (
                  <div className="space-y-4">
                    {changesQuery.data.map((change: any) => (
                      <div key={change.id} className="border rounded-lg p-4 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium">Change #{change.id}</p>
                            <p className="text-sm text-muted-foreground">{change.changeType?.replace(/_/g, " ")}</p>
                          </div>
                          <Badge variant="outline">{change.changePercentage?.toFixed(1)}% changed</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">{change.newContent?.substring(0, 200)}...</p>
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => publishChangeMutation.mutate({ changeId: change.id })} disabled={publishChangeMutation.isPending}>
                            <CheckCircle className="w-4 h-4 mr-1" /> Approve
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => rejectChangeMutation.mutate({ changeId: change.id })} disabled={rejectChangeMutation.isPending}>
                            <AlertCircle className="w-4 h-4 mr-1" /> Reject
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">No pending changes</div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* ═══ Jobs Tab ═══ */}
          <TabsContent value="jobs">
            <Card>
              <CardHeader>
                <CardTitle>Recent Automation Jobs</CardTitle>
                <CardDescription>History of automation cycle executions</CardDescription>
              </CardHeader>
              <CardContent>
                {jobsQuery.isLoading ? (
                  <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin" /></div>
                ) : jobsQuery.data && jobsQuery.data.length > 0 ? (
                  <div className="space-y-3">
                    {jobsQuery.data.map((job: any) => (
                      <div key={job.id} className="border rounded-lg p-3 flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm">{job.jobType?.replace(/_/g, " ")}</p>
                          <p className="text-xs text-muted-foreground">{new Date(job.createdAt).toLocaleString()}</p>
                        </div>
                        <Badge variant={job.status === "completed" ? "default" : job.status === "failed" ? "destructive" : "secondary"}>
                          {job.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">No jobs yet</div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* ═══ Sources Tab ═══ */}
          <TabsContent value="sources">
            <Card>
              <CardHeader>
                <CardTitle>Scraping Sources</CardTitle>
                <CardDescription>Manage content sources for automation</CardDescription>
              </CardHeader>
              <CardContent>
                {sourcesQuery.isLoading ? (
                  <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin" /></div>
                ) : sourcesQuery.data && sourcesQuery.data.length > 0 ? (
                  <div className="space-y-3">
                    {sourcesQuery.data.map((source: any) => (
                      <div key={source.id} className="border rounded-lg p-4 flex items-center justify-between">
                        <div>
                          <p className="font-medium">{source.name}</p>
                          <p className="text-sm text-muted-foreground">{source.sourceType} &middot; {source.frequency}</p>
                          <p className="text-xs text-muted-foreground mt-1">{source.baseUrl}</p>
                        </div>
                        <Badge variant={source.isActive ? "default" : "secondary"}>
                          {source.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">No sources configured</div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
