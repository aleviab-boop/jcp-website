import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Loader2,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowUpCircle,
  Eye,
  MessageSquare,
  History,
  Shield,
  Zap,
  ChevronLeft,
  Send,
  ArrowRight,
  BarChart3,
  FileCheck,
  Clock,
  User,
  Info,
} from "lucide-react";
import { useState, useMemo } from "react";
import { toast } from "sonner";
import { Link } from "wouter";

// ─── Status & Stage Helpers ──────────────────────────────────────────────────

const statusConfig: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  pending: { label: "Pending", color: "bg-yellow-100 text-yellow-800 border-yellow-200", icon: <Clock className="w-3.5 h-3.5" /> },
  in_review: { label: "In Review", color: "bg-blue-100 text-blue-800 border-blue-200", icon: <Eye className="w-3.5 h-3.5" /> },
  approved: { label: "Approved", color: "bg-green-100 text-green-800 border-green-200", icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
  rejected: { label: "Rejected", color: "bg-red-100 text-red-800 border-red-200", icon: <XCircle className="w-3.5 h-3.5" /> },
  escalated: { label: "Escalated", color: "bg-orange-100 text-orange-800 border-orange-200", icon: <ArrowUpCircle className="w-3.5 h-3.5" /> },
  auto_approved: { label: "Auto-Approved", color: "bg-emerald-100 text-emerald-800 border-emerald-200", icon: <Zap className="w-3.5 h-3.5" /> },
};

const stageConfig: Record<string, { label: string; step: number }> = {
  quality_check: { label: "Quality Check", step: 1 },
  content_review: { label: "Content Review", step: 2 },
  final_approval: { label: "Final Approval", step: 3 },
};

function StatusBadge({ status }: { status: string }) {
  const config = statusConfig[status] || statusConfig.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${config.color}`}>
      {config.icon}
      {config.label}
    </span>
  );
}

function QualityScoreBar({ score }: { score: number }) {
  const color = score >= 85 ? "bg-green-500" : score >= 50 ? "bg-yellow-500" : "bg-red-500";
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-2.5 bg-muted rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${score}%` }} />
      </div>
      <span className="text-sm font-semibold tabular-nums w-10 text-right">{score}/100</span>
    </div>
  );
}

function StageProgress({ currentStage }: { currentStage: string }) {
  const stages = ["quality_check", "content_review", "final_approval"];
  const currentIndex = stages.indexOf(currentStage);

  return (
    <div className="flex items-center gap-2">
      {stages.map((stage, i) => {
        const config = stageConfig[stage];
        const isActive = i === currentIndex;
        const isComplete = i < currentIndex;
        return (
          <div key={stage} className="flex items-center gap-2">
            <div
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                isComplete
                  ? "bg-green-100 text-green-800"
                  : isActive
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {isComplete ? <CheckCircle2 className="w-3.5 h-3.5" /> : <span>{config.step}</span>}
              {config.label}
            </div>
            {i < stages.length - 1 && <ArrowRight className="w-4 h-4 text-muted-foreground" />}
          </div>
        );
      })}
    </div>
  );
}

// ─── Main Page Component ─────────────────────────────────────────────────────

