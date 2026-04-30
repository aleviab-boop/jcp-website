import { useEffect, useRef } from "react";

interface EditionsProxyProps {
  year: string;
  title: string;
  description: string;
  /** If true, the edition page is a long scrollable page (e.g. 2024).
   *  If false/undefined, it's a fixed-viewport experience (e.g. 2025 swiper). */
  scrollable?: boolean;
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
 * For scrollable editions (2024): the iframe dynamically resizes to match
 * its content height via postMessage from the injected script, allowing
 * the parent page to scroll naturally.
 *
 * For fixed-viewport editions (2025): the iframe stays at 100vh and
 * arrow key navigation is forwarded via postMessage.
 */
export default function EditionsProxy({ year, title, description, scrollable }: EditionsProxyProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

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

  // For scrollable editions: listen for height messages from the iframe
  useEffect(() => {
    if (!scrollable) return;

    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === "jcp-iframe-height" && typeof event.data.height === "number") {
        const iframe = iframeRef.current;
        if (iframe) {
          iframe.style.height = `${event.data.height}px`;
        }
        const container = containerRef.current;
        if (container) {
          container.style.height = `${event.data.height}px`;
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [scrollable]);

  // Parent-level keydown listener that forwards arrow keys to the iframe (for non-scrollable editions)
  useEffect(() => {
    if (scrollable) return; // Don't hijack arrow keys for scrollable pages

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
  }, [scrollable]);

  const proxyUrl = `/api/editions-proxy/${year}`;

  if (scrollable) {
    // For scrollable editions (2024): use a tall container that grows with content
    return (
      <div ref={containerRef} className="relative w-full min-h-screen bg-black">
        <iframe
          ref={iframeRef}
          src={proxyUrl}
          title={title}
          className="w-full border-0"
          style={{ height: "100vh", overflow: "auto" }}
          allow="autoplay; fullscreen; encrypted-media; accelerometer; gyroscope; picture-in-picture; web-share; clipboard-write"
          allowFullScreen
          tabIndex={0}
        />
      </div>
    );
  }

  // For fixed-viewport editions (2025): keep the h-screen approach
  return (
    <div className="relative w-full h-screen bg-black">
      <iframe
        ref={iframeRef}
        src={proxyUrl}
        title={title}
        className="w-full h-full border-0"
        style={{ overflow: "auto" }}
        allow="autoplay; fullscreen; encrypted-media; accelerometer; gyroscope; picture-in-picture; web-share; clipboard-write"
        allowFullScreen
        tabIndex={0}
      />
    </div>
  );
}
