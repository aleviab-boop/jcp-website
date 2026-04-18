import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";

interface EditionsProxyProps {
  year: string;
  title: string;
  description: string;
}

/**
 * Loads a Webflow Editions page via the server-side proxy
 * and renders it in an iframe using `src` pointed at the proxy endpoint.
 * The proxy at /api/editions-proxy/:year serves the full Webflow HTML
 * with a <base> tag so all relative assets resolve correctly.
 * This avoids X-Frame-Options restrictions (same-origin) and
 * srcdoc sandbox issues while keeping the URL clean.
 */
export default function EditionsProxy({ year, title, description }: EditionsProxyProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Set document title and meta description
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", description);
    }
  }, [title, description]);

  const proxyUrl = `/api/editions-proxy/${year}`;

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white gap-4">
        <p className="text-lg font-semibold">Unable to load Editions {year}</p>
        <p className="text-sm text-white/60">
          The page could not be loaded. Please try again.
        </p>
        <button
          onClick={() => {
            setError(false);
            setLoading(true);
          }}
          className="mt-4 px-6 py-2 bg-[#0057FF] text-white rounded-lg hover:bg-[#0046CC] transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen bg-black">
      {loading && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black text-white gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-[#0057FF]" />
          <p className="text-sm text-white/60">Loading Editions {year}…</p>
        </div>
      )}
      <iframe
        key={error ? "retry" : "main"}
        src={proxyUrl}
        title={title}
        className="w-full h-full border-0"
        style={{ opacity: loading ? 0 : 1, transition: "opacity 0.3s ease" }}
        onLoad={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setError(true);
        }}
        allow="autoplay; fullscreen; encrypted-media; accelerometer; gyroscope; picture-in-picture; web-share; clipboard-write"
        allowFullScreen
      />
    </div>
  );
}
