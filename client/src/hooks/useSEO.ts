import { useEffect } from "react";
import { useLocation } from "wouter";
import { cleanPath, DEFAULT_IMAGE, fallbackSEO, getStaticSEO, publishedPageSEO, SITE_NAME, SITE_URL, structuredData, type PageSEO } from "@shared/seo";
import { trpc } from "@/lib/trpc";

interface SEOOptions {
  title: string;          // 30–60 chars
  description: string;    // 50–160 chars
  keywords: string;       // comma-separated keyword phrases
  image?: string;
}

export function applyPageSEO(seo: PageSEO, ready = true) {
  document.title = seo.title;
  const setMeta = (key: string, content: string, property = false) => {
    const attribute = property ? "property" : "name";
    let element = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
    if (!element) { element = document.createElement("meta"); element.setAttribute(attribute, key); document.head.appendChild(element); }
    element.content = content;
  };
  setMeta("description", seo.description);
  setMeta("keywords", seo.keywords || "");
  setMeta("robots", seo.noindex ? "noindex, follow" : "index, follow, max-image-preview:large");
  setMeta("og:title", seo.title, true);
  setMeta("og:description", seo.description, true);
  setMeta("og:type", seo.type || "website", true);
  setMeta("og:url", seo.canonical, true);
  setMeta("og:image", seo.image || DEFAULT_IMAGE, true);
  setMeta("og:site_name", SITE_NAME, true);
  setMeta("twitter:card", "summary_large_image");
  setMeta("twitter:title", seo.title);
  setMeta("twitter:description", seo.description);
  setMeta("twitter:image", seo.image || DEFAULT_IMAGE);
  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
  canonical.href = seo.canonical;
  for (const property of ["article:published_time", "article:modified_time"]) document.querySelector(`meta[property="${property}"]`)?.remove();
  if (seo.type === "article" && seo.publishedAt) setMeta("article:published_time", seo.publishedAt, true);
  if (seo.type === "article" && seo.updatedAt) setMeta("article:modified_time", seo.updatedAt, true);
  let graph = document.getElementById("route-seo-structured-data");
  if (seo.noindex) graph?.remove();
  else {
    if (!graph) { graph = document.createElement("script"); graph.id = "route-seo-structured-data"; graph.setAttribute("type", "application/ld+json"); document.head.appendChild(graph); }
    graph.textContent = JSON.stringify(structuredData(seo));
  }
  document.documentElement.dataset.seoReady = String(ready);
  if (ready) document.dispatchEvent(new CustomEvent("jcp:seo-ready"));
}

/** Static pages use the registry; published dynamic pages supply their own copy. */
export function useSEO({ title, description, keywords, image }: SEOOptions) {
  const [location] = useLocation();
  useEffect(() => {
    // RouteSEO owns the published-data lifecycle and error states for these routes.
    if (/^\/(blog|landing)\/[^/]+\/?$/.test(location)) return;
    const registered = getStaticSEO(location);
    applyPageSEO(registered || { title, description, keywords, image, canonical: SITE_URL + cleanPath(location), type: location.startsWith("/blog/") ? "article" : "website" });
  }, [location, title, description, keywords, image]);
}

/** Covers pages without a useSEO call and clears stale metadata on navigation. */
export function RouteSEO() {
  const [location] = useLocation();
  const match = /^\/(blog|landing)\/([^/]+)\/?$/.exec(location);
  let slug = match?.[2] || "";
  try { slug = decodeURIComponent(slug); } catch { slug = ""; }
  const blog = trpc.content.getBlogPost.useQuery({ slug }, { enabled: match?.[1] === "blog" && !!slug });
  const landing = trpc.content.getDynamicPage.useQuery({ slug }, { enabled: match?.[1] === "landing" && !!slug });
  const content = match?.[1] === "blog" ? blog : landing;
  useEffect(() => {
    const metadata = getStaticSEO(location);
    if (metadata) applyPageSEO(metadata);
    else if (match && slug) {
      if (content.data) applyPageSEO(publishedPageSEO(match[1] as "blog" | "landing", slug, content.data));
      else if (!content.isLoading) applyPageSEO(fallbackSEO(location, !!content.error));
      else if (document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href !== SITE_URL + cleanPath(location)) applyPageSEO(fallbackSEO(location, true), false);
      else document.documentElement.dataset.seoReady = "false";
    } else applyPageSEO(fallbackSEO(location));
  }, [location, slug, content.data, content.isLoading, content.error]);
  return null;
}
