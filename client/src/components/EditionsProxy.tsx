import { useEffect, useRef } from "react";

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
 * The iframe is shown immediately (opacity 1) so that Webflow's native
 * animated loader (video + scrambling text) is visible while the 3D
 * scene and heavy assets load.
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

  // The server serves this archive as a full page at the same address. App
  // pages send Cross-Origin-Embedder-Policy (VAPT ZAP-007), which blocks an
  // archive iframe, so in-app navigation loads the full page instead. The
  // session flag stops a reload loop if the server ever falls back to the app.
  useEffect(() => {
    const key = `editions-direct:${window.location.pathname}`;
    const last = Number(sessionStorage.getItem(key) || 0);
    if (Date.now() - last < 15000) return;
    sessionStorage.setItem(key, String(Date.now()));
    window.location.replace(window.location.href);
  }, []);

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

    const focusIframe = () => {
      iframe.focus();
    };

    iframe.addEventListener("load", focusIframe);
    // Also focus when user clicks on the container
    iframe.addEventListener("mouseenter", focusIframe);

    return () => {
      iframe.removeEventListener("load", focusIframe);
      iframe.removeEventListener("mouseenter", focusIframe);
    };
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
    <div className="relative w-full h-screen bg-black">
      <iframe
        ref={iframeRef}
        src={proxyUrl}
        title={title}
        className="w-full h-full border-0"
        allow="autoplay; fullscreen; encrypted-media; accelerometer; gyroscope; picture-in-picture; web-share; clipboard-write"
        allowFullScreen
        tabIndex={0}
      />
    </div>
  );
}