export default function ApprovalWorkflow() {
  const { user } = useAuth();
  const [selectedTab, setSelectedTab] = useState("queue");
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<number | null>(null);
  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [bulkNotes, setBulkNotes] = useState("");
  const [showBulkDialog, setShowBulkDialog] = useState<"approve" | "reject" | null>(null);

  // Queries
  const statsQuery = trpc.approval.stats.useQuery();
  const workflowsQuery = trpc.approval.list.useQuery({
    status: statusFilter as any,
    limit: 50,
    offset: 0,
  });

  // Mutations
  const advanceMut = trpc.approval.advance.useMutation({
    onSuccess: () => {
      toast.success("Workflow updated");
      workflowsQuery.refetch();
      statsQuery.refetch();
    },
    onError: (e) => toast.error(e.message),
  });

  const bulkApproveMut = trpc.approval.bulkApprove.useMutation({
    onSuccess: (data) => {
      toast.success(`${data.succeeded} approved, ${data.failed} failed`);
      setSelectedIds([]);
      setShowBulkDialog(null);
      workflowsQuery.refetch();
      statsQuery.refetch();
    },
    onError: (e) => toast.error(e.message),
  });

  const bulkRejectMut = trpc.approval.bulkReject.useMutation({
    onSuccess: (data) => {
      toast.success(`${data.succeeded} rejected, ${data.failed} failed`);
      setSelectedIds([]);
      setShowBulkDialog(null);
      workflowsQuery.refetch();
      statsQuery.refetch();
    },
    onError: (e) => toast.error(e.message),
  });

  // Access check
  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>Admin access required for approval workflows.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  // If a workflow is selected, show detail view
  if (selectedWorkflowId) {
    return (
      <WorkflowDetailView
        workflowId={selectedWorkflowId}
        onBack={() => {
          setSelectedWorkflowId(null);
          workflowsQuery.refetch();
          statsQuery.refetch();
        }}
      />
    );
  }

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const selectAll = () => {
    const pendingIds = (workflowsQuery.data?.items || [])
      .filter((w: any) => w.status === "pending" || w.status === "in_review")
      .map((w: any) => w.id);
    setSelectedIds(pendingIds);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center gap-3 mb-1">
            <Link href="/admin" className="text-muted-foreground hover:text-foreground transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-2xl font-bold tracking-tight">Content Approval Workflow</h1>
          </div>
          <p className="text-sm text-muted-foreground ml-8">
            Review, approve, and publish content changes with quality control
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Stats Row */}
        {statsQuery.data && (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-6">
            {[
              { label: "Total", value: statsQuery.data.total, icon: <BarChart3 className="w-4 h-4" /> },
              { label: "Pending", value: statsQuery.data.pending, icon: <Clock className="w-4 h-4 text-yellow-600" /> },
              { label: "In Review", value: statsQuery.data.inReview, icon: <Eye className="w-4 h-4 text-blue-600" /> },
              { label: "Approved", value: statsQuery.data.approved, icon: <CheckCircle2 className="w-4 h-4 text-green-600" /> },
              { label: "Rejected", value: statsQuery.data.rejected, icon: <XCircle className="w-4 h-4 text-red-600" /> },
              { label: "Escalated", value: statsQuery.data.escalated, icon: <ArrowUpCircle className="w-4 h-4 text-orange-600" /> },
              { label: "Auto-Approved", value: statsQuery.data.autoApproved, icon: <Zap className="w-4 h-4 text-emerald-600" /> },
            ].map((stat) => (
              <Card key={stat.label} className="p-3">
                <div className="flex items-center gap-2 mb-1">
                  {stat.icon}
                  <span className="text-xs text-muted-foreground">{stat.label}</span>
                </div>
                <p className="text-2xl font-bold tabular-nums">{stat.value}</p>
              </Card>
            ))}
          </div>
        )}

        {/* Avg Quality Score */}
        {statsQuery.data && statsQuery.data.total > 0 && (
          <Card className="mb-6 p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">Average Quality Score</span>
              </div>
              <span className="text-xs text-muted-foreground">
                Auto-approve threshold: 85/100
              </span>
            </div>
            <QualityScoreBar score={statsQuery.data.avgQualityScore} />
          </Card>
        )}

        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <div className="flex items-center justify-between mb-4">
            <TabsList>
              <TabsTrigger value="queue">Review Queue</TabsTrigger>
              <TabsTrigger value="history">Approval History</TabsTrigger>
            </TabsList>

            {/* Bulk Actions */}
            {selectedIds.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">{selectedIds.length} selected</span>
                <Button size="sm" onClick={() => setShowBulkDialog("approve")}>
                  <CheckCircle2 className="w-4 h-4 mr-1" /> Bulk Approve
                </Button>
                <Button size="sm" variant="destructive" onClick={() => setShowBulkDialog("reject")}>
                  <XCircle className="w-4 h-4 mr-1" /> Bulk Reject
                </Button>
                <Button size="sm" variant="outline" onClick={() => setSelectedIds([])}>
                  Clear
                </Button>
              </div>
            )}
          </div>

          {/* Filter Bar */}
          <div className="flex gap-2 mb-4 flex-wrap">
            {[
              { value: undefined, label: "All" },
              { value: "pending", label: "Pending" },
              { value: "in_review", label: "In Review" },
              { value: "escalated", label: "Escalated" },
              { value: "approved", label: "Approved" },
              { value: "rejected", label: "Rejected" },
              { value: "auto_approved", label: "Auto-Approved" },
            ].map((f) => (
              <Button
                key={f.label}
                size="sm"
                variant={statusFilter === f.value ? "default" : "outline"}
                onClick={() => setStatusFilter(f.value)}
                className="text-xs"
              >
                {f.label}
              </Button>
            ))}
            {selectedTab === "queue" && (
              <Button size="sm" variant="ghost" onClick={selectAll} className="text-xs ml-auto">
                Select All Actionable
              </Button>
            )}
          </div>

          {/* Review Queue */}
          <TabsContent value="queue">
            {workflowsQuery.isLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="w-6 h-6 animate-spin" />
              </div>
            ) : workflowsQuery.data && workflowsQuery.data.items.length > 0 ? (
              <div className="space-y-3">
                {workflowsQuery.data.items.map((wf: any) => (
                  <Card
                    key={wf.id}
                    className={`transition-all hover:shadow-md cursor-pointer ${
                      selectedIds.includes(wf.id) ? "ring-2 ring-primary" : ""
                    }`}
                  >
                    <div className="p-4">
                      <div className="flex items-start gap-3">
                        {/* Checkbox */}
                        {(wf.status === "pending" || wf.status === "in_review") && (
                          <Checkbox
                            checked={selectedIds.includes(wf.id)}
                            onCheckedChange={() => toggleSelect(wf.id)}
                            className="mt-1"
                            onClick={(e) => e.stopPropagation()}
                          />
                        )}

                        {/* Main Content */}
                        <div
                          className="flex-1 min-w-0"
                          onClick={() => setSelectedWorkflowId(wf.id)}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-sm">#{wf.id}</span>
                              <span className="text-sm text-muted-foreground">
                                {wf.pageTitle || "Untitled Page"}
                              </span>
                              <Badge variant="outline" className="text-xs">
                                {wf.changeType?.replace(/_/g, " ") || "unknown"}
                              </Badge>
                            </div>
                            <StatusBadge status={wf.status} />
                          </div>

                          <div className="flex items-center gap-4 mb-2">
                            <StageProgress currentStage={wf.stage} />
                          </div>

                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            {wf.qualityScore !== null && (
                              <span className="flex items-center gap-1">
                                <Shield className="w-3.5 h-3.5" />
                                Quality: {wf.qualityScore}/100
                              </span>
                            )}
                            {wf.changePercentage && (
                              <span>
                                Change: {Number(wf.changePercentage).toFixed(1)}%
                              </span>
                            )}
                            <span>
                              {new Date(wf.createdAt).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>

                          {wf.aiSummary && (
                            <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                              {wf.aiSummary}
                            </p>
                          )}
                        </div>

                        {/* Quick Actions */}
                        {(wf.status === "pending" || wf.status === "in_review") && (
                          <div className="flex flex-col gap-1.5 shrink-0">
                            <Button
                              size="sm"
                              className="h-7 text-xs"
                              onClick={(e) => {
                                e.stopPropagation();
                                advanceMut.mutate({ workflowId: wf.id, action: "approve" });
                              }}
                              disabled={advanceMut.isPending}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              className="h-7 text-xs"
                              onClick={(e) => {
                                e.stopPropagation();
                                advanceMut.mutate({ workflowId: wf.id, action: "reject" });
                              }}
                              disabled={advanceMut.isPending}
                            >
                              <XCircle className="w-3.5 h-3.5 mr-1" /> Reject
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <FileCheck className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                <p className="text-muted-foreground font-medium">No workflows found</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {statusFilter
                    ? "Try changing the filter or check back later."
                    : "Workflows are created when content changes are detected."}
                </p>
              </Card>
            )}
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history">
            {workflowsQuery.isLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="w-6 h-6 animate-spin" />
              </div>
            ) : workflowsQuery.data && workflowsQuery.data.items.length > 0 ? (
              <div className="space-y-3">
                {workflowsQuery.data.items
                  .filter((wf: any) => ["approved", "rejected", "auto_approved"].includes(wf.status))
                  .map((wf: any) => (
                    <Card
                      key={wf.id}
                      className="p-4 cursor-pointer hover:shadow-md transition-all"
                      onClick={() => setSelectedWorkflowId(wf.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-sm">#{wf.id}</span>
                            <span className="text-sm">{wf.pageTitle || "Untitled"}</span>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span>Quality: {wf.qualityScore}/100</span>
                            <span>{new Date(wf.completedAt || wf.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <StatusBadge status={wf.status} />
                      </div>
                    </Card>
                  ))}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <History className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                <p className="text-muted-foreground">No approval history yet</p>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Bulk Action Dialog */}
      <Dialog open={!!showBulkDialog} onOpenChange={() => setShowBulkDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {showBulkDialog === "approve" ? "Bulk Approve" : "Bulk Reject"} {selectedIds.length} Workflows
            </DialogTitle>
            <DialogDescription>
              This action will {showBulkDialog} all selected workflows. Add optional notes below.
            </DialogDescription>
          </DialogHeader>
          <Textarea
            placeholder="Optional notes for all selected items..."
            value={bulkNotes}
            onChange={(e) => setBulkNotes(e.target.value)}
            rows={3}
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowBulkDialog(null)}>
              Cancel
            </Button>
            <Button
              variant={showBulkDialog === "reject" ? "destructive" : "default"}
              onClick={() => {
                if (showBulkDialog === "approve") {
                  bulkApproveMut.mutate({ workflowIds: selectedIds, notes: bulkNotes || undefined });
                } else {
                  bulkRejectMut.mutate({ workflowIds: selectedIds, notes: bulkNotes || undefined });
                }
              }}
              disabled={bulkApproveMut.isPending || bulkRejectMut.isPending}
            >
              {(bulkApproveMut.isPending || bulkRejectMut.isPending) && (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              )}
              Confirm {showBulkDialog === "approve" ? "Approval" : "Rejection"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ─── Workflow Detail View ────────────────────────────────────────────────────

function WorkflowDetailView({
  workflowId,
  onBack,
}: {
  workflowId: number;
  onBack: () => void;
}) {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState<"review" | "comments" | "audit">("review");
  const [reviewNotes, setReviewNotes] = useState("");
  const [commentText, setCommentText] = useState("");

  const detailQuery = trpc.approval.detail.useQuery({ workflowId });

  const advanceMut = trpc.approval.advance.useMutation({
    onSuccess: () => {
      toast.success("Workflow updated");
      detailQuery.refetch();
    },
    onError: (e) => toast.error(e.message),
  });

  const publishMut = trpc.approval.publish.useMutation({
    onSuccess: () => {
      toast.success("Content published successfully");
      detailQuery.refetch();
    },
    onError: (e) => toast.error(e.message),
  });

  const addCommentMut = trpc.approval.addComment.useMutation({
    onSuccess: () => {
      toast.success("Comment added");
      setCommentText("");
      detailQuery.refetch();
    },
    onError: (e) => toast.error(e.message),
  });

  if (detailQuery.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (!detailQuery.data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">Workflow not found</p>
          <Button className="mt-4" onClick={onBack}>Go Back</Button>
        </Card>
      </div>
    );
  }

  const { workflow, change, page, auditTrail: trail, comments } = detailQuery.data;
  const isActionable = workflow.status === "pending" || workflow.status === "in_review";
  const isPublishable = workflow.status === "approved" || workflow.status === "auto_approved";

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ChevronLeft className="w-4 h-4 mr-1" /> Back
              </Button>
              <Separator orientation="vertical" className="h-6" />
              <h2 className="font-semibold">Workflow #{workflow.id}</h2>
              <StatusBadge status={workflow.status || "pending"} />
            </div>

            <div className="flex items-center gap-2">
              {isActionable && (
                <>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      advanceMut.mutate({
                        workflowId: workflow.id,
                        action: "escalate",
                        notes: reviewNotes || undefined,
                      })
                    }
                    disabled={advanceMut.isPending}
                  >
                    <ArrowUpCircle className="w-4 h-4 mr-1" /> Escalate
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() =>
                      advanceMut.mutate({
                        workflowId: workflow.id,
                        action: "reject",
                        notes: reviewNotes || undefined,
                      })
                    }
                    disabled={advanceMut.isPending}
                  >
                    <XCircle className="w-4 h-4 mr-1" /> Reject
                  </Button>
                  <Button
                    size="sm"
                    onClick={() =>
                      advanceMut.mutate({
                        workflowId: workflow.id,
                        action: "approve",
                        notes: reviewNotes || undefined,
                      })
                    }
                    disabled={advanceMut.isPending}
                  >
                    {advanceMut.isPending ? (
                      <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 mr-1" />
                    )}
                    Approve
                  </Button>
                </>
              )}
              {isPublishable && (
                <Button
                  size="sm"
                  onClick={() => publishMut.mutate({ workflowId: workflow.id })}
                  disabled={publishMut.isPending}
                >
                  {publishMut.isPending ? (
                    <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                  ) : (
                    <FileCheck className="w-4 h-4 mr-1" />
                  )}
                  Publish
                </Button>
              )}
            </div>
          </div>

          {/* Stage Progress */}
          <div className="mt-3">
            <StageProgress currentStage={workflow.stage || "quality_check"} />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Content Review */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quality Report */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Shield className="w-4 h-4" /> Quality Report
                  </CardTitle>
                  {workflow.qualityScore !== null && (
                    <span className="text-sm font-medium">
                      Score: {workflow.qualityScore}/100
                    </span>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {workflow.qualityScore !== null && (
                  <QualityScoreBar score={workflow.qualityScore} />
                )}
                {(() => {
                  const results = workflow.validationResults as Array<{rule: string; passed: boolean; message: string; severity: string}> | null;
                  if (!results || !Array.isArray(results)) return null;
                  return (
                  <div className="mt-4 space-y-2">
                    {results.map((vr, i) => (
                      <div
                        key={i}
                        className={`flex items-start gap-2 text-sm p-2 rounded ${
                          vr.severity === "error"
                            ? "bg-red-50 text-red-800"
                            : vr.severity === "warning"
                              ? "bg-yellow-50 text-yellow-800"
                              : "bg-green-50 text-green-800"
                        }`}
                      >
                        {vr.passed ? (
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        ) : vr.severity === "error" ? (
                          <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <span className="font-medium">{vr.rule.replace(/_/g, " ")}</span>
                          <span className="ml-1">{vr.message}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  );
                })()}
                {workflow.aiSummary && (
                  <div className="mt-4 p-3 bg-muted rounded-lg">
                    <p className="text-xs font-medium text-muted-foreground mb-1 flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5" /> AI Analysis
                    </p>
                    <p className="text-sm">{workflow.aiSummary}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Side-by-Side Content Comparison */}
            {change && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Eye className="w-4 h-4" /> Content Comparison
                  </CardTitle>
                  <CardDescription>
                    {page?.title || "Untitled Page"} &mdash;{" "}
                    {change.changeType?.replace(/_/g, " ")} &mdash;{" "}
                    {change.changePercentage
                      ? `${Number(change.changePercentage).toFixed(1)}% changed`
                      : ""}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Old Content */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 rounded-full bg-red-400" />
                        <span className="text-sm font-medium">Previous Content</span>
                      </div>
                      <ScrollArea className="h-80 border rounded-lg p-3 bg-red-50/30">
                        <pre className="text-xs whitespace-pre-wrap font-mono text-foreground">
                          {change.oldContent || "(No previous content)"}
                        </pre>
                      </ScrollArea>
                    </div>

                    {/* New Content */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 rounded-full bg-green-400" />
                        <span className="text-sm font-medium">New Content</span>
                      </div>
                      <ScrollArea className="h-80 border rounded-lg p-3 bg-green-50/30">
                        <pre className="text-xs whitespace-pre-wrap font-mono text-foreground">
                          {change.newContent || "(No new content)"}
                        </pre>
                      </ScrollArea>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Review Notes */}
            {isActionable && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Review Notes</CardTitle>
                  <CardDescription>
                    Add notes before approving, rejecting, or escalating
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="Enter review notes (optional)..."
                    value={reviewNotes}
                    onChange={(e) => setReviewNotes(e.target.value)}
                    rows={3}
                  />
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column: Sidebar */}
          <div className="space-y-6">
            {/* Metadata */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Info className="w-4 h-4" /> Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Page</span>
                  <span className="font-medium">{page?.title || "N/A"}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Change Type</span>
                  <span className="font-medium">{change?.changeType?.replace(/_/g, " ") || "N/A"}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Stage</span>
                  <span className="font-medium">{stageConfig[workflow.stage || ""]?.label || workflow.stage}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Created</span>
                  <span className="font-medium">
                    {new Date(workflow.createdAt).toLocaleDateString()}
                  </span>
                </div>
                {workflow.completedAt && (
                  <>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Completed</span>
                      <span className="font-medium">
                        {new Date(workflow.completedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Section Tabs: Comments & Audit */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant={activeSection === "comments" ? "default" : "ghost"}
                    onClick={() => setActiveSection("comments")}
                    className="text-xs"
                  >
                    <MessageSquare className="w-3.5 h-3.5 mr-1" /> Comments ({comments?.length || 0})
                  </Button>
                  <Button
                    size="sm"
                    variant={activeSection === "audit" ? "default" : "ghost"}
                    onClick={() => setActiveSection("audit")}
                    className="text-xs"
                  >
                    <History className="w-3.5 h-3.5 mr-1" /> Audit Trail ({trail?.length || 0})
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {activeSection === "comments" && (
                  <div className="space-y-3">
                    {/* Comment Input */}
                    <div className="flex gap-2">
                      <Textarea
                        placeholder="Add a comment..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        rows={2}
                        className="text-sm"
                      />
                      <Button
                        size="sm"
                        className="shrink-0 self-end"
                        onClick={() => {
                          if (commentText.trim()) {
                            addCommentMut.mutate({
                              workflowId: workflow.id,
                              content: commentText.trim(),
                            });
                          }
                        }}
                        disabled={!commentText.trim() || addCommentMut.isPending}
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>

                    <Separator />

                    {/* Comments List */}
                    <ScrollArea className="max-h-64">
                      {comments && comments.length > 0 ? (
                        <div className="space-y-3">
                          {comments.map((c: any) => (
                            <div key={c.id} className="p-2 bg-muted rounded-lg">
                              <div className="flex items-center gap-2 mb-1">
                                <User className="w-3.5 h-3.5 text-muted-foreground" />
                                <span className="text-xs font-medium">
                                  {c.authorName || "Unknown"}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {new Date(c.createdAt).toLocaleString()}
                                </span>
                              </div>
                              <p className="text-sm">{c.content}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-muted-foreground text-center py-4">
                          No comments yet
                        </p>
                      )}
                    </ScrollArea>
                  </div>
                )}

                {activeSection === "audit" && (
                  <ScrollArea className="max-h-80">
                    {trail && trail.length > 0 ? (
                      <div className="space-y-3">
                        {trail.map((entry: any) => (
                          <div key={entry.id} className="relative pl-6 pb-3 border-l-2 border-muted last:pb-0">
                            <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-primary" />
                            <div className="text-xs">
                              <div className="flex items-center gap-2 mb-0.5">
                                <span className="font-medium capitalize">
                                  {entry.action?.replace(/_/g, " ")}
                                </span>
                                <span className="text-muted-foreground">
                                  {new Date(entry.createdAt).toLocaleString()}
                                </span>
                              </div>
                              {entry.performerName && (
                                <p className="text-muted-foreground">by {entry.performerName}</p>
                              )}
                              {entry.notes && (
                                <p className="text-muted-foreground mt-0.5 italic">{entry.notes}</p>
                              )}
                              {entry.previousStatus && entry.newStatus && (
                                <p className="text-muted-foreground mt-0.5">
                                  {entry.previousStatus} → {entry.newStatus}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-muted-foreground text-center py-4">
                        No audit entries yet
                      </p>
                    )}
                  </ScrollArea>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
