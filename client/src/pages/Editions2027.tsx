import { useEffect, useRef, useState } from "react";
import { useSEO } from "@/hooks/useSEO";

// The "?v=" names a fresh copy. Browsers that cached the page before it gained
// its security headers keep the old headers on revalidation (Vercel's 304s
// leave them out), and the app page then blocks the frame. Bump the value if
// this page's headers change again.
const EXPERIENCE_SRC = "/editions-2027/index.html?v=2";
// Screens inside the experience are named by a simple hash, e.g. #ip-plan or #frontier.
const SCREEN_HASH = /^#[a-z0-9-]+$/i;

export default function Editions2027() {
  useSEO({
    title: "JioCommerce Editions 2027 | Commerce World",
    description:
      "Explore JioCommerce Editions 2027: a connected commerce world, six segments, and 36 product and solution IPs.",
    keywords: "JioCommerce, Editions 2027, Commerce World, retail platform",
  });

  const frameRef = useRef<HTMLIFrameElement>(null);
  const detachRef = useRef<() => void>(() => {});
  // Chosen once in the browser, so the experience loads a single time and opens
  // on the screen named in the page address (e.g. /editions/2027#ip-plan).
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const hash = window.location.hash;
    setSrc(EXPERIENCE_SRC + (SCREEN_HASH.test(hash) ? hash : ""));

    // The address changed without a reload (edited by hand or a #link):
    // pass the new screen on to the experience.
    const forwardHash = () => {
      const next = window.location.hash;
      const inner = frameRef.current?.contentWindow;
      if (!inner || !SCREEN_HASH.test(next) || inner.location.hash === next) return;
      inner.location.hash = next;
    };
    window.addEventListener("hashchange", forwardHash);
    return () => {
      window.removeEventListener("hashchange", forwardHash);
      detachRef.current();
    };
  }, []);

  // Keep the page address in step with the screen shown inside the experience,
  // so a refresh or a shared link returns there.
  const handleLoad = () => {
    detachRef.current();
    const inner = frameRef.current?.contentWindow;
    if (!inner) return;
    const syncAddress = () => {
      const hash = inner.location.hash;
      const screen = SCREEN_HASH.test(hash) && hash !== "#districts" ? hash : "";
      if (window.location.hash === screen) return;
      window.history.replaceState(
        window.history.state,
        "",
        window.location.pathname + window.location.search + screen,
      );
    };
    const history = inner.history;
    const originalPush = history.pushState;
    const originalReplace = history.replaceState;
    history.pushState = function (...args: Parameters<History["pushState"]>) {
      originalPush.apply(this, args);
      syncAddress();
    };
    history.replaceState = function (...args: Parameters<History["replaceState"]>) {
      originalReplace.apply(this, args);
      syncAddress();
    };
    inner.addEventListener("hashchange", syncAddress);
    inner.addEventListener("popstate", syncAddress);
    detachRef.current = () => {
      history.pushState = originalPush;
      history.replaceState = originalReplace;
      inner.removeEventListener("hashchange", syncAddress);
      inner.removeEventListener("popstate", syncAddress);
      detachRef.current = () => {};
    };
  };

  return (
    <main
      aria-label="JioCommerce Editions 2027 experience"
      style={{ width: "100%", height: "100dvh", minHeight: 560, overflow: "hidden", background: "#08091b" }}
    >
      {src && (
        <iframe
          ref={frameRef}
          title="JioCommerce Editions 2027"
          src={src}
          onLoad={handleLoad}
          style={{ width: "100%", height: "100%", border: 0, display: "block" }}
        />
      )}
    </main>
  );
}
