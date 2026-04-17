import { cn } from "@/lib/utils";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * Detects stale chunk load errors that occur after a new deployment.
 * When Vite rebuilds, JS chunk filenames change (content hashes).
 * Users with a cached index.html will try to load old chunk URLs that no longer exist.
 * This manifests as:
 *   - "Failed to fetch dynamically imported module"
 *   - "Loading chunk [name] failed"
 *   - "ChunkLoadError"
 *   - TypeError with "importing a module script failed"
 */
function isChunkLoadError(error: Error): boolean {
  const msg = error.message?.toLowerCase() || "";
  const name = error.name?.toLowerCase() || "";
  return (
    msg.includes("failed to fetch dynamically imported module") ||
    msg.includes("loading chunk") ||
    msg.includes("loading css chunk") ||
    msg.includes("importing a module script failed") ||
    name.includes("chunkloaderror") ||
    // Vite-specific: dynamic import fails with a network error for missing .js files
    (msg.includes("failed to fetch") && msg.includes("/assets/"))
  );
}

/** Key used to prevent infinite reload loops */
const RELOAD_KEY = "jcp_chunk_reload";
const RELOAD_MAX = 2; // max auto-reloads before showing error UI

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error) {
    if (isChunkLoadError(error)) {
      // Track reload attempts to prevent infinite loops
      const reloadCount = parseInt(
        sessionStorage.getItem(RELOAD_KEY) || "0",
        10
      );
      if (reloadCount < RELOAD_MAX) {
        sessionStorage.setItem(RELOAD_KEY, String(reloadCount + 1));
        // Force a full page reload to get the latest index.html with new chunk URLs
        window.location.reload();
        return;
      }
      // If we've already reloaded twice and still failing, fall through to error UI
      sessionStorage.removeItem(RELOAD_KEY);
    }
  }

  render() {
    if (this.state.hasError) {
      const isChunk = this.state.error
        ? isChunkLoadError(this.state.error)
        : false;

      return (
        <div className="flex items-center justify-center min-h-screen p-8 bg-background">
          <div className="flex flex-col items-center w-full max-w-2xl p-8">
            <AlertTriangle
              size={48}
              className="text-destructive mb-6 flex-shrink-0"
            />

            <h2 className="text-xl mb-4">
              {isChunk
                ? "A new version is available."
                : "An unexpected error occurred."}
            </h2>

            {isChunk ? (
              <p className="text-muted-foreground text-center mb-6">
                The page needs to be refreshed to load the latest version.
              </p>
            ) : (
              <div className="p-4 w-full rounded bg-muted overflow-auto mb-6">
                <pre className="text-sm text-muted-foreground whitespace-break-spaces">
                  {this.state.error?.stack}
                </pre>
              </div>
            )}

            <button
              onClick={() => {
                // Clear the reload counter so the next attempt starts fresh
                sessionStorage.removeItem(RELOAD_KEY);
                window.location.reload();
              }}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg",
                "bg-primary text-primary-foreground",
                "hover:opacity-90 cursor-pointer"
              )}
            >
              <RotateCcw size={16} />
              {isChunk ? "Refresh Now" : "Reload Page"}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
