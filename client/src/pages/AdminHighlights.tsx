/**
 * AdminHighlights — Platform Spotlight manager
 * Lists all 15 JCP platform highlights, lets admin toggle active/inactive,
 * edit content, preview the email section, and see which one is next in rotation.
 */

import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Eye, Pencil, RefreshCw, Sparkles } from "lucide-react";

type Highlight = {
  id: number;
  title: string;
  subtitle?: string | null;
  description: string;
  imageUrl?: string | null;
  ctaText?: string | null;
  ctaUrl?: string | null;
  isActive: boolean;
  lastUsedAt?: Date | null;
  usedCount: number;
};

export default function AdminHighlights() {
  const { data: highlights, refetch } = trpc.newsletter.listHighlights.useQuery();
  const { data: nextHighlight } = trpc.newsletter.getNextHighlight.useQuery();

  const toggleMutation = trpc.newsletter.toggleHighlight.useMutation({
    onSuccess: () => { refetch(); },
    onError: (e) => toast.error(e.message),
  });

  const updateMutation = trpc.newsletter.updateHighlight.useMutation({
    onSuccess: () => { refetch(); toast.success("Highlight updated"); setEditTarget(null); },
    onError: (e) => toast.error(e.message),
  });

  const seedMutation = trpc.newsletter.seedHighlights.useMutation({
    onSuccess: (d) => { refetch(); toast.success(`Seeded ${d.inserted} highlights`); },
    onError: (e) => toast.error(e.message),
  });

  const [previewId, setPreviewId] = useState<number | null>(null);
  const [editTarget, setEditTarget] = useState<Highlight | null>(null);
  const [editForm, setEditForm] = useState<Partial<Highlight>>({});

  const previewQuery = trpc.newsletter.previewHighlightEmail.useQuery(
    { highlightId: previewId! },
    { enabled: previewId !== null }
  );

  function openEdit(h: Highlight) {
    setEditTarget(h);
    setEditForm({
      title: h.title,
      subtitle: h.subtitle ?? "",
      description: h.description,
      imageUrl: h.imageUrl ?? "",
      ctaText: h.ctaText ?? "",
      ctaUrl: h.ctaUrl ?? "",
    });
  }

  function saveEdit() {
    if (!editTarget) return;
    updateMutation.mutate({
      id: editTarget.id,
      title: editForm.title ?? undefined,
      subtitle: editForm.subtitle ?? undefined,
      description: editForm.description ?? undefined,
      imageUrl: editForm.imageUrl ?? undefined,
      ctaText: editForm.ctaText ?? undefined,
      ctaUrl: editForm.ctaUrl ?? undefined,
    });
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-500" />
            Platform Highlights
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            One highlight is automatically included in every newsletter, rotating by least-recently-used.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => seedMutation.mutate()}
          disabled={seedMutation.isPending}
          className="gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${seedMutation.isPending ? "animate-spin" : ""}`} />
          Re-seed Defaults
        </Button>
      </div>

      {/* Next in rotation */}
      {nextHighlight && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-3 flex items-center gap-3">
          <Sparkles className="w-4 h-4 text-yellow-600 flex-shrink-0" />
          <div className="text-sm">
            <span className="font-semibold text-yellow-800">Next in rotation: </span>
            <span className="text-yellow-700">{nextHighlight.title}</span>
            <span className="text-yellow-500 ml-2 text-xs">
              (used {nextHighlight.usedCount} time{nextHighlight.usedCount !== 1 ? "s" : ""})
            </span>
          </div>
        </div>
      )}

      {/* Highlights grid */}
      <div className="grid grid-cols-1 gap-4">
        {highlights?.map((h) => {
          const isNext = nextHighlight?.id === h.id;
          return (
            <div
              key={h.id}
              className={`border rounded-xl overflow-hidden transition-all ${
                !h.isActive ? "opacity-50 bg-muted/30" : "bg-card"
              } ${isNext ? "ring-2 ring-yellow-400" : ""}`}
            >
              <div className="flex gap-0">
                {/* Image thumbnail */}
                {h.imageUrl && (
                  <div className="w-32 flex-shrink-0">
                    <img
                      src={h.imageUrl}
                      alt={h.title}
                      className="w-full h-full object-cover"
                      style={{ minHeight: "90px", maxHeight: "110px" }}
                    />
                  </div>
                )}
                {/* Content */}
                <div className="flex-1 p-4 flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="font-semibold text-sm text-foreground truncate">{h.title}</span>
                      {isNext && (
                        <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300 text-xs">
                          Next
                        </Badge>
                      )}
                      {!h.isActive && (
                        <Badge variant="secondary" className="text-xs">Disabled</Badge>
                      )}
                    </div>
                    {h.subtitle && (
                      <p className="text-xs text-muted-foreground italic mb-1">{h.subtitle}</p>
                    )}
                    <p className="text-xs text-muted-foreground line-clamp-2">{h.description}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                      <span>Used {h.usedCount}×</span>
                      {h.lastUsedAt && (
                        <span>Last: {new Date(h.lastUsedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                      )}
                      {h.ctaUrl && (
                        <span className="text-blue-500 truncate max-w-[160px]">{h.ctaText ?? "Learn More"}</span>
                      )}
                    </div>
                  </div>
                  {/* Actions */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setPreviewId(h.id)}
                      title="Preview in email"
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => openEdit(h as unknown as Highlight)}
                      title="Edit highlight"
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Switch
                      checked={h.isActive}
                      onCheckedChange={(v) => toggleMutation.mutate({ id: h.id, isActive: v })}
                      title={h.isActive ? "Disable" : "Enable"}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Preview dialog */}
      <Dialog open={previewId !== null} onOpenChange={() => setPreviewId(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Email Preview — Platform Spotlight</DialogTitle>
          </DialogHeader>
          {previewQuery.isLoading && (
            <div className="flex items-center justify-center py-12 text-muted-foreground text-sm">
              Generating preview…
            </div>
          )}
          {previewQuery.data && (
            <div
              className="rounded border overflow-hidden"
              dangerouslySetInnerHTML={{ __html: previewQuery.data.html }}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Edit dialog */}
      <Dialog open={editTarget !== null} onOpenChange={() => setEditTarget(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Highlight</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label className="text-xs font-medium">Title</Label>
              <Input
                value={editForm.title ?? ""}
                onChange={(e) => setEditForm((f) => ({ ...f, title: e.target.value }))}
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-xs font-medium">Subtitle (optional)</Label>
              <Input
                value={editForm.subtitle ?? ""}
                onChange={(e) => setEditForm((f) => ({ ...f, subtitle: e.target.value }))}
                className="mt-1"
                placeholder="e.g. Available in JCP v2.4+"
              />
            </div>
            <div>
              <Label className="text-xs font-medium">Description</Label>
              <Textarea
                value={editForm.description ?? ""}
                onChange={(e) => setEditForm((f) => ({ ...f, description: e.target.value }))}
                className="mt-1"
                rows={3}
              />
            </div>
            <div>
              <Label className="text-xs font-medium">Image URL</Label>
              <Input
                value={editForm.imageUrl ?? ""}
                onChange={(e) => setEditForm((f) => ({ ...f, imageUrl: e.target.value }))}
                className="mt-1"
                placeholder="https://cdn.example.com/image.png"
              />
              {editForm.imageUrl && (
                <img src={editForm.imageUrl} alt="preview" className="mt-2 rounded h-20 object-cover" />
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-medium">CTA Text</Label>
                <Input
                  value={editForm.ctaText ?? ""}
                  onChange={(e) => setEditForm((f) => ({ ...f, ctaText: e.target.value }))}
                  className="mt-1"
                  placeholder="Learn More"
                />
              </div>
              <div>
                <Label className="text-xs font-medium">CTA URL</Label>
                <Input
                  value={editForm.ctaUrl ?? ""}
                  onChange={(e) => setEditForm((f) => ({ ...f, ctaUrl: e.target.value }))}
                  className="mt-1"
                  placeholder="/features/analytics"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setEditTarget(null)}>Cancel</Button>
              <Button onClick={saveEdit} disabled={updateMutation.isPending}>
                {updateMutation.isPending ? "Saving…" : "Save Changes"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
