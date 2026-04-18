import { useEffect } from "react";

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
 * scene and heavy assets load. Previously, a React-level loading spinner
 * hid the iframe (opacity 0) until onLoad fired, which caused the
 * Webflow loader to complete invisibly behind the spinner.
 */
export default function EditionsProxy({ year, title, description }: EditionsProxyProps) {
  // Set document title and meta description
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", description);
    }
  }, [title, description]);

  const proxyUrl = `/api/editions-proxy/${year}`;

  return (
    <div className="relative w-full h-screen bg-black">
      <iframe
        src={proxyUrl}
        title={title}
        className="w-full h-full border-0"
        allow="autoplay; fullscreen; encrypted-media; accelerometer; gyroscope; picture-in-picture; web-share; clipboard-write"
        allowFullScreen
      />
    </div>
  );
}
