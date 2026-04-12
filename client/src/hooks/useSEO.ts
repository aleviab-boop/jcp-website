import { useEffect } from "react";

interface SEOOptions {
  title: string;          // 30–60 chars
  description: string;    // 50–160 chars
  keywords: string;       // comma-separated keyword phrases
}

const DEFAULT_TITLE = "Jio Commerce: Simplify Your E-commerce Journey with Next-generation Solutions";

/**
 * Sets document.title, meta[name=description], and meta[name=keywords]
 * for the current page. Restores the default title on unmount.
 */
export function useSEO({ title, description, keywords }: SEOOptions) {
  useEffect(() => {
    document.title = title;

    const setMeta = (name: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("description", description);
    setMeta("keywords", keywords);

    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title, description, keywords]);
}
