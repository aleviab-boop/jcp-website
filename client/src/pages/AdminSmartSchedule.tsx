/**
 * AdminSmartSchedule
 *
 * Displays:
 *  1. Recommendation card — best day/hour + confidence badge
 *  2. 7×24 open-rate heatmap (day-of-week × hour-of-day)
 *  3. Top-5 time slots table
 *  4. Schedule picker — pick a campaign + datetime, schedule or use AI suggestion
 *  5. Scheduled sends list — pending / fired / cancelled
 */

import { useState, useMemo } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CalendarClock, Sparkles, TrendingUp, Clock, CheckCircle2, XCircle, Loader2, Newspaper, MessageSquare, RefreshCw, Play, ChevronDown, ChevronUp, History } from "lucide-react";
import { CardDescription } from "@/components/ui/card";

// ─── Constants ─────────────────────────────────────────────────────────────────

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const HOUR_LABELS = Array.from({ length: 24 }, (_, h) =>
  h === 0 ? "12am" : h < 12 ? `${h}am` : h === 12 ? "12pm" : `${h - 12}pm`
);

// ─── Helpers ───────────────────────────────────────────────────────────────────

function confidenceColor(c: "high" | "medium" | "low") {
  return c === "high" ? "bg-emerald-500" : c === "medium" ? "bg-amber-500" : "bg-slate-400";
}

function heatColor(rate: number): string {
  // 0 → cool blue-grey, 1 → vivid blue
  if (rate === 0) return "bg-slate-800/40";
  const intensity = Math.min(rate * 3, 1); // amplify low rates
  const r = Math.round(30 + (0 - 30) * intensity);
  const g = Math.round(41 + (82 - 41) * intensity);
  const b = Math.round(59 + (255 - 59) * intensity);
  return `rgb(${r},${g},${b})`;
}

function formatUtcSlot(day: number, hour: number): string {
  return `${DAY_NAMES[day]} ${HOUR_LABELS[hour]} UTC`;
}

function formatDateTime(iso: string | Date): string {
  const d = new Date(iso);
  return d.toLocaleString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  });
}

// ─── Heatmap Component ─────────────────────────────────────────────────────────

