/**
 * Vercel Web Analytics for the stand-alone Editions pages (the SPA loads it itself).
 * Same rules as the SPA: top-level page only, skip "do not track", and send the
 * page address without query string or fragment.
 */
const VERCEL_ANALYTICS_TAG = `<script id="jcp-vercel-analytics">(function(){var n=navigator,d=n.doNotTrack||window.doNotTrack;if(window.top!==window||d==="1"||d==="yes"||n.globalPrivacyControl===true)return;window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};window.va("beforeSend",function(e){try{var u=new URL(e.url);return Object.assign({},e,{url:u.origin+u.pathname})}catch(_){return null}});var s=document.createElement("script");s.defer=true;s.src="/_vercel/insights/script.js";document.head.appendChild(s)})();</script>`;

/** Replace only the identified legacy Google analytics tags in restored HTML. */
export function injectEditionAnalytics(html: string, requestOrigin: string): string {
  const origin = new URL(requestOrigin);
  if (origin.protocol !== "http:" && origin.protocol !== "https:") return html;
  const cleaned = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, script => {
    if (/\bid=["']jcp-editions-analytics["']/i.test(script)) return "";
    const legacyConfiguration = /\bgtag\s*\(/.test(script) && /["']G-FMV8PY3WHY["']/.test(script);
    const legacyContainer = /googletagmanager\.com\/gtm\.js/.test(script) && /GTM-MM8MZN8X/.test(script);
    const legacyLoader = /\bsrc=["'][^"']*googletagmanager\.com\/gtag\/js\?[^"']*\bid=G-FMV8PY3WHY\b/i.test(script);
    const legacyFirstParty = /google_tags_first_party/.test(script) && /["']G-FMV8PY3WHY["']/.test(script);
    return legacyConfiguration || legacyContainer || legacyLoader || legacyFirstParty ? "" : script;
  }).replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, block =>
    /googletagmanager\.com\/ns\.html\?id=GTM-MM8MZN8X/.test(block) ? "" : block,
  );
  // Vite serves the source entry in preview; production serves the built IIFE.
  // Do not place generated application bundles in client/public.
  const tag = process.env.NODE_ENV === "development"
    ? `<script id="jcp-editions-analytics" type="module" src="${origin.origin}/src/editionsAnalytics.ts"></script>`
    : `<script id="jcp-editions-analytics" defer src="${origin.origin}/jcp-analytics.js"></script>`;
  return cleaned.replace(/<\/body>/i, `${tag}${process.env.NODE_ENV === "development" ? "" : VERCEL_ANALYTICS_TAG}</body>`);
}
