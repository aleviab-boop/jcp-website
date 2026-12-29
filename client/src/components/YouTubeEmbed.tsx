import { useState, type CSSProperties } from "react";

/**
 * YouTube player that works on pages sending
 * Cross-Origin-Embedder-Policy: credentialless (VAPT ZAP-007).
 *
 * YouTube's embed page doesn't send an enforced COEP header, so a normal
 * iframe is blocked on such pages. A `credentialless` iframe loads without
 * cookies and is allowed. Browsers that enforce COEP but don't support
 * credentialless iframes get a "Watch on YouTube" link instead; browsers that
 * don't enforce COEP (e.g. Safari) show the normal player.
 */
type Props = {
  src: string;
  title: string;
  className?: string;
  style?: CSSProperties;
  allow?: string;
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
};

function canEmbed(): boolean {
  if (typeof window === "undefined") return true;
  return !window.crossOriginIsolated || "credentialless" in HTMLIFrameElement.prototype;
}

function watchUrl(src: string): string {
  const id = src.match(/\/embed\/([\w-]{6,})/)?.[1];
  return id ? `https://www.youtube.com/watch?v=${id}` : src;
}

export function YouTubeEmbed({ src, title, className, style, allow, referrerPolicy = "strict-origin-when-cross-origin" }: Props) {
  const [embeddable] = useState(canEmbed);

  if (!embeddable) {
    return (
      <a
        href={watchUrl(src)}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        style={{ ...style, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, background: "#0f0f0f", color: "#fff", fontWeight: 600, textDecoration: "none" }}
      >
        <svg width="28" height="20" viewBox="0 0 28 20" aria-hidden="true">
          <rect width="28" height="20" rx="5" fill="#ff0000" />
          <path d="M11 5.5v9l8-4.5z" fill="#fff" />
        </svg>
        Watch “{title}” on YouTube
      </a>
    );
  }

  // `credentialless` isn't in React's iframe types yet. Any value turns the
  // attribute on; React drops empty strings, so pass "true".
  const credentialless = { credentialless: "true" } as Record<string, string>;
  return (
    <iframe
      src={src}
      title={title}
      className={className}
      style={style}
      allow={allow ?? "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"}
      allowFullScreen
      referrerPolicy={referrerPolicy}
      {...credentialless}
    />
  );
}
