import { useEffect, useState } from "react";

/**
 * EditionsFullPage — Fetches the Webflow HTML from /api/editions-proxy/:year
 * and replaces the entire document with it. This avoids the iframe approach
 * (which caused stretching/overlapping) while still working in production
 * where the deployment platform serves index.html for all paths.
 *
 * Flow:
 * 1. React SPA catches /editions/2024 or /editions/2025
 * 2. This component fetches from /api/editions-proxy/:year (which works in production)
 * 3. Replaces document.documentElement.innerHTML with the fetched HTML
 * 4. The page becomes a full Webflow page (React is gone)
 */
interface EditionsFullPageProps {
  year: string;
}

export default function EditionsFullPage({ year }: EditionsFullPageProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    // The server serves this archive as a full page at the same address, with
    // the security policy it needs. The app page's stricter policy (VAPT fixes)
    // would block the archive's scripts if we wrote it into this document, so
    // load the page directly. The session flag stops a reload loop if the
    // server ever falls back to the app; then we use the old in-place write.
    const key = `editions-direct:${window.location.pathname}`;
    const last = Number(sessionStorage.getItem(key) || 0);
    if (Date.now() - last >= 15000) {
      sessionStorage.setItem(key, String(Date.now()));
      window.location.replace(window.location.href);
      return;
    }

    async function loadEditionPage() {
      try {
        const response = await fetch(`/api/editions-proxy/${year}`);
        if (!response.ok) {
          throw new Error(`Failed to load edition: ${response.status}`);
        }
        const html = await response.text();

        if (cancelled) return;

        // Replace the entire document with the Webflow HTML
        // This effectively "exits" the React SPA and renders the Webflow page
        document.open();
        document.write(html);
        document.close();
      } catch (err: any) {
        if (!cancelled) {
          setError(err.message || "Failed to load edition page");
          setLoading(false);
        }
      }
    }

    loadEditionPage();

    return () => {
      cancelled = true;
    };
  }, [year]);

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <p className="text-destructive mb-4">{error}</p>
          <a href="/" className="text-primary underline">Go Home</a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Loading Editions {year}...</p>
      </div>
    </div>
  );
}