function OpenRateHeatmap({
  heatmap,
}: {
  heatmap: { dayOfWeek: number; hour: number; openRate: number; sampleSize: number }[][];
}) {
  return (
    <TooltipProvider>
      <div className="overflow-x-auto">
        <div className="min-w-[640px]">
          {/* Hour labels */}
          <div className="flex ml-10 mb-1">
            {HOUR_LABELS.map((label, h) => (
              <div
                key={h}
                className="text-[9px] text-slate-400 text-center"
                style={{ width: "calc(100% / 24)" }}
              >
                {h % 3 === 0 ? label : ""}
              </div>
            ))}
          </div>

          {/* Grid rows */}
          {DAY_NAMES.map((day, d) => (
            <div key={d} className="flex items-center mb-0.5">
              <div className="text-[10px] text-slate-400 w-10 shrink-0 text-right pr-2">{day}</div>
              <div className="flex flex-1 gap-0.5">
                {Array.from({ length: 24 }, (_, h) => {
                  const cell = heatmap[d]?.[h];
                  const rate = cell?.openRate ?? 0;
                  const samples = cell?.sampleSize ?? 0;
                  return (
                    <Tooltip key={h}>
                      <TooltipTrigger asChild>
                        <div
                          className="flex-1 h-5 rounded-sm cursor-default transition-opacity hover:opacity-80"
                          style={{ backgroundColor: heatColor(rate) }}
                        />
                      </TooltipTrigger>
                      <TooltipContent side="top" className="text-xs">
                        <p className="font-semibold">{formatUtcSlot(d, h)}</p>
                        <p>Open rate: {(rate * 100).toFixed(1)}%</p>
                        <p>Sample: {samples} sends</p>
                      </TooltipContent>
                    </Tooltip>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Legend */}
          <div className="flex items-center gap-2 mt-3 ml-10">
            <span className="text-[10px] text-slate-400">Low</span>
            <div
              className="h-3 w-32 rounded"
              style={{
                background:
                  "linear-gradient(to right, rgb(30,41,59), rgb(0,82,255))",
              }}
            />
            <span className="text-[10px] text-slate-400">High open rate</span>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function AdminSmartSchedule() {
  const utils = trpc.useUtils();

  const { data: rec, isLoading: recLoading } =
    trpc.newsletter.getScheduleRecommendation.useQuery(undefined, {
      refetchOnWindowFocus: false,
    });

  const { data: campaigns } = trpc.newsletter.listCampaigns.useQuery();
  const { data: scheduledSends, isLoading: sendsLoading } =
    trpc.newsletter.getScheduledSends.useQuery();

  const [selectedCampaignId, setSelectedCampaignId] = useState<string>("");
  const [scheduledFor, setScheduledFor] = useState<string>("");

  const scheduleMutation = trpc.newsletter.scheduleNewsletter.useMutation({
    onSuccess: (data) => {
      toast.success(`Campaign scheduled for ${formatDateTime(data.scheduledFor)}`);
      utils.newsletter.getScheduledSends.invalidate();
      setSelectedCampaignId("");
      setScheduledFor("");
    },
    onError: (err) => toast.error(err.message),
  });

  const cancelMutation = trpc.newsletter.cancelSchedule.useMutation({
    onSuccess: () => {
      toast.success("Scheduled send cancelled");
      utils.newsletter.getScheduledSends.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  // Pre-fill the datetime picker with the AI suggestion
  const useSuggestion = () => {
    if (!rec?.nextSuggestedSendAt) return;
    const d = new Date(rec.nextSuggestedSendAt);
    // datetime-local input expects "YYYY-MM-DDTHH:MM"
    const iso = d.toISOString().slice(0, 16);
    setScheduledFor(iso);
    toast.info(`Date/time pre-filled with AI suggestion: ${formatDateTime(d)}`);
  };

  const handleSchedule = () => {
    if (!selectedCampaignId || !scheduledFor) {
      toast.error("Please select a campaign and a send time.");
      return;
    }
    scheduleMutation.mutate({
      campaignId: Number(selectedCampaignId),
      scheduledFor: new Date(scheduledFor).toISOString(),
    });
  };

  const draftCampaigns = useMemo(
    () => campaigns?.filter((c) => c.status === "draft") ?? [],
    [campaigns]
  );

  // ── Time-based schedule hooks ───────────────────────────────────────────────────────────────────────────────────────
  const schedulerQ = trpc.automation.schedulerStatus.useQuery(undefined, { refetchInterval: 15000 });
  const sch = schedulerQ.data;
  const [expandedHistory, setExpandedHistory] = useState<Record<string, boolean>>({});
  const toggleHistory = (key: string) => setExpandedHistory(prev => ({ ...prev, [key]: !prev[key] }));
  const triggerMondayBlog = trpc.automation.triggerMondayBlogCycle.useMutation({
    onSuccess: () => { toast.success("Monday blog cycle triggered"); schedulerQ.refetch(); },
  });
  const triggerFridaySlack = trpc.automation.triggerFridaySlackSync.useMutation({
    onSuccess: () => { toast.success("Friday Slack sync triggered"); schedulerQ.refetch(); },
  });
  const triggerMonthlyContent = trpc.automation.triggerMonthlyContentRefresh.useMutation({
    onSuccess: () => { toast.success("Monthly content refresh triggered"); schedulerQ.refetch(); },
  });
  const setScheduleEnabledMutation = trpc.automation.setScheduleEnabled.useMutation({
    onSuccess: (_, vars) => {
      toast.success(`Schedule ${vars.enabled ? "enabled" : "disabled"}`);
      schedulerQ.refetch();
    },
  });

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center gap-3">
        <Sparkles className="h-6 w-6 text-blue-400" />
        <div>
          <h2 className="text-xl font-bold text-white">Smart Scheduling</h2>
          <p className="text-sm text-slate-400">
            Automated content pipeline schedules and AI-powered newsletter send-time recommendations
          </p>
        </div>
      </div>

      {/* ── Time-Based Content Schedules ─────────────────────────────────────────────────────────────────────────────────────── */}
      <div>
        <h3 className="text-base font-semibold text-white mb-1">Automated Content Schedules</h3>
        <p className="text-xs text-slate-400 mb-4">These pipelines run automatically on a fixed cadence. Use &quot;Run Now&quot; to trigger manually or toggle to pause.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Monday Blog */}
          <Card className={`bg-slate-900 border-slate-700 ${sch?.mondayBlogSync?.enabled === false ? "opacity-60" : ""}`}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <Newspaper className="h-4 w-4 text-blue-400" />
                  Monday Blog Generation
                </CardTitle>
                <Switch
                  checked={sch?.mondayBlogSync?.enabled !== false}
                  onCheckedChange={(v) => setScheduleEnabledMutation.mutate({ schedule: "mondayBlogSync", enabled: v })}
                  disabled={setScheduleEnabledMutation.isPending}
                  className="scale-75"
                />
              </div>
              <CardDescription className="text-xs text-slate-500 mt-1">Every Monday at 09:00 IST — extract topics, generate 5 posts, refresh stale</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <p className="text-slate-500 mb-0.5">Last Run</p>
                  <p className="text-slate-200 font-medium">
                    {sch?.mondayBlogSync?.lastRunTime
                      ? new Date(sch.mondayBlogSync.lastRunTime).toLocaleString()
                      : "Never"}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500 mb-0.5">Next Run</p>
                  <p className="text-slate-200 font-medium">
                    {sch?.mondayBlogSync?.nextRun
                      ? new Date(sch.mondayBlogSync.nextRun).toLocaleString()
                      : "—"}
                  </p>
                </div>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="w-full gap-1.5 border-slate-600 text-slate-300 hover:bg-slate-800"
                onClick={() => triggerMondayBlog.mutate()}
                disabled={triggerMondayBlog.isPending}
              >
                {triggerMondayBlog.isPending
                  ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  : <Play className="w-3.5 h-3.5" />}
                Run Now
              </Button>
              {(sch?.mondayBlogSync?.runHistory?.length ?? 0) > 0 && (
                <div>
                  <button
                    onClick={() => toggleHistory("mondayBlog")}
                    className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 w-full"
                  >
                    <History className="w-3 h-3" />
                    Run History ({sch!.mondayBlogSync.runHistory.length})
                    {expandedHistory["mondayBlog"] ? <ChevronUp className="w-3 h-3 ml-auto" /> : <ChevronDown className="w-3 h-3 ml-auto" />}
                  </button>
                  {expandedHistory["mondayBlog"] && (
                    <div className="mt-1.5 space-y-1 max-h-40 overflow-y-auto">
                      {sch!.mondayBlogSync.runHistory.map((r, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-xs">
                          {r.status === "success"
                            ? <CheckCircle2 className="w-3 h-3 text-green-400 mt-0.5 shrink-0" />
                            : <XCircle className="w-3 h-3 text-red-400 mt-0.5 shrink-0" />}
                          <div className="min-w-0">
                            <p className="text-slate-400">{new Date(r.time).toLocaleString()}</p>
                            <p className="text-slate-500 truncate">{r.summary}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Friday Slack Sync */}
          <Card className={`bg-slate-900 border-slate-700 ${sch?.fridaySlackSync?.enabled === false ? "opacity-60" : ""}`}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-green-400" />
                  Friday Slack Sync
                </CardTitle>
                <Switch
                  checked={sch?.fridaySlackSync?.enabled !== false}
                  onCheckedChange={(v) => setScheduleEnabledMutation.mutate({ schedule: "fridaySlackSync", enabled: v })}
                  disabled={setScheduleEnabledMutation.isPending}
                  className="scale-75"
                />
              </div>
              <CardDescription className="text-xs text-slate-500 mt-1">Every Friday at 09:00 IST — sync #general, AI-rewrite new update log entries</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <p className="text-slate-500 mb-0.5">Last Run</p>
                  <p className="text-slate-200 font-medium">
                    {sch?.fridaySlackSync?.lastRunTime
                      ? new Date(sch.fridaySlackSync.lastRunTime).toLocaleString()
                      : "Never"}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500 mb-0.5">Next Run</p>
                  <p className="text-slate-200 font-medium">
                    {sch?.fridaySlackSync?.nextRun
                      ? new Date(sch.fridaySlackSync.nextRun).toLocaleString()
                      : "—"}
                  </p>
                </div>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="w-full gap-1.5 border-slate-600 text-slate-300 hover:bg-slate-800"
                onClick={() => triggerFridaySlack.mutate()}
                disabled={triggerFridaySlack.isPending}
              >
                {triggerFridaySlack.isPending
                  ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  : <Play className="w-3.5 h-3.5" />}
                Run Now
              </Button>
              {(sch?.fridaySlackSync?.runHistory?.length ?? 0) > 0 && (
                <div>
                  <button
                    onClick={() => toggleHistory("fridaySlack")}
                    className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 w-full"
                  >
                    <History className="w-3 h-3" />
                    Run History ({sch!.fridaySlackSync.runHistory.length})
                    {expandedHistory["fridaySlack"] ? <ChevronUp className="w-3 h-3 ml-auto" /> : <ChevronDown className="w-3 h-3 ml-auto" />}
                  </button>
                  {expandedHistory["fridaySlack"] && (
                    <div className="mt-1.5 space-y-1 max-h-40 overflow-y-auto">
                      {sch!.fridaySlackSync.runHistory.map((r, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-xs">
                          {r.status === "success"
                            ? <CheckCircle2 className="w-3 h-3 text-green-400 mt-0.5 shrink-0" />
                            : <XCircle className="w-3 h-3 text-red-400 mt-0.5 shrink-0" />}
                          <div className="min-w-0">
                            <p className="text-slate-400">{new Date(r.time).toLocaleString()}</p>
                            <p className="text-slate-500 truncate">{r.summary}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Monthly Content Refresh */}
          <Card className={`bg-slate-900 border-slate-700 ${sch?.monthlyContentRefresh?.enabled === false ? "opacity-60" : ""}`}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <RefreshCw className="h-4 w-4 text-purple-400" />
                  Monthly Content Refresh
                </CardTitle>
                <Switch
                  checked={sch?.monthlyContentRefresh?.enabled !== false}
                  onCheckedChange={(v) => setScheduleEnabledMutation.mutate({ schedule: "monthlyContentRefresh", enabled: v })}
                  disabled={setScheduleEnabledMutation.isPending}
                  className="scale-75"
                />
              </div>
              <CardDescription className="text-xs text-slate-500 mt-1">1st of every month at 02:00 IST — full scrape, homepage, landing pages, nav</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <p className="text-slate-500 mb-0.5">Last Run</p>
                  <p className="text-slate-200 font-medium">
                    {sch?.monthlyContentRefresh?.lastRunTime
                      ? new Date(sch.monthlyContentRefresh.lastRunTime).toLocaleString()
                      : "Never"}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500 mb-0.5">Next Run</p>
                  <p className="text-slate-200 font-medium">
                    {sch?.monthlyContentRefresh?.nextRun
                      ? new Date(sch.monthlyContentRefresh.nextRun).toLocaleString()
                      : "—"}
                  </p>
                </div>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="w-full gap-1.5 border-slate-600 text-slate-300 hover:bg-slate-800"
                onClick={() => triggerMonthlyContent.mutate()}
                disabled={triggerMonthlyContent.isPending}
              >
                {triggerMonthlyContent.isPending
                  ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  : <Play className="w-3.5 h-3.5" />}
                Run Now
              </Button>
              {(sch?.monthlyContentRefresh?.runHistory?.length ?? 0) > 0 && (
                <div>
                  <button
                    onClick={() => toggleHistory("monthlyContent")}
                    className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 w-full"
                  >
                    <History className="w-3 h-3" />
                    Run History ({sch!.monthlyContentRefresh.runHistory.length})
                    {expandedHistory["monthlyContent"] ? <ChevronUp className="w-3 h-3 ml-auto" /> : <ChevronDown className="w-3 h-3 ml-auto" />}
                  </button>
                  {expandedHistory["monthlyContent"] && (
                    <div className="mt-1.5 space-y-1 max-h-40 overflow-y-auto">
                      {sch!.monthlyContentRefresh.runHistory.map((r, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-xs">
                          {r.status === "success"
                            ? <CheckCircle2 className="w-3 h-3 text-green-400 mt-0.5 shrink-0" />
                            : <XCircle className="w-3 h-3 text-red-400 mt-0.5 shrink-0" />}
                          <div className="min-w-0">
                            <p className="text-slate-400">{new Date(r.time).toLocaleString()}</p>
                            <p className="text-slate-500 truncate">{r.summary}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

        </div>
      </div>

      {/* ── Divider before Newsletter section ───────────────────────────────── */}
      <div className="border-t border-slate-700 pt-2">
        <h3 className="text-base font-semibold text-white mb-4">Newsletter Send-Time Optimizer</h3>
      </div>

      {/* ── Recommendation Card ──────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-slate-900 border-slate-700 md:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-blue-400" />
              Best Send Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recLoading ? (
              <div className="flex items-center gap-2 text-slate-400">
                <Loader2 className="h-4 w-4 animate-spin" />
                Analysing…
              </div>
            ) : rec ? (
              <div className="space-y-3">
                <div className="text-3xl font-bold text-white">
                  {DAY_NAMES[rec.bestSlot.dayOfWeek]}
                </div>
                <div className="text-2xl font-semibold text-blue-400">
                  {HOUR_LABELS[rec.bestSlot.hour]} UTC
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge className={`${confidenceColor(rec.confidence)} text-white text-xs`}>
                    {rec.confidence.toUpperCase()} confidence
                  </Badge>
                  {rec.bestSlot.openRate > 0 && (
                    <Badge variant="outline" className="text-slate-300 border-slate-600 text-xs">
                      {(rec.bestSlot.openRate * 100).toFixed(1)}% open rate
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-slate-400">
                  Based on {rec.totalCampaignsAnalyzed} campaign
                  {rec.totalCampaignsAnalyzed !== 1 ? "s" : ""} ·{" "}
                  {rec.totalOpensAnalyzed} opens tracked
                </p>
                {rec.confidence === "low" && (
                  <p className="text-xs text-amber-400">
                    Not enough data yet — using industry default (Tue 10am UTC).
                    Send more campaigns to improve accuracy.
                  </p>
                )}
              </div>
            ) : null}
          </CardContent>
        </Card>

        {/* Stats mini-cards */}
        <Card className="bg-slate-900 border-slate-700">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Clock className="h-4 w-4 text-emerald-400" />
              Next Suggested Send
            </CardTitle>
          </CardHeader>
          <CardContent>
            {rec?.nextSuggestedSendAt ? (
              <div className="space-y-1">
                <p className="text-white font-semibold text-sm">
                  {formatDateTime(rec.nextSuggestedSendAt)}
                </p>
                <p className="text-xs text-slate-400">
                  Next occurrence of {DAY_NAMES[rec.bestSlot.dayOfWeek]}{" "}
                  {HOUR_LABELS[rec.bestSlot.hour]} UTC
                </p>
              </div>
            ) : (
              <p className="text-slate-400 text-sm">—</p>
            )}
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-slate-700">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <CalendarClock className="h-4 w-4 text-purple-400" />
              Pending Schedules
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">
              {scheduledSends?.filter((s) => s.status === "pending").length ?? 0}
            </div>
            <p className="text-xs text-slate-400 mt-1">campaigns queued to send</p>
          </CardContent>
        </Card>
      </div>

      {/* ── Heatmap ──────────────────────────────────────────────────────────── */}
      <Card className="bg-slate-900 border-slate-700">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-slate-300">
            Open-Rate Heatmap (UTC) — day × hour
          </CardTitle>
        </CardHeader>
        <CardContent>
          {recLoading ? (
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading heatmap…
            </div>
          ) : rec?.heatmap ? (
            <OpenRateHeatmap heatmap={rec.heatmap} />
          ) : (
            <p className="text-slate-400 text-sm">No data yet.</p>
          )}
        </CardContent>
      </Card>

      {/* ── Top 5 Slots ──────────────────────────────────────────────────────── */}
      {rec && rec.topSlots.length > 0 && rec.topSlots[0].sampleSize > 0 && (
        <Card className="bg-slate-900 border-slate-700">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-slate-300">
              Top 5 Send-Time Slots
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-slate-700">
                  <TableHead className="text-slate-400">Rank</TableHead>
                  <TableHead className="text-slate-400">Day</TableHead>
                  <TableHead className="text-slate-400">Hour (UTC)</TableHead>
                  <TableHead className="text-slate-400 text-right">Open Rate</TableHead>
                  <TableHead className="text-slate-400 text-right">Sends</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rec.topSlots.map((slot, i) => (
                  <TableRow key={i} className="border-slate-700">
                    <TableCell className="text-slate-300 font-medium">#{i + 1}</TableCell>
                    <TableCell className="text-white">{DAY_NAMES[slot.dayOfWeek]}</TableCell>
                    <TableCell className="text-white">{HOUR_LABELS[slot.hour]}</TableCell>
                    <TableCell className="text-right">
                      <Badge
                        variant="outline"
                        className="border-blue-500/50 text-blue-300 text-xs"
                      >
                        {(slot.openRate * 100).toFixed(1)}%
                      </Badge>
                    </TableCell>
                    <TableCell className="text-slate-300 text-right">{slot.sampleSize}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* ── Schedule Picker ───────────────────────────────────────────────────── */}
      <Card className="bg-slate-900 border-slate-700">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
            <CalendarClock className="h-4 w-4 text-blue-400" />
            Schedule a Campaign
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Campaign selector */}
            <div className="space-y-1">
              <label className="text-xs text-slate-400">Campaign (draft)</label>
              <Select value={selectedCampaignId} onValueChange={setSelectedCampaignId}>
                <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                  <SelectValue placeholder="Select a draft campaign…" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-600">
                  {draftCampaigns.length === 0 ? (
                    <SelectItem value="__none__" disabled>
                      No draft campaigns
                    </SelectItem>
                  ) : (
                    draftCampaigns.map((c) => (
                      <SelectItem key={c.id} value={String(c.id)}>
                        {c.subject}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>

            {/* Datetime picker */}
            <div className="space-y-1">
              <label className="text-xs text-slate-400">Send Date & Time (local)</label>
              <input
                type="datetime-local"
                value={scheduledFor}
                onChange={(e) => setScheduledFor(e.target.value)}
                className="w-full rounded-md border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex gap-3 flex-wrap">
            <Button
              variant="outline"
              size="sm"
              onClick={useSuggestion}
              disabled={!rec}
              className="border-blue-500/50 text-blue-300 hover:bg-blue-500/10"
            >
              <Sparkles className="h-3.5 w-3.5 mr-1.5" />
              Use AI Suggestion
            </Button>
            <Button
              size="sm"
              onClick={handleSchedule}
              disabled={scheduleMutation.isPending || !selectedCampaignId || !scheduledFor}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {scheduleMutation.isPending ? (
                <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />
              ) : (
                <CalendarClock className="h-3.5 w-3.5 mr-1.5" />
              )}
              Schedule Send
            </Button>
          </div>

          <p className="text-xs text-slate-500">
            The campaign will be sent automatically at the scheduled time. You can cancel it any
            time before it fires.
          </p>
        </CardContent>
      </Card>

      {/* ── Scheduled Sends List ─────────────────────────────────────────────── */}
      <Card className="bg-slate-900 border-slate-700">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-slate-300">
            Scheduled Sends History
          </CardTitle>
        </CardHeader>
        <CardContent>
          {sendsLoading ? (
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading…
            </div>
          ) : !scheduledSends || scheduledSends.length === 0 ? (
            <p className="text-slate-400 text-sm">No scheduled sends yet.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="border-slate-700">
                  <TableHead className="text-slate-400">Campaign ID</TableHead>
                  <TableHead className="text-slate-400">Scheduled For</TableHead>
                  <TableHead className="text-slate-400">Status</TableHead>
                  <TableHead className="text-slate-400">Fired At</TableHead>
                  <TableHead className="text-slate-400 text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {scheduledSends.map((s) => (
                  <TableRow key={s.id} className="border-slate-700">
                    <TableCell className="text-slate-300">#{s.campaignId}</TableCell>
                    <TableCell className="text-white text-sm">
                      {formatDateTime(s.scheduledFor)}
                    </TableCell>
                    <TableCell>
                      {s.status === "pending" && (
                        <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30 text-xs">
                          Pending
                        </Badge>
                      )}
                      {s.status === "fired" && (
                        <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30 text-xs flex items-center gap-1 w-fit">
                          <CheckCircle2 className="h-3 w-3" /> Fired
                        </Badge>
                      )}
                      {s.status === "cancelled" && (
                        <Badge className="bg-slate-500/20 text-slate-400 border-slate-500/30 text-xs flex items-center gap-1 w-fit">
                          <XCircle className="h-3 w-3" /> Cancelled
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-slate-400 text-sm">
                      {s.firedAt ? formatDateTime(s.firedAt) : "—"}
                    </TableCell>
                    <TableCell className="text-right">
                      {s.status === "pending" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => cancelMutation.mutate({ scheduleId: s.id })}
                          disabled={cancelMutation.isPending}
                          className="text-red-400 hover:text-red-300 hover:bg-red-500/10 text-xs h-7"
                        >
                          Cancel
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
