/**
 * BlogEditor — A full-featured blog post editor with:
 * - Split-pane markdown editor (write | preview | split)
 * - Formatting toolbar (headings, bold, italic, code, quote, lists, links, divider)
 * - Inline image upload via drag-drop or click (uploads to S3, inserts CDN URL)
 * - Featured image upload
 * - Live word count, read-time, and SEO score
 */
import { useState, useRef, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { sanitizeHtml } from "@/lib/sanitizeHtml";
import {
  Bold, Italic, Heading1, Heading2, Heading3, List, ListOrdered,
  Quote, Code, Code2, Link as LinkIcon, Image as ImageIcon,
  Eye, Edit3, Columns, Minus, Upload, X, Loader2, AlignLeft,
  BarChart3, Clock, FileText, CheckCircle, AlertCircle
} from "lucide-react";

// ─── Markdown Preview (lightweight) ─────────────────────────────────────────
function MarkdownPreview({ content }: { content: string }) {
  // Simple markdown-to-HTML for preview (uses @uiw/react-markdown-preview)
  const [html, setHtml] = useState("");

  useEffect(() => {
    // Dynamically import to avoid SSR issues
    import("@uiw/react-markdown-preview").then(mod => {
      const MarkdownPreviewComp = mod.default;
      // We'll render it via React - just signal we have the module
      setHtml("loaded");
    });
  }, []);

  if (!content) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
        <AlignLeft className="w-5 h-5 mr-2 opacity-40" />
        Nothing to preview yet
      </div>
    );
  }

  return (
    <div className="prose prose-sm max-w-none p-4 overflow-y-auto h-full dark:prose-invert">
      <MarkdownRenderer content={content} />
    </div>
  );
}

// Inline markdown renderer using simple regex transforms
function MarkdownRenderer({ content }: { content: string }) {
  const rendered = content
    // Headers
    .replace(/^### (.+)$/gm, '<h3 class="text-lg font-bold mt-4 mb-2">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="text-xl font-bold mt-5 mb-2">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 class="text-2xl font-bold mt-6 mb-3">$1</h1>')
    // Bold & italic
    .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/_(.+?)_/g, '<em>$1</em>')
    // Code blocks
    .replace(/```[\w]*\n?([\s\S]*?)```/g, '<pre class="bg-muted rounded p-3 text-xs font-mono overflow-x-auto my-3"><code>$1</code></pre>')
    .replace(/`(.+?)`/g, '<code class="bg-muted px-1 py-0.5 rounded text-xs font-mono">$1</code>')
    // Blockquotes
    .replace(/^> (.+)$/gm, '<blockquote class="border-l-4 border-primary pl-4 italic text-muted-foreground my-2">$1</blockquote>')
    // Images
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="rounded-lg max-w-full my-3" />')
    // Links
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-primary underline" target="_blank" rel="noopener">$1</a>')
    // Horizontal rule
    .replace(/^---$/gm, '<hr class="my-4 border-border" />')
    // Unordered lists
    .replace(/^\* (.+)$/gm, '<li class="ml-4 list-disc">$1</li>')
    .replace(/^- (.+)$/gm, '<li class="ml-4 list-disc">$1</li>')
    // Ordered lists
    .replace(/^\d+\. (.+)$/gm, '<li class="ml-4 list-decimal">$1</li>')
    // Paragraphs (double newlines)
    .replace(/\n\n/g, '</p><p class="my-2">')
    // Single newlines
    .replace(/\n/g, '<br />');

  return (
    <div
      className="text-sm leading-relaxed text-foreground"
      dangerouslySetInnerHTML={{ __html: sanitizeHtml(`<p class="my-2">${rendered}</p>`) }}
    />
  );
}

