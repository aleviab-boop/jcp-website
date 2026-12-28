import { useEffect, useRef } from "react";
import { useSEO } from "@/hooks/useSEO";

const EXPERIENCE_SRC = "/editions-2027/index.html";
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

  // Keep the page address in step with the screen shown inside the experience
  // (e.g. /editions/2027#ip-plan), so a refresh or a shared link returns there.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const startHash = window.location.hash;
    if (SCREEN_HASH.test(startHash)) {
      try {
        frame.contentWindow?.location.replace(EXPERIENCE_SRC + startHash);
      } catch {
        frame.src = EXPERIENCE_SRC + startHash;
      }
    }

    let detach = () => {};
    const attach = () => {
      detach();
      const inner = frame.contentWindow;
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
      detach = () => {
        history.pushState = originalPush;
        history.replaceState = originalReplace;
        inner.removeEventListener("hashchange", syncAddress);
        inner.removeEventListener("popstate", syncAddress);
      };
      syncAddress();
    };

    frame.addEventListener("load", attach);
    // The experience may have finished loading before this page hydrated.
    try {
      const doc = frame.contentDocument;
      if (doc?.readyState === "complete" && doc.location.href !== "about:blank") attach();
    } catch {
      // Not readable yet; the load listener will attach.
    }
    return () => {
      frame.removeEventListener("load", attach);
      detach();
    };
  }, []);

  return (
    <main
      aria-label="JioCommerce Editions 2027 experience"
      style={{ width: "100%", height: "100dvh", minHeight: 560, overflow: "hidden" }}
    >
      <iframe
        ref={frameRef}
        title="JioCommerce Editions 2027"
        src={EXPERIENCE_SRC}
        style={{ width: "100%", height: "100%", border: 0, display: "block" }}
      />
    </main>
  );
}
