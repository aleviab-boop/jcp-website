import { useEffect, useRef, useState } from "react";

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
 *
 * Shows a loading animation while the iframe content loads, then fades
 * in the iframe once ready.
 *
 * Arrow key navigation:
 * - ArrowLeft/ArrowRight: navigate between swiper slides
 * - ArrowUp/ArrowDown: cycle through bottom tabs within the active slide
 *
 * The parent page listens for keydown events and forwards them to the
 * iframe via postMessage, since keyboard focus may not always be on the
 * iframe. The injected script inside the proxy also listens for both
 * native keydown events AND postMessage events for maximum reliability.
 */
export default function EditionsProxy({ year, title, description }: EditionsProxyProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Set document title and meta description
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", description);
    }
  }, [title, description]);

  // Auto-focus the iframe when it loads and on click
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const handleLoad = () => {
      setIsLoading(false);
      iframe.focus();
    };

    iframe.addEventListener("load", handleLoad);
    // Also focus when user clicks on the container
    iframe.addEventListener("mouseenter", () => iframe.focus());

    return () => {
      iframe.removeEventListener("load", handleLoad);
    };
  }, []);

  // Safety timeout — hide loader after 20s even if iframe load event doesn't fire
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 20000);
    return () => clearTimeout(timer);
  }, []);

  // Parent-level keydown listener that forwards arrow keys to the iframe
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const validKeys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];
      if (!validKeys.includes(e.key)) return;

      // Don't hijack if user is typing in an input/textarea
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      // Prevent default scrolling behavior
      e.preventDefault();

      // Forward the key event to the iframe via postMessage
      const iframe = iframeRef.current;
      if (iframe?.contentWindow) {
        iframe.contentWindow.postMessage(
          { type: "jcp-arrow-key", key: e.key },
          "*"
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const proxyUrl = `/api/editions-proxy/${year}`;

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Loading animation */}
      {isLoading && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black">
          {/* Animated logo/spinner */}
          <div className="relative mb-8">
            <div className="w-16 h-16 rounded-full border-2 border-transparent border-t-white/80 border-r-white/30 animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-white/10 animate-pulse" />
            </div>
          </div>
          {/* Loading text */}
          <div className="text-white/60 text-sm font-mono tracking-widest uppercase animate-pulse">
            Loading Editions {year}
          </div>
          {/* Subtle progress bar */}
          <div className="mt-6 w-48 h-0.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-transparent via-white/40 to-transparent rounded-full"
              style={{
                animation: "shimmerSlide 1.5s ease-in-out infinite",
              }}
            />
          </div>
          <style>{`
            @keyframes shimmerSlide {
              0% { transform: translateX(-100%); width: 50%; }
              50% { width: 80%; }
              100% { transform: translateX(200%); width: 50%; }
            }
          `}</style>
        </div>
      )}

      {/* Iframe */}
      <iframe
        ref={iframeRef}
        src={proxyUrl}
        title={title}
        className={`w-full h-full border-0 transition-opacity duration-500 ${
          isLoading ? "opacity-0" : "opacity-100"
        }`}
        allow="autoplay; fullscreen; encrypted-media; accelerometer; gyroscope; picture-in-picture; web-share; clipboard-write"
        allowFullScreen
        tabIndex={0}
      />
    </div>
  );
}
