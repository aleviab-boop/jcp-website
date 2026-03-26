import { useState, useRef, useCallback } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import {
  Users,
  Mail,
  Send,
  RefreshCw,
  Trash2,
  Plus,
  Eye,
  CheckCircle,
  Upload,
  FileUp,
} from "lucide-react";

// ─── Subscriber Management ─────────────────────────────────────────────────────

function SubscriberSection() {
  const [newEmail, setNewEmail] = useState("");
  const [newName, setNewName] = useState("");
  const [bulkEmails, setBulkEmails] = useState("");
  const [bulkOpen, setBulkOpen] = useState(false);

  const utils = trpc.useUtils();
  const { data: subscribers = [], isLoading } = trpc.newsletter.listSubscribers.useQuery();

  const addMut = trpc.newsletter.addSubscriber.useMutation({
    onSuccess: () => {
      toast.success("Subscriber added");
      setNewEmail("");
      setNewName("");
      utils.newsletter.listSubscribers.invalidate();
      utils.newsletter.getStats.invalidate();
    },
    onError: (e) => toast.error(e.message),
  });

  const bulkMut = trpc.newsletter.addSubscribersBulk.useMutation({
    onSuccess: (data) => {
      toast.success(`Added ${data.added}, skipped ${data.skipped} duplicates`);
      setBulkEmails("");
      setBulkOpen(false);
      utils.newsletter.listSubscribers.invalidate();
      utils.newsletter.getStats.invalidate();
    },
    onError: (e) => toast.error(e.message),
  });

  const toggleMut = trpc.newsletter.toggleSubscriber.useMutation({
    onSuccess: () => utils.newsletter.listSubscribers.invalidate(),
  });

  const deleteMut = trpc.newsletter.deleteSubscriber.useMutation({
    onSuccess: () => {
      toast.success("Subscriber removed");
      utils.newsletter.listSubscribers.invalidate();
      utils.newsletter.getStats.invalidate();
    },
  });

  const handleBulkAdd = () => {
    const emails = bulkEmails
      .split(/[\n,;]+/)
      .map((e) => e.trim())
      .filter((e) => e.includes("@"));
    if (emails.length === 0) {
      toast.error("No valid emails found");
      return;
    }
    bulkMut.mutate({ emails });
  };

  return (
    <div className="space-y-4">
      {/* Add subscriber */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Add Subscriber</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="name@company.com"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              className="flex-1"
            />
            <Input
              placeholder="Name (optional)"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-40"
            />
            <Button
              onClick={() => addMut.mutate({ email: newEmail, name: newName || undefined })}
              disabled={!newEmail || addMut.isPending}
            >
              <Plus className="w-4 h-4 mr-1" /> Add
            </Button>
            <Dialog open={bulkOpen} onOpenChange={setBulkOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <Upload className="w-4 h-4 mr-1" /> Bulk
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Bulk Add Subscribers</DialogTitle>
                </DialogHeader>
                <p className="text-sm text-muted-foreground">
                  Paste email addresses separated by newlines, commas, or semicolons.
                </p>
                <textarea
                  className="w-full h-40 border rounded p-2 text-sm font-mono bg-background"
                  placeholder={"sandeep@company.com\npriya@company.com\n..."}
                  value={bulkEmails}
                  onChange={(e) => setBulkEmails(e.target.value)}
                />
                <Button onClick={handleBulkAdd} disabled={bulkMut.isPending}>
                  {bulkMut.isPending ? "Adding..." : "Add All"}
                </Button>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      {/* Subscriber list */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">
            Subscribers ({subscribers.filter((s) => s.isActive).length} active)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 text-center text-muted-foreground text-sm">Loading...</div>
          ) : subscribers.length === 0 ? (
            <div className="p-6 text-center text-muted-foreground text-sm">
              No subscribers yet. Add some above.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Added</TableHead>
                  <TableHead className="w-24">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subscribers.map((sub) => (
                  <TableRow key={sub.id}>
                    <TableCell className="font-mono text-sm">{sub.email}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {sub.name ?? "—"}
                    </TableCell>
                    <TableCell>
                      <Switch
                        checked={sub.isActive}
                        onCheckedChange={(v) =>
                          toggleMut.mutate({ id: sub.id, isActive: v })
                        }
                      />
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {new Date(sub.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() => deleteMut.mutate({ id: sub.id })}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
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

// ─── CSV File Upload Component ────────────────────────────────────────────────

function CsvFileUploader({
  campaignId,
  onSuccess,
}: {
  campaignId: number;
  onSuccess: () => void;
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = useCallback(
    async (file: File) => {
      if (!file.name.toLowerCase().endsWith(".csv")) {
        toast.error("Only CSV files are accepted");
        return;
      }
      setUploading(true);
      setFileName(file.name);

      try {
        const formData = new FormData();
        formData.append("csv", file);
        formData.append("campaignId", String(campaignId));

        const res = await fetch("/api/upload/newsletter-csv", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        if (!res.ok) {
          toast.error(data.error ?? "Upload failed");
          return;
        }

        toast.success(`CSV parsed — ${data.subject}`);
        onSuccess();
      } catch (err: any) {
        toast.error(err.message ?? "Upload failed");
      } finally {
        setUploading(false);
      }
    },
    [campaignId, onSuccess]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleUpload(file);
    },
    [handleUpload]
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleUpload(file);
      // Reset input so the same file can be re-selected
      e.target.value = "";
    },
    [handleUpload]
  );

  return (
    <div
      className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${
        isDragging
          ? "border-blue-500 bg-blue-50 dark:bg-blue-950/20"
          : "border-muted-foreground/25 hover:border-muted-foreground/50"
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        className="hidden"
        onChange={handleFileSelect}
      />

      {uploading ? (
        <div className="space-y-2">
          <RefreshCw className="w-8 h-8 mx-auto text-blue-500 animate-spin" />
          <p className="text-sm text-muted-foreground">
            Parsing <span className="font-mono text-xs">{fileName}</span>...
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <FileUp className="w-8 h-8 mx-auto text-muted-foreground" />
          <p className="text-sm font-medium">
            {isDragging ? "Drop CSV file here" : "Drag & drop CSV file here"}
          </p>
          <p className="text-xs text-muted-foreground">
            or click to browse — accepts <code>.csv</code> files (Tira Standard Dashboard format)
          </p>
        </div>
      )}
    </div>
  );
}

// ─── Campaign Management ───────────────────────────────────────────────────────

function CampaignSection() {
  const [testEmail, setTestEmail] = useState("sandeepjana@gofynd.com");
  const [previewCampaignId, setPreviewCampaignId] = useState<number | null>(null);
  const [csvUploadCampaignId, setCsvUploadCampaignId] = useState<number | null>(null);

  const utils = trpc.useUtils();
  const { data: campaigns = [], isLoading } = trpc.newsletter.listCampaigns.useQuery();

  const syncMut = trpc.newsletter.syncFromSlack.useMutation({
    onSuccess: (data) => {
      toast.success(
        `Slack sync complete — Found ${data.found} CSVs, created ${data.created} campaigns, skipped ${data.skipped}`
      );
      utils.newsletter.listCampaigns.invalidate();
    },
    onError: (e) => toast.error(`Sync error: ${e.message}`),
  });

  const sendTestMut = trpc.newsletter.sendTest.useMutation({
    onSuccess: (data) => {
      toast.success(`Test email sent — Sent: ${data.sent}, Failed: ${data.failed}`);
    },
    onError: (e) => toast.error(`Send error: ${e.message}`),
  });

  const sendAllMut = trpc.newsletter.sendToAll.useMutation({
    onSuccess: (data) => {
      toast.success(
        `Campaign sent! Sent: ${data.sent}, Failed: ${data.failed}, Skipped: ${data.skipped}`
      );
      utils.newsletter.listCampaigns.invalidate();
    },
    onError: (e) => toast.error(`Send error: ${e.message}`),
  });

  const deleteMut = trpc.newsletter.deleteCampaign.useMutation({
    onSuccess: () => {
      toast.success("Campaign deleted");
      utils.newsletter.listCampaigns.invalidate();
    },
  });

  const { data: previewData } = trpc.newsletter.getPreviewHtml.useQuery(
    { campaignId: previewCampaignId! },
    { enabled: previewCampaignId !== null }
  );

  function statusBadge(status: string) {
    const map: Record<
      string,
      { label: string; variant: "default" | "secondary" | "destructive" | "outline" }
    > = {
      draft: { label: "Draft", variant: "secondary" },
      sending: { label: "Sending…", variant: "default" },
      sent: { label: "Sent", variant: "default" },
      failed: { label: "Failed", variant: "destructive" },
    };
    const s = map[status] ?? { label: status, variant: "outline" as const };
    return <Badge variant={s.variant}>{s.label}</Badge>;
  }

  const isPending = (subject: string | null) =>
    subject?.includes("[Pending CSV Parse]") ?? false;

  return (
    <div className="space-y-4">
      {/* Sync control */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Sync from Slack</CardTitle>
          <CardDescription>
            Polls the <code className="text-xs bg-muted px-1 rounded">#for-jcpnewsletter</code>{" "}
            channel for new CSV uploads and creates campaign drafts automatically.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={() => syncMut.mutate()} disabled={syncMut.isPending}>
            <RefreshCw className={`w-4 h-4 mr-2 ${syncMut.isPending ? "animate-spin" : ""}`} />
            {syncMut.isPending ? "Syncing…" : "Sync Now"}
          </Button>
        </CardContent>
      </Card>

      {/* Campaign list */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Campaigns ({campaigns.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 text-center text-muted-foreground text-sm">Loading…</div>
          ) : campaigns.length === 0 ? (
            <div className="p-6 text-center text-muted-foreground text-sm">
              No campaigns yet. Sync from Slack to create drafts.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Period</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Sent</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="w-48">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaigns.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="text-sm max-w-[200px] truncate">
                      {c.subject}
                      {isPending(c.subject) && (
                        <Badge variant="outline" className="ml-2 text-amber-600 border-amber-300">
                          Needs CSV
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {c.periodLabel ?? "—"}
                    </TableCell>
                    <TableCell>{statusBadge(c.status)}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {c.sentCount ?? 0}/{c.recipientCount ?? 0}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {new Date(c.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        {/* Upload CSV (for placeholder campaigns) */}
                        {isPending(c.subject) && (
                          <Dialog
                            open={csvUploadCampaignId === c.id}
                            onOpenChange={(open) => {
                              setCsvUploadCampaignId(open ? c.id : null);
                            }}
                          >
                            <DialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-amber-600 hover:text-amber-700"
                                title="Upload CSV file"
                              >
                                <FileUp className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-lg">
                              <DialogHeader>
                                <DialogTitle>Upload CSV for Campaign #{c.id}</DialogTitle>
                              </DialogHeader>
                              <p className="text-sm text-muted-foreground">
                                Upload the{" "}
                                <code className="bg-muted px-1 rounded text-xs">
                                  {c.csvFileName}
                                </code>{" "}
                                file to parse performance metrics.
                              </p>
                              <CsvFileUploader
                                campaignId={c.id}
                                onSuccess={() => {
                                  setCsvUploadCampaignId(null);
                                  utils.newsletter.listCampaigns.invalidate();
                                }}
                              />
                            </DialogContent>
                          </Dialog>
                        )}

                        {/* Preview */}
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setPreviewCampaignId(c.id)}
                              title="Preview"
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-3xl max-h-[80vh] overflow-auto">
                            <DialogHeader>
                              <DialogTitle>Email Preview</DialogTitle>
                            </DialogHeader>
                            {previewData?.html ? (
                              <iframe
                                srcDoc={previewData.html}
                                className="w-full h-[60vh] border rounded"
                                title="Email preview"
                              />
                            ) : (
                              <div className="text-center text-muted-foreground py-8">
                                Loading preview…
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>

                        {/* Send test */}
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="icon" title="Send test">
                              <Mail className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Send Test Email</DialogTitle>
                            </DialogHeader>
                            <p className="text-sm text-muted-foreground">
                              Send a test copy to verify the email looks correct.
                            </p>
                            <Input
                              value={testEmail}
                              onChange={(e) => setTestEmail(e.target.value)}
                              placeholder="test@email.com"
                            />
                            <Button
                              onClick={() =>
                                sendTestMut.mutate({ campaignId: c.id, testEmail })
                              }
                              disabled={sendTestMut.isPending}
                            >
                              <Send className="w-4 h-4 mr-2" />
                              {sendTestMut.isPending ? "Sending…" : "Send Test"}
                            </Button>
                          </DialogContent>
                        </Dialog>

                        {/* Send to all */}
                        {c.status === "draft" && (
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-blue-600 hover:text-blue-700"
                                title="Send to all subscribers"
                              >
                                <Send className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Send to All Subscribers</DialogTitle>
                              </DialogHeader>
                              <p className="text-sm text-muted-foreground">
                                This will send the newsletter to all active subscribers. This
                                action cannot be undone.
                              </p>
                              <Button
                                onClick={() => sendAllMut.mutate({ campaignId: c.id })}
                                disabled={sendAllMut.isPending}
                                className="bg-blue-600 hover:bg-blue-700"
                              >
                                <Send className="w-4 h-4 mr-2" />
                                {sendAllMut.isPending ? "Sending…" : "Confirm & Send"}
                              </Button>
                            </DialogContent>
                          </Dialog>
                        )}

                        {/* Delete */}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive hover:text-destructive"
                          onClick={() => deleteMut.mutate({ id: c.id })}
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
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

// ─── Stats ─────────────────────────────────────────────────────────────────────

function StatsSection() {
  const { data: stats } = trpc.newsletter.getStats.useQuery();

  const cards = [
    {
      label: "Active Subscribers",
      value: stats?.activeSubscribers ?? 0,
      icon: Users,
      color: "text-blue-600",
    },
    {
      label: "Total Campaigns",
      value: stats?.totalCampaigns ?? 0,
      icon: Mail,
      color: "text-purple-600",
    },
    {
      label: "Sent Campaigns",
      value: stats?.sentCampaigns ?? 0,
      icon: CheckCircle,
      color: "text-green-600",
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      {cards.map((c) => (
        <Card key={c.label}>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <c.icon className={`w-8 h-8 ${c.color}`} />
              <div>
                <div className="text-2xl font-bold">{c.value}</div>
                <div className="text-sm text-muted-foreground">{c.label}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function AdminNewsletter() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Newsletter Management</h2>
        <p className="text-muted-foreground mt-1">
          Manage subscribers, sync CSV performance data from Slack, and send bi-weekly newsletters.
        </p>
      </div>

      <StatsSection />

      <Tabs defaultValue="campaigns">
        <TabsList>
          <TabsTrigger value="campaigns">
            <Mail className="w-4 h-4 mr-2" />
            Campaigns
          </TabsTrigger>
          <TabsTrigger value="subscribers">
            <Users className="w-4 h-4 mr-2" />
            Subscribers
          </TabsTrigger>
        </TabsList>

        <TabsContent value="campaigns" className="mt-4">
          <CampaignSection />
        </TabsContent>

        <TabsContent value="subscribers" className="mt-4">
          <SubscriberSection />
        </TabsContent>
      </Tabs>
    </div>
  );
}