// ─── SEO Score Calculator ─────────────────────────────────────────────────────
function calcSeoScore(title: string, content: string, excerpt: string): { score: number; tips: string[] } {
  let score = 0;
  const tips: string[] = [];

  if (title.length >= 30 && title.length <= 60) { score += 20; } else { tips.push("Title should be 30-60 characters"); }
  if (excerpt.length >= 100 && excerpt.length <= 160) { score += 20; } else { tips.push("Excerpt/meta description: 100-160 chars"); }
  const wordCount = content.split(/\s+/).filter(Boolean).length;
  if (wordCount >= 600) { score += 20; } else { tips.push(`Content needs ${600 - wordCount} more words (min 600)`); }
  if (/^#\s/m.test(content)) { score += 15; } else { tips.push("Add an H1 heading in content"); }
  if (/^##\s/m.test(content)) { score += 10; } else { tips.push("Add H2 subheadings for structure"); }
  if (/!\[.+\]\(.+\)/.test(content)) { score += 15; } else { tips.push("Add at least one image with alt text"); }

  return { score: Math.min(score, 100), tips };
}

// ─── Image Upload Button ──────────────────────────────────────────────────────
function ImageUploadButton({ onInsert, label = "Insert Image", variant = "ghost" }: {
  onInsert: (url: string, name: string) => void;
  label?: string;
  variant?: "ghost" | "outline" | "default";
}) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(async (file: File) => {
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      const res = await fetch("/api/upload/image", { method: "POST", body: formData });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Upload failed" }));
        throw new Error(err.error ?? "Upload failed");
      }
      const data = await res.json();
      onInsert(data.url, file.name.replace(/\.[^.]+$/, ""));
      toast.success("Image uploaded successfully");
    } catch (err: any) {
      toast.error(err.message ?? "Image upload failed");
    } finally {
      setUploading(false);
    }
  }, [onInsert]);

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f); e.target.value = ""; }}
      />
      <Button
        type="button"
        variant={variant as any}
        size="sm"
        className="gap-1.5 h-7 text-xs"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
      >
        {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ImageIcon className="w-3.5 h-3.5" />}
        {label}
      </Button>
    </>
  );
}

