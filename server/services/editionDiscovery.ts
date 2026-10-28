import { getPageConnections } from "../../shared/pageConnections";

const escapeHTML = (text: string) =>
  text.replace(
    /[&<>"']/g,
    character =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ]!
  );

/** Add routes back to the current site without replacing archived content or scripts. */
export function injectEditionDiscovery(
  html: string,
  path: string,
  requestOrigin: string
): string {
  if (html.includes('id="jcp-edition-discovery-style"')) return html;
  const links = getPageConnections(path);
  if (!links.length) return html;
  let origin: URL;
  try {
    origin = new URL(requestOrigin);
  } catch {
    return html;
  }
  if (!["http:", "https:"].includes(origin.protocol)) return html;
  const shortLabels: Record<string, string> = {
    "/portfolio": "JCP portfolio",
    "/products": "Products",
    "/resources": "Resources",
  };
  const anchors = links
    .map(
      link =>
        `<a href="${escapeHTML(origin.origin + link.href)}" target="_top">${escapeHTML(shortLabels[link.href] ?? link.title)}</a>`
    )
    .join("");

  if (path === "/editions/2026") {
    // Keep the playground full-screen. Its existing menus already hide with drawers.
    const desktop = `<details id="jcp-edition-discovery-desktop"><summary>Explore JCP</summary><nav aria-label="Explore JioCommerce">${anchors}</nav></details>`;
    const mobile = `<nav id="jcp-edition-discovery-mobile" aria-label="Explore JioCommerce">${anchors}</nav>`;
    const styles = `<style id="jcp-edition-discovery-style">
#jcp-edition-discovery-desktop{position:relative;color:#fff;font-family:inherit;text-align:left}
#jcp-edition-discovery-desktop summary{cursor:pointer;font-size:11px;line-height:16px;padding:6px 10px;white-space:nowrap;min-height:28px;box-sizing:border-box}
#jcp-edition-discovery-desktop nav{position:absolute;right:0;top:100%;margin-top:8px;min-width:170px;background:#11172b;border:1px solid #46516c;padding:6px;box-shadow:0 8px 24px #0006}
#jcp-edition-discovery-desktop nav a{display:block;color:#fff;font-size:13px;padding:12px;min-height:44px;box-sizing:border-box;white-space:nowrap}
#jcp-edition-discovery-mobile{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;max-width:320px;border-top:1px solid #ffffff40;padding-top:16px}
#jcp-edition-discovery-mobile a{font-size:14px;color:#b7ccff;min-height:44px;display:inline-flex;align-items:center;padding:6px 8px;box-sizing:border-box}
#jcp-edition-discovery-desktop a:focus-visible,#jcp-edition-discovery-desktop summary:focus-visible,#jcp-edition-discovery-mobile a:focus-visible{outline:2px solid #9cbcff;outline-offset:2px}
@media(max-height:650px){#mobileNav .mobile-nav-list{gap:12px}#mobileNav{overflow-y:auto;padding-block:55px;box-sizing:border-box}}
</style>`;
    return html
      .replace(
        /(<nav\b[^>]*\bid="hudNav"[^>]*>[\s\S]*?)(<\/nav>)/i,
        `$1${desktop}$2`
      )
      .replace(
        /(<div\b[^>]*\bclass="mobile-nav-list"[^>]*>[\s\S]*?)(<\/div>)/i,
        `$1${mobile}$2`
      )
      .replace(/<\/head>/i, `${styles}</head>`);
  }

  const footer = `<aside id="jcp-edition-discovery" aria-labelledby="jcp-edition-discovery-title"><div><h2 id="jcp-edition-discovery-title">Keep exploring JioCommerce</h2><nav aria-label="Related JioCommerce pages">${anchors}</nav></div></aside>`;
  const styles = `<style id="jcp-edition-discovery-style">
#jcp-edition-discovery{position:relative;z-index:1;clear:both;background:#f5f6fc;color:#152344;padding:32px 24px;font-family:Arial,sans-serif;text-align:left;box-sizing:border-box;width:100%}
#jcp-edition-discovery>div{max-width:1240px;margin:auto}
#jcp-edition-discovery h2{font:600 20px/1.4 Arial,sans-serif;margin:0 0 16px;color:#152344}
#jcp-edition-discovery nav{display:flex;flex-wrap:wrap;gap:12px 28px}
#jcp-edition-discovery a{display:inline-flex;align-items:center;min-height:44px;font:600 14px/1.5 Arial,sans-serif;color:#0057ff;text-decoration:underline;text-underline-offset:4px;max-width:100%}
#jcp-edition-discovery a:focus-visible{outline:2px solid #0057ff;outline-offset:4px}
</style>`;
  return html
    .replace(/<\/head>/i, `${styles}</head>`)
    .replace(/<\/body>/i, `${footer}</body>`);
}
