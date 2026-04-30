import { useEffect, useState } from "react";
import { useRoute } from "wouter";

/**
 * EditionsSubpageFullPage — Handles subpage routes like /editions/2025/market-smarter.
 * Fetches the Webflow HTML from /api/editions-proxy/:year/:subpage
 * and replaces the entire document with it.
 */
interface EditionsSubpageFullPageProps {
  year: string;
}

export default function EditionsSubpageFullPage({ year }: EditionsSubpageFullPageProps) {
  const [, params] = useRoute(`/editions/${year}/:rest*`);
  const subpage = (params as any)?.["rest*"] || (params as any)?.rest || "";
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!subpage) return;
    let cancelled = false;

    async function loadEditionSubpage() {
      try {
        const response = await fetch(`/api/editions-proxy/${year}/${subpage}`);
        if (!response.ok) {
          throw new Error(`Failed to load edition subpage: ${response.status}`);
        }
        const html = await response.text();

        if (cancelled) return;

        // Replace the entire document with the Webflow HTML
        document.open();
        document.write(html);
        document.close();
      } catch (err: any) {
        if (!cancelled) {
          setError(err.message || "Failed to load edition subpage");
          setLoading(false);
        }
      }
    }

    loadEditionSubpage();

    return () => {
      cancelled = true;
    };
  }, [year, subpage]);

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <p className="text-destructive mb-4">{error}</p>
          <a href={`/editions/${year}`} className="text-primary underline">Back to Editions {year}</a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}