// ─── Featured Image Uploader ──────────────────────────────────────────────────
export function FeaturedImageUploader({ value, onChange }: { value?: string; onChange: (url: string) => void }) {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(async (file: File) => {
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      const res = await fetch("/api/upload/featured", { method: "POST", body: formData });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Upload failed" }));
        throw new Error(err.error ?? "Upload failed");
      }
      const data = await res.json();
      onChange(data.url);
      toast.success("Featured image uploaded");
    } catch (err: any) {
      toast.error(err.message ?? "Upload failed");
    } finally {
      setUploading(false);
    }
  }, [onChange]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) handleFile(file);
  }, [handleFile]);

  return (
    <div className="space-y-2">
      <Label className="text-xs font-medium">Featured Image</Label>
      {value ? (
        <div className="relative group rounded-lg overflow-hidden border bg-muted">
          <img src={value} alt="Featured" className="w-full h-40 object-cover" />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <Button type="button" size="sm" variant="secondary" className="h-7 text-xs gap-1" onClick={() => inputRef.current?.click()}>
              <Upload className="w-3.5 h-3.5" /> Replace
            </Button>
            <Button type="button" size="sm" variant="destructive" className="h-7 text-xs gap-1" onClick={() => onChange("")}>
              <X className="w-3.5 h-3.5" /> Remove
            </Button>
          </div>
        </div>
      ) : (
        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${dragOver ? "border-primary bg-primary/5" : "border-muted-foreground/30 hover:border-primary/50 hover:bg-muted/50"}`}
          onClick={() => inputRef.current?.click()}
          onDragOver={e => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p className="text-xs text-muted-foreground">Uploading...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <ImageIcon className="w-8 h-8 text-muted-foreground/50" />
              <p className="text-sm font-medium text-muted-foreground">Drop image here or click to upload</p>
              <p className="text-xs text-muted-foreground">JPEG, PNG, WebP up to 10MB</p>
            </div>
          )}
        </div>
      )}
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f); e.target.value = ""; }} />
    </div>
  );
}

// ─── Toolbar ─────────────────────────────────────────────────────────────────
type ToolbarAction = {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  action: (text: string, selStart: number, selEnd: number) => { newText: string; newCursor: number };
};

const TOOLBAR_ACTIONS: ToolbarAction[] = [
  {
    icon: Heading1, label: "Heading 1",
    action: (text, s, e) => {
      const before = text.slice(0, s), after = text.slice(e), sel = text.slice(s, e) || "Heading 1";
      const ins = `# ${sel}`;
      return { newText: before + ins + after, newCursor: s + ins.length };
    },
  },
  {
    icon: Heading2, label: "Heading 2",
    action: (text, s, e) => {
      const before = text.slice(0, s), after = text.slice(e), sel = text.slice(s, e) || "Heading 2";
      const ins = `## ${sel}`;
      return { newText: before + ins + after, newCursor: s + ins.length };
    },
  },
  {
    icon: Heading3, label: "Heading 3",
    action: (text, s, e) => {
      const before = text.slice(0, s), after = text.slice(e), sel = text.slice(s, e) || "Heading 3";
      const ins = `### ${sel}`;
      return { newText: before + ins + after, newCursor: s + ins.length };
    },
  },
  {
    icon: Bold, label: "Bold",
    action: (text, s, e) => {
      const sel = text.slice(s, e) || "bold text";
      const ins = `**${sel}**`;
      return { newText: text.slice(0, s) + ins + text.slice(e), newCursor: s + ins.length };
    },
  },
  {
    icon: Italic, label: "Italic",
    action: (text, s, e) => {
      const sel = text.slice(s, e) || "italic text";
      const ins = `*${sel}*`;
      return { newText: text.slice(0, s) + ins + text.slice(e), newCursor: s + ins.length };
    },
  },
  {
    icon: Quote, label: "Blockquote",
    action: (text, s, e) => {
      const sel = text.slice(s, e) || "Quote text";
      const ins = `> ${sel}`;
      return { newText: text.slice(0, s) + ins + text.slice(e), newCursor: s + ins.length };
    },
  },
  {
    icon: Code, label: "Inline Code",
    action: (text, s, e) => {
      const sel = text.slice(s, e) || "code";
      const ins = `\`${sel}\``;
      return { newText: text.slice(0, s) + ins + text.slice(e), newCursor: s + ins.length };
    },
  },
  {
    icon: Code2, label: "Code Block",
    action: (text, s, e) => {
      const sel = text.slice(s, e) || "// your code here";
      const ins = `\`\`\`\n${sel}\n\`\`\``;
      return { newText: text.slice(0, s) + ins + text.slice(e), newCursor: s + ins.length };
    },
  },
  {
    icon: List, label: "Bullet List",
    action: (text, s, e) => {
      const sel = text.slice(s, e) || "List item";
      const ins = `\n- ${sel}\n- Item 2\n- Item 3`;
      return { newText: text.slice(0, s) + ins + text.slice(e), newCursor: s + ins.length };
    },
  },
  {
    icon: ListOrdered, label: "Numbered List",
    action: (text, s, e) => {
      const sel = text.slice(s, e) || "First item";
      const ins = `\n1. ${sel}\n2. Second item\n3. Third item`;
      return { newText: text.slice(0, s) + ins + text.slice(e), newCursor: s + ins.length };
    },
  },
  {
    icon: LinkIcon, label: "Link",
    action: (text, s, e) => {
      const sel = text.slice(s, e) || "link text";
      const ins = `[${sel}](https://example.com)`;
      return { newText: text.slice(0, s) + ins + text.slice(e), newCursor: s + ins.length };
    },
  },
  {
    icon: Minus, label: "Divider",
    action: (text, s) => {
      const ins = "\n\n---\n\n";
      return { newText: text.slice(0, s) + ins + text.slice(s), newCursor: s + ins.length };
    },
  },
];

// ─── Main BlogEditor Component ────────────────────────────────────────────────
export interface BlogEditorProps {
  value: string;
  onChange: (value: string) => void;
  title?: string;
  excerpt?: string;
  minHeight?: number;
}

