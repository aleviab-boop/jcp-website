import DOMPurify from "dompurify";

/**
 * Cleans HTML from the database or an editor before it is put on the page
 * (VAPT JCP-012). Scripts, event handlers, iframes, forms and javascript:
 * links are removed; normal article markup (headings, lists, images, links,
 * tables, code) is kept.
 *
 * Runs in the browser only. On the server it returns an empty string, so raw
 * HTML is never rendered unsanitized.
 */
export function sanitizeHtml(html: string): string {
  if (typeof window === "undefined" || !DOMPurify.isSupported) return "";
  return DOMPurify.sanitize(html, {
    USE_PROFILES: { html: true },
    FORBID_TAGS: ["style", "form", "input", "button", "textarea", "select", "iframe", "object", "embed"],
  });
}

// Links that open a new tab must not get a handle on this window.
if (typeof window !== "undefined" && DOMPurify.isSupported) {
  DOMPurify.addHook("afterSanitizeAttributes", (node) => {
    if (node instanceof HTMLAnchorElement && node.target === "_blank") {
      node.setAttribute("rel", "noopener noreferrer");
    }
  });
}