export function BlogEditor({ value, onChange, title = "", excerpt = "", minHeight = 400 }: BlogEditorProps) {
  const [mode, setMode] = useState<"write" | "preview" | "split">("split");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Stats
  const words = value.split(/\s+/).filter(Boolean).length;
  const readTime = Math.max(1, Math.ceil(words / 200));
  const chars = value.length;
  const { score: seoScore, tips: seoTips } = calcSeoScore(title, value, excerpt);

  const applyAction = useCallback((action: ToolbarAction["action"]) => {
    const ta = textareaRef.current;
    if (!ta) return;
    const { selectionStart: s, selectionEnd: e, value: text } = ta;
    const { newText, newCursor } = action(text, s, e);
    onChange(newText);
    // Restore cursor after React re-render
    requestAnimationFrame(() => {
      ta.focus();
      ta.setSelectionRange(newCursor, newCursor);
    });
  }, [onChange]);

  const handleImageInsert = useCallback((url: string, name: string) => {
    const ta = textareaRef.current;
    const pos = ta ? ta.selectionStart : value.length;
    const ins = `\n![${name}](${url})\n`;
    const newText = value.slice(0, pos) + ins + value.slice(pos);
    onChange(newText);
    requestAnimationFrame(() => {
      ta?.focus();
      ta?.setSelectionRange(pos + ins.length, pos + ins.length);
    });
  }, [value, onChange]);

  // Drag-drop image onto textarea
  const handleDrop = useCallback((e: React.DragEvent<HTMLTextAreaElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (!file || !file.type.startsWith("image/")) return;
    const formData = new FormData();
    formData.append("image", file);
    fetch("/api/upload/image", { method: "POST", body: formData })
      .then(r => r.json())
      .then(data => {
        if (data.url) handleImageInsert(data.url, file.name.replace(/\.[^.]+$/, ""));
        else toast.error("Upload failed");
      })
      .catch(() => toast.error("Upload failed"));
  }, [handleImageInsert]);

  // Tab key support
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const ta = e.currentTarget;
      const { selectionStart: s, value: text } = ta;
      const newText = text.slice(0, s) + "  " + text.slice(s);
      onChange(newText);
      requestAnimationFrame(() => ta.setSelectionRange(s + 2, s + 2));
    }
  }, [onChange]);

  const seoColor = seoScore >= 70 ? "text-green-600" : seoScore >= 40 ? "text-yellow-600" : "text-red-600";

  return (
    <div className="flex flex-col border rounded-lg overflow-hidden bg-background">
      {/* Toolbar */}
      <div className="flex items-center gap-0.5 px-2 py-1.5 border-b bg-muted/30 flex-wrap">
        {TOOLBAR_ACTIONS.map((action, i) => {
          const Icon = action.icon;
          const isDivider = action.label === "Divider";
          return (
            <Button
              key={i}
              type="button"
              variant="ghost"
              size="sm"
              title={action.label}
              className={`h-7 w-7 p-0 ${isDivider ? "ml-1" : ""}`}
              onClick={() => applyAction(action.action)}
            >
              <Icon className="w-3.5 h-3.5" />
            </Button>
          );
        })}
        <Separator orientation="vertical" className="h-5 mx-1" />
        <ImageUploadButton onInsert={handleImageInsert} />
        <div className="flex-1" />
        {/* View mode switcher */}
        <div className="flex items-center gap-0.5 border rounded-md p-0.5 bg-background">
          <Button type="button" variant={mode === "write" ? "secondary" : "ghost"} size="sm" className="h-6 px-2 text-xs gap-1" onClick={() => setMode("write")}>
            <Edit3 className="w-3 h-3" /> Write
          </Button>
          <Button type="button" variant={mode === "split" ? "secondary" : "ghost"} size="sm" className="h-6 px-2 text-xs gap-1" onClick={() => setMode("split")}>
            <Columns className="w-3 h-3" /> Split
          </Button>
          <Button type="button" variant={mode === "preview" ? "secondary" : "ghost"} size="sm" className="h-6 px-2 text-xs gap-1" onClick={() => setMode("preview")}>
            <Eye className="w-3 h-3" /> Preview
          </Button>
        </div>
      </div>

      {/* Editor area */}
      <div className="flex" style={{ minHeight }}>
        {/* Write pane */}
        {(mode === "write" || mode === "split") && (
          <div className={`flex flex-col ${mode === "split" ? "w-1/2 border-r" : "w-full"}`}>
            <Textarea
              ref={textareaRef}
              value={value}
              onChange={e => onChange(e.target.value)}
              onKeyDown={handleKeyDown}
              onDrop={handleDrop}
              onDragOver={e => e.preventDefault()}
              placeholder={`# Your Blog Title\n\nStart writing your content here in Markdown...\n\nDrag & drop images directly into this editor to upload them.`}
              className="flex-1 resize-none border-0 rounded-none font-mono text-sm focus-visible:ring-0 focus-visible:ring-offset-0 bg-background"
              style={{ minHeight, lineHeight: "1.7" }}
            />
          </div>
        )}
        {/* Preview pane */}
        {(mode === "preview" || mode === "split") && (
          <div className={`${mode === "split" ? "w-1/2" : "w-full"} overflow-y-auto`} style={{ minHeight }}>
            <MarkdownPreview content={value} />
          </div>
        )}
      </div>

      {/* Stats bar */}
      <div className="flex items-center gap-4 px-3 py-1.5 border-t bg-muted/20 text-xs text-muted-foreground flex-wrap">
        <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> {words} words</span>
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {readTime} min read</span>
        <span className="flex items-center gap-1"><AlignLeft className="w-3 h-3" /> {chars} chars</span>
        <span className={`flex items-center gap-1 font-medium ${seoColor}`}>
          <BarChart3 className="w-3 h-3" /> SEO: {seoScore}/100
        </span>
        {seoTips.length > 0 && (
          <span className="flex items-center gap-1 text-yellow-600" title={seoTips.join("\n")}>
            <AlertCircle className="w-3 h-3" /> {seoTips.length} tip{seoTips.length > 1 ? "s" : ""}
          </span>
        )}
        {seoScore >= 70 && (
          <span className="flex items-center gap-1 text-green-600">
            <CheckCircle className="w-3 h-3" /> Good SEO
          </span>
        )}
        <span className="ml-auto text-muted-foreground/60">Drag & drop images to upload</span>
      </div>
    </div>
  );
}

// ─── SEO Tips Panel ───────────────────────────────────────────────────────────
export function SeoTipsPanel({ title, content, excerpt }: { title: string; content: string; excerpt: string }) {
  const { score, tips } = calcSeoScore(title, content, excerpt);
  const color = score >= 70 ? "text-green-600" : score >= 40 ? "text-yellow-600" : "text-red-600";
  const bgColor = score >= 70 ? "bg-green-50 border-green-200" : score >= 40 ? "bg-yellow-50 border-yellow-200" : "bg-red-50 border-red-200";

  return (
    <div className={`rounded-lg border p-3 ${bgColor}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold">SEO Score</span>
        <span className={`text-lg font-bold tabular-nums ${color}`}>{score}/100</span>
      </div>
      {/* Progress bar */}
      <div className="w-full bg-white/60 rounded-full h-1.5 mb-2">
        <div className={`h-1.5 rounded-full transition-all ${score >= 70 ? "bg-green-500" : score >= 40 ? "bg-yellow-500" : "bg-red-500"}`} style={{ width: `${score}%` }} />
      </div>
      {tips.length > 0 ? (
        <ul className="space-y-1">
          {tips.map((tip, i) => (
            <li key={i} className="flex items-start gap-1.5 text-xs">
              <AlertCircle className="w-3 h-3 mt-0.5 shrink-0 text-yellow-600" />
              {tip}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs text-green-700 flex items-center gap-1"><CheckCircle className="w-3 h-3" /> All SEO checks passed!</p>
      )}
    </div>
  );
}
